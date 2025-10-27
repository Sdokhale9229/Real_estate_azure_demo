<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $property_id = $data['property_id'] ?? 0;
    $flat_details = $data['flat_details'] ?? [];
    $flat_cost_list = $data['flat_cost_list'] ?? [];

    // Check for required parameters
    if (!$property_id || empty($flat_details) || empty($flat_cost_list)) {
        echo json_encode(apiResponse(400, 'Property ID, flat details, and flat cost list are required'));
        exit;
    }

    // Validate flat details
    $required_keys = [
        'wing_id',
        'flat_no',
        'floor',
        'carpet_area',
        'sales_area',
        'facing',
        'balcony',
        'balcony_area',
        // 'amount',
        'configuration',
        'status',
    ];
    $missing_keys = array_diff_key(array_flip($required_keys), $flat_details);
    if (!empty($missing_keys)) {
        echo json_encode(apiResponse(400, 'Missing flat details: ' . implode(', ', array_keys($missing_keys))));
        exit;
    }

    // Validate flat cost list structure
    foreach ($flat_cost_list as $cost) {
        if (!isset($cost['flat_cost_title'], $cost['flat_cost_type'], $cost['amount'])) {
            echo json_encode(apiResponse(400, 'Each flat cost must have flat_cost_title, flat_cost_type, and amount'));
            exit;
        }
    }

    // Check if wing and property exist
    $query_check_wing = "SELECT COUNT(*) as count FROM wing WHERE id = {$flat_details['wing_id']}";
    $query_check_property = "SELECT COUNT(*) as count FROM property WHERE id = {$property_id}";

    $wing_count = query_call_single_row($conn, $query_check_wing)["count"] ?? 0;
    $property_count = query_call_single_row($conn, $query_check_property)["count"] ?? 0;

    if ($wing_count === 0 || $property_count === 0) {
        echo json_encode(apiResponse(400, 'Wing or Property does not exist'));
        exit;
    }

    // Check if flat already exists
    $query_check_flat = "SELECT COUNT(*) as count FROM flat WHERE flat_no = '{$flat_details['flat_no']}' 
                         AND wing_id = {$flat_details['wing_id']} AND property_id = {$property_id}";

    $flat_count = query_call_single_row($conn, $query_check_flat)["count"] ?? 0;

    if ($flat_count > 0) {
        echo json_encode(apiResponse(400, 'Flat already exists in the same wing and property'));
        exit;
    }

    // Insert flat
    $query_insert_flat = "INSERT INTO flat (
                wing_id, wing_name, property_id, property_name, flat_no, floor, 
                carpet_area, sales_area, facing, balcony, balcony_area,amount, configuration, status
            ) VALUES (
                {$flat_details['wing_id']},
                (SELECT name FROM wing WHERE id = {$flat_details['wing_id']}),
                {$property_id},
                (SELECT name FROM property WHERE id = '{$property_id}'),
                '{$flat_details['flat_no']}',
                '{$flat_details['floor']}',
                '{$flat_details['carpet_area']}',
                '{$flat_details['sales_area']}',
                '{$flat_details['facing']}',
                '{$flat_details['balcony']}',
                '{$flat_details['balcony_area']}',
                '{$flat_details['amount']}',
                '{$flat_details['configuration']}',
                '{$flat_details['status']}'
            );";

    $stmt = mysqli_prepare($conn, $query_insert_flat);
    if (!$stmt) {
        echo json_encode(apiResponse(400, 'Failed to prepare flat insert statement: ' . mysqli_error($conn)));
        exit;
    }

    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(apiResponse(400, 'Failed to insert flat: ' . mysqli_stmt_error($stmt)));
        exit;
    }

    // Get the last inserted flat ID
    $flat_id = mysqli_insert_id($conn);

    // Insert flat cost details
    $query_insert_cost = "INSERT INTO flat_cost (flat_cost_title, flat_cost_type, amount, flat_id, property_id, wing_id) VALUES ";
    $values = [];

    foreach ($flat_cost_list as $cost) {
        $flat_cost_title = mysqli_real_escape_string($conn, $cost['flat_cost_title']);
        $flat_cost_type = mysqli_real_escape_string($conn, $cost['flat_cost_type']);
        $amount = mysqli_real_escape_string($conn, $cost['amount']);

        $values[] = "('$flat_cost_title', '$flat_cost_type', '$amount', $flat_id, $property_id, {$flat_details['wing_id']})";
    }

    $query_insert_cost .= implode(", ", $values);

    $result_cost = mysqli_query($conn, $query_insert_cost);
    if (!$result_cost) {
        echo json_encode(apiResponse(400, 'Failed to insert flat cost details: ' . mysqli_error($conn)));
        exit;
    }

    echo json_encode(apiResponse(200, 'Flat and cost details added successfully'));

    // Cleanup
    mysqli_stmt_close($stmt);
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
