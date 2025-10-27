<?php
// Include the database connection file
include("../db_no_redirect.php");

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(204);
    exit();
}

$year = date('Y');
$sql = "SELECT 
            MONTH(booking_date) AS month,
            COUNT(*) AS count
        FROM customer
        WHERE booking_status = 'Completed' 
          AND booking_date IS NOT NULL
          AND YEAR(booking_date) = ?
        GROUP BY MONTH(booking_date)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $year);

if ($stmt->execute()) {
    $result = $stmt->get_result();
    $data = array_fill(0, 12, 0);
    while ($row = $result->fetch_assoc()) {
        $data[(int)$row['month'] - 1] = (int)$row['count'];
    }

    http_response_code(200);
    echo json_encode([
        'status' => 'success',
        'status_code' => 200,
        'message' => 'Data fetched successfully',
        'data' => [
            "labels" => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            "datasets" => [
                ["data" => $data]
            ]
        ]
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'status_code' => 500,
        'message' => 'Failed to fetch data',
        'data' => [
            "labels" => [],
            "datasets" => [
                ["data" => []]
            ]
        ]
    ]);
}
$stmt->close();
$conn->close();
?>
