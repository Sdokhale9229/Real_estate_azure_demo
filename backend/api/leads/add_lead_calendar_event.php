<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST");

// Include database connection
$siteroot = $_SERVER['DOCUMENT_ROOT'];
require_once("../db_no_redirect.php");
require_once("../components/utils.php");  // Use require_once to avoid multiple inclusions

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the input data from the request body
    $data = json_decode(file_get_contents('php://input'), true);

    // Extract event data from the request
    $emp_id = $data['emp_id'] ?? null;
    $lead_id = $data['lead_id'] ?? null;
    $title = $data['title'] ?? null;
    $remark = $data['remark'] ?? null;
    $next_update_time = $data['next_update_time'] ?? null;
    $status = $data['status'] ?? null;

    // Check if required parameters are provided
    if (!$emp_id || !$remark || !$next_update_time || !$status) {
        echo json_encode(apiResponse(400, "Missing required parameters"));
        exit;
    }

    // Check if lead_id is provided and not an empty string
    if ($lead_id && $lead_id !== "") {
        // Get lead name using the function `get_leadname_by_leadid` securely if lead_id is valid
        $stmt = mysqli_prepare($conn, "SELECT get_leadname_by_leadid(?) AS lead_name");
        mysqli_stmt_bind_param($stmt, "s", $lead_id);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        $lead_name = mysqli_fetch_assoc($result)['lead_name'] ?? null;
    } else {
        // If lead_id is empty or not provided, set lead_name to null
        $lead_name = null;
    }

    // Prepare the SQL query to insert a new record into the `history` table
    $query = "
    INSERT INTO history (emp_id, lead_id, title, remark, next_update_time, status)
              VALUES (?, ?, ?, ?, ?, ?)";

    // Prepare and execute the query
    $stmt = mysqli_prepare($conn, $query);
    if (!$stmt) {
        echo json_encode(array('error' => 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit;
    }

    // Bind parameters to the prepared statement
    mysqli_stmt_bind_param($stmt, "ssssss", $emp_id, $lead_id, $title, $remark, $next_update_time, $status);

    // Execute the query and check for success
    if (mysqli_stmt_execute($stmt)) {
        // Return success response
        echo json_encode(apiResponse(200, "Event added successfully"));
    } else {
        echo json_encode(array('error' => 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
    }

    // Close the database connection
    mysqli_close($conn);

} 
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}
else {
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit;
}
?>
