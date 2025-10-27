<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $property_id = $data['property_id'] ?? 0;
    $flats_data = $data['flats_data'] ?? [];

    // Validate required parameters
    if (!$property_id) {
        echo json_encode(apiResponse(400, 'Property ID is required'));
        exit;
    }

    if (empty($flats_data)) {
        echo json_encode(apiResponse(400, 'Flats data is required'));
        exit;
    }

    // Check if property exists
    $query_check_property = "SELECT COUNT(*) as count FROM property WHERE id = " . intval($property_id);
    $property_count = query_call_single_row($conn, $query_check_property)["count"] ?? 0;

    if ($property_count === 0) {
        echo json_encode(apiResponse(400, 'Property does not exist'));
        exit;
    }

    $result = processBulkFlats($conn, $property_id, $flats_data);
    echo json_encode($result);

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}

function processBulkFlats($conn, $property_id, $flatsData) {
    $successCount = 0;
    $failureCount = 0;
    $errors = [];
    $successFlats = [];

    // Start transaction
    mysqli_autocommit($conn, FALSE);

    try {
        foreach ($flatsData as $index => $flatData) {
            $rowNumber = $index + 1;
            
            try {
                // Validate flat data
                $validation = validateFlatData($conn, $property_id, $flatData);
                
                if (!$validation['valid']) {
                    $errors[] = [
                        'row' => $rowNumber,
                        'flat_no' => $flatData['flat_details']['flat_no'] ?? 'Unknown',
                        'errors' => $validation['errors']
                    ];
                    $failureCount++;
                    continue;
                }

                // Insert flat
                $flatId = insertFlat($conn, $property_id, $flatData['flat_details']);
                
                if ($flatId) {
                    // Insert flat costs
                    insertFlatCosts($conn, $flatId, $property_id, $flatData['flat_details']['wing_id'], $flatData['flat_cost_list']);
                    
                    $successFlats[] = [
                        'row' => $rowNumber,
                        'flat_no' => $flatData['flat_details']['flat_no'],
                        'flat_id' => $flatId
                    ];
                    $successCount++;
                } else {
                    throw new Exception('Failed to insert flat');
                }

            } catch (Exception $e) {
                $errors[] = [
                    'row' => $rowNumber,
                    'flat_no' => $flatData['flat_details']['flat_no'] ?? 'Unknown',
                    'errors' => [$e->getMessage()]
                ];
                $failureCount++;
            }
        }

        // Commit transaction if any successful inserts
        if ($successCount > 0) {
            mysqli_commit($conn);
        } else {
            mysqli_rollback($conn);
        }

    } catch (Exception $e) {
        mysqli_rollback($conn);
        return apiResponse(400, 'Transaction failed: ' . $e->getMessage());
    } finally {
        mysqli_autocommit($conn, TRUE);
    }

    return apiResponse(200, 'Bulk upload completed', [
        'total_processed' => count($flatsData),
        'success_count' => $successCount,
        'failure_count' => $failureCount,
        'successful_flats' => $successFlats,
        'errors' => $errors
    ]);
}

function validateFlatData($conn, $property_id, $flatData) {
    $errors = [];
    $flat_details = $flatData['flat_details'] ?? [];
    $flat_cost_list = $flatData['flat_cost_list'] ?? [];

    // Required fields validation
    $required_fields = [
        'wing_id' => 'Wing ID',
        'flat_no' => 'Flat Number',
        'floor' => 'Floor',
        'carpet_area' => 'Carpet Area',
        'sales_area' => 'Sales Area',
        'facing' => 'Facing',
        'balcony' => 'Balcony',
        'configuration' => 'Configuration',
        'status' => 'Status',
    ];

    foreach ($required_fields as $field => $label) {
        if (empty($flat_details[$field]) && $flat_details[$field] !== '0') {
            $errors[] = "$label is required";
        }
    }

    // Validate wing exists
    if (!empty($flat_details['wing_id'])) {
        $wing_id = intval($flat_details['wing_id']);
        $query_check_wing = "SELECT COUNT(*) as count FROM wing WHERE id = $wing_id";
        $wing_count = query_call_single_row($conn, $query_check_wing)["count"] ?? 0;
        
        if ($wing_count === 0) {
            $errors[] = "Wing ID '{$flat_details['wing_id']}' does not exist";
        }
    }

    // Check for duplicate flat
    if (!empty($flat_details['flat_no']) && !empty($flat_details['wing_id'])) {
        $flat_no = mysqli_real_escape_string($conn, $flat_details['flat_no']);
        $wing_id = intval($flat_details['wing_id']);
        $property_id_int = intval($property_id);
        
        $query_check_flat = "SELECT COUNT(*) as count FROM flat 
                           WHERE flat_no = '$flat_no' 
                           AND wing_id = $wing_id 
                           AND property_id = $property_id_int";
        
        $flat_count = query_call_single_row($conn, $query_check_flat)["count"] ?? 0;
        
        if ($flat_count > 0) {
            $errors[] = "Flat '{$flat_details['flat_no']}' already exists in this wing and property";
        }
    }

    // Validate balcony area if balcony is Yes
    if (isset($flat_details['balcony']) && $flat_details['balcony'] === 'Yes') {
        if (empty($flat_details['balcony_area']) || !is_numeric($flat_details['balcony_area'])) {
            $errors[] = "Balcony area is required and must be a number when balcony is available";
        }
    }

    // Validate numeric fields
    $numeric_fields = ['carpet_area', 'sales_area', 'balcony_area'];
    foreach ($numeric_fields as $field) {
        if (!empty($flat_details[$field]) && !is_numeric($flat_details[$field])) {
            $label = ucwords(str_replace('_', ' ', $field));
            $errors[] = "$label must be a valid number";
        }
    }

    // Validate cost list
    if (empty($flat_cost_list)) {
        $errors[] = "At least one cost item is required";
    } else {
        foreach ($flat_cost_list as $index => $cost) {
            $cost_num = $index + 1;
            if (empty($cost['flat_cost_title'])) {
                $errors[] = "Cost item $cost_num: Title is required";
            }
            if (empty($cost['flat_cost_type'])) {
                $errors[] = "Cost item $cost_num: Type is required";
            }
            if (empty($cost['amount']) || !is_numeric($cost['amount'])) {
                $errors[] = "Cost item $cost_num: Amount is required and must be a valid number";
            }
        }
    }

    return [
        'valid' => empty($errors),
        'errors' => $errors
    ];
}

