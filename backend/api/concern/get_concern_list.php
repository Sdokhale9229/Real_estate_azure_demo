<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET");

// Include necessary files
include("../db_no_redirect.php");
include("../components/utils.php");

// Check if the request method is GET
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Get the employee ID from the query string
    $from_employee_id = $_GET['from_employee_id'] ?? '';

    // Check if from_employee_id is provided
    if (empty($from_employee_id)) {
        echo json_encode(apiResponse(400, "Error: from_employee_id is required", [], false));
        exit;
    }
    
    $emp_ids = CommonFunction::getEmployeesByManagerId($conn ,$from_employee_id);

    if (is_array($emp_ids) && isset($emp_ids[0]['emp_id'])) {
        $emp_ids = array_column($emp_ids, 'emp_id');
    }

    if (is_array($emp_ids)) {
        $emp_ids = implode(',', array_map('intval', $emp_ids)); // Convert IDs to a comma-separated string
    } else {
        $emp_ids = intval($emp_ids); // If it's not an array, just use the single ID
    }

    // Prepare the SQL query to fetch the concerns by from_employee_id
    $query = "SELECT id, from_employee_id, get_employee_name(from_employee_id) AS from_employee_name,  to_employee_id, get_employee_name(to_employee_id) AS to_employee_name, to_user_type, subject, description, status, entry_time, comment
              FROM concern WHERE from_employee_id IN ($emp_ids) order by id desc";

    // Prepare the statement
    $stmt = $conn->prepare($query);

    // Execute the query
    $stmt->execute();

    // Get the result
    $result = $stmt->get_result();

    // Fetch all the rows from the result
    $concerns = [];
    while ($row = $result->fetch_assoc()) {
        $concerns[] = [
            'id' => $row['id'],
            'from_employee_id' => $row['from_employee_id'],
            'from_employee_name' => $row['from_employee_name'],
            'to_employee_id' => $row['to_employee_id'],
            'to_employee_name' => $row['to_employee_name'],
            'to_user_type' => $row['to_user_type'],
            'subject' => $row['subject'],
            'description' => $row['description'],
            'status' => $row['status'],
            'entry_time' => $row['entry_time'],
            'comment' => $row['comment']
        ];
    }

    // Check if concerns were found
    if (empty($concerns)) {
        echo json_encode(apiResponse(404, "No concerns found for the given employee ID", [], false));
        exit;
    }

    // Prepare the response
    $response = [
        'concerns' => $concerns,
    ];

    // Send the response as JSON
    echo json_encode(apiResponse(200, "Success", $response, true));
    exit;
}
?>
