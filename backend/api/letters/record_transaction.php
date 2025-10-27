<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

include '../db_no_redirect.php';
include '../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit;
}

try {
    // Get POST data
    $postData = json_decode(file_get_contents('php://input'), true);

    // ========== VALIDATE REQUIRED FIELDS ==========
    $required_fields = [
        'customer_id',
        'amount',
        'payment_type',
        'mode',
        'emp_id',
        'payment_category', // 'gst' or 'non_gst'
        'demand_draft_plan_id' // customer_booking_demand_draft_plan id
    ];

    foreach ($required_fields as $field) {
        if (!isset($postData[$field]) || $postData[$field] === '') {
            echo json_encode(apiResponse(400, "Required field '$field' is missing"));
            exit;
        }
    }

    // Extract parameters
    $customer_id = intval($postData['customer_id']);
    $amount = floatval($postData['amount']);
    $payment_type = $postData['payment_type'];
    $mode = $postData['mode'];
    $emp_id = intval($postData['emp_id']);
    $payment_category = strtolower($postData['payment_category']);
    $demand_draft_plan_id = intval($postData['demand_draft_plan_id']);

    // Validate payment_category
    if (!in_array($payment_category, ['gst', 'non_gst'])) {
        echo json_encode(apiResponse(400, "payment_category must be either 'gst' or 'non_gst'"));
        exit;
    }

    // Optional fields
    $lead_id = $postData['lead_id'] ?? '';
    $company_id = $postData['company_id'] ?? 1;
    $account_no = $postData['account_no'] ?? 'HDFC_MAIN';
    $remark = $postData['remark'] ?? 'Payment received';
    $cheque_no = $postData['cheque_no'] ?? '';
    $cheque_date = $postData['cheque_date'] ?? '';
    $bank_name = $postData['bank_name'] ?? '';
    $isSign = isset($postData['isSign']) ? intval($postData['isSign']) : 1;
    $generate_receipt = isset($postData['generate_receipt']) ? boolval($postData['generate_receipt']) : true;

    // ========== FETCH CUSTOMER DATA ==========
    $customer_query = "SELECT id, name, email, flat, token_amount, total_paid_gst_amount, total_paid_non_gst_amount FROM customer WHERE id = ?";
    $stmt = $conn->prepare($customer_query);
    $stmt->bind_param("i", $customer_id);
    $stmt->execute();
    $customer_result = $stmt->get_result();

    if ($customer_result->num_rows === 0) {
        echo json_encode(apiResponse(404, "Customer not found"));
        exit;
    }

    $customer_data = $customer_result->fetch_assoc();
    $token_amount = floatval($customer_data['token_amount'] ?? 0);
    $current_total_paid_gst = floatval($customer_data['total_paid_gst_amount'] ?? 0);
    $current_total_paid_non_gst = floatval($customer_data['total_paid_non_gst_amount'] ?? 0);
    $stmt->close();

    // ========== FETCH DEMAND DRAFT PLAN ==========
    $plan_query = "SELECT *, IFNULL(token_amount_added, 0) as token_amount_added FROM customer_booking_demand_draft_plan WHERE id = ? AND customer_id = ?";
    $stmt = $conn->prepare($plan_query);
    $stmt->bind_param("ii", $demand_draft_plan_id, $customer_id);
    $stmt->execute();
    $plan_result = $stmt->get_result();

    if ($plan_result->num_rows === 0) {
        echo json_encode(apiResponse(404, "Demand draft plan not found for this customer"));
        exit;
    }

    $plan_data = $plan_result->fetch_assoc();
    $stmt->close();

    // Extract plan data
    $plan_order = intval($plan_data['order']);
    $plan_amount = floatval($plan_data['amount']);
    $plan_gst_amount = floatval($plan_data['gst_amount']);
    $plan_total_amount = floatval($plan_data['total_amount']);
    $current_paid_gst_amount = floatval($plan_data['paid_gst_amount']);
    $current_paid_non_gst_amount = floatval($plan_data['paid_non_gst_amount']);
    $current_paid_amount = floatval($plan_data['paid_amount']);
    $token_amount_added = intval($plan_data['token_amount_added'] ?? 0);

    // ========== START TRANSACTION ==========
    $conn->begin_transaction();

    // ========== 1. INSERT INTO TRANSACTIONS TABLE ==========
    $customer_account_no = 'CUST_' . $customer_id;
    $transaction_type = 'Credit';
    $balance = 0;
    $txn_code = 'TXN_' . $customer_id . '_' . time();
    $ref_no = $txn_code;

    $transaction_insert_query = "
        INSERT INTO transactions 
        (account_no, customer_account_no, customer_id, transaction_type, payment_type, mode, amount, balance, remark, ref_no, bank_name, receipt_date, clearing_due, check_status, created_at) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    ";

    $check_status = "Cleared"; 

    $transaction_stmt = $conn->prepare($transaction_insert_query);
    $transaction_stmt->bind_param(
        "ssisssddssssss",
        $account_no,
        $customer_account_no,
        $customer_id,
        $transaction_type,
        $payment_type,
        $mode,
        $amount,
        $balance,
        $remark,
        $ref_no,
        $bank_name,
        $cheque_date,
        $cheque_date,
        $check_status
    );

    if (!$transaction_stmt->execute()) {
        throw new Exception("Failed to insert transaction: " . $transaction_stmt->error);
    }

    $transaction_id = $conn->insert_id;
    $transaction_stmt->close();

    // ========== 2. UPDATE DEMAND DRAFT PLAN BASED ON PAYMENT CATEGORY ==========
    $new_paid_amount = 0;
    $new_paid_gst_amount = 0;
    $new_paid_non_gst_amount = 0;
    $total_amount_for_comparison = 0;
    $plan_status = 'Pending';
    $need_token_flag_update = false;

    if ($payment_category === 'non_gst') {
        // NON-GST PAYMENT LOGIC for order 1, check token_amount_added flag
        if ($plan_order == 1) {
            if ($token_amount_added == 0) {
                // First time, include token amount
                $new_paid_non_gst_amount = $current_paid_non_gst_amount + $amount + $token_amount;
                $need_token_flag_update = true;
            } else {
                // Subsequent times, don't add token amount
                $new_paid_non_gst_amount = $current_paid_non_gst_amount + $amount;
            }
            $total_amount_for_comparison = $new_paid_non_gst_amount;
        } else {
            // For other orders, regular addition
            $new_paid_non_gst_amount = $current_paid_non_gst_amount + $amount;
            $total_amount_for_comparison = $new_paid_non_gst_amount;
        }

        $new_paid_gst_amount = $current_paid_gst_amount; // GST remains same
        $new_paid_amount = $new_paid_non_gst_amount + $new_paid_gst_amount;

        // Plan status
        if ( $new_paid_amount >= $plan_total_amount) {
           $plan_status = 'Completed';
        }
    } else {
        // GST PAYMENT LOGIC
        $new_paid_gst_amount = $current_paid_gst_amount + $amount;
        $new_paid_non_gst_amount = $current_paid_non_gst_amount;

        // Check if GST is fully paid, and non-GST for order 1 includes token
        if ($new_paid_gst_amount >= $plan_gst_amount) {
            if ($plan_order == 1) {
                if (($current_paid_non_gst_amount + $token_amount) >= $plan_amount) {
                    $plan_status = 'Completed';
                }
            } else {
                if ($current_paid_non_gst_amount >= $plan_amount) {
                    $plan_status = 'Completed';
                }
            }
        }
        $new_paid_amount = $new_paid_non_gst_amount + $new_paid_gst_amount;
    }

    // Update demand draft plan
    $update_plan_query = "
        UPDATE customer_booking_demand_draft_plan 
        SET paid_amount = ?,
            paid_gst_amount = ?,
            paid_non_gst_amount = ?,
            status = ?,
            updated_at = NOW()
        WHERE id = ?
    ";

    $update_plan_stmt = $conn->prepare($update_plan_query);
    $update_plan_stmt->bind_param(
        "dddsi",
        $new_paid_amount,
        $new_paid_gst_amount,
        $new_paid_non_gst_amount,
        $plan_status,
        $demand_draft_plan_id
    );

    if (!$update_plan_stmt->execute()) {
        throw new Exception("Failed to update demand draft plan: " . $update_plan_stmt->error);
    }
    $update_plan_stmt->close();

    // If token added, update flag to 1
    if ($need_token_flag_update) {
        $flag_query = "UPDATE customer_booking_demand_draft_plan SET token_amount_added = 1 WHERE id = ?";
        $flag_stmt = $conn->prepare($flag_query);
        $flag_stmt->bind_param("i", $demand_draft_plan_id);
        if (!$flag_stmt->execute()) {
            throw new Exception("Failed to update token amount flag: " . $flag_stmt->error);
        }
        $flag_stmt->close();
    }

    // ========== 3. UPDATE CUSTOMER TABLE ==========
    $new_customer_total_paid_gst = $current_total_paid_gst;
    $new_customer_total_paid_non_gst = $current_total_paid_non_gst;

    if ($payment_category === 'non_gst') {
        $new_customer_total_paid_non_gst = $current_total_paid_non_gst + $amount;
    } else {
        $new_customer_total_paid_gst = $current_total_paid_gst + $amount;
    }

    $update_customer_query = "
        UPDATE customer 
        SET total_paid_gst_amount = ?,
            total_paid_non_gst_amount = ?,
            updated_at = NOW()
        WHERE id = ?
    ";

    $update_customer_stmt = $conn->prepare($update_customer_query);
    $update_customer_stmt->bind_param(
        "ddi",
        $new_customer_total_paid_gst,
        $new_customer_total_paid_non_gst,
        $customer_id
    );

    if (!$update_customer_stmt->execute()) {
        throw new Exception("Failed to update customer totals: " . $update_customer_stmt->error);
    }
    $update_customer_stmt->close();

    // ========== 6. INSERT INTO HISTORY_POST ==========
    $history_title = ucfirst($payment_category) . " Payment Transaction Recorded";
    $history_remark = ucfirst($payment_category) . " Payment of Rs. " . number_format($amount, 2) . " received via " . $mode;
    $history_remark .= " | Plan: " . $plan_data['title'];
    $history_remark .= " | Plan Status: " . $plan_status;

    $history_status = "completed";
    $next_update_time = date('Y-m-d H:i:s');

    $history_insert_query = "
        INSERT INTO history_post 
        (customer_id, entry_time, lead_id, title, remark_by_emp_id, remark, next_update_time, status, emp_id)
        VALUES (?, CURRENT_TIMESTAMP, ?, ?, ?, ?, ?, ?, ?)
    ";

    $history_stmt = $conn->prepare($history_insert_query);
    $history_stmt->bind_param(
        "ississsi",
        $customer_id,
        $lead_id,
        $history_title,
        $emp_id,
        $history_remark,
        $next_update_time,
        $history_status,
        $emp_id
    );

    if (!$history_stmt->execute()) {
        throw new Exception("Failed to insert history: " . $history_stmt->error);
    }

    $history_id = $conn->insert_id;
    $history_stmt->close();

    // ========== COMMIT TRANSACTION ==========
    $conn->commit();

    // ========== SUCCESS RESPONSE ==========
    echo json_encode(apiResponse(200, "Transaction recorded successfully", [
        'transaction_id' => $transaction_id,
        'transaction_ref_no' => $ref_no,
        'customer_id' => $customer_id,
        'customer_name' => $customer_data['name'],
        'amount' => $amount,
        'payment_type' => $payment_type,
        'payment_category' => $payment_category,
        'mode' => $mode,
        'demand_draft_plan' => [
            'id' => $demand_draft_plan_id,
            'title' => $plan_data['title'],
            'order' => $plan_order,
            'status' => $plan_status,
            'paid_amount' => $new_paid_amount,
            'paid_gst_amount' => $new_paid_gst_amount,
            'paid_non_gst_amount' => $new_paid_non_gst_amount,
            'token_amount_added' => $need_token_flag_update ? 1 : $token_amount_added,
            'total_amount' => $plan_total_amount
        ],
        'customer_totals' => [
            'total_paid_gst_amount' => $new_customer_total_paid_gst,
            'total_paid_non_gst_amount' => $new_customer_total_paid_non_gst
        ],
        'history_id' => $history_id,
        'timestamp' => date('Y-m-d H:i:s')
    ]));

} catch (Exception $e) {
    if ($conn) {
        $conn->rollback();
    }

    http_response_code(500);
    echo json_encode(apiResponse(500, "Transaction failed: " . $e->getMessage()));
} finally {
    if (isset($conn)) {
        $conn->close();
    }
}
?>
