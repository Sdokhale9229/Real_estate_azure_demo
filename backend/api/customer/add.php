<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../db_no_redirect.php';
include '../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = $_POST;
    $files = $_FILES;

    // --- Validate Lead ID ---
    $lead_id = $data["lead_id"] ?? null;
    if (empty($lead_id)) {
        echo json_encode(apiResponse(400, 'Lead ID is required'));
        exit;
    }

    // --- Validate Flat ID ---
    $flat_id = $data["flat"] ?? null;
    if (empty($flat_id)) {
        echo json_encode(apiResponse(400, 'Flat ID is required'));
        exit;
    }

    // --- Check Flat Status ---
    $flat_check_query = "SELECT status FROM flat WHERE id = '$flat_id' AND status IN ('Blocked', 'Booked')";
    $flat_check_result = query_call_single_row($conn, $flat_check_query);
    if ($flat_check_result) {
        echo json_encode(apiResponse(400, "This flat is already booked."));
        exit;
    }

    // --- Fetch Lead Data ---
    $lead_data = query_call_single_row($conn, "SELECT * FROM leads WHERE lead_id = '$lead_id'");

    // --- Prepare Customer Data ---
    $customer_data = [
        "lead_id" => $lead_id,
        "name" => $lead_data['name'] ?? null,
        "contact" => $lead_data['contact'] ?? null,
        "email" => $lead_data['email'] ?? null,
        "dob" => $lead_data['dob'] ?? null,
        "gender" => $lead_data['gender'] ?? null,
        "income" => $lead_data['income'] ?? null,
        "country" => $lead_data['country'] ?? null,
        "state" => $lead_data['state'] ?? null,
        "city" => $lead_data['city'] ?? null,
        "pincode" => $lead_data['pincode'] ?? null,
        "marital_status" => $lead_data['marital_status'] ?? null,
        "assigned_to" => $lead_data['assigned_to'] ?? null,
        "broker_name" => $lead_data['broker_name'] ?? null,
        "broker_id" => $lead_data['broker_id'] ?? null,
        "brokerage" => $lead_data['brokerage'] ?? null,
        "payment_scheme_name" => $lead_data['payment_scheme_name'] ?? null,
        "payment_scheme_id" => $lead_data['payment_scheme_id'] ?? null,
        "booking_date" => date('Y-m-d H:i:s'),
        "fund_source" => $lead_data['fund_source'] ?? null,
        "remark" => $data['remark'] ?? null,
        "booking_status" => "Pending"
    ];

    // --- Required Parameters ---
    $required_keys = ["flat", "wing_id", "property_id", "token_amount"];
    foreach ($required_keys as $key) {
        if (!isset($data[$key])) {
            echo json_encode(apiResponse(400, "Required parameter '$key' is missing"));
            exit;
        }
    }

    // --- Map form data to customer table ---
    $customer_data["flat"] = $data["flat"];
    $customer_data["wing_id"] = $data["wing_id"];
    $customer_data["property_id"] = $data["property_id"];
    $customer_data["token_amount"] = $data["token_amount"];
    $customer_data["isTokenAmountPaid"] = isset($data["is_paid"]) ? (filter_var($data["is_paid"], FILTER_VALIDATE_BOOLEAN) ? 1 : 0) : 0;
    $customer_data["total_agreement_amount_without_gst"] = $data["agreement_amount"] ?? 0;
    $customer_data["booking_method"] = $data["method"] ?? 'manual';

    if ($customer_data["isTokenAmountPaid"] == 1) {
        $customer_data["total_amount"] = $data["token_amount"];
         $customer_data["total_paid_non_gst_amount"] = $data["token_amount"];
    }

    // --- Build INSERT Query ---
    $keys = implode(",", array_keys($customer_data));
    $values = implode(",", array_map(function($value) {
        return $value === null ? "NULL" : "'" . $value . "'";
    }, array_values($customer_data)));

    if (!isset($data['property_name'])) {
        $keys .= ", property_name";
        $values .= ", (SELECT name FROM property WHERE id = {$data['property_id']})";
    } else {
        $keys .= ", property_name";
        $values .= ", '{$data['property_name']}'";
    }

    $query = "INSERT INTO customer ($keys) VALUES ($values)";

    // --- Start Transaction ---
    $conn->begin_transaction();

    try {
        // Insert into customer
        $stmt = $conn->prepare($query);
        if (!$stmt->execute()) {
            throw new Exception("Failed to insert customer: " . $stmt->error);
        }

        $customer_id = $conn->insert_id;
        $emp_id = $data['emp_id'] ?? null;
        $receipt_file_url = null;
        $file_uploaded_successfully = false;
        $receipt_id = null;
        $transaction_id_ref = null;

        // --- Handle File Upload ---
        if (isset($data['is_receipt_upload']) && $data['is_receipt_upload'] && isset($files['token_receipt'])) {
            $upload_dir = '../uploads/receipts/';
            if (!is_dir($upload_dir)) mkdir($upload_dir, 0777, true);

            $file = $files['token_receipt'];
            $file_extension = pathinfo($file['name'], PATHINFO_EXTENSION);
            $new_filename = 'receipt_' . $customer_id . '_' . time() . '.' . $file_extension;
            $target_path = $upload_dir . $new_filename;

            if (move_uploaded_file($file['tmp_name'], $target_path)) {
                $receipt_file_url = 'uploads/receipts/' . $new_filename;
                $file_uploaded_successfully = true;
            }
        }

        // --- Insert into payment_receipts if token paid ---
        if ($customer_data["isTokenAmountPaid"] == 1) {
            $txn_code = 'TXN_' . $customer_id . '_' . time();

            $receipt_insert_query = "
                INSERT INTO payment_receipts 
                (transaction_id, customer_id, receipt_type, amount, receipt_date, issued_by, receipt_file_url, remarks) 
                VALUES (?, ?, 'Token Amount', ?, NOW(), ?, ?, 'Token amount receipt')
            ";
            $receipt_stmt = $conn->prepare($receipt_insert_query);
            $receipt_stmt->bind_param("ssdss", $txn_code, $customer_id, $data['token_amount'], $emp_id, $receipt_file_url);
            if (!$receipt_stmt->execute()) {
                throw new Exception("Failed to insert payment receipt: " . $receipt_stmt->error);
            }

            $receipt_id = $conn->insert_id;

            // --- Insert into transactions table ---
            $account_no = 'HDFC_MAIN';
            $customer_account_no = 'CUST_' . $customer_id;
            $transaction_type = 'Credit';
            $payment_type = 'Token Payment';
            $mode = $data['method'] ?? 'Manual';
            $amount = $data['token_amount'];
            $remark = 'Token Amount Received';
            $ref_no = $txn_code;
            $payment_status = "Cleared";

            $transaction_insert_query = "
                INSERT INTO transactions 
                (account_no, customer_account_no, customer_id, transaction_type, payment_type, mode, amount, balance, remark, ref_no,check_status) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)
            ";

            $transaction_stmt = $conn->prepare($transaction_insert_query);
            $transaction_stmt->bind_param(
                "ssssssddsss",
                $account_no,
                $customer_account_no,
                $customer_id,
                $transaction_type,
                $payment_type,
                $mode,
                $amount,
                $amount,
                $remark,
                $ref_no,
                 $payment_status
            );

            if (!$transaction_stmt->execute()) {
                throw new Exception("Failed to insert transaction: " . $transaction_stmt->error);
            }

            $transaction_id_ref = $conn->insert_id;

            // --- Link payment_receipts with transaction ---
            $update_receipt_link = "UPDATE payment_receipts SET transaction_id_ref = ? WHERE receipt_id = ?";
            $update_stmt_link = $conn->prepare($update_receipt_link);
            $update_stmt_link->bind_param("ii", $transaction_id_ref, $receipt_id);
            if (!$update_stmt_link->execute()) {
                throw new Exception("Failed to link payment receipt and transaction: " . $update_stmt_link->error);
            }
        }

        // --- Update Flat Status ---
        if ($customer_data["isTokenAmountPaid"] == 1) {
            $update_flat_query = "UPDATE flat SET status = 'Blocked', sold_to_customer_id = ? WHERE id = ?";
            $update_stmt = $conn->prepare($update_flat_query);
            $update_stmt->bind_param("ii", $customer_id, $flat_id);
            if (!$update_stmt->execute()) {
                throw new Exception("Failed to update flat status: " . $update_stmt->error);
            }
        }

        // --- Insert History Entries ---
        if ($customer_data["isTokenAmountPaid"] == 1) {
            $histories = [
                "Flat Blocked Successfully",
                "Token amount paid successfully"
            ];
            if ($file_uploaded_successfully) {
                $histories[] = "Token receipt uploaded successfully";
            }

            foreach ($histories as $title) {
                $history_query = "
                    INSERT INTO history_post (lead_id, title, remark_by_emp_id, emp_id, status, customer_id)
                    VALUES (?, ?, ?, ?, 'completed', ?)
                ";
                $hstmt = $conn->prepare($history_query);
                $hstmt->bind_param("ssiii", $lead_id, $title, $emp_id, $emp_id, $customer_id);
                if (!$hstmt->execute()) {
                    throw new Exception("Failed to insert history entry: " . $hstmt->error);
                }
            }
        }

        // --- Commit Transaction ---
        $conn->commit();

        echo json_encode(apiResponse(200, "Customer booking completed successfully.", [
            "customer_id" => $customer_id,
            "flat_status_updated" => $customer_data["isTokenAmountPaid"] == 1,
            "receipt_uploaded" => $file_uploaded_successfully,
            "receipt_file_url" => $receipt_file_url,
            "transaction_id" => $transaction_id_ref
        ]));

    } catch (Exception $e) {
        $conn->rollback();
        echo json_encode(apiResponse(500, "Transaction failed: " . $e->getMessage()));
    }

} else if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit;
}
?>
