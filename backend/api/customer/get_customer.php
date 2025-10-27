<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Query for fetching customer details
    $query_customers = "
        SELECT
            id,
            name,
            email,
            contact,
            property_name,
           
            wing_id,
            
            payment_status,
            token_amount,
            total_amount,
            pending_amount,
            fund_source,
            booking_date,
            handover_date,
            parking,
            next_payment_date
        FROM customer
        
        ORDER BY id DESC

    ";

    $stmt_customers = mysqli_prepare($conn, $query_customers);
    if (!$stmt_customers) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to prepare customer query', ['error' => mysqli_error($conn)]));
        exit;
    }

    $result_customers = mysqli_stmt_execute($stmt_customers);
    if (!$result_customers) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to execute customer query', ['error' => mysqli_stmt_error($stmt_customers)]));
        exit;
    }

    $result_set_customers = mysqli_stmt_get_result($stmt_customers);
    $customers = [];
    while ($row_customer = mysqli_fetch_assoc($result_set_customers)) {
        $customers[] = $row_customer;
    }

    mysqli_stmt_close($stmt_customers);

    // Sending the JSON response
    echo json_encode(apiResponse(200, 'Success', ['customers' => $customers]));

    mysqli_close($conn);
}