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
    !isset($data['reason']) || empty($data['reason']) || 
    // !isset($data['property_id']) || empty($data['property_id']) || 
    // !isset($data['wing_id']) || empty($data['wing_id']) || 
    !isset($data['parking_master_id']) || empty($data['parking_master_id'])) {
    echo json_encode(apiResponse(400, "Missing required fields"));
    exit;
}

$parking_id = $conn->real_escape_string($data['parking_id']);
// $flat_id = $conn->real_escape_string($data['flat_id']);
// $property_id = $conn->real_escape_string($data['property_id']);
$reason = $conn->real_escape_string($data['reason']);
$parking_mid = $conn->real_escape_string($data['parking_master_id']);

// Update parking_master to set status as 'Cancelled'
$sql_update_master = "UPDATE parking_master 
                      SET status = 'Cancelled',reason='$reason'
                      WHERE parking_mid = '$parking_mid'";

if ($conn->query($sql_update_master) === TRUE) {
    if ($conn->affected_rows > 0) {
        // Update parking_slot to set status as 'Available'
        $sql_update_slot = "UPDATE parking_slot 
                            SET status = 'Available'
                            WHERE parking_id = '$parking_id'";
        
        $conn->query($sql_update_slot);

        echo json_encode(apiResponse(200, "Parking booking cancelled successfully"));
    } else {
        echo json_encode(apiResponse(404, "No matching record found to cancel"));
    }
} else {
    echo json_encode(apiResponse(500, "Failed to cancel parking booking"));
}

$conn->close();
?>
