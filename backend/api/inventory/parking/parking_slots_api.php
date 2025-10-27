<?php
// Include the database connection file
include '../../db_no_redirect.php';

// Set response headers to return JSON
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");

// --- Main Logic ---

// 1. Get the ID of the main parking record from the URL
if (!isset($_GET['parking_id']) || !is_numeric($_GET['parking_id'])) {
    http_response_code(400); // Bad Request
    echo json_encode(['message' => 'A valid numeric parking_id is required.']);
    exit(); // Stop execution
}
$parking_id = (int)$_GET['parking_id'];


// 2. Fetch the single parking record from the database
$sql = "SELECT * FROM parking_details WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $parking_id);
$stmt->execute();
$result = $stmt->get_result();


// 3. Process the result
if ($result->num_rows > 0) {
    // Fetch the single record's data
    $parking_detail = $result->fetch_assoc();
    
    // Get the slot_count as an integer
    $slot_count = (int)$parking_detail['slot_count'];
    
    // Create an empty array for our response
    $response_array = [];
    
    // 4. Loop to duplicate the record based on its slot_count
    for ($i = 0; $i < $slot_count; $i++) {
        // Add a unique slot number to each copy for clarity
        $slot_copy = $parking_detail;
        $slot_copy['slot_number'] = $i + 1;
        $response_array[] = $slot_copy;
    }
    
    // 5. Send the final JSON response
    http_response_code(200);
    echo json_encode($response_array);
    
} else {
    // If no record was found with that ID
    http_response_code(404); // Not Found
    echo json_encode(['message' => 'Parking detail with the specified ID was not found.']);
}

// Close resources
$stmt->close();
$conn->close();

?>