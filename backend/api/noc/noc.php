<?php
// Enable CORS and headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS");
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
    case 'POST': // Upload new NOC with base64 encoded file
        $customer_id = isset($_POST['customer_id']) ? sanitize_input($_POST['customer_id']) : '';
        $base64_file = isset($_POST['base64_file']) ? $_POST['base64_file'] : '';
        $file_name = isset($_POST['file_name']) ? sanitize_input($_POST['file_name']) : '';

        if (empty($customer_id) || empty($base64_file) || empty($file_name)) {
            echo json_encode(apiResponse(400, "customer_id, base64_file and file_name are required"));
            exit();
        }

        // Decode base64 and save file
        $upload_dir = __DIR__ . '/uploads/noc_files/';
        if (!is_dir($upload_dir)) {
            mkdir($upload_dir, 0755, true);
        }
        $file_path = $upload_dir . basename($file_name);
        $file_data = base64_decode($base64_file);

        if ($file_data === false) {
            echo json_encode(apiResponse(400, "Invalid base64 file data"));
            exit();
        }

        if (file_put_contents($file_path, $file_data) === false) {
            echo json_encode(apiResponse(500, "Failed to save the file"));
            exit();
        }

        $db_file_path = 'uploads/noc_files/' . basename($file_name);

        // Cancel existing active NOC if exists
        $cancel_query = "UPDATE customer_noc SET status='Cancelled' WHERE customer_id = ? AND status='Active'";
        $stmt_cancel = mysqli_prepare($conn, $cancel_query);
        mysqli_stmt_bind_param($stmt_cancel, 's', $customer_id);
        mysqli_stmt_execute($stmt_cancel);
        mysqli_stmt_close($stmt_cancel);

        // Insert new NOC as Active
        $insert_query = "INSERT INTO customer_noc (customer_id, doc_path, status) VALUES (?, ?, 'Active')";
        $stmt_insert = mysqli_prepare($conn, $insert_query);
        mysqli_stmt_bind_param($stmt_insert, 'ss', $customer_id, $db_file_path);

        if (mysqli_stmt_execute($stmt_insert)) {
            echo json_encode(apiResponse(201, "New NOC uploaded and saved successfully"));
        } else {
            echo json_encode(apiResponse(500, "Failed to save NOC record: " . mysqli_stmt_error($stmt_insert)));
        }
        mysqli_stmt_close($stmt_insert);
        mysqli_close($conn);
        break;

    case 'PUT': // Update NOC status (e.g., cancel NOC)
        parse_str(file_get_contents("php://input"), $put_vars);
        $noc_id = isset($put_vars['id']) ? intval($put_vars['id']) : 0;
        $new_status = isset($put_vars['status']) ? sanitize_input($put_vars['status']) : '';

        if ($noc_id <= 0 || !in_array($new_status, ['Active', 'Cancelled'])) {
            echo json_encode(apiResponse(400, "Invalid id or status"));
            exit();
        }

        $update_query = "UPDATE customer_noc SET status = ? WHERE id = ?";
        $stmt_update = mysqli_prepare($conn, $update_query);
        mysqli_stmt_bind_param($stmt_update, 'si', $new_status, $noc_id);

        if (mysqli_stmt_execute($stmt_update)) {
            echo json_encode(apiResponse(200, "NOC status updated successfully"));
        } else {
            echo json_encode(apiResponse(500, "Failed to update NOC status: " . mysqli_stmt_error($stmt_update)));
        }
        mysqli_stmt_close($stmt_update);
        mysqli_close($conn);
        break;

    case 'GET': // Get NOC details by customer_id
        $customer_id = isset($_GET['customer_id']) ? sanitize_input($_GET['customer_id']) : '';
        if (empty($customer_id)) {
            echo json_encode(apiResponse(400, "customer_id parameter is required"));
            exit();
        }

        $query = "SELECT * FROM customer_noc WHERE customer_id = ? ORDER BY created_at DESC";
        $stmt = mysqli_prepare($conn, $query);
        mysqli_stmt_bind_param($stmt, 's', $customer_id);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);

        $nocs = [];
        while ($row = mysqli_fetch_assoc($result)) {
            $nocs[] = $row;
        }

        if (count($nocs) > 0) {
            echo json_encode(apiResponse(200, "NOC details fetched successfully", $nocs));
        } else {
            echo json_encode(apiResponse(404, "No NOCs found for this customer"));
        }
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        break;

    default:
        http_response_code(405);
        echo json_encode(apiResponse(405, "Method Not Allowed"));
        exit();
}
?>
