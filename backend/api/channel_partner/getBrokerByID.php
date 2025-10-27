<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
include '../db_no_redirect.php';
include '../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Read JSON input
    $data = json_decode(file_get_contents('php://input'), true);

    $broker_id = isset($data['id']) ? intval($data['id']) : 0;

    // Validate input
    if (!$broker_id) {
        echo json_encode(apiResponse(400, 'Broker ID is required'));
        exit;
    }

    // Fetch Broker Details (assuming 'brokerage' is a field in the 'brokers' table)
    $query = "SELECT * FROM partner WHERE partner_id = {$broker_id} LIMIT 1";
    $broker_details = query_call_single_row($conn, $query);

    if (!$broker_details) {
        echo json_encode(apiResponse(404, 'Broker not found'));
        exit;
    }

    // Prepare response
    $response = [
        "status" => 200,
        "message" => "Brokerage details retrieved successfully",
        "data" => [
            "broker_id" => $broker_id,
            "brokerage" => isset($broker_details['brokerage']) ? $broker_details['brokerage'] : null,
            "broker_details" => $broker_details
        ]
    ];

    echo json_encode($response);
    mysqli_close($conn);
}

// Handle OPTIONS requests
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}
?>
