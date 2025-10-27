<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight 'OPTIONS' request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(204);
    exit();
}

// --- DATABASE CONNECTION ---

include("../db_no_redirect.php");

// Check if the connection object exists after inclusion
if (!isset($conn) || $conn->connect_error) {
    http_response_code(500);
    // Use a generic message or $conn->connect_error if it's safe to expose
    echo json_encode(['message' => 'Database Connection Failed.']);
    exit();
}


// --- ROUTING ---
$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        handleGet($conn);
        break;
    case 'POST':
        handlePost($conn);
        break;
    case 'PUT':
        handlePut($conn);
        break;
    case 'DELETE':
        handleDelete($conn);
        break;
    default:
        http_response_code(405); // Method Not Allowed
        echo json_encode(['message' => 'Method Not Allowed']);
        break;
}

// --- FUNCTION DEFINITIONS ---

/**
 * Handles READ operations (GET requests).
 * Fetches all records or a single record by ID.
 * @param mysqli $conn The database connection object.
 */
function handleGet($conn) {
    $id = isset($_GET['id']) ? intval($_GET['id']) : null;

    if ($id) {
        // Get a single record by ID
        $sql = "SELECT id, gstin, gst_percentage, created_at FROM tax_rates WHERE id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows > 0) {
            echo json_encode($result->fetch_assoc());
        } else {
            http_response_code(404);
            echo json_encode(['message' => 'Record not found.']);
        }
        $stmt->close();
    } else {
        // Get all records
        $sql = "SELECT id, gstin, gst_percentage, created_at FROM tax_rates";
        $result = $conn->query($sql);
        $data = $result->fetch_all(MYSQLI_ASSOC);
        echo json_encode($data);
    }
}

/**
 * Handles CREATE operations (POST requests).
 * @param mysqli $conn The database connection object.
 */
function handlePost($conn) {
    $data = json_decode(file_get_contents("php://input"));

    if (!isset($data->gstin) || !isset($data->gst_percentage)) {
        http_response_code(400); // Bad Request
        echo json_encode(['message' => 'Incomplete data. Both gstin and gst_percentage are required.']);
        return;
    }

    $sql = "INSERT INTO tax_rates (gstin, gst_percentage) VALUES (?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sd", $data->gstin, $data->gst_percentage);

    if ($stmt->execute()) {
        http_response_code(201); // Created
        echo json_encode(['message' => 'Record created successfully.', 'id' => $conn->insert_id]);
    } else {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to create record. GSTIN may already exist.']);
    }
    $stmt->close();
}

/**
 * Handles UPDATE operations (PUT requests).
 * @param mysqli $conn The database connection object.
 */
function handlePut($conn) {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['message' => 'Record ID is required.']);
        return;
    }
    $id = intval($_GET['id']);
    
    $data = json_decode(file_get_contents("php://input"), true);
    if (empty($data)) {
        http_response_code(400);
        echo json_encode(['message' => 'No update data provided.']);
        return;
    }

    $fields = [];
    $params = [];
    $types = '';

    // Dynamically build the query based on provided fields
    if (isset($data['gstin'])) {
        $fields[] = "gstin = ?";
        $params[] = $data['gstin'];
        $types .= 's';
    }
    if (isset($data['gst_percentage'])) {
        $fields[] = "gst_percentage = ?";
        $params[] = $data['gst_percentage'];
        $types .= 'd';
    }

    if (empty($fields)) {
        http_response_code(400);
        echo json_encode(['message' => 'No valid fields provided for update.']);
        return;
    }

    $params[] = $id;
    $types .= 'i';
    
    $sql = "UPDATE tax_rates SET " . implode(', ', $fields) . " WHERE id = ?";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param($types, ...$params);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode(['message' => 'Record updated successfully.']);
        } else {
            echo json_encode(['message' => 'No changes made or record not found.']);
        }
    } else {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to update record.']);
    }
    $stmt->close();
}


function handleDelete($conn) {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['message' => 'Record ID is required.']);
        return;
    }
    $id = intval($_GET['id']);

    $sql = "DELETE FROM tax_rates WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode(['message' => 'Record deleted successfully.']);
        } else {
            http_response_code(404);
            echo json_encode(['message' => 'Record not found.']);
        }
    } else {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to delete record.']);
    }
    $stmt->close();
}

$conn->close();
?>