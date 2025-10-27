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

// Sum amounts per month for the current year (for all completed or all transactions, adjust WHERE if needed)
$sql = "SELECT 
            MONTH(receipt_date) AS month,
            SUM(amount) AS total
        FROM transactions
        WHERE receipt_date IS NOT NULL
          AND YEAR(receipt_date) = ?
        GROUP BY MONTH(receipt_date)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $year);

if ($stmt->execute()) {
    $result = $stmt->get_result();
    $data = array_fill(0, 12, 0.0);
    while ($row = $result->fetch_assoc()) {
        $data[(int)$row['month'] - 1] = (float)$row['total'];
    }

    http_response_code(200);
    echo json_encode([
        'status' => 'success',
        'status_code' => 200,
        'message' => 'Transaction data fetched successfully',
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
        'message' => 'Failed to fetch transaction data',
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
