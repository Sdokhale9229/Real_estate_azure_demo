<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

include("../db_no_redirect.php");
include("../components/utils.php");

function sanitize($data) { return htmlspecialchars(strip_tags(trim($data))); }

// CREATE
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents("php://input"), true);
    $company_name = sanitize($input['company_name'] ?? '');
    $address = sanitize($input['address'] ?? '');
    $city = sanitize($input['city'] ?? '');
    $state = sanitize($input['state'] ?? '');
    $country = sanitize($input['country'] ?? '');
    $zip_code = sanitize($input['zip_code'] ?? '');
    $phone = sanitize($input['phone'] ?? '');
    $email = sanitize($input['email'] ?? '');
    $website = sanitize($input['website'] ?? '');

    if (empty($company_name)) {
        echo json_encode(apiResponse(400, 'Company Name is required'));
        exit();
    }

    $query = "INSERT INTO company (company_name, address, city, state, country, zip_code, phone, email, website)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt = mysqli_prepare($conn, $query);
    mysqli_stmt_bind_param($stmt, 'sssssssss', $company_name, $address, $city, $state, $country, $zip_code, $phone, $email, $website);
    if (mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(201, "Company created successfully", ["company_id" => mysqli_insert_id($conn)]));
    } else {
        echo json_encode(apiResponse(500, 'Failed to create company: ' . mysqli_error($conn)));
    }
    mysqli_stmt_close($stmt);
    mysqli_close($conn);
    exit();
}

// READ (single or all)
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $company_id = isset($_GET['company_id']) ? intval($_GET['company_id']) : null;
    if ($company_id) {
        $query = "SELECT * FROM company WHERE company_id = ?";
        $stmt = mysqli_prepare($conn, $query);
        mysqli_stmt_bind_param($stmt, 'i', $company_id);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        $data = mysqli_fetch_assoc($result);
        if ($data) {
            echo json_encode(apiResponse(200, "Company fetched successfully", $data));
        } else {
            echo json_encode(apiResponse(404, "Company not found"));
        }
        mysqli_stmt_close($stmt);
    } else {
        $query = "SELECT * FROM company";
        $result = mysqli_query($conn, $query);
        $rows = [];
        while ($row = mysqli_fetch_assoc($result)) { $rows[] = $row; }
        echo json_encode(apiResponse(200, "Companies fetched successfully", $rows));
    }
    mysqli_close($conn);
    exit();
}

// UPDATE
if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $input = json_decode(file_get_contents("php://input"), true);
    $company_id = intval($input['company_id'] ?? 0);
    if (!$company_id) {
        echo json_encode(apiResponse(400, "Company ID is required for update"));
        exit();
    }
    $update_fields = ['company_name', 'address', 'city', 'state', 'country', 'zip_code', 'phone', 'email', 'website'];
    $set_parts = [];
    $params = [];
    foreach ($update_fields as $field) {
        if (isset($input[$field])) {
            $set_parts[] = "$field = ?";
            $params[] = sanitize($input[$field]);
        }
    }
    if (empty($set_parts)) {
        echo json_encode(apiResponse(400, "No fields to update"));
        exit();
    }
    $params[] = $company_id;
    $query = "UPDATE company SET " . implode(', ', $set_parts) . " WHERE company_id = ?";
    $stmt = mysqli_prepare($conn, $query);
    mysqli_stmt_bind_param($stmt, str_repeat('s', count($params)-1).'i', ...$params);
    if (mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(200, "Company updated successfully"));
    } else {
        echo json_encode(apiResponse(500, "Failed to update company: " . mysqli_error($conn)));
    }
    mysqli_stmt_close($stmt);
    mysqli_close($conn);
    exit();
}

// DELETE
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    // The company_id should be sent as a query param or in JSON
    $input = json_decode(file_get_contents("php://input"), true);
    $company_id = isset($_GET['company_id']) ? intval($_GET['company_id']) : intval($input['company_id'] ?? 0);
    if (!$company_id) {
        echo json_encode(apiResponse(400, "Company ID is required for delete"));
        exit();
    }
    $query = "DELETE FROM company WHERE company_id = ?";
    $stmt = mysqli_prepare($conn, $query);
    mysqli_stmt_bind_param($stmt, 'i', $company_id);
    if (mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(200, "Company deleted successfully"));
    } else {
        echo json_encode(apiResponse(500, "Failed to delete company: " . mysqli_error($conn)));
    }
    mysqli_stmt_close($stmt);
    mysqli_close($conn);
    exit();
}

// Default: Method not allowed
http_response_code(405);
echo json_encode(apiResponse(405, "Method Not Allowed"));
exit();
?>
