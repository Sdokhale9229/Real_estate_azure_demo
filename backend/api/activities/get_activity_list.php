<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: *");


$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Fetch dropdown options 
    $query_employees = "select emp_id,ename from employee";

    $employee_dropdown = query_call_all_rows($conn , $query_employees);

    error_log("get is working but error");
    echo json_encode(apiResponse(200, '', ['employees' => $employee_dropdown]));

}


elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Decode JSON input
    $data = json_decode(file_get_contents('php://input'), true);

    // Fetch pagination parameters from the request body
    $page_size = $data['page_size'] ?? 20;
    $page_number = $data['page_number'] ?? 1;
    // Calculate the offset for pagination
    $offset = ($page_number - 1) * $page_size;

    //----------------- filters object -----------------------------------
    $filters = $data['filters'] ?? [];



    // ---------------- base query ------------------------------------------
    $query = "
        SELECT 
            id, 
            DATE(entry_time) as entry_time, 
            lead_id, 
            emp_id, 
            get_employee_name(emp_id) AS employee_name,
            get_leadname_by_leadid(lead_id) AS lead_name,
            remark, 
            DATE(next_update_time) as next_update_time, 
            status
        FROM history
        ";


    //--------------------------- filters ------------------------------------- 
    $filters_to_be_applied = [];

    // employee id filter
    $lead_id = $filters['emp_id'] ?? null;
    if (array_key_exists('emp_id', $filters) && $filters['emp_id'] != null) {
        array_push($filters_to_be_applied, "emp_id = '$lead_id'");
    }

    // status filters
    $status_filter = $filters['status'] ?? null;
    if (array_key_exists('status', $filters) && $filters['status'] != null) {
        array_push($filters_to_be_applied, "status IN ('" . implode("','", $status_filter) . "')");
    }

    // created date filters
    $created_date_filter = $filters['createdDate'] ?? null;
    if (array_key_exists('createdDate', $filters) && $filters['createdDate'] != null) {
        array_push($filters_to_be_applied, "entry_time BETWEEN '" . $created_date_filter["start"] . "' AND '" . $created_date_filter["end"] . "'");
    }


    if (count($filters_to_be_applied) > 0) {
        if (count($filters_to_be_applied) == 1) {
            $query .= " WHERE " . $filters_to_be_applied[0];
        } else {
            $query .= " WHERE " . implode(" AND ", $filters_to_be_applied);
        }
    }



    // -------------------------- pagination --------------------------------
    $pagination_filter = "
    order by id desc
    LIMIT $offset, $page_size";

    $query .= $pagination_filter;
    
    error_log("query is : ".$query);


    // ------------------------- page count ---------------------------
    $total_count_query = "SELECT COUNT(*) as total FROM history";

    if (count($filters_to_be_applied) > 0) {
        if (count($filters_to_be_applied) == 1) {
            $total_count_query .= " WHERE " . $filters_to_be_applied[0];
        } else {
            $total_count_query .= " WHERE " . implode(" AND ", $filters_to_be_applied);
        }
    }


    $total_count_result = mysqli_query($conn, $total_count_query);
    if (!$total_count_result) {
        echo json_encode(apiResponse(500, 'Failed to fetch total count', ['error' => mysqli_error($conn)]));
        mysqli_close($conn);
        exit;
    }
    $total_count = mysqli_fetch_assoc($total_count_result)['total'];


    // Calculate the total pages
    $page_count = $total_count == 0 ? 1 : ceil($total_count / $page_size);



    // error_log("query is " . $query);




    $result = mysqli_query($conn, $query);

    if (!$result) {
        echo json_encode(apiResponse(500, 'Failed to fetch data from database', ['error' => mysqli_error($conn)]));
        mysqli_close($conn);
        exit;
    }

    $historyData = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $historyData[] = [
            'Activity id' => (int)$row['id'],
            'Activity time' => $row['entry_time'],
            'Lead Id' => $row['lead_id'],
            'Lead Name' => $row['lead_name'],
            'Employee Id' => $row['emp_id'],
            'Employee Name' => $row['employee_name'],
            'Remark' => $row['remark'],
            'Next Call Time' => $row['next_update_time'],
            'Status' => $row['status']
        ];
    }

    // Send JSON response with pagination details
    echo json_encode(apiResponse(200, 'Data fetched successfully', [
        'history' => $historyData,
        'PageCount' => $page_count,
        'DataCount' => $total_count,
        'CurrentPage' => $page_number,
        'appliedFilters' => $filters_to_be_applied
    ]));
    mysqli_close($conn);
    exit;
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}
