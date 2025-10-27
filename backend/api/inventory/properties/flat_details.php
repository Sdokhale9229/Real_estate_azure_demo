<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include "$siteroot/api/db_no_redirect.php";
include "$siteroot/api/components/utils.php";

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

  
    $query_cards = "
        SELECT 
            COUNT(*) AS total, 
            SUM(CASE WHEN status = 'booked' THEN 1 ELSE 0 END) AS booked,
            SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) AS available,
            SUM(CASE WHEN status = 'blocked' THEN 1 ELSE 0 END) AS blocked
        FROM flat;
    ";
    
    $result_cards = query_call_single_row($conn, $query_cards);

    $FlatOverviewCards = [
        [
            'text' => "Total Flats",
            'count' => $result_cards['total'],
            'alt' => "TotalFlatsIcon",
        ],
        [
            'text' => "Booked Flats",
            'count' => $result_cards['booked'],
            'alt' => "BookedFlatsIcon",
        ],
        [
            'text' => "Available Flats",
            'count' => $result_cards['available'],
            'alt' => "AvailableFlatsIcon",
        ],
        [
            'text' => "Blocked Flats",
            'count' => $result_cards['blocked'],
            'alt' => "BlockedFlatsIcon",
        ],

    ];

    echo json_encode($FlatOverviewCards);
}
?>
