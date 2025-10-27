<?php
// ----------------- CORS HEADERS -----------------
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json");

// Respond to preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

// ----------------- DB + UTILS -----------------
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// ----------------- HELPER -----------------
function send_response($status_code, $message, $data = null) {
    http_response_code($status_code);
    $response = ['status' => $status_code, 'message' => $message];
    if (!is_null($data)) {
        $response['data'] = $data;
    }
    echo json_encode($response);
    exit;
}

// ----------------- MAIN -----------------
try {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        send_response(405, 'Method Not Allowed');
    }

    // Fetch all customers with booking_status = completed
    $query = "SELECT * FROM customer WHERE booking_status = 'completed' ORDER BY id";
    $result = mysqli_query($conn, $query);

    $customers = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $customers[] = $row;
    }

    send_response(200, 'Customers with completed bookings retrieved successfully', ['customers' => $customers]);

} catch (mysqli_sql_exception $mse) {
    send_response(500, 'Database error', ['error' => $mse->getMessage(), 'errno' => $mse->getCode()]);
} catch (Exception $ex) {
    send_response(500, 'Server error', ['error' => $ex->getMessage()]);
}
?>
