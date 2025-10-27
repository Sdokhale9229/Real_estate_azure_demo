<?php
// edit_payment_plan.php

// Start output buffering to prevent headers from being sent prematurely
ob_start();

// **Development Settings:** Enable error reporting for debugging purposes.
// **Disable** these settings in a production environment.
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: PUT,POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Handle Preflight OPTIONS Request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Respond with the CORS headers and exit
      header("Access-Control-Max-Age: 86400"); // Cache for 1 day
    exit(0);
}

// **Include necessary files**
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Ensure this file sets up $conn correctly
include("../components/utils.php"); // Ensure utility functions are correctly defined

// Initialize response structure
$response = [
    "status" => "",
    "message" => "",
    "data" => []
];

// Only allow PUT and POST requests to edit payment plans
$allowed_methods = ['PUT', 'POST'];
if (!in_array($_SERVER['REQUEST_METHOD'], $allowed_methods)) {
    http_response_code(405); // Method Not Allowed
    $response["status"] = "error";
    $response["message"] = "Invalid request method. Only PUT and POST are allowed.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Retrieve and decode the raw POST/PUT data
$input = json_decode(file_get_contents("php://input"), true);

// Validate JSON decoding
if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400); // Bad Request
    $response["status"] = "error";
    $response["message"] = "Invalid JSON provided.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Extract and validate plan_id
$plan_id = isset($input['plan_id']) ? intval($input['plan_id']) : 0;
if ($plan_id <= 0) {
    http_response_code(400); // Bad Request
    $response["status"] = "error";
    $response["message"] = "A valid plan_id is required.";
    echo json_encode($response, JSON_PRETTY_PRINT);
    exit;
}

