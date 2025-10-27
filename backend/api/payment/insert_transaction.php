<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include("../db_no_redirect.php"); // Ensure this file correctly connects to your database

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    // Read and decode the incoming JSON payload
    $data = json_decode(file_get_contents("php://input"), true);

    // Check if all required fields are present
    $required_fields = [
        "customer_id", "accountNo", "customerAcctNo", "transactionType", "paymentType",
        "paymentMode", "instrumentDue", "clearingDue", "amount", 
        "balance", "taxAmount", "taxBalance", "refNo", 
        "chequeStatus", "BouncingCharges", "remark"
    ];

    foreach ($required_fields as $field) {
        if (!isset($data[$field]) || empty($data[$field])) {
            http_response_code(400);
            echo json_encode(["status" => false, "message" => "$field is required"]);
            exit;
        }
    }

    // Extract data from request
    $customer_id = $data['customer_id'];
    $accountNo = $data['accountNo'];
    $customerAcctNo = $data['customerAcctNo'];
    $transactionType = $data['transactionType'];
    $paymentType = $data['paymentType'];
    $paymentMode = $data['paymentMode'];
    $instrumentDue = $data['instrumentDue'];
    $clearingDue = $data['clearingDue'];
    $amount = $data['amount'];
    $balance = $data['balance'];
    $taxAmount = $data['taxAmount'];
    $taxBalance = $data['taxBalance'];
    $refNo = $data['refNo'];
    $chequeStatus = $data['chequeStatus'];
    $BouncingCharges = $data['BouncingCharges'];
    $remark = $data['remark'];

    // Check if transaction already exists with the same refNo
    $check_sql = "SELECT transaction_id FROM transactions WHERE ref_no = ?";
    $stmt_check = $conn->prepare($check_sql);
    $stmt_check->bind_param("s", $refNo);
    $stmt_check->execute();
    $stmt_check->store_result();
    
    if ($stmt_check->num_rows > 0) {
        http_response_code(409); // Conflict
        echo json_encode(["status" => false, "message" => "Transaction already exists with this reference number"]);
        $stmt_check->close();
        $conn->close();
        exit;
    }
    $stmt_check->close();

    // Prepare and execute SQL query to insert transaction data
    $sql = "INSERT INTO transactions (account_no, customer_account_no, customer_id, transaction_type, payment_type, mode, instrument_due, clearing_due, amount, balance, tax_amount, tax_balance, ref_no, check_status, bouncing_charges, remark) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    if ($stmt = $conn->prepare($sql)) {
        $stmt->bind_param("ssssssssssssssss", 
            $accountNo, $customerAcctNo, $customer_id, $transactionType, $paymentType, 
            $paymentMode, $instrumentDue, $clearingDue, $amount, 
            $balance, $taxAmount, $taxBalance, $refNo, 
            $chequeStatus, $BouncingCharges, $remark
        );

        if ($stmt->execute()) {
            http_response_code(201); // Created
            echo json_encode(["status" => true, "message" => "Transaction inserted successfully"]);
        } else {
            http_response_code(500);
            echo json_encode(["status" => false, "message" => "Failed to insert transaction", "error" => $stmt->error]);
        }

        $stmt->close();
    } else {
        http_response_code(500);
        echo json_encode(["status" => false, "message" => "Database query failed"]);
    }

    $conn->close();
} // Handle OPTIONS requests
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}
?>
