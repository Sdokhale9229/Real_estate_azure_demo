<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Read JSON input
    $data = json_decode(file_get_contents('php://input'), true);

    $property_id = $data['property_id'] ?? 0;
    $wing_id = $data['wing_id'] ?? 0;
    $flat_id = $data['flat_id'] ?? 0;

    // Validate inputs
    if (!$property_id || !$wing_id || !$flat_id) {
        echo json_encode(apiResponse(400, 'Property ID, Wing ID, and Flat ID are required'));
        exit;
    }

    // Fetch Flat Details
    $query_flat = "SELECT * FROM flat WHERE id = {$flat_id}";
    
    $flat_details = query_call_single_row($conn, $query_flat);

    if (!$flat_details) {
        
        echo json_encode(apiResponse(404, 'Flat not found'));
        exit;
    }

    // Fetch Customer Details
    $query_customer = "SELECT * FROM customer WHERE property_id = {$property_id} AND wing_id = {$wing_id} AND flat = {$flat_id}";
    
    $customer_details = query_call_all_rows($conn, $query_customer);

    // Fetch Flat Cost Details
    $query_flat_cost = "SELECT * FROM flat_cost WHERE property_id = {$property_id} AND wing_id = {$wing_id} AND flat_id = {$flat_id}";
    $flat_cost_details = query_call_all_rows($conn, $query_flat_cost);

    // Prepare response
    $response = [
        "status" => 200,
        "message" => "Flat details retrieved successfully",
        "data" => [
            "flat_details" => $flat_details,
            "customer_details" => $customer_details,
            "flat_cost_details" => $flat_cost_details
        ]
    ];

    echo json_encode($response);
    mysqli_close($conn);
}

// Handle OPTIONS requests
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}
?>
