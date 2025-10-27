<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $config_query = "SELECT id,configuration as name FROM configuration";

    $config_data = query_call_all_rows($conn, $config_query);

    echo json_encode(apiResponse(200, "Success", ["configurationData" => $config_data], true));
    


}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['configurationData'])) {
        echo json_encode(apiResponse(400, "Error: configurationData key is missing", [], true));
        exit;
    }

    $config_query = "SELECT id,configuration as name FROM configuration";
    $config_from_db = query_call_all_rows($conn, $config_query);

    $configurationData = $data['configurationData'];
    
    $toDelete = [];
    $toEdit = [];
    $toAdd = [];

    foreach ($configurationData as $config) {
        $found = false;
        foreach ($config_from_db as $dbConfig) {
            if ($config['id'] === $dbConfig['id']) {
                $found = true;
                $toEdit[] = $config;
                break;
            }
        }
        if (!$found) {
            if (is_null($config['id'])) {
                $toAdd[] = $config;
            }
        }
    }

    foreach ($config_from_db as $dbConfig) {
        $found = false;
        foreach ($configurationData as $config) {
            if ($config['id'] === $dbConfig['id']) {
                $found = true;
                break;
            }
        }
        if (!$found) {
            $toDelete[] = $dbConfig;
        }
    }

    // toDelete
    foreach ($toDelete as $config) {
        $delete_query = "DELETE FROM configuration WHERE id = {$config['id']}";
        if (!$conn->query($delete_query)) {
            echo json_encode(apiResponse(500, "Failed to delete configuration", ['error' => $conn->error], true));
            exit;
        }
    }
    // toEdit
    foreach ($toEdit as $config) {
        $edit_query = "UPDATE configuration SET configuration = '{$config['name']}' WHERE id = {$config['id']}";
        if (!$conn->query($edit_query)) {
            echo json_encode(apiResponse(500, "Failed to update configuration", ['error' => $conn->error], true));
            exit;
        }
    }
    // toAdd
    foreach ($toAdd as $config) {
        $add_query = "INSERT INTO configuration (configuration) VALUES ('{$config['name']}')";
        if (!$conn->query($add_query)) {
            echo json_encode(apiResponse(500, "Failed to add configuration", ['error' => $conn->error], true));
            exit;
        }
    }
    
    // production echo
    echo json_encode(apiResponse(200, "Configuration changes applied successfully.", [], true));

    // debugging echo 
    // echo json_encode(apiResponse(200 , "Success", ["toDelete" => $toDelete, "toEdit" => $toEdit, "toAdd" => $toAdd], true));

}
