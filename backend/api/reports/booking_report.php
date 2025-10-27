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

    $propertyList = array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT id , name FROM property"));

    $options = [
        'propertyList' => $propertyList
    ];

    // Send the options as a JSON response
    echo json_encode(apiResponse(200, "Success", $options, true));
    exit;
}


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $errors = [];

    // Check if required fields are present
    if (empty($data['property_id']) || empty($data['from_date']) || empty($data['to_date'])) {
        echo json_encode(apiResponse(400, "Missing required parameters.", ['error' => 'property_id, from_date, and to_date are required.']));
        exit;
    }

    // Validate date format (YYYY-MM-DD)
    $from_date = DateTime::createFromFormat('Y-m-d', $data['from_date']);
    $to_date = DateTime::createFromFormat('Y-m-d', $data['to_date']);

    if (!$from_date || !$to_date) {
        echo json_encode(apiResponse(400, "Invalid date format.", ['error' => 'The date format should be YYYY-MM-DD.']));
        exit;
    }

    // Prepare the SQL query to fetch data along with parking availability
    $query = "
        SELECT 
            f.*,
            CASE 
                WHEN EXISTS (
                    SELECT 1 
                    FROM parking_master pm 
                    WHERE pm.flat_no = f.flat_no AND pm.wing_id = f.wing_id
                ) THEN 'yes'
                ELSE 'no'
            END AS parking_allotted
        FROM flat f
        WHERE f.entry_time BETWEEN ? AND ? AND f.property_id = ? AND status in ('sold' , 'rent')
    ";

    // Prepare the SQL statement
    $stmt = mysqli_prepare($conn, $query);
    
    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement.", ['error' => mysqli_error($conn)]));
        exit;
    }

    // Bind the parameters: from_date, to_date, property_id
    mysqli_stmt_bind_param($stmt, 'sss', $data['from_date'], $data['to_date'], $data['property_id']);
    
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