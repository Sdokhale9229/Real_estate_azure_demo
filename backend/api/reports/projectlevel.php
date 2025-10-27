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
                  name As Property,
                  id as pid
            from property
          where id is not null";
     
    $dropdownOptions = query_call_all_rows( $conn , $query);

    echo json_encode(apiResponse(200,"Dropdown options retrieved successfully",[
                                "dropdownOptions" => $dropdownOptions
                              ]));
    exit;
}

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $property_id = $data["property_id"];

    if (is_null($property_id) || !preg_match('/^[0-9]+$/', $property_id)) {
        echo json_encode(apiResponse(400, "Property ID is required and should be a valid integer"));
        exit;
    }

    // Validate date format (YYYY-MM-DD)
    $from_date = DateTime::createFromFormat('Y-m-d', $data['from_date']);
    $to_date = DateTime::createFromFormat('Y-m-d', $data['to_date']);

    if (!$from_date || !$to_date) {
        echo json_encode(apiResponse(400, "Invalid date format.", ['error' => 'The date format should be YYYY-MM-DD.']));
        exit;
    }

    $from_date = $data['from_date'];
    $to_date = $data['to_date'];
    
    $query = "SELECT CONCAT(status, ' Flats ') AS TypeOfFlat,
                  COUNT(*) AS Count,
                  CONCAT('₹ ', FLOOR(AVG(amount))) AS AgreementValue,
                  CONCAT(FLOOR(AVG(sales_area)), ' sqft') AS SalesArea,
                  FLOOR(AVG(amount) / AVG(sales_area)) AS AverageRate
              FROM flat
              WHERE property_id = {$property_id}
              AND DATE(entry_time) >= '{$from_date}' 
              AND DATE(entry_time) <= '{$to_date}'
              GROUP BY status";
    
    
    $result = query_call_all_rows($conn,$query);

echo json_encode(apiResponse(200,"Project  retrieved successfully",[
                                                  "projectlevel" => $result
                                                ]));
exit;
}
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}
else {
    echo json_encode(apiResponse(405, "Method not allowed. Use POST.", []));
}