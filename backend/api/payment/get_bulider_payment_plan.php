<?php
// Enable error reporting for debugging (Disable in production)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json");

// Handle Preflight OPTIONS Request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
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

// Check the request method
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Retrieve and sanitize the property_id from query parameters
    $property_id = isset($_GET['property_id']) ? intval($_GET['property_id']) : 0;

    if ($property_id <= 0) {
        // Invalid or missing property_id
        http_response_code(400);
        $response["status"] = "error";
        $response["message"] = "Valid property_id is required.";
        echo json_encode($response, JSON_PRETTY_PRINT);
        exit;
    }

    // Prepare the SQL query to fetch active payment plans for the given property_id
    $sqlPlans = "SELECT * FROM payment_plan WHERE status = 'Active' AND property_id = ?";

    // Initialize prepared statement
    if ($stmtPlans = $conn->prepare($sqlPlans)) {
        // Bind the property_id parameter
        $stmtPlans->bind_param("i", $property_id);

        // Execute the statement
        if ($stmtPlans->execute()) {
            // Fetch the result
            $resultPlans = $stmtPlans->get_result();

            if ($resultPlans->num_rows > 0) {
                $paymentPlans = [];

                while ($row = $resultPlans->fetch_assoc()) {
                    $paymentPlanId = $row['id'];

                    // Initialize payment plan with empty slabs
                    $paymentPlans[$paymentPlanId] = [
                        "id" => $paymentPlanId,
                        "plan_name" => $row['plan_name'], 
                        "payment_scheme_type" => $row['payment_scheme_type'],
                        "slabs" => []
                    ];
                        
                    // Prepare SQL to fetch slabs for the current payment plan
                    $sqlSlabs = "SELECT * FROM payment_slabwise WHERE mainplan_id = ?";
                    
                    if ($stmtSlabs = $conn->prepare($sqlSlabs)) {
                        // Bind the mainplan_id parameter
                        $stmtSlabs->bind_param("i", $paymentPlanId);

                        // Execute the statement
                        if ($stmtSlabs->execute()) {
                            // Fetch slabs result
                            $resultSlabs = $stmtSlabs->get_result();

                            if ($resultSlabs->num_rows > 0) {
                                while ($slabRow = $resultSlabs->fetch_assoc()) {
                                    $paymentPlans[$paymentPlanId]["slabs"][] = [
                                        "pay_slab_id" => $slabRow['pay_slab_id'],
                                        "plan_title" => $slabRow['plan_title'],
                                        "percentage" => $slabRow['percent'],
                                        "cost_type" => $slabRow['cost_type']
                                    ];
                                }
                            }
                        } else {
                            // Error executing slabs query
                            http_response_code(500);
                            $response["status"] = "error";
                            $response["message"] = "Failed to execute slabs query: " . $stmtSlabs->error;
                            echo json_encode($response, JSON_PRETTY_PRINT);
                            $stmtSlabs->close();
                            $stmtPlans->close();
                            $conn->close();
                            exit;
                        }
                        $stmtSlabs->close();
                    } else {
                        // Error preparing slabs statement
                        http_response_code(500);
                        $response["status"] = "error";
                        $response["message"] = "Failed to prepare slabs statement: " . $conn->error;
                        echo json_encode($response, JSON_PRETTY_PRINT);
                        $stmtPlans->close();
                        $conn->close();
                        exit;
                    }
                }

                // Successful retrieval
                $response["status"] = "success";
                $response["message"] = "Payment plans fetched successfully.";
                $response["data"] = array_values($paymentPlans);
                echo json_encode($response, JSON_PRETTY_PRINT);
            } else {
                // No payment plans found for the given property_id
                $response["status"] = "success";
                $response["message"] = "No active payment plans found for the provided property_id.";
                $response["data"] = [];
                echo json_encode($response, JSON_PRETTY_PRINT);
            }
        } else {
            // Error executing plans query
            http_response_code(500);
            $response["status"] = "error";
            $response["message"] = "Failed to execute payment plans query: " . $stmtPlans->error;
            echo json_encode($response, JSON_PRETTY_PRINT);
        }

        $stmtPlans->close();
    } else {
        // Error preparing plans statement
        http_response_code(500);
        $response["status"] = "error";
        $response["message"] = "Failed to prepare payment plans statement: " . $conn->error;
        echo json_encode($response, JSON_PRETTY_PRINT);
    }
} else {
    // Invalid request method
    http_response_code(405); // Method Not Allowed
    $response["status"] = "error";
    $response["message"] = "Invalid request method. Only GET is allowed.";
    echo json_encode($response, JSON_PRETTY_PRINT);
}

$conn->close();
?>