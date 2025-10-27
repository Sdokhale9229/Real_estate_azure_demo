<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");

include '../../db_no_redirect.php';
include '../../components/utils.php';

// Handle OPTIONS request (CORS Preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Restrict to POST method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Only POST method is allowed"]);
    http_response_code(405);
    exit;
}


// Get JSON input
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['customer_details']['customer_id'])) {
    echo json_encode(["status" => "error", "message" => "Customer ID is required"]);
    http_response_code(400);
    exit;
}

// Extract data
$customer_id = $data['customer_details']['customer_id'];
$name = $data['customer_details']['name'] ?? null;
$address = $data['customer_details']['residential_address'] ?? null;
$city = $data['customer_details']['city'] ?? null;
$state = $data['customer_details']['state'] ?? null;
$pincode = $data['customer_details']['pincode'] ?? null;
$dob = $data['customer_details']['dob'] ?? null;
$email = $data['customer_details']['email'] ?? null;
$contact = $data['customer_details']['contact'] ?? null;
$gender = $data['customer_details']['gender'] ?? null;
$income = $data['customer_details']['income'] ?? null;
$marital_status = $data['customer_details']['marital_status'] ?? null;
$remark = $data['customer_details']['remark'] ?? null;

// Validate required fields
if (!$name || !$address || !$city || !$state || !$pincode || !$dob || !$email || !$contact || !$gender) {
    echo json_encode(["status" => "error", "message" => "Missing required fields"]);
    http_response_code(400);
    exit;
}

// Database connection
// $conn = getDBConnection(); // Function from db_connection.php

$sql = "UPDATE customer SET 
            name = ?, 
            residential_address = ?, 
            city = ?, 
            state = ?, 
            pincode = ?, 
            dob = ?, 
            email = ?, 
            contact = ?, 
            gender = ?, 
            income = ?, 
            marital_status = ?, 
            remark = ? 
        WHERE id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sssssssssssss", $name, $address, $city, $state, $pincode, $dob, $email, $contact, $gender, $income, $marital_status, $remark, $customer_id);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Customer details updated successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to update customer details"]);
    http_response_code(500);
}

$stmt->close();
$conn->close();
?>
