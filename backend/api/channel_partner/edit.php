<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Fetch data from raw JSON input
    $input = file_get_contents("php://input");
    $update_details = json_decode($input, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        echo json_encode(apiResponse(400, "Invalid JSON format"));
        exit;
    }

    $partner_id = $update_details["partner_id"] ?? null;

    // Remove partner_id from update details
    unset($update_details["partner_id"]);

    if (empty($partner_id)) {
        echo json_encode(apiResponse(400, 'Partner ID is required'));
        exit;
    }

    $allowed_keys = ["name", "firm_name", "contact", "address", "city", "state", "country", "pincode", "brokerage"];
    $set_clauses = [];

    foreach ($update_details as $key => $value) {
        if (in_array($key, $allowed_keys)) {
            $set_clauses[] = "$key = ?";
        } else {
            echo json_encode(apiResponse(400, "Invalid field: $key"));
            exit;
        }
    }

    if (empty($set_clauses)) {
        echo json_encode(apiResponse(200, "No changes made."));
        exit;
    }

    $partner_info_query = "UPDATE partner SET " . implode(", ", $set_clauses) . " WHERE partner_id = ?";

    $stmt = $conn->prepare($partner_info_query);

    // Bind parameters dynamically
    $types = str_repeat('s', count($update_details)) . 'i'; // 's' for string, 'i' for partner_id (integer)
    $values = array_values($update_details);
    $values[] = $partner_id;

    $stmt->bind_param($types, ...$values);

    if ($stmt->execute()) {
        echo json_encode(apiResponse(200, 'Details updated successfully.'));
        exit;
    }
    
    $stmt->close();
    $conn->close();

}
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "Method not allowed"));
    exit;
}
