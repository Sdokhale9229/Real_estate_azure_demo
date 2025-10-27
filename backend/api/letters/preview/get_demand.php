<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../../db_no_redirect.php");
include("../../components/utils.php");

// Get request input
$input = ($_SERVER['REQUEST_METHOD'] === 'POST') ? json_decode(file_get_contents("php://input"), true) : $_GET;

if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(apiResponse(400, "Invalid input"));
    exit;
}

// Base query
$query = "SELECT 
            c.id AS customer_id, 
            c.name, 
            c.property_name AS project_name, 
            f.wing_name, 
            c.flat AS flat_no, 
            c.email AS client_email, 
            c.contact AS client_contact_no, 
            SUM(COALESCE(c.amount, 0)) AS amount_payable, 
            SUM(COALESCE(t.tax_amount, 0)) AS tax_payable, 
            SUM(COALESCE(t.bouncing_charges, 0)) AS penalty_payable, 
            SUM(COALESCE(t.amount, 0)) AS demand_value, 
            d.pdf_path AS demand_letter, 
            d.created_at AS demand_letter_created_at 
        FROM customer c 
        LEFT JOIN transactions t ON c.id = t.customer_id 
        LEFT JOIN flat f ON c.wing_id = f.wing_id 
        LEFT JOIN demand_letter d ON c.id = d.customer_id 
        WHERE 1=1";

// Apply filters
$paramTypes = "";
$paramValues = [];

if (!empty($input['name'])) {
    $query .= " AND c.name LIKE ?";
    $paramTypes .= "s";
    $paramValues[] = "%" . $input['name'] . "%";
}

$query .= " GROUP BY c.id, c.name, c.property_name, f.wing_name, c.flat, c.email, c.contact, d.pdf_path, d.created_at 
            ORDER BY d.created_at DESC, c.id";

// Prepare statement
$stmt = mysqli_prepare($conn, $query);
if (!$stmt) {
    http_response_code(500);
    echo json_encode(apiResponse(500, "Failed to prepare query", ['error' => mysqli_error($conn)]));
    exit;
}

// Bind parameters if any
if (!empty($paramValues)) {
    mysqli_stmt_bind_param($stmt, $paramTypes, ...$paramValues);
}

// Execute query
if (!mysqli_stmt_execute($stmt)) {
    http_response_code(500);
    echo json_encode(apiResponse(500, "Failed to execute query", ['error' => mysqli_stmt_error($stmt)]));
    exit;
}

// Fetch results
$result = mysqli_stmt_get_result($stmt);
$demand_letters = [];

while ($row = mysqli_fetch_assoc($result)) {
    if (!is_null($row['demand_letter'])) {
        $demand_letters[] = array_filter($row, function ($value, $key) {
            return !is_null($value);
        }, ARRAY_FILTER_USE_BOTH);
    }
}

mysqli_stmt_close($stmt);
mysqli_close($conn);

// Send response
echo json_encode(apiResponse(200, "Success", ['demand_letters' => $demand_letters]));
?>


