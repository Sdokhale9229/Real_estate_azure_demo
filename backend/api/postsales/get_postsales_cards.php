<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Check database connection
if (!$conn) {
    echo json_encode(apiResponse(500, "Database connection failed: " . mysqli_connect_error()));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // SQL query to get payment summary from customer table
    $query_total = "SELECT
        SUM(CASE WHEN booking_status = 'Completed' THEN 1 ELSE 0 END) AS TotalBookedFlats,
        SUM(total_paid_gst_amount + total_paid_non_gst_amount) AS TotalPaidAmount,
        SUM(CASE WHEN isTokenAmountPaid = 1 THEN token_amount ELSE 0 END) AS TotalTokenAmount,
        SUM(pending_amount) AS TotalPendingAmount,
        COUNT(*) AS TotalCustomers
    FROM customer";

    $stmt = mysqli_prepare($conn, $query_total);

    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement: " . mysqli_error($conn)));
        exit;
    }

    if (!mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(500, "Failed to execute statement: " . mysqli_stmt_error($stmt)));
        exit;
    }

    $result_set = mysqli_stmt_get_result($stmt);
    $row = mysqli_fetch_assoc($result_set);

    // Prepare response data with null coalescing to handle empty results
    $PostSalesData = [
        ['key' => 'TotalBookedFlats', 'value' => (int)($row['TotalBookedFlats'] ?? 0)],
        ['key' => 'TotalPaidAmount', 'value' => (float)($row['TotalPaidAmount'] ?? 0)],
        ['key' => 'TotalTokenAmount', 'value' => (float)($row['TotalTokenAmount'] ?? 0)],
        ['key' => 'TotalPendingAmount', 'value' => (float)($row['TotalPendingAmount'] ?? 0)],
        ['key' => 'TotalCustomers', 'value' => (int)($row['TotalCustomers'] ?? 0)],
    ];

    echo json_encode(apiResponse(200, "Dashboard summary cards data retrieved successfully", $PostSalesData));

    // Close statement and connection
    mysqli_stmt_close($stmt);
    mysqli_close($conn);
} else {
    echo json_encode(apiResponse(405, "Method Not Allowed"));
}
?>
