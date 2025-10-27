<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!$data) {
        echo json_encode(apiResponse(400, 'Invalid JSON data'));
        exit;
    }

    // Accept 'payment_scheme_id' from request but map it to 'id' in the DB
    $payment_scheme_id = $data['payment_scheme_id'] ?? null;

    if (is_null($payment_scheme_id)) {
        echo json_encode(apiResponse(400, 'Payment Scheme ID is required'));
        exit;
    }

    // Use 'id' in the database
    $stmt = $conn->prepare("DELETE FROM payment_plan WHERE id = ?");

    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Database error: ' . $conn->error));
        exit;
    }

    $stmt->bind_param("i", $payment_scheme_id);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode(apiResponse(200, 'Payment deleted successfully'));
        } else {
            echo json_encode(apiResponse(400, 'Payment Scheme ID not found'));
        }
    } else {
        echo json_encode(apiResponse(500, 'Failed to delete Payment: ' . $stmt->error));
    }

    $stmt->close();
    $conn->close();
    exit;
}
