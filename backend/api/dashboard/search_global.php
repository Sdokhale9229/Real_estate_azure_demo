<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $search_term = $data['search_term'] ?? '';
    $page_number = $data['page_number'] ?? 1;
    $page_size = $data['page_size'] ?? 10;

    if (empty($search_term)) {
        echo json_encode(apiResponse(400, "Search term cannot be empty."));
        exit;
    }

    $searchable_fields = [
        'leads' => ['name', 'city', 'email', 'status', 'contact', 'source'],
        'customer' => ['name', 'email', 'contact', 'city', 'country', 'property_name'],
        'property' => ['name', 'address', 'owner_name', 'description']
    ];

    $all_results = [];
    $offset = ($page_number - 1) * $page_size;

    foreach ($searchable_fields as $table => $fields) {
        $query = "SELECT id, CONCAT('$table') AS table_name, " . implode(', ', $fields) . " 
                  FROM $table WHERE 1=1";
        
        // Special case for leads
        if ($table === 'leads') {
            $query ="SELECT lead_id as id, CONCAT('$table') AS table_name, " . implode(', ', $fields) . " 
                  FROM $table WHERE 1=1";
        }
        
        $params = [];
        $param_types = "";

        // Add search term conditions
        $query .= " AND (";
        $conditions = [];
        foreach ($fields as $field) {
            $conditions[] = "$field LIKE ?";
            $params[] = '%' . $search_term . '%';
            $param_types .= "s";
        }
        $query .= implode(" OR ", $conditions) . ")";
        $query .= " LIMIT ?, ?";
        $params[] = $offset;
        $params[] = $page_size;
        $param_types .= "ii";

        // Execute query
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

        foreach ($rows as $row) {
            $all_results[] = $row;
        }

        mysqli_stmt_close($stmt);
    }

    // Sort results and apply pagination
    $total_count = count($all_results);
    $page_count = ceil($total_count / $page_size);
    $paginated_results = array_slice($all_results, $offset, $page_size);

    $response = [
        'results' => $paginated_results,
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
?>