<?php
// Include the database connection file
include("../db_no_redirect.php");

// Set response headers
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(204);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        handleGet($conn);
        break;
    default:
        http_response_code(405);
        echo json_encode(['message' => 'Method Not Allowed']);
        break;
}

function handleGet($conn) {
    // Base query
    $sql = "SELECT * FROM transactions";
    $where_clauses = [];
    $params = [];
    $types = '';
    
    // Filters
    if (isset($_GET['transaction_id'])) {
        $where_clauses[] = "transaction_id = ?";
        $params[] = $_GET['transaction_id'];
        $types .= 'i';
    }
    if (isset($_GET['customer_id'])) {
        $where_clauses[] = "customer_id = ?";
        $params[] = $_GET['customer_id'];
        $types .= 's';
    }
    if (!empty($where_clauses)) {
        $sql .= " WHERE " . implode(" AND ", $where_clauses);
    }
    $sql .= " ORDER BY created_at DESC";

    $stmt = $conn->prepare($sql);
    if (!empty($params)) {
        $stmt->bind_param($types, ...$params);
    }
    $stmt->execute();
    $result = $stmt->get_result();

    $data = [];
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        echo json_encode($data);
    } else {
        http_response_code(404);
        echo json_encode(['message' => 'No transactions found.']);
    }
    $stmt->close();
}

$conn->close();
?>
