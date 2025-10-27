<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $property_id = $data['property_id'] ?? 0;
    $wing_id = $data['wing_id'] ?? 0;

    // null handling 
    if($property_id === 0 || $wing_id === 0) {
        echo json_encode(apiResponse(400, 'Property ID and wing ID are required'));
        exit;
    }


    // data not found handling
    $check_query = "SELECT 
                    count(*) as count from wing 
                    where 
                    property_id = {$data['property_id']} 
                    and 
                    id = {$data['wing_id']}";

    $count = query_call_single_row($conn , $check_query)['count'];
    if($count === 0) {
        echo json_encode(apiResponse(404, 'Wing associated with flat not found'));
        exit;
    }
    
    


    $facingOptions = ["West" , "East" , "South" , "North"];


    // ------------------ configuration options ------------------------------------------

    $config_query = "select configuration as config from configuration";
    $configResult = query_call_all_rows($conn, $config_query);
    $configurationOptions = [];
    foreach ($configResult as $configRow) {
        $configurationOptions[] = $configRow["config"];
    }


    $floorQuery = "SELECT total_floors FROM wing WHERE id = {$wing_id}";
    $totalFloors = query_call_single_row($conn, $floorQuery)["total_floors"] ?? 0;

    $floorOptions = [];
    for ($i = 1; $i <= $totalFloors; $i++) {
        $floorOptions[] = $i;
    }

    $wingQuery = "SELECT name, id FROM wing WHERE property_id = {$property_id}";
    $wingResult = query_call_all_rows($conn, $wingQuery);
    $wingOptions = [];
    foreach ($wingResult as $wingRow) {
        $wingOptions[$wingRow['name']] = $wingRow['id'];
    }

    $responsedata = [
        "facingOptions" => $facingOptions,
        "configurationOptions" => $configurationOptions,
        "floorOptions" => $floorOptions,
        "wingOptions" => $wingOptions
    ];

    echo json_encode(apiResponse(200, 'Success', $responsedata));

}
