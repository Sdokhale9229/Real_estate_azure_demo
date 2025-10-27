<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  
    $query = "SELECT id, bank_name FROM bank_loan_provider";

    $result_set = query_call_all_rows($conn, $query);

    if ($result_set && count($result_set) > 0) {
        echo json_encode(apiResponse(200, " details fetched successfully.", $result_set));
    } else {
        echo json_encode(apiResponse(404, 'No found for the provided criteria'));
    }

    mysqli_close($conn);
}
?>