function insertFlat($conn, $property_id, $flat_details) {
    // Calculate total amount from cost list if needed
    $total_amount = 0; // You can calculate this from flat_cost_list if required

    $query_insert_flat = "INSERT INTO flat (
                wing_id, wing_name, property_id, property_name, flat_no, floor, 
                carpet_area, sales_area, facing, balcony, balcony_area, amount, configuration, status
            ) VALUES (
                ?, 
                (SELECT name FROM wing WHERE id = ?),
                ?,
                (SELECT name FROM property WHERE id = ?),
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
            )";

    $stmt = mysqli_prepare($conn, $query_insert_flat);
    if (!$stmt) {
        throw new Exception('Failed to prepare flat insert statement: ' . mysqli_error($conn));
    }

    // Ensure all values are properly typed
    $wing_id = intval($flat_details['wing_id']);
    $property_id_int = intval($property_id);
    $flat_no = mysqli_real_escape_string($conn, $flat_details['flat_no']);
    $floor = mysqli_real_escape_string($conn, $flat_details['floor']);
    $carpet_area = floatval($flat_details['carpet_area']);
    $sales_area = floatval($flat_details['sales_area']);
    $facing = mysqli_real_escape_string($conn, $flat_details['facing']);
    $balcony = mysqli_real_escape_string($conn, $flat_details['balcony']);
    $balcony_area = floatval($flat_details['balcony_area'] ?? 0);
    $configuration = mysqli_real_escape_string($conn, $flat_details['configuration']);
    $status = mysqli_real_escape_string($conn, $flat_details['status']);

    mysqli_stmt_bind_param($stmt, "iiiissddsddsss", 
        $wing_id,           // wing_id
        $wing_id,           // for wing name subquery
        $property_id_int,   // property_id
        $property_id_int,   // for property name subquery
        $flat_no,           // flat_no
        $floor,             // floor
        $carpet_area,       // carpet_area
        $sales_area,        // sales_area
        $facing,            // facing
        $balcony,           // balcony
        $balcony_area,      // balcony_area
        $total_amount,      // amount
        $configuration,     // configuration
        $status             // status
    );

    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        throw new Exception('Failed to insert flat: ' . mysqli_stmt_error($stmt));
    }

    $flat_id = mysqli_insert_id($conn);
    mysqli_stmt_close($stmt);
    
    return $flat_id;
}

function insertFlatCosts($conn, $flat_id, $property_id, $wing_id, $flat_cost_list) {
    if (empty($flat_cost_list)) {
        return;
    }

    foreach ($flat_cost_list as $cost) {
        if (!empty($cost['flat_cost_title']) && !empty($cost['flat_cost_type']) && !empty($cost['amount'])) {
            $query_insert_cost = "INSERT INTO flat_cost (flat_cost_title, flat_cost_type, amount, flat_id, property_id, wing_id) 
                                 VALUES (?, ?, ?, ?, ?, ?)";
            
            $stmt = mysqli_prepare($conn, $query_insert_cost);
            if (!$stmt) {
                throw new Exception('Failed to prepare cost insert statement: ' . mysqli_error($conn));
            }

            $flat_cost_title = mysqli_real_escape_string($conn, $cost['flat_cost_title']);
            $flat_cost_type = mysqli_real_escape_string($conn, $cost['flat_cost_type']);
            $amount = floatval($cost['amount']);
            $flat_id_int = intval($flat_id);
            $property_id_int = intval($property_id);
            $wing_id_int = intval($wing_id);

            mysqli_stmt_bind_param($stmt, "ssdiii", 
                $flat_cost_title,
                $flat_cost_type,
                $amount,
                $flat_id_int,
                $property_id_int,
                $wing_id_int
            );

            $result = mysqli_stmt_execute($stmt);
            if (!$result) {
                throw new Exception('Failed to insert flat cost: ' . mysqli_stmt_error($stmt));
            }

            mysqli_stmt_close($stmt);
        }
    }
}

// Helper function to safely get array values
function getArrayValue($array, $key, $default = '') {
    return isset($array[$key]) ? $array[$key] : $default;
}

?>