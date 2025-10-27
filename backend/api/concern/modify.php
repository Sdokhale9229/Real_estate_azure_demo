<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    $statusOptions = [
        // "Pending" , 
        "Resolved"];

    echo json_encode(apiResponse(200, "Success", ["statusOptions" => $statusOptions], true));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $data = json_decode(file_get_contents('php://input'), true);

    $ids = $data['ids'] ?? [];

    $status = $data['status'] ?? [];

    $comment = $data['comment'] ?? "";


    // empty non empty validation 
    if (empty($ids) || empty($status)) {
        echo json_encode(apiResponse(400, "Error: Missing ids or status", [], false));
        exit;
    }

    // integer validation for ids
    foreach ($ids as $id) {
        if (!is_numeric($id)) {
            echo json_encode(apiResponse(400, "Error: Invalid id in list", [], false));
            exit;
        }
    }

    // prepare the ids for the query ( input is comma separated values )
    $idString = implode(',', $ids);
    $query = "UPDATE concern SET status = '{$status}' , comment = '{$comment}' WHERE id in ({$idString})";

    try {
        $stmt = $conn->prepare($query);
        $stmt->execute();

        $conn->commit();

        echo json_encode(apiResponse(200, "Concern updated successfully", $data, true));

    } catch (Exception $e) {

        $conn->rollBack();

        echo json_encode(apiResponse(500, "Error updating concern", [], false));
    }


}





?>