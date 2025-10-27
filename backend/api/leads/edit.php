<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");



if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $data = json_decode(file_get_contents('php://input'), true);

    $update_details = $data["update_details"] ?? [];
    $lead_id = $data["lead_id"] ?? [];

    if (empty($lead_id)) {
        echo json_encode(apiResponse(400, 'Lead ID is required'));
        exit;
    }

    if (empty($update_details)) {
        echo json_encode(apiResponse(400, 'Update details are required'));
        exit;
    }
    $lead_info_query = "update leads set ";

    $allowed_keys = array("name", "contact", "email", "state", "city", "country");
    $set_clauses = array();

    foreach ($update_details as $key => $value) {
        if (in_array($key, $allowed_keys)) {
            $set_clauses[] = "$key = '$value'";
        } else {
            echo json_encode(apiResponse(400, "Invalid field: $key"));
            exit;
        }
    }

    if (!empty($set_clauses)) {
        $lead_info_query .= implode(", ", $set_clauses);
    } else {
        echo json_encode(apiResponse(400, "No valid fields provided for update"));
        exit;
    }


    $lead_info_query .= " where lead_id = '$lead_id'";

    $stmt = $conn->prepare($lead_info_query);
    $stmt->execute();

    
    echo json_encode(apiResponse(statusCode:200, msg:'Details updated successfully.'));




}
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "Method not allowed"));
    exit;
}
