<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Ensure $conn is initialized
include("../components/utils.php");

// Check connection
if ($conn->connect_error) {
    die(json_encode(["status" => "error", "message" => "Database connection failed: " . $conn->connect_error]));
}

// Get JSON input from request body
$data = json_decode(file_get_contents("php://input"), true);

// Check required fields
if (!isset($data["cancel_id"])) {
    echo json_encode(["status" => "error", "message" => "Missing required field: cancel_id"]);
    exit;
}

// Use prepared statement to prevent SQL injection
$sql = "DELETE FROM cancelbooking WHERE cancel_id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $data["cancel_id"]);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(["status" => "success", "message" => "Booking cancelled successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "No record found for the given cancel_id"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Failed to cancel booking: " . $stmt->error]);
}

// Close connection
$stmt->close();
$conn->close();
?>
