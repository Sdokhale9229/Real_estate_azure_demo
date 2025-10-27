<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $query_total = " select * from  customer order by id desc";



    //  SELECT
        
    //     c.id as id,
    //     c.id as regId,
    //     c.name as clientName,
    //     p.name as propertyName,
    //     f.configuration as configurations,
    //     w.name as wing,
    //     f.flat_no as flatno,
    //     c.amount as pendingAmount,
    //     null as nextCallDate,
    //     p.city as location,
    //     f.status as status,
    //     null as comment, 
    //     l.contact as mobile,
    //     l.email as mail
    //     from customer c
    //     	inner join flat f on c.customer_id = f.sold_to_customer_id
    //     	inner join wing w on w.id = f.wing_id
    //     	inner join property p on p.id = f.property_id
    //         inner join leads l on c.lead_id = l.lead_id 












    $postQuery = query_call_all_rows($conn, $query_total);
    echo json_encode(apiResponse(200, '', $postQuery));
} 
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}

else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, 'Method Not Allowed'));
    exit;
}