<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Read and decode JSON input
    $raw_input = file_get_contents("php://input");

    // Debug: Check what is received
    if (empty($raw_input)) {
        echo json_encode(apiResponse(400, 'No input received'));
        exit;
    }

    // Decode JSON
    $input_data = json_decode($raw_input, true);

    // Debug: Check JSON validity
    if (json_last_error() !== JSON_ERROR_NONE) {
        echo json_encode(apiResponse(400, 'Invalid JSON format', ['error' => json_last_error_msg()]));
        exit;
    }

    // Extract payment scheme ID (mandatory)
    $payment_scheme_id = $input_data['payment_scheme_id'] ?? null;
    if (!$payment_scheme_id) {
        echo json_encode(apiResponse(400, 'Missing required payment_scheme_id field'));
        exit;
    }

    // **Check if payment_scheme_id exists in scheme table**
    $query_check_scheme = "SELECT id FROM payment_plan WHERE id = ?";
    $stmt_check_scheme = mysqli_prepare($conn, $query_check_scheme);
    mysqli_stmt_bind_param($stmt_check_scheme, "i", $payment_scheme_id);
    mysqli_stmt_execute($stmt_check_scheme);
    mysqli_stmt_store_result($stmt_check_scheme);

    if (mysqli_stmt_num_rows($stmt_check_scheme) === 0) {
        echo json_encode(apiResponse(400, 'Invalid payment_scheme_id, no matching record in scheme table'));
        exit;
    }

    mysqli_stmt_close($stmt_check_scheme);

    // Allowed fields for update
    $fields = [];
    $params = [];
    $types = '';

    if (!empty($input_data['title'])) {
        $fields[] = "title = ?";
        $params[] = $input_data['title'];
        $types .= 's';
    }
    if (!empty($input_data['cost_type'])) {
        $fields[] = "cost_type = ?";
        $params[] = $input_data['cost_type'];
        $types .= 's';
    }
    if (isset($input_data['percent'])) {
        $fields[] = "percent = ?";
        $params[] = (float) $input_data['percent'];
        $types .= 'd';
    }

    // Check if there are fields to update
    if (empty($fields)) {
        echo json_encode(apiResponse(400, 'No fields to update'));
        exit;
    }

    // Construct the query dynamically
    $query_update_payment_plan = "UPDATE payment_plan SET " . implode(", ", $fields) . " WHERE id = ?";
    $params[] = $payment_scheme_id;
    $types .= 'i';

    $stmt_update_payment_plan = mysqli_prepare($conn, $query_update_payment_plan);
    if (!$stmt_update_payment_plan) {
        echo json_encode(apiResponse(500, 'Failed to prepare query', ['error' => mysqli_error($conn)]));
        exit;
    }

    // Bind parameters dynamically
    mysqli_stmt_bind_param($stmt_update_payment_plan, $types, ...$params);

    if (!mysqli_stmt_execute($stmt_update_payment_plan)) {
        echo json_encode(apiResponse(500, 'Failed to execute query', ['error' => mysqli_stmt_error($stmt_update_payment_plan)]));
        exit;
    }

    mysqli_stmt_close($stmt_update_payment_plan);

    // Success response
    echo json_encode(apiResponse(200, 'Payment scheme updated successfully'));
    exit;

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;

} else {
    http_response_code(405);
    echo json_encode(apiResponse(405, 'Method Not Allowed'));
    exit;
}
