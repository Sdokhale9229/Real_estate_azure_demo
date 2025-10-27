<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $source_query = "select
                id,
                source,
                source_type
              from lead_source";

    $source_data = query_call_all_rows($conn, $source_query);
    
    $source_type_options = ["Direct" ,"Advertisement", "Referral" ,"Other"];

    echo json_encode(apiResponse(200, "Success", ["sourceData" => $source_data,"sourceTypeOptions" => $source_type_options]), true);
    


}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['sourceData'])) {
        echo json_encode(apiResponse(400, "Error: source object is missing", [], true));
        exit;
    }

    $source_query = "select
                id,
                source,
                source_type
              from lead_source";
    $source_from_db = query_call_all_rows($conn, $source_query);

    $sourceData = $data['sourceData'];
    
    $toDelete = [];
    $toEdit = [];
    $toAdd = [];

    foreach ($sourceData as $source) {
        $found = false;
        foreach ($source_from_db as $dbsource) {
            if ($source['id'] === $dbsource['id']) {
                $found = true;
                $toEdit[] = $source;
                break;
            }
        }
        if (!$found) {
            if (is_null($source['id'])) {
                $toAdd[] = $source;
            }
        }
    }

    foreach ($source_from_db as $dbsource) {
        $found = false;
        foreach ($sourceData as $source) {
            if ($source['id'] === $dbsource['id']) {
                $found = true;
                break;
            }
        }
        if (!$found) {
            $toDelete[] = $dbsource;
        }
    }

    // toDelete
    foreach ($toDelete as $source) {
        $delete_query = "DELETE FROM lead_source WHERE id = {$source['id']}";
        if (!$conn->query($delete_query)) {
            echo json_encode(apiResponse(500, "Failed to delete source", ['error' => $conn->error], true));
            exit;
        }
    }
    // toEdit
    foreach ($toEdit as $source) {
        $edit_query = "UPDATE lead_source SET source = '{$source['source']}', source_type = '{$source['source_type']}' WHERE id = {$source['id']}";
        if (!$conn->query($edit_query)) {
            echo json_encode(apiResponse(500, "Failed to update source", ['error' => $conn->error], true));
            exit;
        }
    }
    // toAdd
    foreach ($toAdd as $source) {
        $add_query = "INSERT INTO lead_source (source, source_type) VALUES ('{$source['source']}', '{$source['source_type']}')";
        if (!$conn->query($add_query)) {
            echo json_encode(apiResponse(500, "Failed to add source", ['error' => $conn->error], true));
            exit;
        }
    }
    
    // production echo
    echo json_encode(apiResponse(200, "Source changes applied successfully.", [], true));

    // debugging echo 
    // echo json_encode(apiResponse(200 , "Success", ["toDelete" => $toDelete, "toEdit" => $toEdit, "toAdd" => $toAdd], true));

}

