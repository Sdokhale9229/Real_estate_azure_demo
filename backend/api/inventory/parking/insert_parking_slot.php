<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';

// Ensure the request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Invalid request method"]);
    exit;
}

// Get JSON Input
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['parking_name']) || empty($data['parking_name']) || 
    !isset($data['total_parking']) || empty($data['total_parking']) || 
    !isset($data['wing_id']) || empty($data['wing_id']) || 
    !isset($data['property_id']) || empty($data['property_id'])) {
    echo json_encode(apiResponse(400, "Missing required fields"));
    exit;
}

$parking_name = $conn->real_escape_string($data['parking_name']);
$total_parking = (int) $data['total_parking'];
$wing_id = $conn->real_escape_string($data['wing_id']);
$property_id = $conn->real_escape_string($data['property_id']);

// Insert multiple parking slots
$success_count = 0;
for ($i = 1; $i <= $total_parking; $i++) {
    $slot_number = "$parking_name - $i";
    $sql = "INSERT INTO parking_slot (parking_name_id,parking_name, wing_id, property_id, status,slots_count) VALUES ('$slot_number','$parking_name', '$wing_id', '$property_id', 'Available','$i')";
    if ($conn->query($sql) === TRUE) {
        $success_count++;
    }
}

if ($success_count === $total_parking) {
  ///  echo json_encode(["status" => "success", "message" => "All parking slots added successfully"]);
    echo json_encode(apiResponse(200, "All parking slots added successfully."));
} else {
    echo json_encode(["status" => "error", "message" => "Some parking slots failed to insert"]);
}

$conn->close();
?>
