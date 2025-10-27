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

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $gst_id = isset($_GET['gst_id']) ? sanitize_input($_GET['gst_id']) : '';

    if (empty($gst_id)) {
        echo json_encode(apiResponse(400, 'GST ID is required'));
        exit();
    }

    $query = "SELECT gst_id, property_type, transaction_type, gst_rate, applicable_from, applicable_to 
              FROM gst_details 
              WHERE gst_id = ?";

    $stmt = mysqli_prepare($conn, $query);
    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit();
    }

    mysqli_stmt_bind_param($stmt, 'i', $gst_id);

    if (!mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(500, 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        exit();
    }

    $result_set = mysqli_stmt_get_result($stmt);
    if (!$result_set) {
        echo json_encode(apiResponse(500, 'Failed to get result set: ' . mysqli_stmt_error($stmt)));
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        exit();
    }

    $output = mysqli_fetch_assoc($result_set);

    if ($output) {
        echo json_encode(apiResponse(200, "GST details fetched successfully.", $output));
    } else {
        echo json_encode(apiResponse(404, "No GST record found with the given ID."));
    }

    mysqli_stmt_close($stmt);
    mysqli_close($conn);
} else {
    http_response_code(405);
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit();
}
?>
