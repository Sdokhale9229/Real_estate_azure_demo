<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST,OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $query_partners = "
        SELECT
            partner_id AS id,
            name,
            firm_name AS firmName,
            contact,
            address,
            city,
            state,
            country,
            pincode,
            brokerage
        FROM partner;
    ";

    $stmt_partners = mysqli_prepare($conn, $query_partners);

    if (!$stmt_partners) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to prepare partner query', ['error' => mysqli_error($conn)]));
        exit;
    }

    $result_partners = mysqli_stmt_execute($stmt_partners);
    if (!$result_partners) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to execute partner query', ['error' => mysqli_stmt_error($stmt_partners)]));
        exit;
    }

    $result_set_partners = mysqli_stmt_get_result($stmt_partners);
    $partners = [];
    while ($row_partner = mysqli_fetch_assoc($result_set_partners)) {
        $partners[] = $row_partner;
    }

    $count = query_call_single_row($conn,"select count(*) as count from partner")['count'];

    mysqli_stmt_close($stmt_partners);

    $final_data = [
                    'partners' => $partners,
                    'count'=> $count
                  ];

    echo json_encode(apiResponse(200, 'Success', $final_data));

    mysqli_close($conn);
} else if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents("php://input"), true);
    $name = $input['name'] ?? null;
    $firm_name = $input['firmName'] ?? null;
    $contact = $input['contact'] ?? null;
    $address = $input['address'] ?? null;
    $city = $input['city'] ?? null;
    $state = $input['state'] ?? null;
    $country = $input['country'] ?? null;
    $pincode = $input['pincode'] ?? null;
    $brokerage = $input['brokerage'] ?? null;

    $query_insert_partner = "
        INSERT INTO partner (
            name,
            firm_name,
            contact,
            address,
            city,
            state,
            country,
            pincode,
            brokerage
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);
    ";

    $stmt_insert_partner = mysqli_prepare($conn, $query_insert_partner);
    if (!$stmt_insert_partner) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to prepare insert partner query', ['error' => mysqli_error($conn)]));
        exit;
    }

    mysqli_stmt_bind_param($stmt_insert_partner, 'sssssssss', $name, $firm_name, $contact, $address, $city, $state, $country, $pincode, $brokerage);

    $result_insert_partner = mysqli_stmt_execute($stmt_insert_partner);
    if (!$result_insert_partner) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to execute insert partner query', ['error' => mysqli_stmt_error($stmt_insert_partner)]));
        exit;
    }

    mysqli_stmt_close($stmt_insert_partner);

    echo json_encode(apiResponse(200, 'Partner added successfully'));

    mysqli_close($conn);
}
?>
