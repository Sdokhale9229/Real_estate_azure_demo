<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $property_query = "select 
	id,
    property_type,
    property_category
		from property_type";

    $property_data = query_call_all_rows($conn, $property_query);
    $type_data = array_map(function($item) {
        return $item['category'];
    }, query_call_all_rows( $conn , "select * from property_category"));

    echo json_encode(apiResponse(200, "Success", ["propertyData" => $property_data,
                                                         "categoryData" => $type_data
                                                    ], true));
    
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['propertyData'])) {
        echo json_encode(apiResponse(400, "Error: property object is missing", [], true));
        exit;
    }
    $property_query = "SELECT 
                        id,
                        property_type,
                        property_category
                FROM property_type";
    $property_from_db = query_call_all_rows($conn, $property_query);

    $propertyData = $data['propertyData'];

    $toDelete = [];
    $toEdit = [];
    $toAdd = [];

    foreach ($propertyData as $property) {
        $found = false;
        foreach ($property_from_db as $dbproperty) {
            if ($property['id'] === $dbproperty['id']) {
                $found = true;
                $toEdit[] = $property;
                break;
            }
        }
        if (!$found) {
            if (is_null($property['id'])) {
                $toAdd[] = $property;
            }
        }
    }
    foreach ($property_from_db as $dbproperty) {
        $found = false;
        foreach ($propertyData as $property) {
            if ($property['id'] === $dbproperty['id']) {
                $found = true;
                break;
            }
        }
        if (!$found) {
            $toDelete[] = $dbproperty;
        }
    }


     // toDelete
     foreach ($toDelete as $property) {
        $delete_query = "DELETE FROM property_type WHERE id = {$property['id']}";
        if (!$conn->query($delete_query)) {
            echo json_encode(apiResponse(500, "Failed to delete property", ['error' => $conn->error], true));
            exit;
        }
    }

    // toEdit
    foreach ($toEdit as $property) {
        $edit_query = "UPDATE property_type SET property_type = '{$property['property_type']}', property_category = '{$property['property_category']}' WHERE id = {$property['id']}";
        if (!$conn->query($edit_query)) {
            echo json_encode(apiResponse(500, "Failed to update property", ['error' => $conn->error], true));
            exit;
        }
    }

     // toAdd
     foreach ($toAdd as $property) {
        $add_query = "INSERT INTO property_type (property_type , property_category) VALUES ('{$property['property_type']}','{$property['property_category']}')";
        if (!$conn->query($add_query)) {
            echo json_encode(apiResponse(500, "Failed to add property", ['error' => $conn->error], true));
            exit;
        }
    }

 // production echo
 echo json_encode(apiResponse(200, "property changes applied successfully.", [], true));


//  testing echo
// echo json_encode(apiResponse(200 , "Success", ["toDelete" => $toDelete, "toEdit" => $toEdit, "toAdd" => $toAdd], true));

}    