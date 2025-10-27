<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $partner_id = $data['partner_id'] ?? null;

    if (is_null($partner_id)) {
        echo json_encode(apiResponse(400, 'Partner ID is required'));
        exit;
    }

    $query = "DELETE FROM partner WHERE partner_id = {$partner_id}";

    $result = $conn->query($query);

    if ($result) {
        echo json_encode(apiResponse(200, 'Partner deleted successfully'));
    } else {
        echo json_encode(apiResponse(400, 'Failed to delete Partner: ' . $conn->error));
    }

    $conn->close();

    exit;

}
else if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}
else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, 'Method Not Allowed', []));
    exit;
}