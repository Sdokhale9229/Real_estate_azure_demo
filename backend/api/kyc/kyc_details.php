<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $kyc_id = $_GET['kyc_id'] ?? 0;
    
    if (empty($kyc_id)) {
        echo json_encode(apiResponse(400, 'KYC ID is required'));
        exit;
    }
    
    // Get KYC application details
    $kyc_query = "
        SELECT 
            ka.*,
            get_employee_name(ka.assigned_to_user_id) AS assigned_to_name
        FROM kyc_applications ka
        WHERE ka.id = " . intval($kyc_id);
    
    $kyc_data = query_call_single_row($conn, $kyc_query);
    
    if (!$kyc_data) {
        echo json_encode(apiResponse(404, 'KYC application not found'));
        exit;
    }
    
    // Get documents
    $documents_query = "
        SELECT 
            kd.*
        FROM kyc_documents kd
        WHERE kd.kyc_application_id = " . intval($kyc_id) . "
        ORDER BY kd.document_type
    ";
    
    $documents = query_call_all_rows($conn, $documents_query);
    
    // Get comments
    $comments_query = "
        SELECT 
            kc.id,
            kc.message,
            kc.comment_type,
            kc.created_at,
            kc.emp_id,
            get_employee_name(kc.emp_id) AS user_name
        FROM kyc_comments kc
        WHERE kc.kyc_application_id = " . intval($kyc_id) . "
        ORDER BY kc.created_at ASC
    ";
    
    $comments = query_call_all_rows($conn, $comments_query);
    
    // Calculate document statistics
    $doc_stats = [
        'total' => count($documents),
        'verified' => count(array_filter($documents, function($doc) { return $doc['status'] === 'Verified'; })),
        'issues' => count(array_filter($documents, function($doc) { return $doc['status'] === 'Issues Found'; })),
        'pending' => count(array_filter($documents, function($doc) { return $doc['status'] === 'Pending'; }))
    ];
    
    echo json_encode(apiResponse(200, '', [
        'kyc_data' => $kyc_data,
        'documents' => $documents,
        'comments' => $comments,
        'document_statistics' => $doc_stats
    ]));
    
    mysqli_close($conn);

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "Method not allowed"));
    exit;
}
?>