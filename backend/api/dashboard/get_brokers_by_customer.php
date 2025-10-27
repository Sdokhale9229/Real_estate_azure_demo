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
    // Get customer_id from query parameters
    $customer_id = isset($_GET['customer_id']) ? trim($_GET['customer_id']) : '';

    // Validate customer_id
    if (empty($customer_id)) {
        echo json_encode(apiResponse(400, "customer_id is required"));
        exit;
    }

    // Prepare SQL query to fetch brokers by customer_id
    $query = "SELECT 
        id,
        salutation,
        name,
        customer_id,
        brokerage,
        broker_id,
        created_at,
        updated_at
    FROM brokers 
    WHERE customer_id = ?
    ORDER BY id DESC";

    $stmt = mysqli_prepare($conn, $query);

    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement: " . mysqli_error($conn)));
        exit;
    }

    // Bind parameter
    mysqli_stmt_bind_param($stmt, "s", $customer_id);

    // Execute statement
    if (!mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(500, "Failed to execute statement: " . mysqli_stmt_error($stmt)));
        exit;
    }

    $result_set = mysqli_stmt_get_result($stmt);
    $brokers = [];

    // Fetch all brokers
    while ($row = mysqli_fetch_assoc($result_set)) {
        $brokers[] = [
            'id' => (int)$row['id'],
            'salutation' => $row['salutation'],
            'name' => $row['name'],
            'customer_id' => $row['customer_id'],
            'brokerage' => (float)$row['brokerage'],
            'broker_id' => (int)$row['broker_id'],
            'created_at' => $row['created_at'],
            'updated_at' => $row['updated_at']
        ];
    }

    // Check if brokers found
    if (empty($brokers)) {
        echo json_encode(apiResponse(404, "No brokers found for customer_id: " . $customer_id, []));
    } else {
        echo json_encode(apiResponse(200, "Brokers retrieved successfully", $brokers));
    }

    // Close statement and connection
    mysqli_stmt_close($stmt);
    mysqli_close($conn);
} else {
    echo json_encode(apiResponse(405, "Method Not Allowed"));
}
?>
