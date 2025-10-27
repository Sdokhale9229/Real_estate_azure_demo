<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $action = $data['action'] ?? '';
    $kyc_id = $data['kyc_id'] ?? 0;
    $comment = $data['comment'] ?? '';
    $user_id = $data['user_id'] ?? 0;
    
    // Validate required fields
    if (empty($action) || empty($kyc_id) || empty($comment) || empty($user_id)) {
        echo json_encode(apiResponse(400, 'Missing required fields: action, kyc_id, comment, user_id'));
        exit;
    }
    
    // Validate action type
    if (!in_array($action, ['approve', 'reject'])) {
        echo json_encode(apiResponse(400, 'Invalid action. Must be approve or reject'));
        exit;
    }
    
    // Check if KYC application exists
    $kyc_check = query_call_single_row($conn, "SELECT id, status FROM kyc_applications WHERE id = " . intval($kyc_id));
    if (!$kyc_check) {
        echo json_encode(apiResponse(404, 'KYC application not found'));
        exit;
    }
    
    // Check if already processed
    if (in_array($kyc_check['status'], ['Approved', 'Rejected'])) {
        echo json_encode(apiResponse(409, 'KYC application already processed: ' . $kyc_check['status']));
        exit;
    }
    
    mysqli_begin_transaction($conn);
    
    try {
        $current_time = date('Y-m-d H:i:s');
        $new_status = ($action === 'approve') ? 'Approved' : 'Rejected';
        $timestamp_field = ($action === 'approve') ? 'approved_at' : 'rejected_at';
        $comment_type = ($action === 'approve') ? 'approval' : 'rejection';
        
        // Update KYC application status
        $update_query = "UPDATE kyc_applications 
                        SET status = '$new_status', 
                            $timestamp_field = '$current_time',
                            updated_at = '$current_time'
                        WHERE id = " . intval($kyc_id);
        
        $update_result = mysqli_query($conn, $update_query);
        if (!$update_result) {
            throw new Exception('Failed to update KYC application status');
        }
        
        // Add comment
        $comment_escaped = mysqli_real_escape_string($conn, $comment);
        $comment_query = "INSERT INTO kyc_comments 
                         (kyc_application_id, emp_id, message, comment_type, created_at) 
                         VALUES 
                         (" . intval($kyc_id) . ", " . intval($user_id) . ", '$comment_escaped', '$comment_type', '$current_time')";
        
        $comment_result = mysqli_query($conn, $comment_query);
        if (!$comment_result) {
            throw new Exception('Failed to add comment');
        }
        
        // If approved, update completion percentage to 100
        if ($action === 'approve') {
            $completion_query = "UPDATE kyc_applications SET completion_percentage = 100 WHERE id = " . intval($kyc_id);
            mysqli_query($conn, $completion_query);
        }
        
        mysqli_commit($conn);
        
        // Get updated KYC data
        $updated_kyc = query_call_single_row($conn, "
            SELECT ka.*, get_employee_name(ka.assigned_to_user_id) AS assigned_to_name
            FROM kyc_applications ka 
            WHERE ka.id = " . intval($kyc_id)
        );
        
        echo json_encode(apiResponse(200, "KYC application $action" . "d successfully", [
            'kyc_data' => $updated_kyc,
            'action' => $action,
            'timestamp' => $current_time
        ]));
        
    } catch (Exception $e) {
        mysqli_rollback($conn);
        echo json_encode(apiResponse(500, 'Error processing KYC action: ' . $e->getMessage()));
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