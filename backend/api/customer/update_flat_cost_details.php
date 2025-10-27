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

// Validate presence of flat_cost_details array
if (!isset($data['flat_cost_details']) || !is_array($data['flat_cost_details']) || empty($data['flat_cost_details'])) {
    echo json_encode(apiResponse(400, 'flat_cost_details array is required'));
    exit;
}

$flat_cost_details = $data['flat_cost_details'];
$inserted = 0;
$updated = 0;
$errors = [];

foreach ($flat_cost_details as $cost) {
    $flatc_id = isset($cost['flatc_id']) ? intval($cost['flatc_id']) : 0;
    $property_id = isset($cost['property_id']) ? intval($cost['property_id']) : 0;
    $wing_id = isset($cost['wing_id']) ? intval($cost['wing_id']) : 0;
    $flat_id = isset($cost['flat_id']) ? intval($cost['flat_id']) : 0;
    $flat_cost_title = isset($cost['flat_cost_title']) ? trim($cost['flat_cost_title']) : '';
    $flat_cost_type = isset($cost['flat_cost_type']) ? trim($cost['flat_cost_type']) : '';
    $amount = isset($cost['amount']) ? floatval($cost['amount']) : 0;
    $data_date = isset($cost['data_date']) ? $cost['data_date'] : date('Y-m-d H:i:s');

    if (!$property_id || !$wing_id || !$flat_id || !$flat_cost_title || !$flat_cost_type) {
        $errors[] = "Missing required fields for flat cost ID {$flatc_id}";
        continue;
    }

    if ($flatc_id > 0) {
        // Update existing record
        $query_update = "
            UPDATE flat_cost 
            SET flat_cost_title = ?, flat_cost_type = ?, amount = ?, data_date = ?
            WHERE flatc_id = ? AND property_id = ? AND wing_id = ? AND flat_id = ?
        ";
        $stmt = $conn->prepare($query_update);
        if ($stmt === false) {
            $errors[] = "Prepare failed for UPDATE: " . $conn->error;
            continue;
        }
        $stmt->bind_param("ssdsiiii", $flat_cost_title, $flat_cost_type, $amount, $data_date, $flatc_id, $property_id, $wing_id, $flat_id);
        $stmt->execute();

        if ($stmt->affected_rows > 0) {
            $updated++;
        } else {
            $errors[] = "No rows updated for flatc_id {$flatc_id}";
        }
        $stmt->close();

    } else {
        // Insert new record
        $query_insert = "
            INSERT INTO flat_cost (property_id, wing_id, flat_id, flat_cost_title, flat_cost_type, amount, data_date)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ";
        $stmt = $conn->prepare($query_insert);
        if ($stmt === false) {
            $errors[] = "Prepare failed for INSERT: " . $conn->error;
            continue;
        }
        $stmt->bind_param("iiissds", $property_id, $wing_id, $flat_id, $flat_cost_title, $flat_cost_type, $amount, $data_date);
        $success = $stmt->execute();

        if ($success) {
            $inserted++;
        } else {
            $errors[] = "Insert failed for title {$flat_cost_title}";
        }
        $stmt->close();
    }
}

$response = [
    "status" => 200,
    "message" => "Flat cost details processed successfully",
    "data" => [
        "inserted" => $inserted,
        "updated" => $updated,
        "errors" => $errors
    ]
];

echo json_encode($response);
mysqli_close($conn);
?>
