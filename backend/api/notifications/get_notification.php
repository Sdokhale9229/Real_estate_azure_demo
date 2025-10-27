<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Parse GET request parameters
    $emp_id = $_GET['emp_id'] ?? null;

    // Validate `emp_id`
    if (!$emp_id) {
        echo json_encode(apiResponse(400, "emp_id is required"));
        exit;
    }

    // Fetch employee IDs managed by the given employee
    $emp_ids = CommonFunction::getEmployeesByManagerId($conn, $emp_id);

    if (is_array($emp_ids) && isset($emp_ids[0]['emp_id'])) {
        $emp_ids = array_column($emp_ids, 'emp_id');
    } else {
        $emp_ids = [];
    }

    // If no employee IDs are found, return an empty list
    if (empty($emp_ids)) {
        echo json_encode(apiResponse(200, "No notifications found", ['notificationList' => []], true));
        exit;
    }

    // Create placeholders for prepared statement
    $placeholders = implode(',', array_fill(0, count($emp_ids), '?'));

    // Build and prepare SQL query
    $query = "SELECT * FROM notification WHERE emp_id IN ($placeholders) order by id desc";
    $stmt = $conn->prepare($query);

    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement", ['error' => $conn->error]));
        exit;
    }

    // Bind parameters dynamically
    $types = str_repeat('i', count($emp_ids)); // All parameters are integers
    $stmt->bind_param($types, ...$emp_ids);

    if (!$stmt->execute()) {
        echo json_encode(apiResponse(500, "Failed to execute statement", ['error' => $stmt->error]));
        exit;
    }

    // Fetch results
    $result = $stmt->get_result();
    $notificationList = [];
    while ($row = $result->fetch_assoc()) {
        $notificationList[] = [
            'id' => $row['id'],
            'entry_time' => $row['entry_time'],
            'title' => $row['title'],
            'description' => $row['description']
        ];
    }

    // Send response
    $options = ['notificationList' => $notificationList];
    echo json_encode(apiResponse(200, "Success", $options, true));
    exit;
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}
