<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER["REQUEST_METHOD"] === 'GET'){
    // -------------------------- getting dropdown options -----------------------
    $query = "SELECT 
                emp_id as id,
                ename as name 
            from employee";
    

    $dropdownOptions = query_call_all_rows( $conn , $query);

    echo json_encode(apiResponse(200,"Dropdown options retrieved successfully",["dropdownOptions" => $dropdownOptions]));
    exit;


}

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $filters = $data['filters'] ?? [];
    $query = " SELECT 
                emp_name AS empName, 
                name as RecieverName,
                call_time As CallTime,
                callDate,
                dialout as dialoutCount,
				connected_call As ConnectedCallCount,  
                average_call_time As AverageCallTime
        FROM 
        call_report";


    if(empty($filters)){
        $callReport = query_call_all_rows( $conn , $query);
        echo json_encode(apiResponse(200,"Call Report retrieved successfully",["callReport" => $callReport , "appliedFilters" => $filters]));
        exit;
    }

    // -------------------------- filtering -----------------------

    $filters["fromDate"] = $filters["fromDate"] ?? [];
    $filters["toDate"] = $filters["toDate"] ?? [];

    if (!empty($filters["fromDate"]) || !empty($filters["toDate"])) {
        $query .= " WHERE ";
    }

    if (!empty($filters["fromDate"]) && !validateDate($filters["fromDate"])) {
        echo json_encode(apiResponse(400,"fromDate is not a valid date",[]));
        exit;
    }

    if (!empty($filters["fromDate"])) {
        $query .= " callDate >= ".$filters["fromDate"];
        if (!empty($filters["toDate"])) {
            $query .= " AND ";
        }
    }

    if (!empty($filters["toDate"]) && !validateDate($filters["toDate"])) {
        echo json_encode(apiResponse(400,"toDate is not a valid date",[]));
        exit;
    }

    if (!empty($filters["toDate"])) {
        $query .= " callDate <= "."'".$filters["toDate"]."'";
    }

    // filtered query call 
    $callReport = query_call_all_rows( $conn , $query);
    echo json_encode(apiResponse(200,"Call Report retrieved successfully",["callReport" => $callReport , "appliedFilters" => $filters]));
    exit;

}

elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}
else {
    echo json_encode(apiResponse(405, "Method not allowed. Use POST.", []));
}