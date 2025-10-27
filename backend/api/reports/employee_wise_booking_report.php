<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $data = json_decode(file_get_contents('php://input'), true);

    $emp_id = $data['emp_id'] ?? [];

    $employeeList = array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT emp_id as id, ename as name FROM employee"));

    $options = [
        'employeeList' => $employeeList
    ];

    // Send the options as a JSON response
    echo json_encode(apiResponse(200, "Success", $options, true));
    exit;
}


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $errors = [];

    // Check if required fields are present
    if (empty($data['emp_id']) || empty($data['from_date']) || empty($data['to_date'])) {
        echo json_encode(apiResponse(400, "Missing required parameters.", ['error' => 'emp_id, from_date, and to_date are required.']));
        exit;
    }

    // Validate date format (YYYY-MM-DD)
    $from_date = DateTime::createFromFormat('Y-m-d', $data['from_date']);
    $to_date = DateTime::createFromFormat('Y-m-d', $data['to_date']);

    if (!$from_date || !$to_date) {
        echo json_encode(apiResponse(400, "Invalid date format.", ['error' => 'The date format should be YYYY-MM-DD.']));
        exit;
    }

    // Prepare the SQL query to fetch customer data
    $query = "
        SELECT registration_no, property_name AS project, wing_id AS building, flat, amount AS total_aggremental_amount
        FROM customer
        WHERE DATE(entry_time) BETWEEN ? AND ? AND assigned_to = ?
    ";

    // Prepare the SQL statement
    $stmt = mysqli_prepare($conn, $query);
    
    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement.", ['error' => mysqli_error($conn)]));
        exit;
    }

    // Bind the parameters: from_date, to_date, emp_id
    mysqli_stmt_bind_param($stmt, 'sss', $data['from_date'], $data['to_date'], $data['emp_id']);
    
    // Execute the query
    $result = mysqli_stmt_execute($stmt);

    if (!$result) {
        echo json_encode(apiResponse(500, "Failed to execute statement.", ['error' => mysqli_stmt_error($stmt)]));
        exit;
    }

    // Get the result set
    $result_set = mysqli_stmt_get_result($stmt);

    // Check if there are any rows returned
    if (mysqli_num_rows($result_set) > 0) {
        // Fetch all results
        $rows = mysqli_fetch_all($result_set, MYSQLI_ASSOC);
        echo json_encode(apiResponse(200, "Data retrieved successfully.", ['data' => $rows]));
    } else {
        echo json_encode(apiResponse(404, "No records found.", ['data' => []]));
    }

    // Close the statement and connection
    mysqli_stmt_close($stmt);
    mysqli_close($conn);
}
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}

