<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Ensure $conn is initialized in this file
include("../components/utils.php");

// Check connection
if ($conn->connect_error) {
    die(json_encode(["status" => "error", "message" => "Database connection failed: " . $conn->connect_error]));
}

// Get JSON input from request body
$data = json_decode(file_get_contents("php://input"), true);

// Check required fields
if (!isset($data["property_id"]) || !isset($data["wing_id"]) || !isset($data["flat_id"])) {
    echo json_encode(["status" => "false", "message" => "Missing required fields"]);
    exit;
}

// Check if the flat_id already exists in cancelbooking table
$check_sql = "SELECT flat_id FROM cancelbooking WHERE flat_id = ?";
$check_stmt = $conn->prepare($check_sql);
$check_stmt->bind_param("i", $data["flat_id"]);
$check_stmt->execute();
$check_stmt->store_result();

if ($check_stmt->num_rows > 0) {
    echo json_encode(["status" => "false", "message" => "Already cancelled this flat"]);
    $check_stmt->close();
    exit;
}
$check_stmt->close();

// Insert into cancelBooking table
$sql = "INSERT INTO cancelbooking (cancel_reason, cancel_date, refund_status, property_id, wing_id, flat_id) 
        VALUES (?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sssiii", 
    $data["cancel_reason"], 
    $data["cancel_date"], 
    $data["refund_status"], 
    $data["property_id"],
    $data["wing_id"],
    $data["flat_id"]
);

if ($stmt->execute()) {
    // Fetch the customer_id and total_amount from the customer table
    $customer_sql = "SELECT id, total_amount FROM customer WHERE property_id = ? AND wing_id = ? AND flat = ?";
    $customer_stmt = $conn->prepare($customer_sql);
    $customer_stmt->bind_param("iii", $data["property_id"], $data["wing_id"], $data["flat_id"]);
    $customer_stmt->execute();
    $customer_stmt->store_result(); 

    // Bind and fetch the result
    $customer_stmt->bind_result($id, $total_amount);
    $customer_exists = $customer_stmt->fetch();
    $customer_stmt->close(); 

    if ($customer_exists !== null) { // Ensure data was fetched
        if ($total_amount > 0) {
            // Insert into refund table
            $refund_sql = "INSERT INTO refund (customer_id, amount, refund_status) VALUES (?, ?, 'Pending')";
            $refund_stmt = $conn->prepare($refund_sql);
            $refund_stmt->bind_param("id", $id, $total_amount);
            $refund_stmt->execute();
            $refund_stmt->close();

            // Update customer total_amount to 0
            $update_sql = "UPDATE customer SET total_amount = 0 WHERE id = ?";
            $update_stmt = $conn->prepare($update_sql);
            $update_stmt->bind_param("i", $id);
            $update_stmt->execute();
            $update_stmt->close();
        }
        
         // **Update the flat table**: Set status to "Available" and sold_to_customer_id to NULL
        $flat_update_sql = "UPDATE flat SET status = 'Available', sold_to_customer_id = NULL WHERE id = ?";
        $flat_update_stmt = $conn->prepare($flat_update_sql);
        $flat_update_stmt->bind_param("i", $data["flat_id"]);
        $flat_update_stmt->execute();
        $flat_update_stmt->close();
        
    } else {
        echo json_encode(["status" => "error", "message" => "Customer not found"]);
        exit;
    }

    echo json_encode(["status" => "success", "message" => "Booking cancelled successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to cancel booking: " . $stmt->error]);
}

// Close connection
$stmt->close();
$conn->close();
?>
