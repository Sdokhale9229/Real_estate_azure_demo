<?php
header("Access-Control-Allow-Origin: *");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");



if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $property_id = $_GET['property_id'] ?? 0;
    if (!$property_id) {
        echo json_encode(apiResponse(400, 'Property ID is required'));
        exit;
    }
    
    $query_total = "SELECT 
                    COUNT(*) AS total,
                    SUM(IF(status = 'Available', 1, 0)) AS available,
                    SUM(IF(status = 'Booked', 1, 0)) AS booked,
                    SUM(IF(status = 'Blocked', 1, 0)) AS blocked
                    FROM flat
                    WHERE property_id = ?";

    $stmt = mysqli_prepare($conn, $query_total);
    mysqli_stmt_bind_param($stmt, 'i', $property_id);


    if (!$stmt) {
        echo json_encode(array('error' => 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit;
    }
    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(array('error' => 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
        exit;
    }

    if ($result) {
        $result_set = mysqli_stmt_get_result($stmt);
        $output = [];
        while ($row = mysqli_fetch_assoc($result_set)) {
            $output[] = $row;
        }
        // use the $output to fill the totalFlatsNumbers JSON object
        $totalFlatsNumbers = [
            ["type" => "total", "number" => $output[0]['total']],
            ["type" => "available", "number" => $output[0]['available']],
            ["type" => "booked", "number" => $output[0]['booked']],
            ["type" => "blocked", "number" => $output[0]['blocked']],
        ];
        echo json_encode(apiResponse(200, "Inventory details fetched successfully.", $totalFlatsNumbers));
    } else {
        echo apiResponse(400 , json_encode(array('error' => 'Failed to execute query')));
    }


    mysqli_close($conn);
}

