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
        http_response_code(405); // Method Not Allowed
        echo json_encode(['message' => 'Method Not Allowed']);
        break;
}

// --- FUNCTION DEFINITIONS ---

// READ operation (UPDATED TO RETURN customer_id)
function handleGet($conn) {
    // Base SQL query
    $sql = "SELECT * FROM parking_details";
    
    // Arrays to dynamically build the query
    $where_clauses = [];
    $params = [];
    $types = '';

    // 'id' param takes priority
    if (isset($_GET['id'])) {
        $sql .= " WHERE id = ?";
        $params[] = $_GET['id'];
        $types .= 'i';
    } else {
        if (isset($_GET['property_id'])) {
            $where_clauses[] = "property_id = ?";
            $params[] = $_GET['property_id'];
            $types .= 'i';
        }
        if (isset($_GET['wing_id'])) {
            $where_clauses[] = "wing_id = ?";
            $params[] = $_GET['wing_id'];
            $types .= 'i';
        }
        if (!empty($where_clauses)) {
            $sql .= " WHERE " . implode(' AND ', $where_clauses);
        }
    }

    $stmt = $conn->prepare($sql);
    if (!empty($params)) {
        $stmt->bind_param($types, ...$params);
    }
    $stmt->execute();
    $result = $stmt->get_result();
    
    $data = [];
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            // Add customer_id based on booking status
            if ($row['status'] === "Booked") {
                $parking_id = $row['id'];
                $cust_stmt = $conn->prepare("SELECT customer_id FROM customer_parking WHERE parking_id = ? AND booking_status = 'Booked' LIMIT 1");
                $cust_stmt->bind_param("i", $parking_id);
                $cust_stmt->execute();
                $cust_result = $cust_stmt->get_result();
                if ($cust_row = $cust_result->fetch_assoc()) {
                    $row['customer_id'] = $cust_row['customer_id'];
                } else {
                    $row['customer_id'] = null;
                }
                $cust_stmt->close();
            } else {
                $row['customer_id'] = null;
            }
            $data[] = $row;
        }
        echo json_encode($data);
    } else {
        http_response_code(404);
        echo json_encode(['message' => 'No parking details found.']);
    }
    $stmt->close();
}

// CREATE operation
function handlePost($conn) {
    $data = json_decode(file_get_contents("php://input"));
    if (!isset($data->property_id) || !isset($data->parking_name) || !isset($data->wing_id)) {
        http_response_code(400);
        echo json_encode(['message' => 'Missing required fields: property_id, wing_id, and parking_name.']);
        return;
    }

    $property_id = $data->property_id;
    $wing_id = $data->wing_id;
    $base_parking_name = $data->parking_name;
    $status = $data->status ?? 'Unbooked';
    $location = $data->location ?? null;
    $dimension = $data->dimension ?? null;
    $area = $data->area ?? null;
    $parking_amenities = $data->parking_amenities ?? null;
    $amount = $data->amount ?? null;
    
    $loop_count = isset($data->slot_count) && is_numeric($data->slot_count) && $data->slot_count > 0 ? (int)$data->slot_count : 1;
    
    $sql = "INSERT INTO parking_details (property_id, wing_id, parking_name, status, location, dimension, area, parking_amenities, amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);

    $conn->begin_transaction();
    $inserted_count = 0;
    try {
        for ($i = 1; $i <= $loop_count; $i++) {
            $current_parking_name = ($loop_count > 1) ? "$base_parking_name - $i" : $base_parking_name;
            $stmt->bind_param(
                "iissssdsd",
                $property_id, $wing_id, $current_parking_name, $status, $location,
                $dimension, $area, $parking_amenities, $amount
            );
            if (!$stmt->execute()) {
                throw new Exception($stmt->error);
            }
            $inserted_count++;
        }
        $conn->commit();
        http_response_code(201);
        echo json_encode(['message' => "$inserted_count parking slot(s) created successfully."]);
    } catch (Exception $e) {
        $conn->rollback();
        http_response_code(500);
        echo json_encode(['message' => 'Failed to create parking details. Transaction rolled back.', 'error' => $e->getMessage()]);
    }
    $stmt->close();
}

// UPDATE operation
function handlePut($conn) {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['message' => 'Parking ID is required.']);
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
        $fields[] = "$key = ?";
        $params[] = $value;
        $types .= 's'; 
    }
    $params[] = $id;
    $types .= 'i';

    $sql = "UPDATE parking_details SET " . implode(', ', $fields) . " WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param($types, ...$params);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode(['message' => 'Parking detail updated successfully.']);
        } else {
            echo json_encode(['message' => 'No changes were made.']);
        }
    } else {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to update parking detail.']);
    }
    $stmt->close();
}

// DELETE operation
function handleDelete($conn) {
    if (!isset($_GET['id'])) {
        http_response_code(400);
        echo json_encode(['message' => 'Parking ID is required.']);
        return;
    }
    $id = $_GET['id'];
    
    $sql = "DELETE FROM parking_details WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode(['message' => 'Parking detail deleted successfully.']);
        } else {
            http_response_code(404);
            echo json_encode(['message' => 'Parking detail not found.']);
        }
    } else {
        http_response_code(500);
        echo json_encode(['message' => 'Failed to delete parking detail.']);
    }
    $stmt->close();
}

// Close the database connection
$conn->close();
?>
