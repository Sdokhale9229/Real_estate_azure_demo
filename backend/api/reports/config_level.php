<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER["REQUEST_METHOD"] === 'GET'){
    // -------------------------- getting dropdown options --------------------------
    $query1 = "SELECT 
                DISTINCT(property) as property,pid as property_id
            from leads
            WHERE pid is not null";

    $query2 = " SELECT 
                    configuration
                    FROM
                       configuration";   
    
    $dropdownPropertyOptions = array_map(function($row){
        return ["id" => $row['property_id'] , "name" => $row['property'] ];
    }, query_call_all_rows( $conn , $query1));
    $dropdownconfigurations = array_map(function($row) {
        return $row['configuration'];
    }, query_call_all_rows($conn, $query2));

    echo json_encode(apiResponse(200,"Dropdown options retrieved successfully",[
                                                            "dropdownOptions" => $dropdownPropertyOptions,
                                                            "dropdownConfigurations" => $dropdownconfigurations
                                                        ]));
    exit;
}

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $filters = $data["filters"] ?? [];
    
    $query = "SELECT 
        configuration AS type, 
        COUNT(*) AS count, 
        SUM(amount) AS value, 
        CONCAT(ROUND(AVG(sales_area), 0), ' sqft') AS `sale area`
    FROM 
        flat
    ";


    $allowedKeys = ["property_id" , "configuration"];
    
    $queryFilter = '';
    foreach($filters as $key => $value){
        if(in_array($key, $allowedKeys)){
            if(!empty($queryFilter)){
                $queryFilter .= " AND ";
            }
            $queryFilter .= " $key = '$value' ";
        }
    }
    
    if(!empty($queryFilter)){
        $query .= "    WHERE " . $queryFilter;
    }

    $group_by = "
    GROUP BY 
        configuration";

    $query .= $group_by;




    $row = query_call_all_rows($conn , $query);

    
    echo json_encode(apiResponse(200,"retreived data successfully",$row));

    mysqli_close($conn);
    exit;
}
?>
