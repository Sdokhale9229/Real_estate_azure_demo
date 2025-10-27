<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Query for fetching payment details
    $query_payments = "
        SELECT
            id as payment_scheme_id,
            title as scheme_name,
            percent,
            cost_type
        FROM `payment_plan`

        ORDER BY `id` DESC

    ";

    $stmt_payments = mysqli_prepare($conn, $query_payments);
    if (!$stmt_payments) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to prepare payment query', ['error' => mysqli_error($conn)]));
        exit;
    }

    $result_payments = mysqli_stmt_execute($stmt_payments);
    if (!$result_payments) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to execute payment query', ['error' => mysqli_stmt_error($stmt_payments)]));
        exit;
    }

    $result_set_payments = mysqli_stmt_get_result($stmt_payments);
    $payments = [];
    while ($row_payment = mysqli_fetch_assoc($result_set_payments)) {
        $payments[] = $row_payment;
    }

    mysqli_stmt_close($stmt_payments);

    // Sending the JSON response
    echo json_encode(apiResponse(200, 'Success', ['payments' => $payments]));

    mysqli_close($conn);
}
