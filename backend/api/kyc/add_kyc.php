<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Content-Type: application/json");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");

// Simple API response function
function apiResponse($status_code, $message, $data = null) {
    $response = [
        'status_code' => $status_code,
        'message' => $message
    ];
    
    if ($data !== null) {
        $response['data'] = $data;
    }
    
    return $response;
}

// Helper function to format file size
function formatFileSize($bytes) {
    if ($bytes >= 1048576) {
        $bytes = number_format($bytes / 1048576, 2) . ' MB';
    } elseif ($bytes >= 1024) {
        $bytes = number_format($bytes / 1024, 2) . ' KB';
    } else {
        $bytes = $bytes . ' bytes';
    }
    return $bytes;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get JSON data from request
    $data = json_decode(file_get_contents('php://input'), true);
    
    // Validate required fields
    if (empty($data['lead_id'])) {
        echo json_encode(apiResponse(400, 'Missing required fields: lead_id is required'));
        exit;
    }
    
    // Begin transaction
    mysqli_begin_transaction($conn);
    
    try {
        // Prepare KYC application data
        $lead_id = mysqli_real_escape_string($conn, $data['lead_id']);
        $status = mysqli_real_escape_string($conn, $data['status'] ?? 'Pending');
        $priority = mysqli_real_escape_string($conn, $data['priority'] ?? 'Medium');
        $risk_score = intval($data['risk_score'] ?? 0);
        $completion_percentage = intval($data['completion_percentage'] ?? 0);
        $assigned_to_user_id = !empty($data['assigned_to_user_id']) ? intval($data['assigned_to_user_id']) : "NULL";
        
        // Check if lead_id already exists
        $check_query = "SELECT id FROM kyc_applications WHERE lead_id = '$lead_id'";
        $check_result = mysqli_query($conn, $check_query);
        
        if (!$check_result) {
            throw new Exception("Database error: " . mysqli_error($conn));
        }
        
        if (mysqli_num_rows($check_result) > 0) {
            mysqli_free_result($check_result);
            throw new Exception("A KYC application with this lead ID already exists");
        }
        mysqli_free_result($check_result);
        
        // Insert KYC application
        $insert_query = "INSERT INTO kyc_applications 
                        (lead_id, status, priority, risk_score, 
                         completion_percentage, assigned_to_user_id, submitted_at) 
                         VALUES 
                        ('$lead_id', '$status', '$priority', 
                         $risk_score, $completion_percentage, $assigned_to_user_id, NOW())";
        
        $insert_result = mysqli_query($conn, $insert_query);
        
        if (!$insert_result) {
            throw new Exception("Failed to create KYC application: " . mysqli_error($conn));
        }
        
        $kyc_application_id = mysqli_insert_id($conn);
        
        // Handle document uploads if any
        $documents = [];
        if (!empty($data['documents']) && is_array($data['documents'])) {
            $upload_dir = '../uploads/kyc_documents/' . $kyc_application_id . '/';
            
            // Create directory if it doesn't exist
            if (!file_exists($upload_dir)) {
                mkdir($upload_dir, 0755, true);
            }
            
            foreach ($data['documents'] as $doc) {
                if (empty($doc['document_type']) || empty($doc['file_data'])) {
                    continue;
                }
                
                $document_type = mysqli_real_escape_string($conn, $doc['document_type']);
                $file_data = $doc['file_data']; // Base64 encoded file data
                $file_name = mysqli_real_escape_string($conn, $doc['file_name'] ?? uniqid() . '.pdf');
                
                // Decode and save file
                $file_data_decoded = base64_decode($file_data);
                if ($file_data_decoded === false) {
                    error_log("Failed to decode base64 file data for: " . $file_name);
                    continue;
                }
                
                $file_path = $upload_dir . $file_name;
                if (file_put_contents($file_path, $file_data_decoded) === false) {
                    error_log("Failed to save file: " . $file_path);
                    continue;
                }
                
                $file_size = filesize($file_path);
                $file_size_str = formatFileSize($file_size);
                $relative_path = 'uploads/kyc_documents/' . $kyc_application_id . '/' . $file_name;
                
                // Insert document record
                $doc_insert_query = "INSERT INTO kyc_documents 
                                    (kyc_application_id, document_type, file_name, file_size, 
                                     file_path, status, uploaded_at) 
                                     VALUES 
                                    ($kyc_application_id, '$document_type', '$file_name', 
                                     '$file_size_str', '$relative_path', 'Uploaded', NOW())";
                
                $doc_result = mysqli_query($conn, $doc_insert_query);
                
                if (!$doc_result) {
                    error_log("Failed to insert document: " . mysqli_error($conn));
                    continue;
                }
                
                $document_id = mysqli_insert_id($conn);
                
                $documents[] = [
                    'id' => $document_id,
                    'document_type' => $document_type,
                    'file_name' => $file_name,
                    'file_path' => $relative_path
                ];
            }
        }
        
        // Add initial comment if provided
        if (!empty($data['initial_comment']) && !empty($data['emp_id'])) {
            $comment = mysqli_real_escape_string($conn, $data['initial_comment']);
            $emp_id = intval($data['emp_id']);
            $comment_type = mysqli_real_escape_string($conn, $data['comment_type'] ?? 'system');
            
            $comment_query = "INSERT INTO kyc_comments 
                             (kyc_application_id, emp_id, message, comment_type) 
                             VALUES 
                             ($kyc_application_id, $emp_id, '$comment', '$comment_type')";
            
            $comment_result = mysqli_query($conn, $comment_query);
            
            if (!$comment_result) {
                error_log("Failed to insert comment: " . mysqli_error($conn));
            }
        }
        
        // Commit transaction
        mysqli_commit($conn);
        
        // Get employee name for assigned user
        $assigned_to_name = 'Unassigned';
        if ($assigned_to_user_id !== "NULL") {
            $emp_query = "SELECT ename FROM employee WHERE emp_id = $assigned_to_user_id";
            $emp_result = mysqli_query($conn, $emp_query);
            if ($emp_result && mysqli_num_rows($emp_result) > 0) {
                $emp_row = mysqli_fetch_assoc($emp_result);
                $assigned_to_name = $emp_row['ename'];
                mysqli_free_result($emp_result);
            }
        }
        
        // Get the created application details
        $application_query = "SELECT 
                            ka.id AS ApplicationID,
                            ka.lead_id AS LeadID, 
                            ka.status AS Status,
                            ka.priority AS Priority,
                            ka.risk_score AS RiskScore,
                            ka.completion_percentage AS CompletionPercentage,
                            ka.assigned_to_user_id AS AssignedToID,
                            ka.submitted_at AS SubmittedAt,
                            ka.created_at AS CreatedAt
                            FROM kyc_applications ka
                            WHERE ka.id = $kyc_application_id";
        
        $app_result = mysqli_query($conn, $application_query);
        
        if (!$app_result) {
            throw new Exception("Failed to fetch application details: " . mysqli_error($conn));
        }
        
        $application = mysqli_fetch_assoc($app_result);
        $application['AssignedToName'] = $assigned_to_name;
        mysqli_free_result($app_result);
        
        // Return success response with created application data
        echo json_encode(apiResponse(201, 'KYC application created successfully', [
            'application' => $application,
            'documents' => $documents
        ]));
        
    } catch (Exception $e) {
        // Rollback transaction in case of error
        mysqli_rollback($conn);
        error_log("KYC Application Creation Error: " . $e->getMessage());
        echo json_encode(apiResponse(500, 'Error creating KYC application: ' . $e->getMessage()));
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