<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Retrieve data from the request body
    $data = json_decode(file_get_contents('php://input'), true);
    
    $remark_by_emp_id = $data['remark_by_emp_id'] ?? null;
    $comment = $data['comment'] ?? null;
    $lead_id = $data['lead_id'] ?? null;

    if (is_null($remark_by_emp_id) || is_null($comment) || is_null($lead_id)) {
        echo json_encode(apiResponse(400, 'Remark by Employee ID and Comment are required'));
        exit;
    }


    $query = "INSERT INTO `history`
    (`lead_id`, `remark_by_emp_id`, `remark`) 
    VALUES 
    ('{$lead_id}',{$remark_by_emp_id},'{$comment}');";

    $result = $conn->query($query);

    if ($result) { 
        echo json_encode(apiResponse(200, 'Remark added successfully'));
    } else {
        echo json_encode(apiResponse(400, 'Failed to add remark: ' . $conn->error));
    }

    $conn->close();
    exit;
}

elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit;
}
