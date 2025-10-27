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
    
    // Get all comments for a KYC application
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
    
    echo json_encode(apiResponse(200, '', ['comments' => $comments]));
    mysqli_close($conn);

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $kyc_id = $data['kyc_id'] ?? 0;
    $comment = $data['comment'] ?? '';
    $emp_id = $data['user_id'] ?? 0;
    $comment_type = $data['comment_type'] ?? 'comment';
    
    // Validate required fields
    if (empty($kyc_id) || empty($comment) || empty($emp_id)) {
        echo json_encode(apiResponse(400, 'Missing required fields: kyc_id, comment, emp_id'));
        exit;
    }
    
    // Validate comment type
    $valid_types = ['system', 'review', 'approval', 'rejection', 'comment', 'customer'];
    if (!in_array($comment_type, $valid_types)) {
        $comment_type = 'comment'; // Default to comment if invalid type
    }
    
    // Check if KYC application exists
    $kyc_check = query_call_single_row($conn, "SELECT id FROM kyc_applications WHERE id = " . intval($kyc_id));
    if (!$kyc_check) {
        echo json_encode(apiResponse(404, 'KYC application not found'));
        exit;
    }
    
    try {
        $current_time = date('Y-m-d H:i:s');
        $comment_escaped = mysqli_real_escape_string($conn, $comment);
        
        // Insert comment
        $insert_query = "INSERT INTO kyc_comments 
                        (kyc_application_id, emp_id, message, comment_type, created_at) 
                        VALUES 
                        (" . intval($kyc_id) . ", " . intval($emp_id) . ", '$comment_escaped', '$comment_type', '$current_time')";
        
        $result = mysqli_query($conn, $insert_query);
        
        if (!$result) {
            throw new Exception('Failed to add comment: ' . mysqli_error($conn));
        }
        
        $comment_id = mysqli_insert_id($conn);
        
        // Get the inserted comment with user details
        $new_comment = query_call_single_row($conn, "
            SELECT 
                kc.id,
                kc.message,
                kc.comment_type,
                kc.created_at,
                kc.emp_id,
                get_employee_name(kc.emp_id) AS user_name
            FROM kyc_comments kc
            WHERE kc.id = $comment_id
        ");
        
        echo json_encode(apiResponse(200, 'Comment added successfully', [
            'comment' => $new_comment
        ]));
        
    } catch (Exception $e) {
        echo json_encode(apiResponse(500, 'Error adding comment: ' . $e->getMessage()));
    }
    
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