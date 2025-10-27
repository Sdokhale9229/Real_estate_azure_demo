<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include '../../db_no_redirect.php';
include '../../components/utils.php';

// Support both GET and POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $property_id = $data['property_id'] ?? null;
    $wing_id = $data['wing_id'] ?? null;
    $wing = $data['wing'] ?? null;
} else {
    $property_id = $_GET['property_id'] ?? null;
    $wing_id = $_GET['wing_id'] ?? null;
    $wing = $_GET['wing'] ?? null;
}

// echo $wing_id;
// Validate input
if (empty($property_id)) {
    echo json_encode(['status' => false, 'statusCode' => 400, 'message' => 'Property ID is required']);
    exit();
}
if (empty($wing)) {
    echo json_encode(['status' => false, 'statusCode' => 400, 'message' => 'Wing is required']);
    exit();
}
if (empty($wing_id)) {
    echo json_encode(['status' => false, 'statusCode' => 400, 'message' => 'Wing Id is required']);
    exit();
}


// Fetch total floors for the given wing
$query1 = "SELECT total_floors FROM wing WHERE property_id='$property_id' AND name='$wing'";
$result = mysqli_query($conn, $query1);
$total_floors = 0;
if ($row = mysqli_fetch_assoc($result)) {
    $total_floors = (int)$row['total_floors'];
}

// Generate floors sequence
$query = "CALL generate_sequence(0, $total_floors)";
$floors = query_call_all_rows($conn, $query);



//////Fetch Flat Details

$query2 = "SELECT * FROM flat WHERE property_id='$property_id' AND wing_id='$wing_id'";
$flats_result = mysqli_query($conn, $query2);
$flats = [];
while ($flat = mysqli_fetch_assoc($flats_result)) {
    $flats[] = $flat;
}




// Prepare response
$response = [
    'status' => true,
    'statusCode' => 200,
    'message' => 'Inventory data retrieved successfully',
    'data' => [
        'floors'=>$floors,
        'flats' => $flats
      
    ]
];

// Close DB connection
mysqli_close($conn);

// Send JSON response
header('Content-Type: application/json');
echo json_encode($response);
?>
