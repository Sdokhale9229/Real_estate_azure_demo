<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
include '../db_no_redirect.php';
include '../components/utils.php';

// Handle OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}

// Read JSON input
$data = json_decode(file_get_contents('php://input'), true);

// Validate required fields
$property_id = isset($data['property_id']) ? intval($data['property_id']) : 0;
$wing_id = isset($data['wing_id']) ? intval($data['wing_id']) : 0;
$flat_id = isset($data['flat_id']) ? intval($data['flat_id']) : 0;
$total_agreement_amount = isset($data['total_agreement_amount']) ? floatval($data['total_agreement_amount']) : 0;

if (!$property_id || !$wing_id || !$flat_id || !$total_agreement_amount) {
    echo json_encode(apiResponse(400, 'property_id, wing_id, flat_id, and total_agreement_amount are required'));
    exit;
}

// Calculate total of all flat costs for this flat
$query_total = "
    SELECT SUM(amount) as total_amount 
    FROM flat_cost 
    WHERE property_id = ? AND wing_id = ? AND flat_id = ?
";
$stmt = $conn->prepare($query_total);
$stmt->bind_param("iii", $property_id, $wing_id, $flat_id);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();
$current_total = floatval($row['total_amount']);
$stmt->close();

// Check if Flat Value row exists
$query_check = "
    SELECT flatc_id, amount 
    FROM flat_cost 
    WHERE property_id = ? AND wing_id = ? AND flat_id = ? AND flat_cost_title = 'Flat Value'
";
$stmt = $conn->prepare($query_check);
$stmt->bind_param("iii", $property_id, $wing_id, $flat_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(apiResponse(404, 'Flat Value row not found for this flat'));
    $stmt->close();
    mysqli_close($conn);
    exit;
}

$flat_value_row = $result->fetch_assoc();
$flatc_id = $flat_value_row['flatc_id'];
$current_flat_value = floatval($flat_value_row['amount']);
$stmt->close();

// Calculate difference
$difference = $total_agreement_amount - $current_total;

// Calculate new flat value
$new_flat_value = $current_flat_value + $difference;

// Update Flat Value
$query_update = "
    UPDATE flat_cost 
    SET amount = ?, data_date = NOW()
    WHERE flatc_id = ? AND property_id = ? AND wing_id = ? AND flat_id = ?
";
$stmt = $conn->prepare($query_update);
$stmt->bind_param("diiii", $new_flat_value, $flatc_id, $property_id, $wing_id, $flat_id);
$success = $stmt->execute();

if (!$success) {
    echo json_encode(apiResponse(500, 'Failed to update Flat Value', ['error' => $conn->error]));
    $stmt->close();
    mysqli_close($conn);
    exit;
}

$stmt->close();

$response = [
    "status" => 200,
    "message" => "Flat value adjusted successfully",
    "data" => [
        "property_id" => $property_id,
        "wing_id" => $wing_id,
        "flat_id" => $flat_id,
        "total_agreement_amount" => $total_agreement_amount,
        "current_total_before_adjustment" => $current_total,
        "previous_flat_value" => $current_flat_value,
        "adjustment" => $difference,
        "new_flat_value" => $new_flat_value,
        "new_total" => $current_total - $current_flat_value + $new_flat_value
    ]
];

echo json_encode($response);
mysqli_close($conn);
?>
