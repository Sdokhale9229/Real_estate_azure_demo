<?php
// ----------------- CORS HEADERS -----------------
header("Access-Control-Allow-Origin: *"); // restrict this in production if needed
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Credentials: true");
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

// Make mysqli throw exceptions so we can catch them reliably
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
    // Read incoming JSON
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        send_response(400, 'Invalid JSON input', ['error' => json_last_error_msg()]);
    }

    if (!in_array($_SERVER['REQUEST_METHOD'], ['POST','PUT'])) {
        send_response(405, 'Method Not Allowed');
    }

    // Validate input
    if (!isset($data['id']) || !is_numeric($data['id'])) {
        send_response(400, 'Invalid input', ['error' => 'Missing or invalid customer id']);
    }

    if (!isset($data['co_purchaser']) || !is_array($data['co_purchaser'])) {
        send_response(400, 'Invalid input', ['error' => 'Missing or invalid co_purchaser']);
    }

    $customer_id = intval($data['id']);
    $co_purchasers = $data['co_purchaser'];

    // Check if customer exists and get existing co_purchasers string
    $query_check_customer = "SELECT co_purchasers FROM customer WHERE id = ?";
    if (!($stmt_check_cust = mysqli_prepare($conn, $query_check_customer))) {
        send_response(500, 'Database error', ['error' => mysqli_error($conn)]);
    }
    mysqli_stmt_bind_param($stmt_check_cust, 'i', $customer_id);
    mysqli_stmt_execute($stmt_check_cust);
    mysqli_stmt_store_result($stmt_check_cust);

    if (mysqli_stmt_num_rows($stmt_check_cust) === 0) {
        mysqli_stmt_close($stmt_check_cust);
        send_response(404, 'Customer not found', ['error' => "No customer exists with id: $customer_id"]);
    }

    mysqli_stmt_bind_result($stmt_check_cust, $existing_co_purchases);
    mysqli_stmt_fetch($stmt_check_cust);
    mysqli_stmt_close($stmt_check_cust);

    // Prepare INSERT statement - removed ON DUPLICATE KEY UPDATE
    $query_insert_co_purchasers = "
        INSERT INTO co_purchasers 
        (customer_id, salutation, name, birth_date, anniversary_date, pan_number, gender, mobile_number, email_id, income, marital_status, is_shared_holder, shared_ownership, is_kyc_done)
        VALUES 
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    ";
    if (!($stmt_insert = mysqli_prepare($conn, $query_insert_co_purchasers))) {
        send_response(500, 'Database error', ['error' => mysqli_error($conn)]);
    }

    // Begin transaction
    mysqli_begin_transaction($conn);
    $inserted_ids = [];

    foreach ($co_purchasers as $index => $cp) {
        $required_fields = [
            'salutation', 'name', 'birthDate',
            'panNumber', 'gender',
            'mobileNumber', 'primaryEmail', 'income',
            'maritalStatus'
        ];
        foreach ($required_fields as $field) {
            if (!isset($cp[$field])) {
                mysqli_rollback($conn);
                send_response(400, 'Invalid input', ['error' => "Missing required field in co_purchaser at index $index: $field"]);
            }
        }

        // sanitize & normalize fields
        $salutation = $cp['salutation'] ?? '';
        $name = $cp['name'] ?? '';
        $birth_date = !empty($cp['birthDate']) ? date('Y-m-d', strtotime($cp['birthDate'])) : null;
        $anniversary_date = !empty($cp['anniversaryDate']) ? date('Y-m-d', strtotime($cp['anniversaryDate'])) : null;
        $pan_number = $cp['panNumber'] ?? '';
        $gender = $cp['gender'] ?? '';
        $mobile_number = $cp['mobileNumber'] ?? '';
        $email_id = $cp['primaryEmail'] ?? '';
        $income = is_numeric($cp['income']) ? intval($cp['income']) : 0;
        $marital_status = $cp['maritalStatus'] ?? '';

        $is_shared_holder = !empty($cp['is_shared_holder']) ? 1 : 0;
        $shared_ownership = null;
        if ($is_shared_holder) {
            if (!isset($cp['shared_ownership']) || !is_numeric($cp['shared_ownership'])) {
                mysqli_rollback($conn);
                send_response(400, 'Invalid input', ['error' => "Missing or invalid shared_ownership percentage for shared holder at index $index"]);
            }
            $shared_ownership = floatval($cp['shared_ownership']);
        }

        // Bind params
        mysqli_stmt_bind_param(
            $stmt_insert,
            'issssssssisdi',
            $customer_id,
            $salutation,
            $name,
            $birth_date,
            $anniversary_date,
            $pan_number,
            $gender,
            $mobile_number,
            $email_id,
            $income,
            $marital_status,
            $is_shared_holder,
            $shared_ownership
        );

        mysqli_stmt_execute($stmt_insert);

        // Get the newly inserted ID
        $last_id = mysqli_insert_id($conn);
        if ($last_id > 0) {
            $inserted_ids[] = $last_id;
        }
    }

    mysqli_stmt_close($stmt_insert);

    // Merge co_purchasers into customer's co_purchasers column (handle null existing value)
    $existing_arr = [];
    if (!empty($existing_co_purchases)) {
        $existing_arr = array_filter(array_map('trim', explode(',', $existing_co_purchases)));
    }
    $new_co_purchases = array_unique(array_merge($existing_arr, $inserted_ids));
    $new_co_purchases_str = implode(',', $new_co_purchases);

    // Update customer row
    $query_update_customer = "UPDATE customer SET co_purchasers = ? WHERE id = ?";
    if (!($stmt_update_cust = mysqli_prepare($conn, $query_update_customer))) {
        mysqli_rollback($conn);
        send_response(500, 'Database error', ['error' => mysqli_error($conn)]);
    }
    mysqli_stmt_bind_param($stmt_update_cust, 'si', $new_co_purchases_str, $customer_id);
    mysqli_stmt_execute($stmt_update_cust);
    mysqli_stmt_close($stmt_update_cust);

    // Commit transaction
    mysqli_commit($conn);

    send_response(200, 'Co-purchasers added successfully', ['inserted_ids' => $inserted_ids]);

} catch (mysqli_sql_exception $mse) {
    if ($conn && mysqli_get_server_info($conn)) {
        if (mysqli_connect_errno() === 0) {
            @mysqli_rollback($conn);
        }
    }
    send_response(500, 'Database error', ['error' => $mse->getMessage(), 'errno' => $mse->getCode()]);

} catch (Exception $ex) {
    if ($conn && mysqli_get_server_info($conn)) {
        @mysqli_rollback($conn);
    }
    send_response(500, 'Server error', ['error' => $ex->getMessage()]);
}
?>