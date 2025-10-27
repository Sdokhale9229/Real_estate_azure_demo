<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';

// SQL to fetch customer data with flat details and latest remark from history_post
$query = "SELECT 
    c.id,
    c.name,
    c.contact,
    c.email,
    c.token_amount AS token_amount,
    c.total_amount AS total_amount_status,
    c.isTokenAmountPaid AS total_paid_amount,
    c.total_agreement_amount_without_gst AS agreement_amount_without_gst,
    c.total_agreement_amount_with_gst AS agreement_amount_with_gst,
    c.booking_method AS booking_method,
    c.fund_source,
    c.booking_status,
    c.next_payment_date,
    COALESCE(hp.title, '') AS remark,
    c.property_name, 
    c.property_id,
    c.flat, 
    c.wing_id, 
    c.pending_amount,
    f.wing_name, 
    f.floor
FROM customer c
LEFT JOIN flat f ON c.flat = f.id
LEFT JOIN history_post hp ON c.id = hp.customer_id 
    AND hp.id = (
        SELECT MAX(hp2.id) 
        FROM history_post hp2 
        WHERE hp2.customer_id = c.id
    )
ORDER BY c.id DESC";

// Execute query
$result = $conn->query($query);
if ($result) {
    if ($result->num_rows > 0) {
        $customers = [];
        while ($row = $result->fetch_assoc()) {
            $customers[] = $row;
        }
        echo json_encode([
            "status" => "success",
            "data" => $customers
        ]);
    } else {
        echo json_encode(["status" => "error", "message" => "No records found"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Query error: " . $conn->error]);
}
$conn->close();
?>