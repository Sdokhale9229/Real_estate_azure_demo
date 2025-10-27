<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

include '../../db_no_redirect.php';
include '../../components/utils.php';

// Ensure the request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Invalid request method"]);
    exit;
}

// Get JSON Input
$data = json_decode(file_get_contents("php://input"), true);

// Validate required parameters
if (!isset($data['parking_id']) || empty($data['parking_id']) || 
    !isset($data['flat_no']) || empty($data['flat_no']) || 
    !isset($data['property_id']) || empty($data['property_id']) || 
    !isset($data['wing_id']) || empty($data['wing_id'])) {
    echo json_encode(apiResponse(400, "Missing required fields"));
    exit;
}

$parking_id = $conn->real_escape_string($data['parking_id']);
$parking_code =$conn->real_escape_string($data['parking_code']);
$flat_no = $conn->real_escape_string($data['flat_no']);
$property_id = $conn->real_escape_string($data['property_id']);
$wing_id = $conn->real_escape_string($data['wing_id']);
$customer_id = isset($data['customer_id']) ? $conn->real_escape_string($data['customer_id']) : 'NULL';
$flat_id = isset($data['flat_id']) ? $conn->real_escape_string($data['flat_id']) : 'NULL';


// Insert into parking_master
$sql_insert = "INSERT INTO parking_master (parking_id, parking_code, status, flat_no, property_id, wing_id, customer_id, flat_id) 
               VALUES ('$parking_id', '$parking_code', 'Booked', '$flat_no', '$property_id', '$wing_id', $customer_id, $flat_id)";

if ($conn->query($sql_insert) === TRUE) {
    // Update status in parking_slot
    $sql_update = "UPDATE parking_slot SET status = 'Booked' WHERE parking_id = '$parking_id'";

    $conn->query($sql_update);
    
    echo json_encode(apiResponse(200, "Parking slot booked successfully", ["parking_code" => $parking_code]));
} else {
    echo json_encode(apiResponse(500, "Failed to book parking slot"));
}

$conn->close();
?>
