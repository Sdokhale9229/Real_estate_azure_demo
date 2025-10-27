<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include_once("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Get parameters
    $time_range = $_GET['time_range']; // month, day, week, or year
    $emp_id = $_GET['emp_id']; // Employee ID

    $emp_ids = CommonFunction::getEmployeesByManagerId($conn ,$emp_id);

    if (is_array($emp_ids) && isset($emp_ids[0]['emp_id'])) {
        $emp_ids = array_column($emp_ids, 'emp_id');
    }

    if (is_array($emp_ids)) {
        $emp_ids = implode(',', array_map('intval', $emp_ids)); // Convert IDs to a comma-separated string
    } else {
        $emp_ids = intval($emp_ids); // If it's not an array, just use the single ID
    }
    
    error_log("emp ids are " . $emp_ids);

    $start_date = '';
    $end_date = '';
    $current_date = date('Y-m-d'); // Current date

    switch ($time_range) {
        case 'day':
            $start_date = $current_date;
            $end_date = $current_date;
            break;
        case 'week':
            $start_date = date('Y-m-d', strtotime('monday this week'));
            $end_date = date('Y-m-d', strtotime('sunday this week'));
            break;
        case 'month':
            $start_date = date('Y-m-01');
            $end_date = date('Y-m-t'); // Last day of the current month
            break;
        case 'year':
            $start_date = date('Y-01-01');
            $end_date = date('Y-12-31'); // Last day of the current year
            break;
        default:
            $response = ['error' => 'Invalid time range provided'];
            echo json_encode($response);
            exit;
    }

    // Ensure the emp_id is provided
    if (empty($emp_id)) {
        $response = ['error' => 'Employee ID is required'];
        echo json_encode($response);
        exit;
    }

    // Prepare the SQL query
    $emp_ids_str = implode(',', array_map('intval', explode(',', $emp_ids))); // Assuming emp_id can be a list
    $query = "
    SELECT 
        h.lead_id,
        h.next_update_time,
        GROUP_CONCAT(
            (SELECT get_leadname_by_leadid(h.lead_id) LIMIT 1) 
            SEPARATOR ', '
        ) AS lead_name, 
        h.status
    FROM 
        history h
    WHERE 
        h.emp_id IN ($emp_ids_str)
        AND h.next_update_time BETWEEN '$start_date' AND '$end_date'
    GROUP BY 
        h.lead_id, h.next_update_time, h.status
    ORDER BY 
        h.next_update_time ASC
";




    // Execute the query
    $result = mysqli_query($conn, $query);

    // Check if the query was successful
    if ($result) {
        $data = [];
        while ($row = mysqli_fetch_assoc($result)) {
            $data[] = $row;
        }

        // Return the result as JSON
        echo json_encode(['data' => $data]);
    } else {
        // Return error if query fails
        $response = ['error' => 'Error fetching data from history table'];
        echo json_encode($response);
    }
}
?>
