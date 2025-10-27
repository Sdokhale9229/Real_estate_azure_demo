<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    
    $propertyOptions = array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT id, name FROM property"));


    $locationOptions = array_map(function($row) {
        return ['name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT DISTINCT city as name from property"));

    $configurationOptions = array_map(function($row) {
        return ['name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT configuration as name from configuration order by name"));



    $filtersOptions = [
        "propertyOptions" => $propertyOptions,
        "locationOptions" => $locationOptions,
        "configurationOptions" => $configurationOptions
        
    ];
    
    
    
    echo json_encode(apiResponse(200, '', $filtersOptions));
}

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    
    $data = json_decode(file_get_contents('php://input'), true);
    $filters = $data['filters'] ?? []; 
    $search_query = $data['search_query'] ?? null;
    $page_number = $data["page_number"] ?? 1;
    $page_size = 20;
    $offset = ($page_number * $page_size) - $page_size ?? 0;
    $limit = $page_size ?? 20;

    
    
    $query_total = "
        SELECT
        
        c.id as id,
        c.id as regId,
        l.name as clientName,
        p.name as propertyName,
        f.configuration as configurations,
        w.name as wing,
        f.flat_no as flatno,
        c.amount as pendingAmount,
        null as nextCallDate,
        p.city as location,
        f.status as status,
        null as comment, 
        l.contact as mobile,
        l.email as mail
        
        
        from customer c
        	inner join flat f on c.customer_id = f.sold_to_customer_id
        	inner join wing w on w.id = f.wing_id
        	inner join property p on p.id = f.property_id
            inner join leads l on c.lead_id = l.lead_id 
    ";
    
    
    
    // filters and search 
    
    $where = "WHERE ";
    if (!is_null($search_query) or !empty($filters)) {
        $query_total .= $where;
    }

    if (!is_null($search_query)) {
        $searchConditions = [];
        $search_query = trim($search_query);
        $searchFields = ['l.name', 'c.id'];
        
        foreach ($searchFields as $field) {
            $searchConditions[] = "$field LIKE '%$search_query%'";
        }
        
        if (!empty($searchConditions)) {
            $query_total .= "(" . implode(' OR ', $searchConditions) . ")";
        }
    }

    if (!empty($filters)){
        if(!is_null($search_query)){
            $query_total .= " AND ";
        }

        $allowedKeys = [
            'property_id' => 'c.property_id',
            'location' => 'p.city',
            'configurations' => 'f.configuration'
        ];
        $filterConditions = [];
        foreach ($filters as $key => $value) {
            if (array_key_exists($key, $allowedKeys) && strlen($value) > 0) {
                $filterConditions[] = "$allowedKeys[$key] = '$value'";
            }
        }

        if (!empty($filterConditions)) {
            $query_total .= implode(' AND ', $filterConditions);
        }


    }


    
    
    
    
    

    
    
    
    
    
    
    
    
    // pagination
    $query_total .= " ORDER BY lead_entry_time DESC LIMIT $offset, $limit";


    // final call row
    $customers = query_call_all_rows($conn, $query_total);
    
    
    
    
    
    
    // page count query 
    $count_query = "SELECT COUNT(*) as count
                FROM (
                 {$query_total}
                ) AS subquery;
                ";
    $count =  query_call_single_row($conn, $count_query)["count"];
    
    $final_data = [
        "data_count" => $count,
        "page_number" => $page_number,
        "customers" => $customers
        ];
    
    
    echo json_encode(apiResponse(200, '', $final_data));
} 
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}

else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, 'Method Not Allowed'));
    exit;
}