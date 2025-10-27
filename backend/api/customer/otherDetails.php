<?php
// customer_booking.php

// Set Headers for CORS and Content-Type
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, PUT, OPTIONS");
header("Content-Type: application/json");

// Include Database Connection and Utility Functions
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Ensure this file establishes a $conn variable for MySQLi
include("../components/utils.php"); // Any utility functions you might need

// Read and Decode Incoming JSON Data
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Helper Function to Send JSON Responses
function send_response($status_code, $message, $data = null) {
    http_response_code($status_code);
    $response = ['status' => $status_code, 'message' => $message];
    if (!is_null($data)) {
        $response['data'] = $data;
    }
    echo json_encode($response);
    exit;
}

// Handle OPTIONS Request (CORS Preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Proceed if the Request Method is POST or PUT
if ($_SERVER['REQUEST_METHOD'] === 'POST' || $_SERVER['REQUEST_METHOD'] === 'PUT') {

    // Define Mandatory Fields
    $mandatory_fields = ['id', 'all_paymentPlan'];

    // Validate Presence of Mandatory Fields
    foreach ($mandatory_fields as $field) {
        if (!array_key_exists($field, $data)) {
            send_response(400, 'Invalid input', ['error' => "Missing mandatory field: $field"]);
        }
    }

    // Extract Customer ID as integer
    $customer_id = intval($data['id']);
    error_log("Customer ID received: $customer_id");

    // Define Mapping of JSON Fields to Database Columns
    $field_mappings = [
        'paymentScheme' => 'payment_plan_id',
        'specialScheme' => 'special_scheme_id',
        'bookingDate' => 'booking_date',
        'fundSource' => 'fund_source',
        'loanAmount' => 'loan_amount',
        'loanProvider' => 'loan_provider_id',
        'registrationDate' => 'loan_registration_date',
        'applicationDate' => 'loan_application_date',
        'applicationNumber' => 'loan_application_no',
        'registrationNumber' => 'loan_registration_no',
        'parking' => 'parking',
        'parkingAmount' => 'parking_amount',
        'handoverDate' => 'handover_date'
    ];

    // Initialize Arrays for Dynamic Query Building
    $set_clauses = [];
    $types = '';
    $params = [];

    // Function to Determine Type Specifier and Convert Value
    function process_field($value, &$types, &$params) {
        if (is_numeric($value)) {
            $converted_value = floatval($value);
            $types .= 'd'; // double (float)
            $params[] = $converted_value;
        } else {
            $converted_value = ($value !== null && $value !== "") ? mysqli_real_escape_string($GLOBALS['conn'], $value) : null;
            $types .= 's'; // string
            $params[] = $converted_value;
        }
    }

    // Loop Through Each Mapping and Check if Field Exists in Input
    foreach ($field_mappings as $json_field => $db_column) {
        if (array_key_exists($json_field, $data)) {
            $value = $data[$json_field];

            // Special handling for date fields
            if (in_array($db_column, ['booking_date', 'handover_date', 'loan_registration_date', 'loan_application_date'])) {
                if ($value !== null && $value !== "") {
                    $value = date('Y-m-d H:i:s', strtotime($value));
                } else {
                    $value = null;
                }
            }

            process_field($value, $types, $params);
            $set_clauses[] = "$db_column = ?";
        }
    }

    // Validate 'all_paymentPlan' is an array
    if (!is_array($data['all_paymentPlan'])) {
        send_response(400, 'Invalid input', ['error' => "'all_paymentPlan' must be an array"]);
    }
    $all_paymentPlan = $data['all_paymentPlan'];

    // Check if Customer Exists
    $query_check_customer = "SELECT id FROM customer WHERE id = ?";
    error_log("Preparing statement: $query_check_customer");
    if ($stmt_check_cust = mysqli_prepare($conn, $query_check_customer)) {
        mysqli_stmt_bind_param($stmt_check_cust, 'i', $customer_id);
        if (!mysqli_stmt_execute($stmt_check_cust)) {
            error_log("Execute failed: " . mysqli_stmt_error($stmt_check_cust));
            send_response(500, 'Database Error', ['error' => mysqli_stmt_error($stmt_check_cust)]);
        }
        mysqli_stmt_store_result($stmt_check_cust);
        $num_rows = mysqli_stmt_num_rows($stmt_check_cust);
        error_log("Number of customer rows found: $num_rows");

        if ($num_rows === 0) {
            mysqli_stmt_close($stmt_check_cust);
            send_response(404, 'Customer Not Found', ['error' => "No customer exists with id: $customer_id"]);
        }

        mysqli_stmt_close($stmt_check_cust);
    } else {
        error_log("Prepare failed: " . mysqli_error($conn));
        send_response(500, 'Database Error', ['error' => mysqli_error($conn)]);
    }

    // Begin Transaction
    mysqli_begin_transaction($conn);

    try {
        // Update Customer Table if needed
        if (!empty($set_clauses)) {
            $set_clause_str = implode(", ", $set_clauses);
            $query_update_customer = "UPDATE customer SET $set_clause_str WHERE id = ?";
            $types .= 'i';
            $params[] = $customer_id;

            error_log("Preparing update statement: $query_update_customer");
            if ($stmt_update = mysqli_prepare($conn, $query_update_customer)) {
                $bind_params = [];
                $bind_params[] = $types;
                foreach ($params as $key => $value) {
                    $bind_params[] = &$params[$key];
                }

                if (!call_user_func_array([$stmt_update, 'bind_param'], $bind_params)) {
                    throw new Exception("Failed to bind parameters for customer update: " . mysqli_stmt_error($stmt_update));
                }

                if (!mysqli_stmt_execute($stmt_update)) {
                    throw new Exception("Failed to update customer: " . mysqli_stmt_error($stmt_update));
                }

                mysqli_stmt_close($stmt_update);
                error_log("Customer updated successfully.");
            } else {
                throw new Exception("Failed to prepare customer update statement: " . mysqli_error($conn));
            }
        }

        // Insert into customer_booking_payment_plans
        $query_insert_payment = "
            INSERT INTO customer_booking_payment_plans (
                customer_id,
                type,
                description,
                amount,
                percentage,
                gst_applicable,
                gst_percentage,
                gst_amount,
                discount_percentage,
                amount_after_discount,
                total_amount,
                notes,
                discount_amount,
                agreement_type
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        if (!($stmt_insert_payment = mysqli_prepare($conn, $query_insert_payment))) {
            throw new Exception("Failed to prepare payment plan insert statement: " . mysqli_error($conn));
        }

        foreach ($all_paymentPlan as $index => $plan) {
            $required_plan_fields = [
                'type',
                'description',
                'amount',
                'percentage',
                'gstApplicable',
                'gstPercentage',
                'gstAmount',
                'discountPercentage',
                'amountAfterDiscount',
                'totalAmount',
                'notes',
                'agreementType'
            ];

            foreach ($required_plan_fields as $field) {
                if (!array_key_exists($field, $plan)) {
                    throw new Exception("Missing required field in all_paymentPlan at index $index: $field");
                }
            }

            $discount_amount = isset($plan['discountAmount']) ? $plan['discountAmount'] : 0.00;

            $payment_params = [
                'customer_id' => $customer_id,
                'type' => $plan['type'],
                'description' => $plan['description'],
                'amount' => $plan['amount'],
                'percentage' => $plan['percentage'],
                'gstApplicable' => $plan['gstApplicable'],
                'gstPercentage' => $plan['gstPercentage'],
                'gstAmount' => $plan['gstAmount'],
                'discountPercentage' => $plan['discountPercentage'],
                'amountAfterDiscount' => $plan['amountAfterDiscount'],
                'totalAmount' => $plan['totalAmount'],
                'notes' => $plan['notes'],
                'discount_amount' => $discount_amount,
                'agreement_type' => $plan['agreementType']
            ];

            $payment_types = '';
            $bind_values = [];

            foreach ($payment_params as $key => $value) {
                if (is_numeric($value)) {
                    $payment_types .= 'd';
                    $bind_values[] = floatval($value);
                } else {
                    if ($key === 'gstApplicable') {
                        $payment_types .= 'i';
                        $bind_values[] = filter_var($value, FILTER_VALIDATE_BOOLEAN) ? 1 : 0;
                    } else {
                        $payment_types .= 's';
                        $bind_values[] = ($value !== null && $value !== "") ? mysqli_real_escape_string($conn, $value) : null;
                    }
                }
            }

            $bind_params = array_merge([$payment_types], $bind_values);
            $tmp = [];
            foreach ($bind_params as $key => $value) {
                $tmp[$key] = &$bind_params[$key];
            }

            if (!call_user_func_array([$stmt_insert_payment, 'bind_param'], $tmp)) {
                throw new Exception("Failed to bind parameters for payment plan at index $index: " . mysqli_stmt_error($stmt_insert_payment));
            }

            if (!mysqli_stmt_execute($stmt_insert_payment)) {
                throw new Exception("Failed to insert payment plan at index $index: " . mysqli_stmt_error($stmt_insert_payment));
            }
        }

        mysqli_stmt_close($stmt_insert_payment);

        if (!mysqli_commit($conn)) {
            throw new Exception("Failed to commit transaction: " . mysqli_error($conn));
        }

        send_response(200, 'Customer and Payment Plans Updated Successfully', ['customer_id' => $customer_id]);

    } catch (Exception $e) {
        mysqli_rollback($conn);
        error_log("Transaction Failed: " . $e->getMessage());
        send_response(500, 'Transaction Failed', ['error' => 'An internal error occurred. Please try again later.']);
    }

} else {
    send_response(405, 'Method Not Allowed');
}
?>
