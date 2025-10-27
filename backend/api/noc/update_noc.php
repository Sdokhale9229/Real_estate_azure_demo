<?php
// Enable CORS and headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

function sanitize_input($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET': // Get active NOC for a customer
        $customer_id = isset($_GET['customer_id']) ? sanitize_input($_GET['customer_id']) : '';
        if (empty($customer_id)) {
            echo json_encode(apiResponse(400, "customer_id parameter is required"));
            exit();
        }

        $query = "SELECT * FROM customer_noc WHERE customer_id = ? AND status = 'Active' ORDER BY created_at DESC LIMIT 1";
        $stmt = mysqli_prepare($conn, $query);
        mysqli_stmt_bind_param($stmt, 's', $customer_id);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);

        $noc = mysqli_fetch_assoc($result);

        if ($noc) {
            echo json_encode(apiResponse(200, "Active NOC fetched successfully", $noc));
        } else {
            echo json_encode(apiResponse(404, "No active NOC found for this customer"));
        }
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        break;

    case 'POST': // Cancel active NOC and upload new NOC
        $customer_id = isset($_POST['customer_id']) ? sanitize_input($_POST['customer_id']) : '';
        $base64_file = isset($_POST['base64_file']) ? $_POST['base64_file'] : '';
        $file_name = isset($_POST['file_name']) ? sanitize_input($_POST['file_name']) : '';

        if (empty($customer_id) || empty($base64_file) || empty($file_name)) {
            echo json_encode(apiResponse(400, "customer_id, base64_file and file_name are required"));
            exit();
        }

        mysqli_begin_transaction($conn);

        try {
            // Cancel existing active NOC
            $cancel_query = "UPDATE customer_noc SET status='Cancelled' WHERE customer_id = ? AND status='Active'";
            $stmt_cancel = mysqli_prepare($conn, $cancel_query);
            mysqli_stmt_bind_param($stmt_cancel, 's', $customer_id);
            mysqli_stmt_execute($stmt_cancel);
            mysqli_stmt_close($stmt_cancel);

            // Decode base64 file and save
            $upload_dir = __DIR__ . '/uploads/noc_files/';
            if (!is_dir($upload_dir)) {
                mkdir($upload_dir, 0755, true);
            }
            $file_path = $upload_dir . basename($file_name);
            $file_data = base64_decode($base64_file);

            if ($file_data === false) {
                throw new Exception("Invalid base64 file data");
            }

            if (file_put_contents($file_path, $file_data) === false) {
                throw new Exception("Failed to save the file");
            }

            $db_file_path = 'uploads/noc_files/' . basename($file_name);

            // Insert new active NOC
            $insert_query = "INSERT INTO customer_noc (customer_id, doc_path, status) VALUES (?, ?, 'Active')";
            $stmt_insert = mysqli_prepare($conn, $insert_query);
            mysqli_stmt_bind_param($stmt_insert, 'ss', $customer_id, $db_file_path);

            if (!mysqli_stmt_execute($stmt_insert)) {
                throw new Exception("Failed to save NOC record: " . mysqli_stmt_error($stmt_insert));
            }
            mysqli_stmt_close($stmt_insert);

            mysqli_commit($conn);

            echo json_encode(apiResponse(201, "Active NOC cancelled and new NOC uploaded successfully"));
        } catch (Exception $e) {
            mysqli_rollback($conn);
            echo json_encode(apiResponse(500, "Error: " . $e->getMessage()));
        }
        mysqli_close($conn);
        break;

    default:
        http_response_code(405);
        echo json_encode(apiResponse(405, "Method Not Allowed"));
        exit();
}
?>
