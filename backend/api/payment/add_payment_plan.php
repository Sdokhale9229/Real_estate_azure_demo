<?php
// add_payment_plan.php

// **Development Settings:** Enable error reporting for debugging purposes.
// **Disable** these settings in a production environment.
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
    // Optionally, set CORS cache duration
    header("Access-Control-Max-Age: 86400"); // Cache for 1 day
    exit(0);
}

// Include necessary files
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Ensure this file sets up $conn correctly
include("../components/utils.php"); // Ensure utility functions are correctly defined

// Initialize response structure
$response = [
    "status" => "",
    "message" => "",
    "data" => []
];

// Only allow POST requests to create payment plans
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    $response["status"] = "error";
    $response["message"] = "Invalid request method. Only POST is allowed.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Retrieve and decode the raw POST data
$input = json_decode(file_get_contents("php://input"), true);

// Validate JSON decoding
if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400); // Bad Request
    $response["status"] = "error";
    $response["message"] = "Invalid JSON provided.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Extract and validate property_id
$property_id = isset($input['property_id']) ? intval($input['property_id']) : 0;
if ($property_id <= 0) {
    http_response_code(400); // Bad Request
    $response["status"] = "error";
    $response["message"] = "A valid property_id is required.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Extract and validate planName
$planName = isset($input['planName']) ? trim($input['planName']) : '';
if (empty($planName)) {
    http_response_code(400); // Bad Request
    $response["status"] = "error";
    $response["message"] = "Plan Name is required.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Extract and validate slabs
$slabs = isset($input['slabs']) ? $input['slabs'] : [];
if (!is_array($slabs) || count($slabs) === 0) {
    http_response_code(400); // Bad Request
    $response["status"] = "error";
    $response["message"] = "At least one slab is required.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Initialize an array to hold error messages
$errors = [];

// Iterate through each slab to validate fields
foreach ($slabs as $index => $slab) {
    // Validate title
    if (!isset($slab['title']) || empty(trim($slab['title']))) {
        $errors[] = "Slab " . ($index + 1) . ": Title is required.";
    }

    // Validate percent
    if (!isset($slab['percent']) || $slab['percent'] === '') {
        $errors[] = "Slab " . ($index + 1) . ": Percent is required.";
    } elseif (!is_numeric($slab['percent']) || $slab['percent'] < 0 || $slab['percent'] > 100) {
        $errors[] = "Slab " . ($index + 1) . ": Percent must be a number between 0 and 100.";
    }

    // Validate costType
    if (!isset($slab['costType']) || empty(trim($slab['costType']))) {
        $errors[] = "Slab " . ($index + 1) . ": Cost Type is required.";
    }
}

// If there are validation errors, return them
if (count($errors) > 0) {
    http_response_code(400); // Bad Request
    $response["status"] = "error";
    $response["message"] = "Validation errors.";
    $response["data"] = $errors;
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

try {
    // Check if connection is established
    if ($conn->connect_error) {
        throw new Exception("Database connection failed: " . $conn->connect_error, 500);
    }

    // Validate that the property_id exists in the property table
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

    // Check if planName already exists to maintain uniqueness
    $checkQuery = "SELECT id FROM payment_plan WHERE plan_name = ? AND property_id = ? LIMIT 1";
    $stmtCheck = $conn->prepare($checkQuery);
    if (!$stmtCheck) {
        throw new Exception("Failed to prepare plan name check statement: " . $conn->error, 500);
    }
    $stmtCheck->bind_param("si", $planName, $property_id);
    $stmtCheck->execute();
    $resultCheck = $stmtCheck->get_result();

    if ($resultCheck->num_rows > 0) {
        throw new Exception("Plan Name already exists for this property. Please choose a different name.", 409);
    }
    $stmtCheck->close();

    // Insert into payment_plan table
    $insertPlanQuery = "INSERT INTO payment_plan (plan_name, property_id,status) VALUES (?, ?,'Active')";
    $stmtInsertPlan = $conn->prepare($insertPlanQuery);
    if (!$stmtInsertPlan) {
        throw new Exception("Failed to prepare payment plan insertion statement: " . $conn->error, 500);
    }
    $stmtInsertPlan->bind_param("si", $planName, $property_id);
    if (!$stmtInsertPlan->execute()) {
        throw new Exception("Failed to execute payment plan insertion: " . $stmtInsertPlan->error, 500);
    }
    $plan_id = $stmtInsertPlan->insert_id;
    $stmtInsertPlan->close();

    // **Modified Section:** Prepare insert statement for slabs with `plan_name`
    $slabQuery = "INSERT INTO payment_slabwise (mainplan_id, plan_title, percent, cost_type, status, plan_name) VALUES (?, ?, ?, ?, 'Active', ?)";
    $stmtSlab = $conn->prepare($slabQuery);
    if (!$stmtSlab) {
        throw new Exception("Failed to prepare slab insertion statement: " . $conn->error, 500);
    }

    // Insert each slab
    foreach ($slabs as $slab) {
        $title = trim($slab['title']);
        $percent = floatval($slab['percent']);
        $costType = trim($slab['costType']);

        // **Modified bind_param:** Include `plan_name` as the fifth parameter
        $stmtSlab->bind_param("isdss", $plan_id, $title, $percent, $costType, $planName); // 'i' for integer, 's' for string, 'd' for double
        if (!$stmtSlab->execute()) {
            // Optionally, you can implement rollback logic here by deleting the inserted payment plan
            // since transactions are removed
            throw new Exception("Failed to execute slab insertion: " . $stmtSlab->error, 500);
        }
    }
    $stmtSlab->close();

    // Success response
    http_response_code(201); // Created
    $response["status"] = "success";
    $response["message"] = "Payment plan created successfully.";
    $response["data"] = [
        "plan_id" => (int)$plan_id,
        "property_id" => $property_id,
        "plan_name" => $planName,
        "slabs" => array_map(function ($s) {
            return [
                "title" => $s['title'],
                "percent" => floatval($s['percent']),
                "costType" => $s['costType']
            ];
        }, $slabs)
    ];
    echo json_encode($response, JSON_PRETTY_PRINT);
} catch (Exception $e) {
    // Handle exceptions and send appropriate error responses

    // Attempt to cleanup if a plan was inserted but slabs failed
    if (isset($plan_id) && $plan_id > 0) {
        $deletePlanQuery = "DELETE FROM payment_plan WHERE id = ?";
        $stmtDeletePlan = $conn->prepare($deletePlanQuery);
        if ($stmtDeletePlan) {
            $stmtDeletePlan->bind_param("i", $plan_id);
            $stmtDeletePlan->execute();
            $stmtDeletePlan->close();
        }
    }

    // Determine appropriate HTTP status code
    $statusCode = ($e->getCode() >= 400 && $e->getCode() < 600) ? $e->getCode() : 500;
    http_response_code($statusCode);

    // Prepare error response
    $errorResponse = [
        "status" => "error",
        "message" => ($statusCode === 500) ? "An internal server error occurred." : $e->getMessage(),
        "data" => []
    ];

    // Optionally, log the error internally
    error_log($e->getMessage());

    echo json_encode($errorResponse, JSON_PRETTY_PRINT);
}

// Close the database connection
$conn->close();
?>