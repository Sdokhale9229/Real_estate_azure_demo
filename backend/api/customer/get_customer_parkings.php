<?php
// ----------------- CORS HEADERS -----------------
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, OPTIONS");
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

    if (!isset($_GET['customer_id']) || !is_numeric($_GET['customer_id'])) {
        send_response(400, 'Invalid input', ['error' => 'Missing or invalid customer_id']);
    }

    $customer_id = intval($_GET['customer_id']);

    $query = "
        SELECT 
            pd.id AS parking_id,
            pd.property_id,
            pd.wing_id,
            pd.parking_name,
            pd.status AS parking_status,
            pd.location,
            pd.dimension,
            pd.area,
            pd.parking_amenities,
            pd.amount,
            cp.booking_status
        FROM
            parking_details pd
        INNER JOIN
            customer_parking cp ON pd.id = cp.parking_id
        WHERE
            cp.customer_id = ?
        ORDER BY
            pd.id
    ";

    $stmt = mysqli_prepare($conn, $query);
    mysqli_stmt_bind_param($stmt, 'i', $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);

    $parkings = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $parkings[] = $row;
    }

    mysqli_stmt_close($stmt);

    send_response(200, 'Parkings fetched successfully', ['parkings' => $parkings]);

} catch (mysqli_sql_exception $mse) {
    send_response(500, 'Database error', ['error' => $mse->getMessage(), 'errno' => $mse->getCode()]);
} catch (Exception $ex) {
    send_response(500, 'Server error', ['error' => $ex->getMessage()]);
}
?>
