<?php
// Enable CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

function sanitize_input($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $json_input = file_get_contents('php://input');
    $data = json_decode($json_input, true);

    $gst_id = isset($data['gst_id']) ? sanitize_input($data['gst_id']) : '';
    $gst_rate = isset($data['gst_rate']) ? sanitize_input($data['gst_rate']) : '';

    if (empty($gst_id)) {
        echo json_encode(apiResponse(400, 'GST ID is required'));
        exit();
    }

    if (empty($gst_rate) && $gst_rate !== '0') {
        echo json_encode(apiResponse(400, 'GST Rate is required'));
        exit();
    }

    // Validate GST rate is numeric
    if (!is_numeric($gst_rate)) {
        echo json_encode(apiResponse(400, 'GST Rate must be a valid number'));
        exit();
    }

    $query = "UPDATE gst_details SET gst_rate = ? WHERE gst_id = ?";

    $stmt = mysqli_prepare($conn, $query);
    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit();
    }

    mysqli_stmt_bind_param($stmt, 'di', $gst_rate, $gst_id);

    if (!mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(500, 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        exit();
    }

    $affected_rows = mysqli_stmt_affected_rows($stmt);
    
    if ($affected_rows > 0) {
        echo json_encode(apiResponse(200, "GST rate updated successfully.", ['gst_id' => $gst_id, 'gst_rate' => $gst_rate]));
    } else {
        echo json_encode(apiResponse(404, "No GST record found with the given ID or no changes made."));
    }

    mysqli_stmt_close($stmt);
    mysqli_close($conn);
} else {
    http_response_code(405);
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit();
}
?>
