<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Ensure JSON data is received
$data = json_decode(file_get_contents('php://input'), true);
if (!$data) {
    http_response_code(400);
    echo json_encode(['status' => 400, 'message' => 'Invalid JSON data received']);
    exit;
}

// Validate database connection
if (!$conn) {
    http_response_code(500);
    echo json_encode(['status' => 500, 'message' => 'Database connection failed', 'error' => mysqli_connect_error()]);
    exit;
}

function insertOrUpdateCustomer($conn, $data) {
    $customer_id = isset($data['customer_id']) ? (int)$data['customer_id'] : null;
    $query = "";
    $types = "";
    $params = [];
    
    if ($customer_id) {
        // Update existing customer
        $query = "UPDATE customer SET payment_scheme_id=?, booking_date=?, parking=?, fund_source=?, 
                  loan_amount=?, loan_provider_name=?, loan_registration_date=?, 
                  loan_application_date=?, loan_registration_no=?, loan_application_no=?, 
                  special_scheme_id=? WHERE customer_id=?";
        $types = 'issssssissii';
        $params = [
            $data['payment_scheme_id'], $data['booking_date'], $data['parking'],
            $data['fund_source'], $data['loan_amount'] ?: null, $data['loan_provider_name'] ?: null,
            $data['loan_registration_date'] ?: null, $data['loan_application_date'] ?: null,
            $data['loan_registration_no'] ?: null, $data['loan_application_no'] ?: null,
            $data['special_scheme_id'], $customer_id
        ];
    } else {
        // Insert new customer
        $query = "INSERT INTO customer (payment_scheme_id, booking_date, parking, fund_source, 
                  loan_amount, loan_provider_name, loan_registration_date, 
                  loan_application_date, loan_registration_no, loan_application_no, special_scheme_id) 
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        $types = 'issssssissi';
        $params = [
            $data['payment_scheme_id'], $data['booking_date'], $data['parking'],
            $data['fund_source'], $data['loan_amount'] ?: null, $data['loan_provider_name'] ?: null,
            $data['loan_registration_date'] ?: null, $data['loan_application_date'] ?: null,
            $data['loan_registration_no'] ?: null, $data['loan_application_no'] ?: null,
            $data['special_scheme_id']
        ];
    }

    mysqli_begin_transaction($conn);
    
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, $types, ...$params);
        if (mysqli_stmt_execute($stmt)) {
            mysqli_commit($conn);
            $new_id = $customer_id ?: mysqli_insert_id($conn);
            echo json_encode([
                'id' => $new_id,
                'paymentScheme' => (int)$data['payment_scheme_id'],
                'specialScheme' => (int)$data['special_scheme_id'],
                'bookingDate' => $data['booking_date'],
                'fundSource' => $data['fund_source'],
                'loanAmount' => $data['loan_amount'] ?: "",
                'loanProvider' => $data['loan_provider_name'] ?: "",
                'registrationDate' => $data['loan_registration_date'] ?: null,
                'applicationDate' => $data['loan_application_date'] ?: null,
                'applicationNumber' => $data['loan_application_no'] ?: "",
                'registrationNumber' => $data['loan_registration_no'] ?: "",
                'parking' => $data['parking'],
                'all_paymentPlan' => fetchPaymentPlans($conn, $new_id)
            ]);
        } else {
            mysqli_rollback($conn);
            http_response_code(500);
            echo json_encode(['status' => 500, 'message' => 'Query execution failed', 'error' => mysqli_stmt_error($stmt)]);
        }
        mysqli_stmt_close($stmt);
    } else {
        mysqli_rollback($conn);
        http_response_code(500);
        echo json_encode(['status' => 500, 'message' => 'Failed to prepare query', 'error' => mysqli_error($conn)]);
    }
}

function fetchPaymentPlans($conn, $customer_id) {
    $query = "SELECT gst_id, type,  amount, percentage, gstApplicable, gstPercentage, gstAmount, 
                     discountPercentage, amountAfterDiscount 
              FROM gst_details WHERE customer_id=?";
    
    $stmt = mysqli_prepare($conn, $query);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    
    $result = mysqli_stmt_get_result($stmt);
    $paymentPlans = [];

    while ($row = mysqli_fetch_assoc($result)) {
        $paymentPlans[] = $row;
    }

    mysqli_stmt_close($stmt);
    return $paymentPlans;
}

// Handle incoming request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($data['customer_id']) && isset($data['payment_scheme_id'])) {
        insertOrUpdateCustomer($conn, $data);
    } else {
        http_response_code(400);
        echo json_encode(['status' => 400, 'message' => 'Invalid request data']);
    }
} else {
    http_response_code(405);
    echo json_encode(['status' => 405, 'message' => 'Method Not Allowed']);
}

exit;