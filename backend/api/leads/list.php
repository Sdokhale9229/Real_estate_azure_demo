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

else
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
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
        leads.email AS 'Email',

        partner.partner_id AS 'broker_id',
        partner.name AS 'broker_name',
        partner.firm_name AS 'broker_firmName',
        partner.contact AS 'broker_contact'

    FROM leads
    LEFT JOIN partner ON leads.broker_id = partner.partner_id
    ";

    $where = " WHERE ";
    $conditions = "";

    $conditions .= " assigned_to_id IN ($emp_ids)";

    $allowedKeys = ['city', 'property'];
    if (!empty($filters)) {
        foreach ($filters as $key => $value) {
            if (in_array($key, $allowedKeys) && strlen($value) > 0) {
                $conditions .= " AND $key = '" . mysqli_real_escape_string($conn, $value) . "'";
            }
        }
    }

    if (!empty($filters['status'])) {
        $status_string = "status LIKE '%" . str_replace(" ", "%", $filters['status']) . "%'";
        $conditions .= " AND (" . $status_string . ")";
    }

    if (!empty($filters['source'])){
        $source_string = implode(',' , array_map(function($source) use($conn) { return "'" . mysqli_real_escape_string($conn, $source) . "'"; }, $filters["source"]));
        $conditions .= " AND source in (" . $source_string .")";
    }

    if (!empty($filters["entryDate"])) {
        $conditions .= " AND STR_TO_DATE('" . $filters['entryDate']['start'] . "', '%Y-%m-%d') <= DATE(lead_entry_time) ";
        $conditions .= " AND DATE(lead_entry_time) <= STR_TO_DATE('" . $filters['entryDate']['end'] . "', '%Y-%m-%d') ";
    }

    $next_call_date_query = "(SELECT DATE(h.next_update_time) FROM history h WHERE h.lead_id = leads.lead_id ORDER BY h.entry_time DESC LIMIT 1)";

    if (!empty($filters["nextCallDate"])) {
        $conditions .= " AND STR_TO_DATE('" . $filters['nextCallDate']['start'] . "', '%Y-%m-%d') <= {$next_call_date_query} ";
        $conditions .= " AND {$next_call_date_query} <= STR_TO_DATE('" . $filters['nextCallDate']['end'] . "', '%Y-%m-%d') ";
    }

    if (!empty($search_query)) {
        $search_query_esc = mysqli_real_escape_string($conn, $search_query);
        $search_query_string = "  AND (
                            leads.name LIKE '%$search_query_esc%'
                            OR leads.city LIKE '%$search_query_esc%'
                            OR leads.status LIKE '%$search_query_esc%'
                            OR leads.contact LIKE '%$search_query_esc%'
                            OR leads.email LIKE '%$search_query_esc%'
                            OR leads.property LIKE '%$search_query_esc%'
                            OR leads.source LIKE '%$search_query_esc%'
                            OR leads.lead_id LIKE '%$search_query_esc%'
                        )";
        $conditions .= $search_query_string;
    }

    $query_total .= $where . $conditions;
    $query_total .= " ORDER BY lead_entry_time DESC LIMIT $offset, $limit";

    $page_count_query = "SELECT COUNT(*) AS 'total' FROM leads" . ($emp_ids !== 'su' ? " WHERE assigned_to_id IN ($emp_ids)": "");

    if (!empty($filters) || !empty($search_query)) {
        $page_count_query = "SELECT COUNT(*) AS 'total' FROM leads " .$where .$conditions;
    }

    $page_number = $data['page_number'] ?? 1;
    $item_count = query_call_single_row($conn, $page_count_query)["total"];
    $page_count = $item_count == 0 ? 1 : ceil($item_count / $page_size);

    $LeadsData = query_call_all_rows( $conn , $query_total);

    // Nest brokerDetails inside each lead record
    foreach ($LeadsData as &$lead) {
        $lead['brokerDetails'] = [
            'id' => $lead['broker_id'],
            'name' => $lead['broker_name'],
            'firmName' => $lead['broker_firmName'],
            'contact' => $lead['broker_contact'],
        ];
        unset($lead['broker_id'], $lead['broker_name'], $lead['broker_firmName'], $lead['broker_contact']);
    }

    echo json_encode(apiResponse(200, '', ['LeadsData' => $LeadsData,
                                        'PageCount' => $page_count,
                                        'DataCount' => $item_count,
                                        "CurrentPage" => $page_number,
                                        "Filters" => $filters,
                                        'SearchQuery' => $search_query
                                    ]));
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

