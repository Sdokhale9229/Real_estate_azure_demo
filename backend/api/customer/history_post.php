<?php
// ----------------- CORS HEADERS -----------------
header("Access-Control-Allow-Origin: *"); // restrict this in production if needed
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

// Respond to preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

// ----------------- DB + UTILS -----------------
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Make mysqli throw exceptions so we can catch them reliably
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

// ----------------- HELPER -----------------
function send_response($status_code, $message, $data = null) {
    http_response_code($status_code);
    $response = ['status' => $status_code, 'message' => $message];
    if (!is_null($data)) {
        $response['data'] = $data;
    }
    echo json_encode($response);
    exit;
}

// ----------------- MAIN -----------------
try {
    // Read incoming JSON
    $raw = file_get_contents("php://input");
    $input = json_decode($raw, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        send_response(400, "Invalid JSON input", ["error" => json_last_error_msg()]);
    }

    if ($_SERVER["REQUEST_METHOD"] !== "POST") {
        send_response(405, "Method Not Allowed");
    }

    // Validate customer_id presence and numeric
    if (!isset($input["customer_id"]) || !is_numeric($input["customer_id"])) {
        send_response(400, "Invalid input", ["error" => "Missing or invalid customer_id"]);
    }

    $customer_id = intval($input["customer_id"]);

    // Verify customer exists using id from customer table
    $stmt_cust = mysqli_prepare($conn, "SELECT id FROM customer WHERE id = ?");
    mysqli_stmt_bind_param($stmt_cust, "i", $customer_id);
    mysqli_stmt_execute($stmt_cust);
    mysqli_stmt_store_result($stmt_cust);

    if (mysqli_stmt_num_rows($stmt_cust) === 0) {
        mysqli_stmt_close($stmt_cust);
        send_response(404, "Customer not found", ["error" => "No customer with id: $customer_id"]);
    }
    mysqli_stmt_close($stmt_cust);

    // Fetch history posts with employee details
    $query = "
        SELECT 
            h.entry_time,
            h.status,
            h.title,
            h.remark,
            e.ename
        FROM 
            history_post h
        LEFT JOIN 
            employee e ON h.emp_id = e.emp_id
        WHERE 
            h.customer_id = ?
        ORDER BY 
            h.entry_time ASC
    ";

    $stmt = mysqli_prepare($conn, $query);
    mysqli_stmt_bind_param($stmt, "i", $customer_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);

    $response_data = [];

    while ($row = mysqli_fetch_assoc($result)) {
        // Format date and time as requested
        $date_obj = new DateTime($row['entry_time']);
        $formatted_date = $date_obj->format('d-M-Y'); // e.g., 12-Jul-2024
        $formatted_time = $date_obj->format('h:i a'); // e.g., 11:15 am

        $response_data[] = [
            "date" => strtolower($date_obj->format('j-F-Y')), // e.g., "12-july-2024"
            "time" => $formatted_time,
            "status" => strtolower($row['status']),
            "title" => $row['title'],
            "person" => $row['ename'] ?? "",
            "remarks" => $row['remark'] ?? "",
        ];
    }

    mysqli_stmt_close($stmt);

    send_response(200, "History posts fetched successfully", $response_data);

} catch (mysqli_sql_exception $ex) {
    send_response(500, "Database error", ["error" => $ex->getMessage(), "errno" => $ex->getCode()]);
} catch (Exception $ex) {
    send_response(500, "Server error", ["error" => $ex->getMessage()]);
}
?>
