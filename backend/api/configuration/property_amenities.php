<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $amenities_query = "SELECT id, amenities as name FROM property_amenities";

    $amenities_data = query_call_all_rows($conn, $amenities_query);

    echo json_encode(apiResponse(200, "Success", ["amenitiesData" => $amenities_data], true));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['amenitiesData'])) {
        echo json_encode(apiResponse(400, "Error: amenities object is missing", [], true));
        exit;
    }

    $amenities_query = "SELECT id, amenities as name FROM property_amenities";
    $amenities_from_db = query_call_all_rows($conn, $amenities_query);

    $amenitiesData = $data['amenitiesData'];
    
    $toDelete = [];
    $toEdit = [];
    $toAdd = [];

    foreach ($amenitiesData as $amenity) {
        $found = false;
        foreach ($amenities_from_db as $dbAmenity) {
            if ($amenity['id'] === $dbAmenity['id']) {
                $found = true;
                $toEdit[] = $amenity;
                break;
            }
        }
        if (!$found) {
            if (is_null($amenity['id'])) {
                $toAdd[] = $amenity;
            }
        }
    }

    foreach ($amenities_from_db as $dbAmenity) {
        $found = false;
        foreach ($amenitiesData as $amenity) {
            if ($amenity['id'] === $dbAmenity['id']) {
                $found = true;
                break;
            }
        }
        if (!$found) {
            $toDelete[] = $dbAmenity;
        }
    }

    // toDelete
    foreach ($toDelete as $amenity) {
        $delete_query = "DELETE FROM property_amenities WHERE id = {$amenity['id']}";
        if (!$conn->query($delete_query)) {
            echo json_encode(apiResponse(500, "Failed to delete amenity", ['error' => $conn->error], true));
            exit;
        }
    }

    // toEdit
    foreach ($toEdit as $amenity) {
        $edit_query = "UPDATE property_amenities SET amenities = '{$amenity['name']}' WHERE id = {$amenity['id']}";
        if (!$conn->query($edit_query)) {
            echo json_encode(apiResponse(500, "Failed to update amenity", ['error' => $conn->error], true));
            exit;
        }
    }

    // toAdd
    foreach ($toAdd as $amenity) {
        $add_query = "INSERT INTO property_amenities (amenities) VALUES ('{$amenity['name']}')";
        if (!$conn->query($add_query)) {
            echo json_encode(apiResponse(500, "Failed to add amenity", ['error' => $conn->error], true));
            exit;
        }
    }
    
    // production echo
    echo json_encode(apiResponse(200, "Amenities changes applied successfully.", [], true));

    // debugging echo 
    // echo json_encode(apiResponse(200 , "Success", ["toDelete" => $toDelete, "toEdit" => $toEdit, "toAdd" => $toAdd], true));
}


