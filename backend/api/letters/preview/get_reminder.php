<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../../db_no_redirect.php");
include("../../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Query for fetching demand letter PDFs
    $query_reminder_letters = "SELECT 
    c.customer_id,
    c.property_name AS project_name, 
    f.wing_name, 
    f.floor AS floor_no,
    c.name AS client_name,
    c.email AS client_email, 
    c.contact AS client_contact_no, 
    r.pdf_path AS reminder_letter
FROM customer c
LEFT JOIN reminder_letter r ON c.customer_id = r.customer_id
LEFT JOIN flat f ON c.wing_id = f.wing_id;
";
    $stmt_reminder_letters = mysqli_prepare($conn, $query_reminder_letters);
    if (!$stmt_reminder_letters) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to prepare reminder letter query', ['error' => mysqli_error($conn)]));
        exit;
    }

    // Execute query
    if (!mysqli_stmt_execute($stmt_reminder_letters)) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to execute reminder letter query', ['error' => mysqli_stmt_error($stmt_reminder_letters)]));
        exit;
    }

    // Fetch results
    $result_set_reminder_letters = mysqli_stmt_get_result($stmt_reminder_letters);
    $reminder_letters = [];

    while ($row_reminder_letter = mysqli_fetch_assoc($result_set_reminder_letters)) {
        $reminder_letters[] = $row_reminder_letter;
    }

    mysqli_stmt_close($stmt_reminder_letters);
    mysqli_close($conn);

    // Sending the JSON response
    echo json_encode(apiResponse(200, 'Success', ['reminder_letters' => $reminder_letters]));
}

