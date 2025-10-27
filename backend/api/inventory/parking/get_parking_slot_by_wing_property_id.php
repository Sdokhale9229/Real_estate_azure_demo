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
if (!isset($data['property_id']) || empty($data['property_id']) || 
    !isset($data['wing_id']) || empty($data['wing_id'])) {
    echo json_encode(apiResponse(400, "Missing required fields"));
    exit;
}

$property_id = $conn->real_escape_string($data['property_id']);
$wing_id = $conn->real_escape_string($data['wing_id']);

// Fetch parking slots
$sql = "SELECT ps.parking_id,ps.property_id,ps.wing_id,ps.parking_name_id,ps.parking_name,ps.slots_count,ps.status,

case when ps.status='Booked' Then (select parking_mid from parking_master where parking_id=ps.parking_id ORDER by parking_mid DESC LIMIT 1) 
else NULL End as parking_master_id,

case when ps.status='Booked' Then (select customer_id from parking_master where parking_id=ps.parking_id ORDER by parking_mid DESC LIMIT 1) 
else NULL End as customer_id,

case when ps.status='Booked' Then (select get_customer_name(customer_id) from parking_master where parking_id=ps.parking_id ORDER by parking_mid DESC LIMIT 1) 
else NULL End as customer_name,

case when ps.status='Booked' Then (select get_customer_email(customer_id) from parking_master where parking_id=ps.parking_id ORDER by parking_mid DESC LIMIT 1) 
else NULL End as customer_email,

case when ps.status='Booked' Then (select get_customer_contact(customer_id) from parking_master where parking_id=ps.parking_id ORDER by parking_mid DESC LIMIT 1) 
else NULL End as customer_contact,

case when ps.status='Booked' Then (select flat_id from parking_master where parking_id=ps.parking_id ORDER by parking_mid DESC LIMIT 1) 
else NULL End as flat_id,

case when ps.status='Booked' Then (select get_flat_no(flat_id) from parking_master where parking_id=ps.parking_id ORDER by parking_mid DESC LIMIT 1) 
else NULL End as flat_no
FROM parking_slot ps WHERE ps.property_id = '$property_id' AND ps.wing_id = '$wing_id'";

// echo $sql;

$result = $conn->query($sql);

$parking_data = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $parking_name = $row['parking_name'];
        if (!isset($parking_data[$parking_name])) {
            $parking_data[$parking_name] = [];
        }
        $parking_data[$parking_name][] = $row;
    }
    echo json_encode(apiResponse(200, "Parking slots fetched successfully", $parking_data));
} else {
    echo json_encode(apiResponse(404, "No parking slots found"));
}

$conn->close();
?>
