<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $property_id = $data['property_id'] ?? null;

    if (empty($property_id)) {
        echo json_encode(apiResponse(400, "Invalid Property ID", [], true));
        exit;
    }

    if (!preg_match('/^[0-9]+$/', $property_id)) {
        echo json_encode(apiResponse(400, "Invalid Property ID. It should be a number.", [], true));
        exit;
    }


    $query_property_data_query = "SELECT
                            name ,
                            owner_name as ownerName,
                            owner_mobile_number as mobileNumber,
                            description,
                            type,
                            category,
                            size as sqft,
                            costmin,
                            costmax,
                            areamin,
                            areamax,
                            amenities,
                            null as coverphoto
                    from 
                    property
                    where id = ".$property_id;
    
    $property_result = query_call_single_row($conn , $query_property_data_query);

    // inject cover image
    $file_path = "/images/property/" . str_replace(' ', '_', $property_result['name']) . "_" . $property_id;
    $base_path = $_SERVER['DOCUMENT_ROOT'] . $file_path;
    $file_url =  'http://'."192.168.1.140". ':' . "3000" . $file_path;
    $extensions = ['jpg', 'jpeg', 'png']; // Add more extensions if needed
    $cover = null;
    
    foreach ($extensions as $ext) {
        $cover_path = $base_path . "/coverphoto." . $ext;
        $cover_url = $file_url . "/coverphoto." . $ext;
        if (file_exists($cover_path)) {
            $cover = $cover_url;
            break;
        }
    }
    $property_result['coverphoto'] = $cover;


    $query_wings = "SELECT 
                id,
                name as wingName,
                coalesce(total_floors, 0) as floorsCount,
                coalesce(total_flats, 0) as flatsCount
            from wing where property_id=".$property_id;

    $wings_result = query_call_all_rows($conn, $query_wings);

    $total_result = $property_result;

    $total_result["wingList"] = $wings_result;




    //--------------------------- sending options in response too now -------------------------
    $typeOptions = array_map(function($row) {
        return $row['property_type'];
    }, query_call_all_rows($conn, "SELECT DISTINCT(property_type) FROM property_type"));

    $categoryOptions = array_map(function($row) {
        return $row['property_category'];
    }, query_call_all_rows($conn, "SELECT DISTINCT(property_category) FROM property_type"));

    $amenitiesOptions = array_map(function($row) {
        return $row['amenities'];
    }, query_call_all_rows($conn, "SELECT amenities from property_amenities"));


    $result = [
        'info' => $total_result,
        'options' => [
            'typeOptions' => $typeOptions,
            'categoryOptions' => $categoryOptions, 
            'amenitiesOptions' => $amenitiesOptions
        ]
    ];
    echo json_encode(apiResponse(200, "Success", $result, true));
    exit;
}
