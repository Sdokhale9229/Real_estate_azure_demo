<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
include '../db_no_redirect.php';
include '../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $property_id = isset($data['property_id']) ? intval($data['property_id']) : 0;
    $wing_id = isset($data['wing_id']) ? intval($data['wing_id']) : 0;
    $flat_id = isset($data['flat_id']) ? intval($data['flat_id']) : 0;
    $flat_cost_details = isset($data['flat_cost_details']) ? $data['flat_cost_details'] : [];

    if (!$property_id || !$wing_id || !$flat_id) {
        echo json_encode(apiResponse(400, 'Property ID, Wing ID, and Flat ID are required'));
        exit;
    }

    if (!is_array($flat_cost_details)) {
        echo json_encode(apiResponse(400, 'flat_cost_details must be an array'));
        exit;
    }

    // Start transaction for safety
    mysqli_begin_transaction($conn);

    try {
        foreach ($flat_cost_details as $cost) {
            $id = isset($cost['id']) ? intval($cost['id']) : 0;
            $cost_type = isset($cost['cost_type']) ? mysqli_real_escape_string($conn, $cost['cost_type']) : '';
            $amount = isset($cost['amount']) ? floatval($cost['amount']) : 0;
            $description = isset($cost['description']) ? mysqli_real_escape_string($conn, $cost['description']) : '';

            // Validate required fields for a record
            if (empty($cost_type) || $amount <= 0) {
                throw new Exception('Each cost detail must have a valid cost_type and positive amount');
            }

            if ($id > 0) {
                // Update existing record
                $query_update = "UPDATE flat_cost SET cost_type = '{$cost_type}', amount = {$amount}, description = '{$description}'
                    WHERE id = {$id} AND property_id = {$property_id} AND wing_id = {$wing_id} AND flat_id = {$flat_id}";
                $res = mysqli_query($conn, $query_update);
                if (!$res) {
                    throw new Exception('Failed to update flat_cost id ' . $id);
                }
            } else {
                // Insert new record
                $query_insert = "INSERT INTO flat_cost (property_id, wing_id, flat_id, cost_type, amount, description)
                    VALUES ({$property_id}, {$wing_id}, {$flat_id}, '{$cost_type}', {$amount}, '{$description}')";
                $res = mysqli_query($conn, $query_insert);
                if (!$res) {
                    throw new Exception('Failed to insert new flat_cost');
                }
            }
        }

        mysqli_commit($conn);
        echo json_encode(apiResponse(200, 'Flat cost details updated/added successfully'));
    } catch (Exception $e) {
        mysqli_rollback($conn);
        echo json_encode(apiResponse(500, 'Error: ' . $e->getMessage()));
    }

    mysqli_close($conn);
}

// Handle OPTIONS requests
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}
?>
