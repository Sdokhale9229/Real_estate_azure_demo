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

// Make mysqli throw exceptions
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

    // Get customer ID from query parameter
    if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
        send_response(400, 'Invalid input', ['error' => 'Missing or invalid customer id']);
    }

    $customer_id = intval($_GET['id']);

    // Check if customer exists
    $query_check_customer = "SELECT id FROM customer WHERE id = ?";
    $stmt_check = mysqli_prepare($conn, $query_check_customer);
    mysqli_stmt_bind_param($stmt_check, 'i', $customer_id);
    mysqli_stmt_execute($stmt_check);
    mysqli_stmt_store_result($stmt_check);

    if (mysqli_stmt_num_rows($stmt_check) === 0) {
        mysqli_stmt_close($stmt_check);
        send_response(404, 'Customer not found', ['error' => "No customer exists with id: $customer_id"]);
    }
    mysqli_stmt_close($stmt_check);

    // Fetch all co-purchasers for this customer
    $query_fetch = "
        SELECT 
            id, salutation, name, birth_date, anniversary_date, pan_number, 
            gender, mobile_number, email_id, income, marital_status, 
            is_shared_holder, shared_ownership, is_kyc_done
        FROM co_purchasers 
        WHERE customer_id = ? 
        ORDER BY id
    ";
    $stmt_fetch = mysqli_prepare($conn, $query_fetch);
    mysqli_stmt_bind_param($stmt_fetch, 'i', $customer_id);
    mysqli_stmt_execute($stmt_fetch);
    
    $result = mysqli_stmt_get_result($stmt_fetch);
    $co_purchasers = [];

    while ($row = mysqli_fetch_assoc($result)) {
        // Format date fields if present
        if ($row['birth_date']) {
            $row['birth_date'] = date('Y-m-d', strtotime($row['birth_date']));
        }
        if ($row['anniversary_date']) {
            $row['anniversary_date'] = date('Y-m-d', strtotime($row['anniversary_date']));
        }
        $co_purchasers[] = $row;
    }
    mysqli_stmt_close($stmt_fetch);

    send_response(200, 'Co-purchaser details retrieved successfully', ['co_purchasers' => $co_purchasers]);

} catch (mysqli_sql_exception $mse) {
    send_response(500, 'Database error', ['error' => $mse->getMessage(), 'errno' => $mse->getCode()]);
} catch (Exception $ex) {
    send_response(500, 'Server error', ['error' => $ex->getMessage()]);
}
?>
