<?php
// Include the database connection file
include '../../db_no_redirect.php';

// Set response headers to return JSON
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS"); 
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(204);
    exit();
}

// Get the HTTP method
$method = $_SERVER['REQUEST_METHOD'];

// Handle the request based on the method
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
        http_response_code(405); 
        echo json_encode(['message' => 'Method Not Allowed']);
        break;
}

// --- FUNCTION DEFINITIONS ---

// READ operation (For the dropdown)
function handleGet($conn) {
    // Selects only active amenities and orders them alphabetically
    $sql = "SELECT id, name FROM parking_amenities WHERE status = 'Active' ORDER BY name ASC";
    $result = $conn->query($sql);
    
    if ($result->num_rows > 0) {
        $data = $result->fetch_all(MYSQLI_ASSOC);
        echo json_encode($data);
    } else {
        echo json_encode([]); // Return empty array if no amenities found
    }
}

// CREATE operation
function handlePost($conn) {
    $data = json_decode(file_get_contents("php://input"));

    if (!isset($data->name) || empty($data->name)) {
        http_response_code(400);
        echo json_encode(['message' => 'Amenity name is required.']);
        return;
    }
    
    $sql = "INSERT INTO parking_amenities (name) VALUES (?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $data->name);

    if ($stmt->execute()) {
        http_response_code(201);
        echo json_encode(['message' => 'Amenity created successfully.', 'id' => $conn->insert_id]);
    } else {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to create amenity. It might already exist.']);
    }
    $stmt->close();
}

// UPDATE operation
function handlePut($conn) {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['message' => 'Amenity ID is required.']);
        return;
    }
    $id = $_GET['id'];
    
    $data = json_decode(file_get_contents("php://input"), true);
    if (empty($data)) {
        http_response_code(400);
        echo json_encode(['message' => 'No update data provided.']);
        return;
    }

    $fields = [];
    $params = [];
    $types = '';
    foreach ($data as $key => $value) {
        if ($key === 'name' || $key === 'status') { // Only allow updating name and status
            $fields[] = "$key = ?";
            $params[] = $value;
            $types .= 's';
        }
    }

    if (empty($fields)) {
         http_response_code(400);
        echo json_encode(['message' => 'Invalid fields for update.']);
        return;
    }

    $params[] = $id;
    $types .= 'i';
    $sql = "UPDATE parking_amenities SET " . implode(', ', $fields) . " WHERE id = ?";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param($types, ...$params);

    if ($stmt->execute()) {
        echo json_encode(['message' => 'Amenity updated successfully.']);
    } else {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to update amenity.']);
    }
    $stmt->close();
}

// DELETE operation
function handleDelete($conn) {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['message' => 'Amenity ID is required.']);
        return;
    }
    $id = $_GET['id'];
    
    $sql = "DELETE FROM parking_amenities WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);

    if ($stmt->execute() && $stmt->affected_rows > 0) {
        echo json_encode(['message' => 'Amenity deleted successfully.']);
    } else {
        http_response_code(404);
        echo json_encode(['message' => 'Amenity not found or could not be deleted.']);
    }
    $stmt->close();
}

$conn->close();
?>