<?php
// bookFlat.php

// -----------------------------------------------------
// 1. Set Headers for CORS and Content-Type
// -----------------------------------------------------
header("Access-Control-Allow-Origin: *"); // Replace '*' with specific domains in production
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

// -----------------------------------------------------
// 2. Include Database Connection and Utility Functions
// -----------------------------------------------------
$siteRoot = $_SERVER['DOCUMENT_ROOT'];
require_once("../db_no_redirect.php"); // Assumes this file initializes a $conn variable for MySQLi
require_once("../components/utils.php"); // Any utility functions you might need

// -----------------------------------------------------
// 3. Helper Function to Send JSON Responses
// -----------------------------------------------------
function send_response($status_code, $message, $data = null) {
    http_response_code($status_code);
    $response = [
        'status' => $status_code,
        'message' => $message
    ];
    if (!is_null($data)) {
        $response['data'] = $data;
    }
    echo json_encode($response);
    exit;
}

// -----------------------------------------------------
// 4. Handle OPTIONS Request (CORS Preflight)
// -----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// -----------------------------------------------------
// 5. Proceed if the Request Method is POST
// -----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // -----------------------------------------------------
    // 6. Retrieve and Validate Input Data
    // -----------------------------------------------------
    $contentType = isset($_SERVER["CONTENT_TYPE"]) ? trim($_SERVER["CONTENT_TYPE"]) : '';
    $input = [];

    if (stripos($contentType, 'application/json') !== false) {
        $rawInput = trim(file_get_contents("php://input"));
        $decoded = json_decode($rawInput, true);
        if (!is_array($decoded)) {
            send_response(400, 'Invalid JSON input', ['error' => 'Malformed JSON']);
        }
        $input = $decoded;
    } else {
        $input = $_POST;
    }

    // Now expecting 'signatureRequired' as a required boolean field
    $required_fields = ['customer_id', 'flat_id', 'remark', 'total_pending_amount', 'next_payment_date', 'signatureRequired'];

    $missing_fields = [];
    foreach ($required_fields as $field) {
        if (!isset($input[$field]) || $input[$field] === '') {
            $missing_fields[] = $field;
        }
    }
    if (!empty($missing_fields)) {
        send_response(400, 'Invalid input', ['error' => 'Missing fields: ' . implode(', ', $missing_fields)]);
    }

    // Sanitize and assign variables
    $customer_id = intval($input['customer_id']);
    $flat_id = intval($input['flat_id']);
    $remark = htmlspecialchars(strip_tags($input['remark']));
    $total_pending_amount = floatval($input['total_pending_amount']);
    $next_payment_date = $input['next_payment_date'];

    // Validate date format
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $next_payment_date)) {
        send_response(400, 'Invalid input', ['error' => 'Invalid date format for next_payment_date. Expected YYYY-MM-DD']);
    }

    // Signature required (cast boolean or integer 1/0 for MySQL TINYINT)
    $is_signature_required = (filter_var($input['signatureRequired'], FILTER_VALIDATE_BOOLEAN)) ? 1 : 0;

    // -----------------------------------------------------
    // 7. Begin Database Transaction
    // -----------------------------------------------------
    mysqli_begin_transaction($conn);

    try {
        // 8. Verify Customer Exists
        $query_check_customer = "SELECT `id` FROM `customer` WHERE `id` = ?";
        if ($stmt_check_customer = mysqli_prepare($conn, $query_check_customer)) {
            mysqli_stmt_bind_param($stmt_check_customer, 'i', $customer_id);
            mysqli_stmt_execute($stmt_check_customer);
            mysqli_stmt_store_result($stmt_check_customer);

            if (mysqli_stmt_num_rows($stmt_check_customer) === 0) {
                mysqli_stmt_close($stmt_check_customer);
                throw new Exception("No customer exists with id: $customer_id");
            }

            mysqli_stmt_close($stmt_check_customer);
        } else {
            throw new Exception("Database error: " . mysqli_error($conn));
        }

        // 9. Retrieve Flat Details
        $query_get_flat = "SELECT `id`, `status` FROM `flat` WHERE `id` = ?";
        if ($stmt_get_flat = mysqli_prepare($conn, $query_get_flat)) {
            mysqli_stmt_bind_param($stmt_get_flat, 'i', $flat_id);
            mysqli_stmt_execute($stmt_get_flat);
            mysqli_stmt_store_result($stmt_get_flat);

            if (mysqli_stmt_num_rows($stmt_get_flat) === 0) {
                mysqli_stmt_close($stmt_get_flat);
                throw new Exception("No flat exists with id: $flat_id");
            }
            mysqli_stmt_bind_result($stmt_get_flat, $flat_id_db, $flat_status);
            mysqli_stmt_fetch($stmt_get_flat);
            mysqli_stmt_close($stmt_get_flat);
        } else {
            throw new Exception("Database error: " . mysqli_error($conn));
        }

        // 10. Check Flat Availability
        if (strtolower($flat_status) === 'booked') {
            throw new Exception("Flat with id $flat_id is already booked");
        }

        // 11. Update Flat Status to 'Booked'
        $query_update_flat = "UPDATE `flat` SET `status` = 'Booked', `sold_to_customer_id` = ? WHERE `id` = ?";
        if ($stmt_update_flat = mysqli_prepare($conn, $query_update_flat)) {
            mysqli_stmt_bind_param($stmt_update_flat, 'ii', $customer_id, $flat_id);
            if (!mysqli_stmt_execute($stmt_update_flat)) {
                throw new Exception("Failed to update flat status: " . mysqli_stmt_error($stmt_update_flat));
            }
            mysqli_stmt_close($stmt_update_flat);
        } else {
            throw new Exception("Database error: " . mysqli_error($conn));
        }

        // 12. Update Customer Details
        $query_update_customer = "UPDATE `customer` 
                                   SET 
                                       `payment_status` = 'Pending',
                                       `booking_status` = 'Completed',
                                       `next_payment_date` = ?,
                                       `total_amount` = 0,
                                       `pending_amount` = ?,
                                       `remark` = ?,
                                       `isSignaturerequired` = ?
                                   WHERE `id` = ?";
        if ($stmt_update_customer = mysqli_prepare($conn, $query_update_customer)) {
            mysqli_stmt_bind_param($stmt_update_customer, 'sdsii', $next_payment_date, $total_pending_amount, $remark, $is_signature_required, $customer_id);
            if (!mysqli_stmt_execute($stmt_update_customer)) {
                throw new Exception("Failed to update customer details: " . mysqli_stmt_error($stmt_update_customer));
            }
            mysqli_stmt_close($stmt_update_customer);
        } else {
            throw new Exception("Database error: " . mysqli_error($conn));
        }

        // 13. Commit the Transaction
        if (!mysqli_commit($conn)) {
            throw new Exception("Failed to commit transaction: " . mysqli_error($conn));
        }

        // 14. Send Success Response
        send_response(200, 'Flat booked successfully', [
            'customer_id' => $customer_id,
            'flat_id' => $flat_id,
            'remark' => $remark,
            'total_pending_amount' => $total_pending_amount,
            'next_payment_date' => $next_payment_date,
            'isSignaturerequired' => $is_signature_required
        ]);

    } catch (Exception $e) {
        // 15. Rollback Transaction on Error
        mysqli_rollback($conn);
        error_log($e->getMessage());
        send_response(400, 'Booking Failed', ['error' => $e->getMessage()]);
    }

} else {
    // 16. Method Not Allowed
    send_response(405, 'Method Not Allowed', ['error' => 'Only POST requests are allowed']);
}
?>
