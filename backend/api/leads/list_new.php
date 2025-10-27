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

$propertyOptions = array_merge(
    array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT name as name, id as id FROM property")),
    array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT DISTINCT property as name, null as id FROM leads")));
    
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

    $data["page_number"] = $data["page_number"] ?? 1;  

    $offset = ($data['page_number'] * $page_size) - $page_size;
    $limit = $page_size;

    $search_query = $data['searchQuery'] ?? [];


    $emp_ids = CommonFunction::getEmployeesByManagerId($conn ,$data['emp_ids']);

    if (is_array($emp_ids) && isset($emp_ids[0]['emp_id'])) {
        $emp_ids = array_column($emp_ids, 'emp_id');
    }

    if (is_array($emp_ids)) {
        $emp_ids = implode(',', array_map('intval', $emp_ids)); // Convert IDs to a comma-separated string
    } else {
        $emp_ids = intval($emp_ids); // If it's not an array, just use the single ID
    }


    // ------------------------------------- base query ------------------------------------------
    $query_total = "SELECT
        leads.lead_id AS 'LeadID', 
        leads.lead_entry_time AS 'Created',
        leads.assigned_to_id AS 'AssignedTo',
        get_employee_name(leads.assigned_to_id) AS 'AssignedToName',
        leads.name AS 'Name',
        leads.contact AS 'Mobile',
        leads.source AS 'Source',
        leads.status AS 'Status',
        leads.city AS 'City',
        leads.property AS 'Project',
        (SELECT h.remark 
         FROM history h 
         WHERE h.lead_id = leads.lead_id 
         ORDER BY h.entry_time DESC LIMIT 1) AS 'Description',
        (SELECT h.next_update_time 
         FROM history h 
         WHERE h.lead_id = leads.lead_id 
         ORDER BY h.entry_time DESC LIMIT 1) AS 'NextCallDate',
        leads.email AS 'Email'
    FROM leads";
        
    $where = " WHERE ";
    $conditions = "";
    

    // ------------------------------------- emp id condition ------------------------------------------
        $conditions .= " assigned_to_id IN ($emp_ids)";

    // ------------------------------------- filters -------------------------------------------------
    $allowedKeys = ['city', 'property'];
    // not this way
    if (!empty($filters)) {
        foreach ($filters as $key => $value) {
            if (in_array($key, $allowedKeys) && strlen($value) > 0) {
                $conditions .= " AND $key = '$value'";
            }
        }

    }
    

// status filter
if (!empty($filters['status'])) {
    $status_string = "status LIKE '%" . str_replace(" ", "%", $filters['status']) . "%'";
    error_log($status_string . " is the status");
    $conditions .= " AND (" . $status_string . ")";
}

    
    // source filter
    if (!empty($filters['source'])){
        $source_string = implode(',' , array_map(function($source) { return "'$source'"; }, $filters["source"]));
        $conditions .= " AND source in (" . $source_string .")";
    }

    // entry and next call date filters 
    if (!empty($filters["entryDate"])) {
        $conditions .= " AND STR_TO_DATE('" . $filters['entryDate']['start'] . "', '%Y-%m-%d') <= DATE(lead_entry_time) ";
        $conditions .= " AND DATE(lead_entry_time) <= STR_TO_DATE('" . $filters['entryDate']['end'] . "', '%Y-%m-%d') ";
    }
    $next_call_date_query = "(SELECT 
                                DATE(h.next_update_time) 
                            FROM history h 
                            WHERE 
                                h.lead_id = leads.lead_id 
                              ORDER BY 
                                h.entry_time DESC LIMIT 1)";
    if (!empty($filters["nextCallDate"])) {
        $conditions .= " AND STR_TO_DATE('" . $filters['nextCallDate']['start'] . "', '%Y-%m-%d') <= {$next_call_date_query} ";
        $conditions .= " AND {$next_call_date_query} <= STR_TO_DATE('" . $filters['nextCallDate']['end'] . "', '%Y-%m-%d') ";
    }



    
    // search query filter
    if (!empty($search_query)) {
        $search_query_string = "  AND (
                            leads.name LIKE '%?%'
                            OR leads.city LIKE '%?%'
                            OR leads.status LIKE '%?%'
                            OR leads.contact LIKE '%?%'
                            OR leads.email LIKE '%?%'
                            OR leads.property LIKE '%?%'
                            OR leads.source LIKE '%?%'
                            OR leads.lead_id LIKE '%?%'
                        )";
        $search_query_string = str_replace('?', "$search_query", $search_query_string);
        $conditions .= $search_query_string;
    }

    $query_total .= $where . $conditions;
    
    
    // echo "-------------------------Debugging ---------------------------------";
    // echo "Total query is ".$query_total;



    // pagination and page count query
    $query_total .= " ORDER BY lead_entry_time DESC LIMIT $offset, $limit";
    $page_count_query = "SELECT COUNT(*) AS 'total' FROM leads" . ($emp_ids !== 'su' ? " WHERE assigned_to_id IN ($emp_ids)": "");

    if (!empty($filters) || !empty($search_query)) {
        $page_count_query = "SELECT COUNT(*) AS 'total' FROM leads " .$where .$conditions;
    }


    // retrieving page number and page count 
    $page_number = $data['page_number'] ?? 1;
    $item_count = query_call_single_row($conn, $page_count_query)["total"];
    $page_count = $item_count == 0 ? 1 : ceil($item_count / $page_size);
    
    
    // running the big queries ( here it is the paginated Lead query )
    $LeadsData = query_call_all_rows( $conn , $query_total);


    // Response to send to client
    echo json_encode(apiResponse(200, '', ['LeadsData' => $LeadsData,
                                        'PageCount' => $page_count,
                                        'DataCount' => $item_count,
                                        "CurrentPage" => $page_number ,
                                        "Filters" => $filters,
                                        'SearchQuery' => $search_query
                                    ]));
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

