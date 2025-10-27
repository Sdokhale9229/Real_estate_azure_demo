<?php
// Include the database connection file
include '../../db_no_redirect.php';

// Set response headers to return JSON
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS"); 
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(204);
    exit();
}

// --- Main Logic ---

// 1. Get the main JSON object from the request body
$data = json_decode(file_get_contents("php://input"));

// MODIFIED: Validate the new structure
if (!isset($data->property_id) || !isset($data->parking_data) || !is_array($data->parking_data) || empty($data->parking_data)) {
    http_response_code(400); // Bad Request
    echo json_encode(['message' => 'Invalid JSON. A main object with a property_id and a non-empty parking_data array is required.']);
    exit();
}

// MODIFIED: Get the common property_id from the main object
$property_id = $data->property_id;
$parking_array = $data->parking_data;


// 2. Prepare the INSERT statement
$sql = "INSERT INTO parking_details (property_id, wing_id, parking_name, status, location, dimension, area, parking_amenities, amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);

// 3. Start the transaction
$conn->autocommit(FALSE);
$conn->begin_transaction();

$success_count = 0;
$failed_count = 0;
$errors = [];

// 4. Loop through each parking object in the 'parking_data' array
foreach ($parking_array as $item) {
    // Basic validation for each item
    if (!isset($item->parking_name) || !isset($item->wing_id)) {
        $failed_count++;
        $errors[] = "An item was skipped because it was missing required fields (wing_id, parking_name).";
        continue;
    }
    
    // Assign object properties to variables
    $wing_id = $item->wing_id;
    $parking_name = $item->parking_name;
    $status = $item->status ?? 'Unbooked';
    $location = $item->location ?? null;
    $dimension = $item->dimension ?? null;
    $area = $item->area ?? null;
    $parking_amenities = $item->parking_amenities ?? null;
    $amount = $item->amount ?? null;
    
    // Bind the variables to the prepared statement (using the common property_id)
    $stmt->bind_param(
        "iissssdsd",
        $property_id, // Using the common property_id for all rows
        $wing_id,
        $parking_name,
        $status,
        $location,
        $dimension,
        $area,
        $parking_amenities,
        $amount
    );
    
    if ($stmt->execute()) {
        $success_count++;
    } else {
        $failed_count++;
        $errors[] = "Failed to insert '" . htmlspecialchars($parking_name) . "': " . $stmt->error;
    }
}

// 5. Commit or Rollback the transaction
if ($failed_count > 0) {
    $conn->rollback();
    http_response_code(400);
    echo json_encode([
        'message' => 'Bulk insert failed. Transaction was rolled back.',
        'successful_inserts' => $success_count,
        'failed_inserts' => $failed_count,
        'errors' => $errors
    ]);
} else {
    $conn->commit();
    http_response_code(201);
    echo json_encode([
        'message' => 'Bulk insert successful.',
        'successful_inserts' => $success_count
    ]);
}

// Close resources
$stmt->close();
$conn->close();
?>