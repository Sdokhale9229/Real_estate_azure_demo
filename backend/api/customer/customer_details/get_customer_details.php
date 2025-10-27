<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");

include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Read JSON input
    $data = json_decode(file_get_contents('php://input'), true);

    // Sanitize and Validate Inputs
    $customer_id = isset($data['customer_id']) ? (int)$data['customer_id'] : 0;
    
    if (!$customer_id) {
        echo json_encode(apiResponse(400, 'Customer ID is required'));
        exit;
    }

    // Fetch Customer Details (Sanitized)
    $query_customer = "SELECT * FROM customer WHERE id = ?";
    $stmt = mysqli_prepare($conn, $query_customer);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $customer_details = mysqli_fetch_assoc($result);

    if (!$customer_details) {
        echo json_encode(apiResponse(404, 'Customer not found'));
        exit;
    }

    // Fetch Flat Details
    $flat_id = $customer_details['flat'];
    $wing_id = $customer_details['wing_id'];
    $property_id = $customer_details['property_id'];

    $query_flat = "SELECT * FROM flat WHERE id = ? AND wing_id = ? AND property_id = ?";
    $stmt = mysqli_prepare($conn, $query_flat);
    mysqli_stmt_bind_param($stmt, "iii", $flat_id, $wing_id, $property_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $flat_details = mysqli_fetch_all($result, MYSQLI_ASSOC);

    // Fetch Flat Cost Details
    $query_flat_cost = "SELECT * FROM flat_cost WHERE flat_id = ? AND wing_id = ? AND property_id = ?";
    $stmt = mysqli_prepare($conn, $query_flat_cost);
    mysqli_stmt_bind_param($stmt, "iii", $flat_id, $wing_id, $property_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $flat_cost_details = mysqli_fetch_all($result, MYSQLI_ASSOC);

    // Fetch Transaction Details
    $query_transaction = "SELECT * FROM transactions WHERE customer_id = ?";
    $stmt = mysqli_prepare($conn, $query_transaction);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $transaction_details = mysqli_fetch_all($result, MYSQLI_ASSOC);
    
    $query_demandletter = "SELECT * FROM demand_letter WHERE customer_id = ?";
    $stmt = mysqli_prepare($conn, $query_demandletter);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $demand_letter = mysqli_fetch_all($result, MYSQLI_ASSOC);
    
    // Fetch registration_intimation_letter
    $query_registration_intimation_letter = "SELECT * FROM registration_intimation_letter WHERE customer_id = ?";
    $stmt = mysqli_prepare($conn, $query_registration_intimation_letter);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $registration_letter = mysqli_fetch_all($result, MYSQLI_ASSOC);
    
    // Fetch welcome_letter
    $query_Welcome_letter = "SELECT * FROM welcome_letter WHERE customer_id = ?";
    $stmt = mysqli_prepare($conn, $query_Welcome_letter);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $Welcome_letter = mysqli_fetch_all($result, MYSQLI_ASSOC);
    
    // Fetch transfer_letter
        $query_transfer_letter = "SELECT * FROM transfer_letter WHERE customer_id = ?";
    $stmt = mysqli_prepare($conn, $query_transfer_letter);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $transfer_letter = mysqli_fetch_all($result, MYSQLI_ASSOC);
    
    // Fetch co_purchasers
    $query_co_purchasers = "SELECT * FROM co_purchasers WHERE customer_id = ?";
    $stmt = mysqli_prepare($conn, $query_co_purchasers);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $co_purchasers = mysqli_fetch_all($result, MYSQLI_ASSOC);
    
    
        // Fetch Payment Plan
    $query_payment_plan = "SELECT * FROM customer_booking_demand_draft_plan WHERE customer_id = ?";
    $stmt = mysqli_prepare($conn, $query_payment_plan);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $payment_plan = mysqli_fetch_all($result, MYSQLI_ASSOC);
    
    

    // Close Prepared Statements
    mysqli_stmt_close($stmt);

    // Prepare Response
    $response = [
        "status" => 200,
        "message" => "Customer details retrieved successfully",
        "data" => [
            "customer_details" => $customer_details,
            "co_purchasers" => $co_purchasers,
            "payment_plan" => $payment_plan,
            "flatDetails" => $flat_details,
            "flatCost" => $flat_cost_details,
            "TransactionHistory" => $transaction_details,
            "welcomeletter" =>$Welcome_letter,
            "demandletter" => $demand_letter,
            "registration_intimation_letter" => $registration_letter,
            "transfer_letter" => $transfer_letter,
        ]
    ];

    echo json_encode($response);
    mysqli_close($conn);
}

// Handle OPTIONS requests
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}
?>
