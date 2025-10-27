<?php
// ----------------- CORS HEADERS -----------------
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: POST, OPTIONS");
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
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        send_response(405, 'Method Not Allowed');
    }

    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        send_response(400, 'Invalid JSON input', ['error' => json_last_error_msg()]);
    }

    if (
        !isset($data['customer_id']) || !is_numeric($data['customer_id']) ||
        !isset($data['parking_id']) || !is_numeric($data['parking_id']) ||
        !isset($data['status']) || !in_array($data['status'], ['Booked', 'Unbooked'])
    ) {
        send_response(400, 'Invalid input', ['error' => 'Missing or invalid customer_id, parking_id or status']);
    }

    $customer_id = intval($data['customer_id']);
    $parking_id = intval($data['parking_id']);
    $status = $data['status'];

    // Check if parking exists and get amount
    $query_check_parking = "SELECT amount FROM parking_details WHERE id = ?";
    $stmt_parking = mysqli_prepare($conn, $query_check_parking);
    mysqli_stmt_bind_param($stmt_parking, 'i', $parking_id);
    mysqli_stmt_execute($stmt_parking);
    mysqli_stmt_store_result($stmt_parking);

    if (mysqli_stmt_num_rows($stmt_parking) === 0) {
        mysqli_stmt_close($stmt_parking);
        send_response(404, 'Parking not found', ['error' => "No parking exists with id: $parking_id"]);
    }
    mysqli_stmt_bind_result($stmt_parking, $parking_amount);
    mysqli_stmt_fetch($stmt_parking);
    mysqli_stmt_close($stmt_parking);

    // Begin transaction
    mysqli_begin_transaction($conn);

    // Update parking_details status
    $query_update_parking = "UPDATE parking_details SET status = ? WHERE id = ?";
    $stmt_update_parking = mysqli_prepare($conn, $query_update_parking);
    mysqli_stmt_bind_param($stmt_update_parking, 'si', $status, $parking_id);
    mysqli_stmt_execute($stmt_update_parking);
    mysqli_stmt_close($stmt_update_parking);

    // Check if customer_parking record exists
    $query_check_customer_parking = "SELECT id FROM customer_parking WHERE customer_id = ? AND parking_id = ?";
    $stmt_check_cp = mysqli_prepare($conn, $query_check_customer_parking);
    mysqli_stmt_bind_param($stmt_check_cp, 'ii', $customer_id, $parking_id);
    mysqli_stmt_execute($stmt_check_cp);
    mysqli_stmt_store_result($stmt_check_cp);
    $exists = mysqli_stmt_num_rows($stmt_check_cp) > 0;
    mysqli_stmt_close($stmt_check_cp);

    if ($status === 'Booked') {
        if ($exists) {
            // Update existing booking status
            $query_update_cp = "UPDATE customer_parking SET booking_status = 'Booked' WHERE customer_id = ? AND parking_id = ?";
            $stmt_update_cp = mysqli_prepare($conn, $query_update_cp);
            mysqli_stmt_bind_param($stmt_update_cp, 'ii', $customer_id, $parking_id);
        } else {
            // Insert new booking
            $query_insert_cp = "INSERT INTO customer_parking (customer_id, parking_id, booking_status) VALUES (?, ?, 'Booked')";
            $stmt_update_cp = mysqli_prepare($conn, $query_insert_cp);
            mysqli_stmt_bind_param($stmt_update_cp, 'ii', $customer_id, $parking_id);
        }
        mysqli_stmt_execute($stmt_update_cp);
        mysqli_stmt_close($stmt_update_cp);
    } else { // Unbooked
        if ($exists) {
            $query_update_cp = "UPDATE customer_parking SET booking_status = 'Unbooked' WHERE customer_id = ? AND parking_id = ?";
            $stmt_update_cp = mysqli_prepare($conn, $query_update_cp);
            mysqli_stmt_bind_param($stmt_update_cp, 'ii', $customer_id, $parking_id);
            mysqli_stmt_execute($stmt_update_cp);
            mysqli_stmt_close($stmt_update_cp);
        }
    }

    // Commit transaction
    mysqli_commit($conn);

    send_response(200, 'Parking booking status updated successfully');

} catch (mysqli_sql_exception $mse) {
    if ($conn && mysqli_get_server_info($conn)) {
        @mysqli_rollback($conn);
    }
    send_response(500, 'Database error', ['error' => $mse->getMessage(), 'errno' => $mse->getCode()]);
} catch (Exception $ex) {
    if ($conn && mysqli_get_server_info($conn)) {
        @mysqli_rollback($conn);
    }
    send_response(500, 'Server error', ['error' => $ex->getMessage()]);
}
?>
