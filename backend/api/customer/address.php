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

if ($_SERVER['REQUEST_METHOD'] === 'POST' || $_SERVER['REQUEST_METHOD'] === 'PUT') {
    // Validate input fields
    $required_fields = ['id', 'residential_address', 'residential_email', 'residential_mobile', 'residential_pincode', 'service_address', 'service_email', 'service_pincode', 'service_mobile'];
    foreach ($required_fields as $field) {
        if (!isset($data[$field])) {
            http_response_code(400);
            echo json_encode(['status' => 400, 'message' => 'Invalid input', 'data' => ['error' => "Missing required field: $field"]]);
            exit;
        }
    }
    // Extract input data
    $id = $data['id'];
    $residential_address = $data['residential_address'];
    $residential_email = $data['residential_email'];
    $residential_mobile = $data['residential_mobile'];
    $residential_pincode = $data['residential_pincode'];
    $service_address = $data['service_address'];
    $service_email = $data['service_email'];
    $service_pincode = $data['service_pincode'];
    $service_mobile = $data['service_mobile'];

    // Check if the customer exists based on the provided id
    $query_check_customer = "SELECT id FROM customer WHERE id = ?";
    if ($stmt_check = mysqli_prepare($conn, $query_check_customer)) {
        mysqli_stmt_bind_param($stmt_check, 'i', $id);
        mysqli_stmt_execute($stmt_check);
        mysqli_stmt_store_result($stmt_check);

        if (mysqli_stmt_num_rows($stmt_check) > 0) {
            // Customer exists, update the details
            $query_update_customer = "
                UPDATE customer SET residential_address = ?, residential_email = ?, residential_mobile = ?, residential_pincode = ?, service_address = ?, service_email = ?, service_pincode = ?, service_mobile = ? WHERE id = ?
            ";

            if ($stmt_update = mysqli_prepare($conn, $query_update_customer)) {
                mysqli_stmt_bind_param($stmt_update, 'ssssssssi', 
                    $residential_address, $residential_email, $residential_mobile, $residential_pincode, 
                    $service_address, $service_email, $service_pincode, $service_mobile, $id
                );

                if (mysqli_stmt_execute($stmt_update)) {
                    echo json_encode(['status' => 200, 'message' => 'Address updated successfully', 'id' => $id]);
                } else {
                    http_response_code(500);
                    echo json_encode(['status' => 500, 'message' => 'Failed to execute update query', 'data' => ['error' => mysqli_stmt_error($stmt_update)]]);
                }
                mysqli_stmt_close($stmt_update);
            } else {
                http_response_code(500);
                echo json_encode(['status' => 500, 'message' => 'Failed to prepare update query', 'data' => ['error' => mysqli_error($conn)]]);
            }
        } else {
            // Customer does not exist, insert a new record
            $query_insert_customer = "
                INSERT INTO customer (residential_address, residential_email, residential_mobile, residential_pincode, service_address, service_email, service_pincode, service_mobile)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ";

            if ($stmt_insert = mysqli_prepare($conn, $query_insert_customer)) {
                mysqli_stmt_bind_param($stmt_insert, 'ssssssss', 
                    $residential_address, $residential_email, $residential_mobile, $residential_pincode, 
                    $service_address, $service_email, $service_pincode, $service_mobile
                );

                if (mysqli_stmt_execute($stmt_insert)) {
                    $new_id = mysqli_insert_id($conn);
                    echo json_encode(['status' => 200, 'message' => 'Address added successfully', 'id' => $new_id]);
                } else {
                    http_response_code(500);
                    echo json_encode(['status' => 500, 'message' => 'Failed to execute insert query', 'data' => ['error' => mysqli_stmt_error($stmt_insert)]]);
                }
                mysqli_stmt_close($stmt_insert);
            } else {
                http_response_code(500);
                echo json_encode(['status' => 500, 'message' => 'Failed to prepare insert query', 'data' => ['error' => mysqli_error($conn)]]);
            }
        }
        mysqli_stmt_close($stmt_check);
    } else {
        http_response_code(500);
        echo json_encode(['status' => 500, 'message' => 'Failed to prepare check query', 'data' => ['error' => mysqli_error($conn)]]);
    }

    exit;
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
} else {
    http_response_code(405);
    echo json_encode(['status' => 405, 'message' => 'Method Not Allowed']);
    exit;
}
?>