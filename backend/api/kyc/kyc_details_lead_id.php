<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $lead_id = $_GET['lead_id'] ?? '';
    
    if (empty($lead_id)) {
        echo json_encode(apiResponse(400, 'Lead ID is required'));
        exit;
    }
    
    // Check database connection
    if (!$conn) {
        echo json_encode(apiResponse(500, 'Database connection failed'));
        exit;
    }
    
    // Get KYC application details by lead_id using prepared statement
    $kyc_query = "
        SELECT 
            ka.*,
            get_employee_name(ka.assigned_to_user_id) AS assigned_to_name
        FROM kyc_applications ka
        WHERE ka.lead_id = ?
        LIMIT 1
    ";
    
    $stmt = $conn->prepare($kyc_query);
    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Database query preparation failed'));
        exit;
    }
    
    $stmt->bind_param("s", $lead_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $kyc_data = $result->fetch_assoc();
    $stmt->close();
    
    if (!$kyc_data) {
        echo json_encode(apiResponse(404, 'KYC application not submitted for this lead id'));
        exit;
    }
    
    $kyc_id = $kyc_data['id']; // Get kyc_id for documents and comments
    
    // Get documents using prepared statement
    $documents_query = "
        SELECT 
            kd.*
        FROM kyc_documents kd
        WHERE kd.kyc_application_id = ?
        ORDER BY kd.document_type
    ";
    
    $stmt = $conn->prepare($documents_query);
    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Documents query preparation failed'));
        exit;
    }
    
    $stmt->bind_param("i", $kyc_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $documents = [];
    while ($row = $result->fetch_assoc()) {
        $documents[] = $row;
    }
    $stmt->close();
    
    // Get comments using prepared statement
    $comments_query = "
        SELECT 
            kc.id,
            kc.message,
            kc.comment_type,
            kc.created_at,
            kc.emp_id,
            get_employee_name(kc.emp_id) AS user_name
        FROM kyc_comments kc
        WHERE kc.kyc_application_id = ?
        ORDER BY kc.created_at ASC
    ";
    
    $stmt = $conn->prepare($comments_query);
    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Comments query preparation failed'));
        exit;
    }
    
    $stmt->bind_param("i", $kyc_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $comments = [];
    while ($row = $result->fetch_assoc()) {
        $comments[] = $row;
    }
    $stmt->close();
    
    // Calculate document statistics
    $doc_stats = [
        'total' => count($documents),
        'verified' => count(array_filter($documents, function($doc) { 
            return $doc['status'] === 'Verified'; 
        })),
        'issues' => count(array_filter($documents, function($doc) { 
            return $doc['status'] === 'Issues Found'; 
        })),
        'pending' => count(array_filter($documents, function($doc) { 
            return $doc['status'] === 'Pending'; 
        }))
    ];
    
    // Return successful response
    echo json_encode(apiResponse(200, 'KYC details retrieved successfully', [
        'kyc_data' => $kyc_data,
        'documents' => $documents,
        'comments' => $comments,
        'document_statistics' => $doc_stats
    ]));
    
    mysqli_close($conn);
    
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Handle preflight CORS request
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    // Method not allowed
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, "Method not allowed"));
    exit;
}
?>