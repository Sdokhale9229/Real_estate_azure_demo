<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");

include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $search_term = $data['search_term'] ?? ''; // term used for searching
    $page_number = $data['page_number'] ?? 1;
    $page_size = $data['page_size'] ?? 10;

    $searchable_fields = ['name', 'city', 'status', 'contact', 'email', 'property', 'source','lead_id']; 

    $query = "SELECT leads.*, get_employee_name(leads.assigned_to_id) as AssignedToName FROM leads WHERE 1=1";
    $params = [];
    $param_types = "";

    if (!empty($search_term)) {
        $query .= " AND (";
        $conditions = [];
        foreach ($searchable_fields as $field) {
            $conditions[] = "$field LIKE ?";
            $params[] = '%' . $search_term . '%';
            $param_types .= "s";
        }
        $query .= implode(" OR ", $conditions) . ")";
    }

    // Add pagination
    $offset = ($page_number - 1) * $page_size;
    $query .= " LIMIT ?, ?";
    $params[] = $offset;
    $params[] = $page_size;
    $param_types .= "ii";

    // Prepare and execute the statement
    $stmt = mysqli_prepare($conn, $query);
    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement.", ['error' => mysqli_error($conn)]));
        exit;
    }

    mysqli_stmt_bind_param($stmt, $param_types, ...$params);
    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(apiResponse(500, "Failed to execute statement.", ['error' => mysqli_stmt_error($stmt)]));
        exit;
    }

    $result_set = mysqli_stmt_get_result($stmt);
    $rows = mysqli_fetch_all($result_set, MYSQLI_ASSOC);

    // Count total matching records for pagination
    $count_query = "SELECT COUNT(*) AS total FROM leads WHERE 1=1";
    if (!empty($search_term)) {
        $count_query .= " AND (" . implode(" OR ", array_map(fn($field) => "$field LIKE '%$search_term%'", $searchable_fields)) . ")";
    }
    $total_count = query_call_single_row($conn, $count_query)['total'];
    $page_count = ceil($total_count / $page_size);

    // Respond with the search results
    $response = [
        'leads' => $rows,
        'total_count' => $total_count,
        'page_count' => $page_count,
        'current_page' => $page_number
    ];

    echo json_encode(apiResponse(200, "Search results fetched successfully.", $response));
    mysqli_close($conn);
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "Invalid Request Method"));
    exit;
}
