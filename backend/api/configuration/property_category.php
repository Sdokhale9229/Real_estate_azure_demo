<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $property_category_query = "SELECT id, category AS Category FROM property_category";

    $property_category_data = query_call_all_rows($conn, $property_category_query);

    echo json_encode(apiResponse(200, "Success", ["propertyCategoryData" => $property_category_data], true));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['propertyCategoryData'])) {
        echo json_encode(apiResponse(400, "Error: propertyCategory object is missing", [], true));
        exit;
    }

    $property_category_query = "SELECT id, category AS Category FROM property_category";
    $property_category_from_db = query_call_all_rows($conn, $property_category_query);

    $propertyCategoryData = $data['propertyCategoryData'];
    
    $toDelete = [];
    $toEdit = [];
    $toAdd = [];

    foreach ($propertyCategoryData as $propertyCategory) {
        $found = false;
        foreach ($property_category_from_db as $dbCategory) {
            if ($propertyCategory['id'] === $dbCategory['id']) {
                $found = true;
                $toEdit[] = $propertyCategory;
                break;
            }
        }
        if (!$found) {
            if (is_null($propertyCategory['id'])) {
                $toAdd[] = $propertyCategory;
            }
        }
    }

    foreach ($property_category_from_db as $dbCategory) {
        $found = false;
        foreach ($propertyCategoryData as $propertyCategory) {
            if ($propertyCategory['id'] === $dbCategory['id']) {
                $found = true;
                break;
            }
        }
        if (!$found) {
            $toDelete[] = $dbCategory;
        }
    }

    // toDelete
    foreach ($toDelete as $propertyCategory) {
        $delete_query = "DELETE FROM property_category WHERE id = {$propertyCategory['id']}";
        if (!$conn->query($delete_query)) {
            echo json_encode(apiResponse(500, "Failed to delete property category", ['error' => $conn->error], true));
            exit;
        }
    }

    // toEdit
    foreach ($toEdit as $propertyCategory) {
        $edit_query = "UPDATE property_category SET category = '{$propertyCategory['Category']}' WHERE id = {$propertyCategory['id']}";
        if (!$conn->query($edit_query)) {
            echo json_encode(apiResponse(500, "Failed to update property category", ['error' => $conn->error], true));
            exit;
        }
    }

    // toAdd
    foreach ($toAdd as $propertyCategory) {
        $add_query = "INSERT INTO property_category (category) VALUES ('{$propertyCategory['Category']}')";
        if (!$conn->query($add_query)) {
            echo json_encode(apiResponse(500, "Failed to add property category", ['error' => $conn->error], true));
            exit;
        }
    }
    
    // production echo
    echo json_encode(apiResponse(200, "Property category changes applied successfully.", [], true));

    // debugging echo 
    // echo json_encode(apiResponse(200 , "Success", ["toDelete" => $toDelete, "toEdit" => $toEdit, "toAdd" => $toAdd], true));
}

