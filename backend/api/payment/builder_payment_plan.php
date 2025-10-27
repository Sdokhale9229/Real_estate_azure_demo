<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
// include '../../db_no_redirect.php';
// include '../../components/utils.php';

// $siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Decode JSON data
    $data = json_decode(file_get_contents('php://input'), true);

    // Check if decoding was successful
    if (!$data) {
        echo json_encode(apiResponse(400, "Invalid JSON data received."));
        exit;
    }

    // Validate required fields
    $requiredFields = ['plan_name', 'property_id'];
    foreach ($requiredFields as $field) {
        if (!isset($data[$field])) {
            echo json_encode(apiResponse(400, "Missing required field: $field"));
            exit;
        }
    }

    // Ensure numeric fields have correct data types
    // if (!is_numeric($data['percent']) || !is_numeric($data['cost_type']) || !is_numeric($data['property_id'])) {
    //     echo json_encode(apiResponse(400, "Invalid data type: 'percent', 'cost_type', and 'property_id' must be numeric."));
    //     exit;
    // }

    // Sanitize input data to prevent SQL injection
    $plan_name = mysqli_real_escape_string($conn, $data['plan_name']);
    // $title = mysqli_real_escape_string($conn, $data['title']);
    // $percent = mysqli_real_escape_string($conn, $data['percent']);
    // $cost_type = mysqli_real_escape_string($conn, $data['cost_type']);
    $property_id = mysqli_real_escape_string($conn, $data['property_id']);
    
    
    
    
  $checkQuery = "SELECT id FROM payment_plan WHERE plan_name = '$plan_name' and status='Active'";
    $checkResult = mysqli_query($conn, $checkQuery);

    if (mysqli_num_rows($checkResult) > 0) {
        echo json_encode(apiResponse(409, "Duplicate plan name found. Please use a unique name."));
        mysqli_close($conn);
        exit;
    }
    
    
    

    // Insert query without bind
    $query = "INSERT INTO payment_plan (plan_name, property_id,data_datetime,status) 
              VALUES ('$plan_name', $property_id,now(),'Active')";

    if (mysqli_query($conn, $query)) {
        echo json_encode(apiResponse(200, "Payment plan added successfully.", $data));
    } else {
        echo json_encode(apiResponse(500, "Failed to add payment plan. Error: " . mysqli_error($conn)));
    }

    // Close connection
    mysqli_close($conn);
}
?>
