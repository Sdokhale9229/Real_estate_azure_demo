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

    $id = $data['id'] ?? null;

    if (is_null($id)) {
        echo json_encode(apiResponse(400, 'Payment ID is required'));
        exit;
    }

    $stmt = $conn->prepare("SELECT id FROM payment_plan WHERE id = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        if ($stmt->get_result()->num_rows === 0) {
            echo json_encode(apiResponse(400, 'Payment ID not found'));
            exit;
        }
    } else {
        echo json_encode(apiResponse(400, 'Failed to check if Payment ID exists: ' . $stmt->error));
        exit;
    }

    $stmt->close();
    $stmt = $conn->prepare("DELETE FROM payment_plan WHERE id = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        echo json_encode(apiResponse(200, 'Payment deleted successfully'));
    } else {
        echo json_encode(apiResponse(400, 'Failed to delete Payment: ' . $stmt->error));
    }

    $stmt->close();
    $conn->close();
    exit;
}