// Extract and validate property_id (if allowed to change)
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

    // Start Transaction
    $conn->begin_transaction();

    // Validate that the plan_id exists in the payment_plan table
    $planCheckQuery = "SELECT property_id FROM payment_plan WHERE id = ? LIMIT 1";
    $stmtPlanCheck = $conn->prepare($planCheckQuery);
    if (!$stmtPlanCheck) {
        throw new Exception("Failed to prepare plan check statement: " . $conn->error, 500);
    }
    $stmtPlanCheck->bind_param("i", $plan_id);
    $stmtPlanCheck->execute();
    $resultPlanCheck = $stmtPlanCheck->get_result();

    if ($resultPlanCheck->num_rows === 0) {
        throw new Exception("Invalid plan_id: Payment plan does not exist.", 400);
    }

    // Fetch existing property_id for the plan
    $existingPlan = $resultPlanCheck->fetch_assoc();
    $existing_property_id = intval($existingPlan['property_id']);
    $stmtPlanCheck->close();

    // If property_id is being changed, validate the new property_id
    if ($property_id !== $existing_property_id) {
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
    }

    // Check if the new planName already exists for the given property_id, excluding the current plan
    $checkQuery = "SELECT id FROM payment_plan WHERE plan_name = ? AND property_id = ? AND id != ? LIMIT 1";
    $stmtCheck = $conn->prepare($checkQuery);
    if (!$stmtCheck) {
        throw new Exception("Failed to prepare plan name check statement: " . $conn->error, 500);
    }
    $stmtCheck->bind_param("sii", $planName, $property_id, $plan_id);
    $stmtCheck->execute();
    $resultCheck = $stmtCheck->get_result();

    if ($resultCheck->num_rows > 0) {
        throw new Exception("Plan Name already exists for this property. Please choose a different name.", 409);
    }
    $stmtCheck->close();

    // Update the payment_plan table
    $updatePlanQuery = "UPDATE payment_plan SET plan_name = ?, property_id = ? WHERE id = ?";
    $stmtUpdatePlan = $conn->prepare($updatePlanQuery);
    if (!$stmtUpdatePlan) {
        throw new Exception("Failed to prepare payment plan update statement: " . $conn->error, 500);
    }
    $stmtUpdatePlan->bind_param("sii", $planName, $property_id, $plan_id);
    if (!$stmtUpdatePlan->execute()) {
        throw new Exception("Failed to execute payment plan update: " . $stmtUpdatePlan->error, 500);
    }
    $stmtUpdatePlan->close();

    // **Slab Handling: Update existing slabs, add new ones, and delete removed slabs**

    // Step 1: Retrieve existing slabs associated with the plan
    $existingSlabsQuery = "SELECT pay_slab_id FROM payment_slabwise WHERE mainplan_id = ?";
    $stmtExistingSlabs = $conn->prepare($existingSlabsQuery);
    if (!$stmtExistingSlabs) {
        throw new Exception("Failed to prepare existing slabs retrieval statement: " . $conn->error, 500);
    }
    $stmtExistingSlabs->bind_param("i", $plan_id);
    $stmtExistingSlabs->execute();
    $resultExistingSlabs = $stmtExistingSlabs->get_result();

    $existingSlabIds = [];
    while ($row = $resultExistingSlabs->fetch_assoc()) {
        $existingSlabIds[] = intval($row['pay_slab_id']);
    }
    $stmtExistingSlabs->close();

    // Step 2: Process incoming slabs to determine updates and insertions
    $incomingSlabIds = [];
    foreach ($slabs as $slab) {
        if (isset($slab['id']) && !empty($slab['id'])) {
            $incomingSlabIds[] = intval($slab['id']);
            // Update existing slab
            $updateSlabQuery = "UPDATE payment_slabwise SET plan_title = ?, percent = ?, cost_type = ?, status = 'Active', plan_name = ? WHERE pay_slab_id = ?";
            $stmtUpdateSlab = $conn->prepare($updateSlabQuery);
            if (!$stmtUpdateSlab) {
                throw new Exception("Failed to prepare slab update statement: " . $conn->error, 500);
            }
            $title = trim($slab['title']);
            $percent = floatval($slab['percent']);
            $costType = trim($slab['costType']);
            $stmtUpdateSlab->bind_param("sdssi", $title, $percent, $costType, $planName, $slab['id']);
            if (!$stmtUpdateSlab->execute()) {
                throw new Exception("Failed to execute slab update: " . $stmtUpdateSlab->error, 500);
            }
            $stmtUpdateSlab->close();
        } else {
            // Insert new slab
            $insertSlabQuery = "INSERT INTO payment_slabwise (mainplan_id, plan_title, percent, cost_type, status, plan_name) VALUES (?, ?, ?, ?, 'Active', ?)";
            $stmtInsertSlab = $conn->prepare($insertSlabQuery);
            if (!$stmtInsertSlab) {
                throw new Exception("Failed to prepare slab insertion statement: " . $conn->error, 500);
            }
            $title = trim($slab['title']);
            $percent = floatval($slab['percent']);
            $costType = trim($slab['costType']);
            $stmtInsertSlab->bind_param("isdss", $plan_id, $title, $percent, $costType, $planName);
            if (!$stmtInsertSlab->execute()) {
                throw new Exception("Failed to execute slab insertion: " . $stmtInsertSlab->error, 500);
            }
            // Optionally, retrieve the inserted slab's ID
            $incomingSlabIds[] = intval($stmtInsertSlab->insert_id);
            $stmtInsertSlab->close();
        }
    }

    // Step 3: Determine which slabs to delete (existing slabs not in incoming slabs)
    $slabsToDelete = array_diff($existingSlabIds, $incomingSlabIds);
    if (count($slabsToDelete) > 0) {
        // Prepare a dynamic DELETE query
        $placeholders = implode(',', array_fill(0, count($slabsToDelete), '?'));
        $types = str_repeat('i', count($slabsToDelete));
        $deleteSlabQuery = "DELETE FROM payment_slabwise WHERE pay_slab_id IN ($placeholders)";
        $stmtDeleteSlabs = $conn->prepare($deleteSlabQuery);
        if (!$stmtDeleteSlabs) {
            throw new Exception("Failed to prepare slabs deletion statement: " . $conn->error, 500);
        }

        // Bind parameters dynamically
        // Since bind_param requires variables to be passed by reference, use a workaround
        $bind_names = [];
        $bind_names[] = $types;
        foreach ($slabsToDelete as $key => $value) {
            $bind_names[] = &$slabsToDelete[$key];
        }

        // Use call_user_func_array to bind parameters
        call_user_func_array([$stmtDeleteSlabs, 'bind_param'], $bind_names);

        if (!$stmtDeleteSlabs->execute()) {
            throw new Exception("Failed to execute slabs deletion: " . $stmtDeleteSlabs->error, 500);
        }
        $stmtDeleteSlabs->close();
    }

    // Commit Transaction
    $conn->commit();

    // Success response
    http_response_code(200); // OK
    $response["status"] = "success";
    $response["message"] = "Payment plan updated successfully.";
    $response["data"] = [
        "plan_id" => (int)$plan_id,
        "property_id" => $property_id,
        "plan_name" => $planName,
        "slabs" => array_map(function ($s) {
            return [
                "id" => isset($s['id']) ? intval($s['id']) : null,
                "title" => $s['title'],
                "percent" => floatval($s['percent']),
                "costType" => $s['costType']
            ];
        }, $slabs)
    ];
    echo json_encode($response, JSON_PRETTY_PRINT);
} catch (Exception $e) {
    // Rollback Transaction
    if ($conn->in_transaction) {
        $conn->rollback();
    }

    // Handle exceptions and send appropriate error responses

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

// Flush the output buffer
ob_end_flush();

// Close the database connection
$conn->close();
?>