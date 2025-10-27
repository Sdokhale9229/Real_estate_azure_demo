<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json"); // Ensure JSON response

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

$response = ["status" => "error", "data" => [], "message" => "Database connection failed"];

if ($conn->connect_error) {
    $response["message"] = "Database connection failed: " . $conn->connect_error;
    echo json_encode($response);
    exit;
}

// Modify SQL query to join cancelbooking with property table
$sql = "SELECT 
            cb.*, 
            p.name 
        FROM cancelbooking cb
        LEFT JOIN property p ON cb.property_id = p.id";

$result = $conn->query($sql);

if ($result) {
    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    $response = [
        "status" => "success",
        "data" => $data,
        "message" => count($data) > 0 ? "Records fetched successfully" : "No records found"
    ];
} else {
    $response["message"] = "Query execution failed: " . $conn->error;
}

$conn->close();
echo json_encode($response, JSON_PRETTY_PRINT); // Format JSON nicely
?>
