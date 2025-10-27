<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json"); // Ensure response is JSON

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Read raw JSON input
    $input_data = json_decode(file_get_contents("php://input"), true);

    // Extract input data with default values
    $title = isset($input_data['title']) ? $input_data['title'] : null; 
    $cost_type = isset($input_data['cost_type']) ? $input_data['cost_type'] : null;
    $percent = isset($input_data['percent']) ? (float) $input_data['percent'] : null;
    $payment_scheme_type = isset($input_data['payment_scheme_type']) ? $input_data['payment_scheme_type'] : 'scheme';

    // Validate required fields
    if ($cost_type === null || $percent === null) {
        echo json_encode(apiResponse(400, 'Missing required fields'));
        exit;
    }

    // Correctly get property_id from input_data
    $property_id = isset($input_data['property_id']) ? intval($input_data['property_id']) : 0;
    if ($property_id <= 0) {
        http_response_code(400); // Bad Request
        $response["status"] = "error";
        $response["message"] = "A valid property_id is required.";
        echo json_encode($response, JSON_PRETTY_PRINT);
        exit;
    }

    // Prepare the insert query
    $query_insert_payment_plan = "INSERT INTO payment_plan (title, cost_type, percent, payment_scheme_type, property_id) 
                                  VALUES (?, ?, ?, ?, ?)";
    $stmt_payment_plan = mysqli_prepare($conn, $query_insert_payment_plan);

    if (!$stmt_payment_plan) {
        echo json_encode(apiResponse(500, 'Failed to prepare query', ['error' => mysqli_error($conn)]));
        exit;
    }

    // Bind parameters
    mysqli_stmt_bind_param($stmt_payment_plan, 'ssdsi', $title, $cost_type, $percent, $payment_scheme_type, $property_id);

    if (!mysqli_stmt_execute($stmt_payment_plan)) {
        echo json_encode(apiResponse(500, 'Failed to execute query', ['error' => mysqli_stmt_error($stmt_payment_plan)]));
        exit;
    }

    $payment_scheme_id = mysqli_insert_id($conn);
    mysqli_stmt_close($stmt_payment_plan);

    // Return success response
    echo json_encode(apiResponse(200, 'Payment plan added successfully', ['payment_scheme_id' => $payment_scheme_id]));
    exit;

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;

} else {
    http_response_code(405);
    echo json_encode(apiResponse(405, 'Method Not Allowed'));
    exit;
}
