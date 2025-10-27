<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $config_query = "SELECT id,status as name FROM disposition";

    $status_data = query_call_all_rows($conn, $config_query);

    echo json_encode(apiResponse(200, "Success", ["statusData" => $status_data], true));
    


}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!isset($data['statusData'])) {
        echo json_encode(apiResponse(400, "Error: status object is missing", [], true));
        exit;
    }

    $status_query = "SELECT id,status as name FROM disposition";
    $status_from_db = query_call_all_rows($conn, $status_query);

    $statusData = $data['statusData'];
    
    $toDelete = [];
    $toEdit = [];
    $toAdd = [];

    foreach ($statusData as $status) {
        $found = false;
        foreach ($status_from_db as $dbStatus) {
            if ($status['id'] === $dbStatus['id']) {
                $found = true;
                $toEdit[] = $status;
                break;
            }
        }
        if (!$found) {
            if (is_null($status['id'])) {
                $toAdd[] = $status;
            }
        }
    }

    foreach ($status_from_db as $dbStatus) {
        $found = false;
        foreach ($statusData as $status) {
            if ($status['id'] === $dbStatus['id']) {
                $found = true;
                break;
            }
        }
        if (!$found) {
            $toDelete[] = $dbStatus;
        }
    }

    // toDelete
    foreach ($toDelete as $status) {
        $delete_query = "DELETE FROM disposition WHERE id = {$status['id']}";
        if (!$conn->query($delete_query)) {
            echo json_encode(apiResponse(500, "Failed to delete status", ['error' => $conn->error], true));
            exit;
        }
    }
    // toEdit
    foreach ($toEdit as $status) {
        $edit_query = "UPDATE disposition SET status = '{$status['name']}' WHERE id = {$status['id']}";
        if (!$conn->query($edit_query)) {
            echo json_encode(apiResponse(500, "Failed to update status", ['error' => $conn->error], true));
            exit;
        }
    }
    // toAdd
    foreach ($toAdd as $status) {
        $add_query = "INSERT INTO disposition (status) VALUES ('{$status['name']}')";
        if (!$conn->query($add_query)) {
            echo json_encode(apiResponse(500, "Failed to add status", ['error' => $conn->error], true));
            exit;
        }
    }
    
    // production echo
    echo json_encode(apiResponse(200, "Status changes applied successfully.", [], true));

    // debugging echo 
    // echo json_encode(apiResponse(200 , "Success", ["toDelete" => $toDelete, "toEdit" => $toEdit, "toAdd" => $toAdd], true));

}

