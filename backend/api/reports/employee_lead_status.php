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
    if (empty($data['emp_ids']) || empty($data['from_date']) || empty($data['to_date'])) {
        echo json_encode(apiResponse(400, "Missing required parameters.", ['error' => 'emp_ids, from_date, and to_date are required.']));
        exit;
    }
    
    // Validate date format (YYYY-MM-DD)z
    $from_date = DateTime::createFromFormat('Y-m-d', $data['from_date']);
    $to_date = DateTime::createFromFormat('Y-m-d', $data['to_date']);

    if (!$from_date || !$to_date) {
        echo json_encode(apiResponse(400, "Invalid date format.", ['error' => 'The date format should be YYYY-MM-DD.']));
        exit;
    }

    $from_date = $data['from_date'];
    $to_date = $data['to_date'];
    $emp_ids = $data['emp_ids'];

    // Validate if emp_ids is comma separable
    $emp_ids_array = explode(',', $emp_ids);
    if (count($emp_ids_array) !== count(array_filter($emp_ids_array, 'is_numeric'))) {
        echo json_encode(apiResponse(400, "Invalid emp_ids format.", ['error' => 'emp_ids should be comma separated and numeric.']));
        exit;
    }

    // Prepare the SQL query to fetch customer data
    $query = "SELECT 
                assigned_to_id, 
                status, 
                count(status) as count, 
                get_employee_name(assigned_to_id) as ename
            FROM leads
            WHERE DATE(lead_entry_time) BETWEEN '$from_date' AND '$to_date'
            AND assigned_to_id in ($emp_ids)
            GROUP BY assigned_to_id,status";
    // echo $query;
    // exit;
    $sql_out = query_call_all_rows($conn ,$query);



    $employee_names = array_reduce($sql_out, function ($carry, $row) {
        $carry[$row['assigned_to_id']] = $row['ename'];
        return $carry;
    }, []);

    $output = array_reduce($sql_out, function ($carry, $row) {
        $carry[$row['assigned_to_id']][$row['status']] = $row['count'];
        return $carry;
    }, []);

    $final_output = [];
    foreach(array_keys($output) as $key){
        $final_output[] = [
            'id' => $key,
            'ename' => $employee_names[$key],
            'Follow Up' => $output[$key]['Follow Up'] ?? 0,
            'New Lead' => $output[$key]['New Lead'] ?? 0,
            'Booked' => $output[$key]['Booked'] ?? 0,
            'Backlog' => $output[$key]['Backlog'] ?? 0,
            'Hot Lead' => $output[$key]['Hot Lead'] ?? 0,
            'Inactive' => $output[$key]['Inactive'] ?? 0,
            'Site Visit Planned' => $output[$key]['Site Visit Planned'] ?? 0,
            'Site Visit Done' => $output[$key]['Site Visit Done'] ?? 0,
            'Dead' => $output[$key]['Dead'] 
        ];

    }


    echo json_encode(apiResponse(200, "Data retrieved successfully.", $final_output));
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
