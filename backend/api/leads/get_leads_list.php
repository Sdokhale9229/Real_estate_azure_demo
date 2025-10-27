<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $emp_id = $_GET['emp_id'] ?? [];

    
    $assignedOptions = array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT emp_id as id, ename as name FROM employee"));

 $cityOptions = array_map(function($row) {
     return ['name' => $row['city']];
 }, query_call_all_rows($conn, "SELECT DISTINCT city FROM leads limit 500"));

 $statusOptions = array_map(function($row) {
     return ['name' => $row['status']];
 }, query_call_all_rows($conn, "SELECT status FROM disposition"));

 $propertyOptions = array_map(function($row) {
    return ['id' => $row['id'], 'name' => $row['name']];
}, query_call_all_rows($conn, "SELECT name as name, id as id FROM property"));

 $sourceOptions = array_map(function($row) {
     return ['name' => $row['source']];
 }, query_call_all_rows($conn, "SELECT source FROM lead_source"));


    $filtersOptions = [
        "assignedTo" => $assignedOptions,
        "city" => $cityOptions,
        "status" => $statusOptions,
        "propertyOptions" => $propertyOptions,
        "source" => $sourceOptions
    ];
    
    echo json_encode(apiResponse(200, '', $filtersOptions));
}

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $filters = $data['filters'] ?? []; 

    $page_size = $data["page_size"] ?? 20 ;
    $queries = fetchPaginatedLeadQuery(CommonFunction::getEmployeesByManagerId($conn ,$data['emp_ids']) ?? [],$data['page_number'] ?? 1, $page_size, $filters);
    $query_total = $queries['paginatedQuery'];
    $page_count_query = $queries['page_count_query'];
    
    
    // Values using simple queries and calculations
    $page_number = $data['page_number'] ?? 1;
    $item_count = query_call_single_row($conn, $page_count_query)["total"];
    $page_count = $item_count == 0 ? 1 : ceil($item_count / $page_size);
    
    
    // running the big queries ( here it is the paginated Lead query )
    $stmt = mysqli_prepare($conn, $query_total);
    if (!$stmt) {
        echo json_encode(array('error' => 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit;
    }
    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(array('error' => 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
        exit;
    }
    $result_set = mysqli_stmt_get_result($stmt);
    $rows = mysqli_fetch_all($result_set, MYSQLI_ASSOC);
    
    $used_columns = [
        'id','lead_id', 'lead_entry_time', 'assigned_to_id', 'name',
        'contact', 'source', 'status', 'city', 'property', 'email'
        ];
        
        
    $LeadsData = array_map(function ($leadData) use ($used_columns) {
        foreach ($used_columns as $key) {
            unset($leadData[$key]);
        }
        return $leadData;
    }, $rows);


    // Response to send to client
    echo json_encode(apiResponse(200, '', ['LeadsData' => $LeadsData, 'PageCount' => $page_count,'DataCount' => $item_count,"CurrentPage" => $page_number , "Filters" => $filters]));
    mysqli_close($conn);



} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}





function filtersToQuery($filters) {
    $query = "";
    foreach ($filters as $filter) {
        $field = $filter['field'];
        $value = $filter['value'];
        $operator = $filter['operator'];
        $query .= " AND $field $operator '$value'";
    }
    return $query;
}

