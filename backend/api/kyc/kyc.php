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

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $emp_id = $_GET['emp_id'] ?? '';

    // Get assigned users options
    $emp_query = "SELECT emp_id as id, ename as name FROM employee";
    $emp_result = mysqli_query($conn, $emp_query);
    $assignedOptions = [];
    
    if ($emp_result) {
        while ($row = mysqli_fetch_assoc($emp_result)) {
            $assignedOptions[] = ['id' => $row['id'], 'name' => $row['name']];
        }
        mysqli_free_result($emp_result);
    }

    // Get status options
    $statusOptions = [
        ['name' => 'Pending'],
        ['name' => 'Under Review'],
        ['name' => 'Approved'],
        ['name' => 'Rejected']
    ];

    // Get priority options
    $priorityOptions = [
        ['name' => 'High'],
        ['name' => 'Medium'],
        ['name' => 'Low']
    ];

    // Get document types
    $documentTypeOptions = [
        ['name' => 'Aadhaar Card'],
        ['name' => 'PAN Card'],
        ['name' => 'Income Proof'],
        ['name' => 'Address Proof'],
        ['name' => 'Bank Statement']
    ];

    $filtersOptions = [
        "assignedTo" => $assignedOptions,
        "status" => $statusOptions,
        "priority" => $priorityOptions,
        "documentTypes" => $documentTypeOptions
    ];
    
    echo json_encode(apiResponse(200, '', $filtersOptions));
}

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $filters = $data['filters'] ?? []; 
    $page_size = $data["page_size"] ?? 20;
    $data["page_number"] = $data["page_number"] ?? 1;  
    $offset = ($data['page_number'] * $page_size) - $page_size;
    $limit = $page_size;
    $search_query = $data['searchQuery'] ?? '';

    // Handle emp_ids
    $emp_ids_input = $data['emp_ids'] ?? [];
    $emp_ids_string = '';
    
    if (is_array($emp_ids_input) && !empty($emp_ids_input)) {
        $emp_ids_string = implode(',', array_map('intval', $emp_ids_input));
    } elseif (!empty($emp_ids_input)) {
        $emp_ids_string = intval($emp_ids_input);
    }

    // Base query with leads join
    $query_total = "SELECT
        ka.id AS ApplicationID,
        ka.lead_id AS LeadID, 
        ka.status AS Status,
        ka.priority AS Priority,
        ka.risk_score AS RiskScore,
        ka.completion_percentage AS CompletionPercentage,
        ka.assigned_to_user_id AS AssignedToID,
        ka.submitted_at AS SubmittedAt,
        ka.created_at AS CreatedAt,
        ka.updated_at AS UpdatedAt,

        -- Lead details
        l.name AS CustomerName,
        l.email AS Email,
        l.contact AS Phone,
        
        -- Document counts
        COUNT(DISTINCT kd.id) AS TotalDocuments,
        COUNT(DISTINCT CASE WHEN kd.status = 'Verified' THEN kd.id END) AS VerifiedDocuments,
        COUNT(DISTINCT CASE WHEN kd.status = 'Issues Found' THEN kd.id END) AS DocumentsWithIssues,
        
        -- Comment count
        COUNT(DISTINCT kc.id) AS TotalComments
         
    FROM kyc_applications ka
    LEFT JOIN kyc_documents kd ON ka.id = kd.kyc_application_id
    LEFT JOIN kyc_comments kc ON ka.id = kc.kyc_application_id
    LEFT JOIN leads l ON ka.lead_id = l.lead_id";
        
    $where = " WHERE ";
    $conditions = "1=1"; // Start with always true condition
    
    // Employee ID condition
    if (!empty($emp_ids_string)) {
        $conditions .= " AND ka.assigned_to_user_id IN ($emp_ids_string)";
    }

    // Status filter
    if (!empty($filters['status'])) {
        if (is_array($filters['status'])) {
            $status_string = implode(',', array_map(function($status) use ($conn) { 
                return "'" . mysqli_real_escape_string($conn, $status) . "'"; 
            }, $filters["status"]));
            $conditions .= " AND ka.status IN (" . $status_string . ")";
        } else {
            $status_escaped = mysqli_real_escape_string($conn, $filters['status']);
            $conditions .= " AND ka.status = '$status_escaped'";
        }
    }

    // Priority filter
    if (!empty($filters['priority'])) {
        if (is_array($filters['priority'])) {
            $priority_string = implode(',', array_map(function($priority) use ($conn) { 
                return "'" . mysqli_real_escape_string($conn, $priority) . "'"; 
            }, $filters["priority"]));
            $conditions .= " AND ka.priority IN (" . $priority_string . ")";
        } else {
            $priority_escaped = mysqli_real_escape_string($conn, $filters['priority']);
            $conditions .= " AND ka.priority = '$priority_escaped'";
        }
    }

    // Assigned to filter
    if (!empty($filters['assignedTo'])) {
        if (is_array($filters['assignedTo'])) {
            $assigned_string = implode(',', array_map('intval', $filters["assignedTo"]));
            $conditions .= " AND ka.assigned_to_user_id IN (" . $assigned_string . ")";
        } else {
            $conditions .= " AND ka.assigned_to_user_id = " . intval($filters['assignedTo']);
        }
    }

    // Risk score range filter
    if (!empty($filters['riskScoreMin'])) {
        $conditions .= " AND ka.risk_score >= " . intval($filters['riskScoreMin']);
    }
    if (!empty($filters['riskScoreMax'])) {
        $conditions .= " AND ka.risk_score <= " . intval($filters['riskScoreMax']);
    }

    // Date filters
    if (!empty($filters["submittedDate"])) {
        $conditions .= " AND STR_TO_DATE('" . mysqli_real_escape_string($conn, $filters['submittedDate']['start']) . "', '%Y-%m-%d') <= DATE(ka.submitted_at) ";
        $conditions .= " AND DATE(ka.submitted_at) <= STR_TO_DATE('" . mysqli_real_escape_string($conn, $filters['submittedDate']['end']) . "', '%Y-%m-%d') ";
    }

    // Search query filter
    if (!empty($search_query)) {
        $search_query_escaped = mysqli_real_escape_string($conn, $search_query);
        $search_query_string = " AND (
                            ka.lead_id LIKE '%$search_query_escaped%'
                            OR ka.status LIKE '%$search_query_escaped%'
                            OR ka.priority LIKE '%$search_query_escaped%'
                            OR l.name LIKE '%$search_query_escaped%'
                            OR l.email LIKE '%$search_query_escaped%'
                            OR l.contact LIKE '%$search_query_escaped%'
                        )";
        $conditions .= $search_query_string;
    }

    $query_total .= $where . $conditions;
    $query_total .= " GROUP BY ka.id";
    
    // Get total count for pagination
    $count_query = "SELECT COUNT(DISTINCT ka.id) AS total 
                    FROM kyc_applications ka 
                    LEFT JOIN kyc_documents kd ON ka.id = kd.kyc_application_id
                    LEFT JOIN kyc_comments kc ON ka.id = kc.kyc_application_id
                    LEFT JOIN leads l ON ka.lead_id = l.lead_id" 
                    . $where . $conditions;

    // Add ordering and pagination
    $query_total .= " ORDER BY ka.submitted_at DESC LIMIT $offset, $limit";

    // Get page count and data
    $page_number = $data['page_number'] ?? 1;
    
    // Execute count query
    $item_count = 0;
    $count_result = mysqli_query($conn, $count_query);
    if ($count_result) {
        $count_row = mysqli_fetch_assoc($count_result);
        $item_count = $count_row ? $count_row["total"] : 0;
        mysqli_free_result($count_result);
    } else {
        error_log("Count query error: " . mysqli_error($conn));
        error_log("Count query: " . $count_query);
    }
    
    $page_count = $item_count == 0 ? 1 : ceil($item_count / $page_size);
    
    // Execute main query
    $KYCData = [];
    $main_result = mysqli_query($conn, $query_total);
    if ($main_result) {
        while ($row = mysqli_fetch_assoc($main_result)) {
            // Get employee name for this record
            $assigned_to_name = 'Unassigned';
            if (!empty($row['AssignedToID'])) {
                $emp_query = "SELECT ename FROM employee WHERE emp_id = " . intval($row['AssignedToID']);
                $emp_result = mysqli_query($conn, $emp_query);
                if ($emp_result && mysqli_num_rows($emp_result) > 0) {
                    $emp_row = mysqli_fetch_assoc($emp_result);
                    $assigned_to_name = $emp_row['ename'];
                    mysqli_free_result($emp_result);
                }
            }
            $row['AssignedToName'] = $assigned_to_name;
            
            // Get latest comment for this application
            $comment_query = "SELECT message, created_at FROM kyc_comments 
                             WHERE kyc_application_id = " . intval($row['ApplicationID']) . " 
                             ORDER BY created_at DESC LIMIT 1";
            $comment_result = mysqli_query($conn, $comment_query);
            if ($comment_result && mysqli_num_rows($comment_result) > 0) {
                $comment_row = mysqli_fetch_assoc($comment_result);
                $row['LatestComment'] = $comment_row['message'];
                $row['LatestCommentDate'] = $comment_row['created_at'];
                mysqli_free_result($comment_result);
            } else {
                $row['LatestComment'] = null;
                $row['LatestCommentDate'] = null;
            }
            
            $KYCData[] = $row;
        }
        mysqli_free_result($main_result);
    } else {
        error_log("Main query error: " . mysqli_error($conn));
        error_log("Main query: " . $query_total);
    }

    // Get summary statistics
    $stats_query = "SELECT 
        COUNT(*) AS TotalApplications,
        COUNT(CASE WHEN ka.status = 'Pending' THEN 1 END) AS PendingCount,
        COUNT(CASE WHEN ka.status = 'Under Review' THEN 1 END) AS UnderReviewCount,
        COUNT(CASE WHEN ka.status = 'Approved' THEN 1 END) AS ApprovedCount,
        COUNT(CASE WHEN ka.status = 'Rejected' THEN 1 END) AS RejectedCount,
        COALESCE(AVG(ka.risk_score), 0) AS AverageRiskScore
    FROM kyc_applications ka
    LEFT JOIN leads l ON ka.lead_id = l.lead_id" 
    . $where . $conditions;
    
    $stats = [
        'TotalApplications' => 0,
        'PendingCount' => 0,
        'UnderReviewCount' => 0,
        'ApprovedCount' => 0,
        'RejectedCount' => 0,
        'AverageRiskScore' => 0
    ];
    
    $stats_result = mysqli_query($conn, $stats_query);
    if ($stats_result) {
        $stats_row = mysqli_fetch_assoc($stats_result);
        if ($stats_row) {
            $stats = $stats_row;
        }
        mysqli_free_result($stats_result);
    } else {
        error_log("Stats query error: " . mysqli_error($conn));
    }

    // Response to send to client
    echo json_encode(apiResponse(200, '', [
        'KYCData' => $KYCData,
        'PageCount' => $page_count,
        'DataCount' => $item_count,
        'CurrentPage' => $page_number,
        'Filters' => $filters,
        'SearchQuery' => $search_query,
        'Statistics' => $stats
    ]));
    
    mysqli_close($conn);

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}
?>
