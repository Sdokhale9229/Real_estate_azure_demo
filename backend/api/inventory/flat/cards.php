<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $property_id = $data['property_id'] ?? null;

    if (empty($property_id) || !preg_match('/^\d+$/', $property_id)) {
        echo json_encode(apiResponse(400, 'Valid Property ID is required'));
        exit;
    }

    $query = "SELECT 
            'Total' as status, 
            count(*) as count 
        from 
            flat
        where 
            status in ('Available', 'Blocked','Booked' ) and property_id = $property_id
        union all
        select 
            status, 
            count(*) as count 
        from 
            flat 
        where 
            status in ('Available', 'Blocked','Booked') and property_id = $property_id
        group by 
            status
        ";

    $result = query_call_all_rows($conn, $query);

    echo json_encode(apiResponse(200, "Inventory Stats Retrieved Successfully", $result));
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    header("Access-Control-Allow-Origin: *");
    exit;
} else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit;
}
