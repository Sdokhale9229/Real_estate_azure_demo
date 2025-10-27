<?php
// add_scheme.php

// Enable error reporting for development (disable in production)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Handle Preflight OPTIONS Request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("Access-Control-Max-Age: 86400"); // Cache for 1 day
    exit(0);
}

// Include necessary files
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Ensure this file sets up $conn correctly

$response = [
    "status" => "",
    "message" => "",
    "data" => []
];

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    $response["status"] = "error";
    $response["message"] = "Invalid request method. Only POST is allowed.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Decode JSON input
$input = json_decode(file_get_contents("php://input"), true);

if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    $response["status"] = "error";
    $response["message"] = "Invalid JSON provided.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Validate inputs
$title = isset($input['title']) ? trim($input['title']) : '';
$cost_type = isset($input['cost_type']) ? trim($input['cost_type']) : '';
$percent = isset($input['percent']) ? $input['percent'] : null;
$payment_scheme_type = isset($input['payment_scheme_type']) ? trim($input['payment_scheme_type']) : '';
$property_id = isset($input['property_id']) ? intval($input['property_id']) : 0;

$errors = [];

if ($title === '') {
    $errors[] = "Title is required.";
}
if ($cost_type === '') {
    $errors[] = "Cost type is required.";
}
if (!is_numeric($percent) || $percent < 0 || $percent > 100) {
    $errors[] = "Percent must be a number between 0 and 100.";
}
if ($payment_scheme_type === '') {
    $errors[] = "Payment scheme type is required.";
}
if ($property_id <= 0) {
    $errors[] = "A valid property_id is required.";
}

if (count($errors) > 0) {
    http_response_code(400);
    $response["status"] = "error";
    $response["message"] = "Validation errors.";
    $response["data"] = $errors;
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

try {
    if ($conn->connect_error) {
        throw new Exception("Database connection failed: " . $conn->connect_error, 500);
    }

    // Validate property_id exists
    $propertyCheckQuery = "SELECT id FROM property WHERE id = ? LIMIT 1";
    $stmtProperty = $conn->prepare($propertyCheckQuery);
    if (!$stmtProperty) {
        throw new Exception("Failed to prepare property check statement: " . $conn->error, 500);
    }
    $stmtProperty->bind_param("i", $property_id);
    $stmtProperty->execute();
    $resultProperty = $stmtProperty->get_result();

    if ($resultProperty->num_rows === 0) {
        throw new Exception("Invalid property_id: Property does not exist.", 400);
    }
    $stmtProperty->close();

    // Insert into payment_plan table
    $insertQuery = "INSERT INTO payment_plan (title, cost_type, percent, payment_scheme_type, property_id, status) VALUES (?, ?, ?, ?, ?, 'Active')";
    $stmtInsert = $conn->prepare($insertQuery);
    if (!$stmtInsert) {
        throw new Exception("Failed to prepare insertion statement: " . $conn->error, 500);
    }
    $stmtInsert->bind_param("ssdsi", $title, $cost_type, $percent, $payment_scheme_type, $property_id);
    if (!$stmtInsert->execute()) {
        throw new Exception("Failed to execute insertion: " . $stmtInsert->error, 500);
    }
    $scheme_id = $stmtInsert->insert_id;
    $stmtInsert->close();

    // Success response
    http_response_code(201);
    $response["status"] = "success";
    $response["message"] = "Payment scheme created successfully.";
    $response["data"] = [
        "scheme_id" => (int)$scheme_id,
        "title" => $title,
        "cost_type" => $cost_type,
        "percent" => floatval($percent),
        "payment_scheme_type" => $payment_scheme_type,
        "property_id" => $property_id,
        "status" => "Active"
    ];
    echo json_encode($response, JSON_PRETTY_PRINT);

} catch (Exception $e) {
    $statusCode = ($e->getCode() >= 400 && $e->getCode() < 600) ? $e->getCode() : 500;
    http_response_code($statusCode);

    $errorResponse = [
        "status" => "error",
        "message" => ($statusCode === 500) ? "An internal server error occurred." : $e->getMessage(),
        "data" => []
    ];

    error_log($e->getMessage());

    echo json_encode($errorResponse, JSON_PRETTY_PRINT);
}

$conn->close();
?>
