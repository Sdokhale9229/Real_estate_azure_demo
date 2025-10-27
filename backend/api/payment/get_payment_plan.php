<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $customer_id = $_GET['customer_id'] ?? 0;
    if (!$customer_id) {
        echo json_encode(apiResponse(400, 'Customer ID is required'));
        exit;
    }

    $query_total = "SELECT * FROM payment_plan WHERE customer_id = ?";

    $stmt = mysqli_prepare($conn, $query_total);
    mysqli_stmt_bind_param($stmt, 'i', $customer_id);
    if (!$stmt) {
        echo json_encode(array('error' => 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit;
    }
    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(array('error' => 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
        exit;
    }

    if ($result) {
        $result_set = mysqli_stmt_get_result($stmt);
        $output = [];
        while ($row = mysqli_fetch_assoc($result_set)) {
            $output[] = $row;
        }
        // use the $output to fill the totalFlatsNumbers JSON object
        $PaymentPlanInfo = $output;
        echo json_encode(apiResponse(200, "Payment details fetched successfully.", $PaymentPlanInfo));
    } else {
        echo apiResponse(400 , json_encode(array('error' => 'Failed to execute query')));
    }


    mysqli_close($conn);
}
?>


