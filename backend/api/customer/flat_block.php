<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

include("../db_no_redirect.php"); // Ensure $conn is initialized in this file
include("../components/utils.php");

// Check database connection
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Database connection failed: " . $conn->connect_error]);
    exit;
}

// Get JSON input
$data = json_decode(file_get_contents("php://input"), true);

// Validate required fields
if (!isset($data["property_id"], $data["wing_id"], $data["flat"])) {
    echo json_encode(["status" => "error", "message" => "Missing required fields"]);
    exit;
}

// Assign optional values (set to NULL if missing)
$block_date = !empty($data["block_date"]) ? date("Y-m-d", strtotime($data["block_date"])) : NULL;
$token_amount = isset($data["token_amount"]) ? $data["token_amount"] : 0;
$remark = !empty($data["remark"]) ? $data["remark"] : NULL;

// Check if the flat is already blocked
$check_sql = "SELECT id FROM customer WHERE flat = ? AND property_id = ? AND wing_id = ?";
$check_stmt = $conn->prepare($check_sql);
$check_stmt->bind_param("iii", $data["flat"], $data["property_id"], $data["wing_id"]);
$check_stmt->execute();
$check_stmt->store_result();

if ($check_stmt->num_rows > 0) {
    echo json_encode(["status" => "error", "message" => "This flat is already blocked."]);
    $check_stmt->close();
    exit;
}
$check_stmt->close();

// Insert blocked details into customer table (auto-increment id)
$sql = "INSERT INTO customer (block_date, token_amount, remark, property_id, wing_id, flat) 
        VALUES (?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sdsiii", 
    $block_date, 
    $token_amount, 
    $remark, 
    $data["property_id"], 
    $data["wing_id"], 
    $data["flat"]
);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Flat blocked successfully"]);
} else {
    error_log("Insert Error: " . $stmt->error); // Debugging log
    echo json_encode(["status" => "error", "message" => "Failed to block flat: " . $stmt->error]);
}

// Close connections
$stmt->close();
$conn->close();
?>
