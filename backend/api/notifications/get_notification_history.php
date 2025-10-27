<?php
// Enable CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

// Include necessary files
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Database connection
include("../components/utils.php"); // Utility functions

/**
 * Function to handle API responses in a consistent format.
 * Assumes the function apiResponse is defined in utils.php
 * Parameters:
 * - $status: HTTP status code (e.g., 200, 400, 500)
 * - $message: Response message
 * - $data: Associative array containing the response data
 * - $success: Boolean indicating success or failure
 */
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Retrieve and sanitize the emp_id from GET parameters
    $emp_id = isset($_GET['emp_id']) ? intval($_GET['emp_id']) : null;

    // Validate `emp_id`
    if (!$emp_id) {
        echo json_encode(apiResponse(400, "Parameter 'emp_id' is required."));
        exit;
    }

    // Fetch employee IDs managed by the given employee
    $emp_ids = CommonFunction::getEmployeesByManagerId($conn, $emp_id);

    // Check if emp_ids is a valid array and extract emp_id values
    if (is_array($emp_ids) && isset($emp_ids[0]['emp_id'])) {
        $emp_ids = array_column($emp_ids, 'emp_id');
    } else {
        $emp_ids = [];
    }
// print_r($emp_ids);
    // If no employee IDs are found, return an empty history list
    if (empty($emp_ids)) {
        echo json_encode(apiResponse(200, "No history records found.", ['historyList' => []], true));
        exit;
    }

    // Create placeholders for prepared statement based on the number of emp_ids
    $placeholders = implode(',', array_fill(0, count($emp_ids), '?'));

//    echo $placeholders;

    // Define the SQL query with additional conditions for next_update_time
    $query = "
        SELECT 
            id, 
            emp_id, 
            next_update_time, 
            status, 
            remark,
            lead_id
        FROM history 
        WHERE emp_id IN ($placeholders) 
          AND next_update_time IS NOT NULL 
          AND TRIM(next_update_time) <> ''
        ORDER BY id DESC
    ";

    // Prepare the SQL statement
    $stmt = $conn->prepare($query);

    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare the SQL statement.", ['error' => $conn->error]));
        exit;
    }

    // Dynamically bind parameters based on the number of emp_ids
    // Assuming emp_id is an integer. Adjust the type string if it's different.
    $types = str_repeat('i', count($emp_ids)); // 'i' for integer
    $stmt->bind_param($types, ...$emp_ids);

    // Execute the statement
    if (!$stmt->execute()) {
        echo json_encode(apiResponse(500, "Failed to execute the SQL statement.", ['error' => $stmt->error]));
        exit;
    }

    // Fetch the results
    $result = $stmt->get_result();
    $historyList = [];

    while ($row = $result->fetch_assoc()) {
        $historyList[] = [
            'id' => $row['id'],
            'emp_id' => $row['emp_id'],
            'next_update_time' => $row['next_update_time'],
            'action' => $row['status'],      // Example field
            'remarks' => $row['remark'],   // Example field
            'lead_id' => $row['lead_id'] 
        ];
    }

    // Close the statement and connection
    $stmt->close();
    $conn->close();

    // Prepare the response data
    $responseData = ['historyList' => $historyList];

    // Send the JSON response
    echo json_encode(apiResponse(200, "Success.", $responseData, true));
    exit;

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Handle preflight requests for CORS
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    // For all other request methods, return a 403 Forbidden response
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error: Forbidden request method."));
    exit;
}
?>