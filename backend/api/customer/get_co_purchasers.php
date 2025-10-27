<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

error_reporting(E_ALL);
ini_set('display_errors', 1);

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Handle OPTIONS request for CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Check database connection
if (!$conn) {
    echo json_encode(apiResponse(500, 'Database connection failed', ['error' => mysqli_connect_error()]));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $query = "
        SELECT 
        `customer_id`,
            `salutation`, `name`, `birth_date`, `anniversary_date`, 
            `pan_number`, `gender`, `mobile_number`, `email_id`, 
            `income`, `marital_status`
        FROM `co_purchasers`
    ";

    $stmt = mysqli_prepare($conn, $query);
    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Failed to prepare query', ['error' => mysqli_error($conn)]));
        exit;
    }

    if (!mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(500, 'Query execution failed', ['error' => mysqli_stmt_error($stmt)]));
        exit;
    }

    $result_set = mysqli_stmt_get_result($stmt);
    if (!$result_set) {
        echo json_encode(apiResponse(500, 'Failed to fetch data', ['error' => mysqli_stmt_error($stmt)]));
        exit;
    }

    $co_purchasers = mysqli_fetch_all($result_set, MYSQLI_ASSOC);

    if (empty($co_purchasers)) {
        echo json_encode(apiResponse(404, 'No co-purchasers found', []));
        exit;
    }

    mysqli_stmt_close($stmt);
    mysqli_close($conn);

    echo json_encode(apiResponse(200, 'Success', ['co_purchasers' => $co_purchasers]));
}
