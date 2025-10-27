<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, PUT, OPTIONS");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Read and decode the incoming JSON data
$data = json_decode(file_get_contents('php://input'), true);

// Define a helper function to send JSON responses
function send_response($status_code, $message, $data = null) {
    http_response_code($status_code);
    $response = ['status' => $status_code, 'message' => $message];
    if (!is_null($data)) {
        $response['data'] = $data;
    }
    echo json_encode($response);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' || $_SERVER['REQUEST_METHOD'] === 'PUT') {
    // Validate input fields
    if (!isset($data['id'])) {
        send_response(400, 'Invalid input', ['error' => 'Missing required field: id']);
    }

    if (!isset($data['brokers']) || !is_array($data['brokers'])) {
        send_response(400, 'Invalid input', ['error' => 'Missing or invalid required field: brokers']);
    }

    $customer_id = intval($data['id']);
    $brokers = $data['brokers'];

    // Check if the customer exists
    $query_check_customer = "SELECT brokers FROM customer WHERE id = ?";
    if ($stmt_check_cust = mysqli_prepare($conn, $query_check_customer)) {
        mysqli_stmt_bind_param($stmt_check_cust, 'i', $customer_id);
        mysqli_stmt_execute($stmt_check_cust);
        mysqli_stmt_store_result($stmt_check_cust);

        if (mysqli_stmt_num_rows($stmt_check_cust) === 0) {
            mysqli_stmt_close($stmt_check_cust);
            send_response(404, 'Brokers not found', ['error' => "No customer exists with id: $customer_id"]);
        }

        // Fetch existing brokers if needed
        mysqli_stmt_bind_result($stmt_check_cust, $existing_brokers);
        mysqli_stmt_fetch($stmt_check_cust);
        mysqli_stmt_close($stmt_check_cust);
    } else {
        send_response(500, 'Failed to prepare brokers check query', ['error' => mysqli_error($conn)]);
    }

    // Prepare the insert statement for brokers with customer_id
    $query_insert_brokers = "
        INSERT INTO brokers 
            (name, brokerage, customer_id)
        VALUES 
            (?, ?, ?)
    ";
    
    if (!($stmt_insert = mysqli_prepare($conn, $query_insert_brokers))) {
        send_response(500, 'Failed to prepare insert brokers query', ['error' => mysqli_error($conn)]);
    }

    // Begin transaction
    mysqli_begin_transaction($conn);

    $inserted_ids = [];
    foreach ($brokers as $index => $cp) {
        // Define required fields for each broker
        $required_fields = ['name', 'brokerage'];

        // Validate each broker's required fields
        foreach ($required_fields as $field) {
            if (!isset($cp[$field])) {
                mysqli_rollback($conn);
                send_response(400, 'Invalid input', ['error' => "Missing required field in brokers at index $index: $field"]);
            }
        }

        // Extract and sanitize data
        $name = $cp['name'];
        $brokerage = $cp['brokerage'];

        // Bind parameters and execute insert
        // Notice the added $customer_id
        mysqli_stmt_bind_param($stmt_insert, 'ssi', $name, $brokerage, $customer_id);

        if (!mysqli_stmt_execute($stmt_insert)) {
            mysqli_stmt_close($stmt_insert);
            mysqli_rollback($conn);
            send_response(500, 'Failed to execute insert brokers query', ['error' => mysqli_stmt_error($stmt_insert)]);
        }

        // Collect the inserted broker ID
        $inserted_ids[] = mysqli_insert_id($conn);
    }

    mysqli_stmt_close($stmt_insert);

    // Update the customer table with the new broker IDs
    // Combine existing brokers with new inserted_ids
    $new_brokers = array_merge(
        array_filter(explode(',', $existing_brokers)),
        $inserted_ids
    );
    $new_brokers_str = implode(',', $new_brokers);

    $query_update_customer = "UPDATE customer SET brokers = ? WHERE id = ?";
    if ($stmt_update_cust = mysqli_prepare($conn, $query_update_customer)) {
        mysqli_stmt_bind_param($stmt_update_cust, 'si', $new_brokers_str, $customer_id);
        if (!mysqli_stmt_execute($stmt_update_cust)) {
            mysqli_stmt_close($stmt_update_cust);
            mysqli_rollback($conn);
            send_response(500, 'Failed to update customer with brokers', ['error' => mysqli_stmt_error($stmt_update_cust)]);
        }
        mysqli_stmt_close($stmt_update_cust);
    } else {
        mysqli_rollback($conn);
        send_response(500, 'Failed to prepare update customer query', ['error' => mysqli_error($conn)]);
    }

    // Commit transaction
    if (mysqli_commit($conn)) {
        send_response(200, 'Brokers added successfully', ['inserted_ids' => $inserted_ids]);
    } else {
        mysqli_rollback($conn);
        send_response(500, 'Failed to commit transaction', ['error' => mysqli_error($conn)]);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
} else {
    send_response(405, 'Method Not Allowed');
}
?>