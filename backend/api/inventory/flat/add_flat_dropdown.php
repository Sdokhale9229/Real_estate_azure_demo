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
  //  $wing = $data['wing'] ?? null;
} else {
    $property_id = $_GET['property_id'] ?? null;
  //  $wing = $_GET['wing'] ?? null;
}

// Validate input
if (empty($property_id)) {
    echo json_encode(['status' => false, 'statusCode' => 400, 'message' => 'Property ID is required']);
    exit();
}


// Fetch configuration
$query = "SELECT configuration FROM configuration";
$configuration = query_call_all_rows($conn, $query);

// Fetch wing details
$query = "SELECT id as wing_id,name as wing FROM wing WHERE property_id='$property_id'";
$wing = query_call_all_rows($conn, $query);


$query = "SELECT emp_id,ename,emp_code FROM employee where usercode<>''";
$employee = query_call_all_rows($conn, $query);

// $wing_names = array_column($wing_data, 'name');

// // Fetch total floors for the given wing
// $query1 = "SELECT total_floors FROM wing WHERE property_id='$property_id' AND name='$wing'";
// $result = mysqli_query($conn, $query1);
// $total_floors = 0;
// if ($row = mysqli_fetch_assoc($result)) {
//     $total_floors = (int)$row['total_floors'];
// }

// // Generate floors sequence
// $query = "CALL generate_sequence(0, $total_floors)";
// $floors = query_call_all_rows($conn, $query);

// Prepare response
$response = [
    'status' => true,
    'statusCode' => 200,
    'message' => 'Inventory data retrieved successfully',
    'data' => [
        'configuration' => $configuration,
        'wing' => $wing,
        // 'floors' => $floors,
        'status' => ['Available', 'Booked', 'Blocked'],
        'facing' => ['South', 'North', 'East','West'],
        'flat_cost_title' => ['Flat Value'],
        'flat_cost_type' => ['Agreement'],
        'employee' => $employee,
    ]
];

// Close DB connection
mysqli_close($conn);

// Send JSON response
header('Content-Type: application/json');
echo json_encode($response);
?>
