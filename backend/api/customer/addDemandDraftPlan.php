<?php
// addDemandDraftPlan.php

// -----------------------------------------------------
// 1. Enable Error Reporting (For Development Only)
// -----------------------------------------------------
// Disable in production environments
// ini_set('display_errors', 1);
// error_reporting(E_ALL);

// -----------------------------------------------------
// 2. Set Headers for CORS and Content-Type
// -----------------------------------------------------
header("Access-Control-Allow-Origin: *"); // Allow all origins. Replace '*' with a specific origin in production
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With"); // Add any other headers you expect
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// -----------------------------------------------------
// 3. Handle OPTIONS Request (CORS Preflight)
// -----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Return only the headers and exit
    http_response_code(204); // No Content
    exit;
}

// -----------------------------------------------------
// 4. Include Database Connection and Utility Functions
// -----------------------------------------------------
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Assumes this file initializes a $conn variable for MySQLi
include("../components/utils.php"); // Any utility functions you might need

// -----------------------------------------------------
// 5. Check Database Connection
// -----------------------------------------------------
if (!$conn) {
    send_response(500, 'Database Connection Failed', ['error' => mysqli_connect_error()]);
}

// -----------------------------------------------------
// 6. Helper Function to Send JSON Responses with CORS Headers
// -----------------------------------------------------
function send_response($status_code, $message, $data = null) {
    // Ensure headers are sent before any output
    if (!headers_sent()) {
        header("Access-Control-Allow-Origin: *"); // Repeat headers in case of errors
        header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
        header("Access-Control-Allow-Methods: POST, OPTIONS");
        header("Content-Type: application/json; charset=UTF-8");
        http_response_code($status_code);
    }
    
    $response = ['status' => $status_code, 'message' => $message];
    if (!is_null($data)) {
        $response['data'] = $data;
    }
    echo json_encode($response);
    exit;
}

// -----------------------------------------------------
// 7. Proceed if the Request Method is POST
// -----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // -----------------------------------------------------
    // 8. Read and Decode Incoming JSON Data
    // -----------------------------------------------------
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);

    // Check if JSON is valid
    if (json_last_error() !== JSON_ERROR_NONE) {
        send_response(400, 'Invalid JSON format', ['error' => 'Malformed JSON']);
    }

    // -----------------------------------------------------
    // 9. Validate Required Fields
    // -----------------------------------------------------
    if (!isset($data['id']) || !is_int($data['id'])) {
        send_response(400, 'Invalid input', ['error' => "Missing or invalid 'id' field"]);
    }

    if (!isset($data['slabs']) || !is_array($data['slabs']) || empty($data['slabs'])) {
        send_response(400, 'Invalid input', ['error' => "Missing or invalid 'slabs' field"]);
    }

    $customer_id = $data['id'];
    $slabs = $data['slabs'];

    // -----------------------------------------------------
    // 10. Check if Customer Exists
    // -----------------------------------------------------
    $query_check_customer = "SELECT `id` FROM `customer` WHERE `id` = ?";
    if ($stmt_check = mysqli_prepare($conn, $query_check_customer)) {
        mysqli_stmt_bind_param($stmt_check, 'i', $customer_id);
        mysqli_stmt_execute($stmt_check);
        mysqli_stmt_store_result($stmt_check);

        if (mysqli_stmt_num_rows($stmt_check) === 0) {
            mysqli_stmt_close($stmt_check);
            send_response(404, 'Customer Not Found', ['error' => "No customer exists with id: $customer_id"]);
        }

        mysqli_stmt_close($stmt_check);
    } else {
        send_response(500, 'Database Error', ['error' => mysqli_error($conn)]);
    }

    // -----------------------------------------------------
    // 11. Begin Transaction
    // -----------------------------------------------------
    mysqli_begin_transaction($conn);

    try {
        // -----------------------------------------------------
        // 12. Prepare the INSERT Statement
        // -----------------------------------------------------
        $insertSQL = "INSERT INTO `customer_booking_demand_draft_plan` (
                        `customer_id`,
                        `title`,
                        `amount`,
                        `gst_amount`,
                        `total_amount`,
                        `type`,
                        `estimated_date`,
                        `status`,
                        `order`,
                        `created_at`,
                        `updated_at`
                      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending', ?, NOW(), NOW())";

        if (!($stmt_insert = mysqli_prepare($conn, $insertSQL))) {
            throw new Exception("Failed to prepare insert statement: " . mysqli_error($conn));
        }

        $inserted_ids = [];

        // -----------------------------------------------------
        // 13. Loop Through Each Slab and Insert
        // -----------------------------------------------------
        foreach ($slabs as $index => $slab) {
            // Validate each slab's required fields, excluding gstAmount which is optional
            $required_fields = ['title', 'amount', 'totalAmount', 'type', 'estimatedDate'];
            foreach ($required_fields as $field) {
                if (!isset($slab[$field])) {
                    throw new Exception("Missing field '$field' in slab index " . $index);
                }
            }

            // Extract and sanitize fields, with gstAmount defaulting to 0 if missing
            $title = htmlspecialchars(strip_tags($slab['title']));
            $amount = floatval($slab['amount']);
            $gst_amount = isset($slab['gstAmount']) ? floatval($slab['gstAmount']) : 0;
            $total_amount = floatval($slab['totalAmount']);
            $type = htmlspecialchars(strip_tags($slab['type']));
            $estimated_date = $slab['estimatedDate']; // Assuming format 'YYYY-MM-DD'
            $order = $index + 1; // Order starts at 1

            // Validate estimated_date format (basic check)
            if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $estimated_date)) {
                throw new Exception("Invalid date format for 'estimatedDate' in slab index " . $index . ". Expected 'YYYY-MM-DD'.");
            }

            // Bind parameters
            mysqli_stmt_bind_param($stmt_insert, 'isdddssi', $customer_id, $title, $amount, $gst_amount, $total_amount, $type, $estimated_date, $order);

            // Execute the statement
            if (!mysqli_stmt_execute($stmt_insert)) {
                throw new Exception("Failed to insert slab at index $index: " . mysqli_stmt_error($stmt_insert));
            }

            // Capture the inserted ID
            $inserted_ids[] = mysqli_insert_id($conn);
        }

        // Close the statement
        mysqli_stmt_close($stmt_insert);

        // -----------------------------------------------------
        // 14. Commit the Transaction
        // -----------------------------------------------------
        if (!mysqli_commit($conn)) {
            throw new Exception("Failed to commit transaction: " . mysqli_error($conn));
        }

        // -----------------------------------------------------
        // 15. Send Success Response
        // -----------------------------------------------------
        send_response(201, 'Demand Draft Plans inserted successfully.', ['inserted_ids' => $inserted_ids]);

    } catch (Exception $e) {
        // -----------------------------------------------------
        // 16. Rollback Transaction on Error
        // -----------------------------------------------------
        mysqli_rollback($conn);

        // Log the error server-side for debugging
        error_log($e->getMessage());

        // Send Error Response
        send_response(400, 'Failed to insert Demand Draft Plans', ['error' => $e->getMessage()]);
    }

} else {
    // -----------------------------------------------------
    // 17. Method Not Allowed
    // -----------------------------------------------------
    send_response(405, 'Method Not Allowed', ['error' => 'Only POST requests are allowed']);
}
?>
