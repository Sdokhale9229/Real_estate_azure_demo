<?php
// Enable CORS
header("Access-Control-Allow-Origin: *"); // Adjust the origin as needed
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); // Allowed HTTP methods
header("Access-Control-Allow-Headers: Content-Type, Authorization"); // Allowed headers
header("Access-Control-Allow-Credentials: true"); // If you need to handle credentials
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // You can add additional headers here if needed
    http_response_code(200);
    exit();
}

// Suppress any accidental output (like BOM) before the PHP tag
// Make sure that db_no_redirect.php and utils.php do not produce output
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Function to sanitize input (optional but recommended)
function sanitize_input($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Sanitize input parameters
    $property_type = isset($_GET['property_type']) ? sanitize_input($_GET['property_type']) : '';
    $transaction_type = isset($_GET['transaction_type']) ? sanitize_input($_GET['transaction_type']) : '';

    // Validate input parameters
    if (empty($property_type) || empty($transaction_type)) {
        echo json_encode(apiResponse(400, 'Property Type and Transaction Type are required'));
        exit();
    }

    $query = "SELECT gst_rate FROM gst_details 
              WHERE property_type = ? AND transaction_type = ? 
              AND (applicable_to IS NULL OR applicable_to >= CURDATE()) 
              ORDER BY applicable_from DESC LIMIT 1";

    // Prepare the statement
    $stmt = mysqli_prepare($conn, $query);
    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit();
    }

    // Bind parameters
    mysqli_stmt_bind_param($stmt, 'ss', $property_type, $transaction_type);

    // Execute the statement
    if (!mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(500, 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        exit();
    }

    // Get the result set
    $result_set = mysqli_stmt_get_result($stmt);
    if (!$result_set) {
        echo json_encode(apiResponse(500, 'Failed to get result set: ' . mysqli_stmt_error($stmt)));
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        exit();
    }

    // Fetch the associative array
    $output = mysqli_fetch_assoc($result_set);

    // Respond based on whether data was found
    if ($output) {
        echo json_encode(apiResponse(200, "GST rate fetched successfully.", $output));
    } else {
        echo json_encode(apiResponse(404, "No GST rate found for the given criteria."));
    }

    // Close resources
    mysqli_stmt_close($stmt);
    mysqli_close($conn);
} else {
    // Respond with 405 Method Not Allowed for unsupported methods
    http_response_code(405);
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit();
}
?>