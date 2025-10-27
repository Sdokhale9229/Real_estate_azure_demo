<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

$validationRules = [
    'name' => '/^[a-zA-Z ]+$/',
    'contact' => '/^[0-9]{10}+$/'
];



if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $data = json_decode(file_get_contents('php://input'), true);

    $emp_id = $data['emp_id'] ?? [];

    $statusOptions = array_map(function($row) {
        return ['name' => $row['status']];
    }, query_call_all_rows($conn, "SELECT status FROM disposition"));

    $propertyOptions = array_map(function($row) {
        return ['name' => $row['property']];
    }, query_call_all_rows($conn, "SELECT name as property FROM property"));

    $assignedOptions = array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT emp_id as id, ename as name FROM employee"));

    $sourceOptions = array_map(function($row) {
        return ['name' => $row['source']];
    }, query_call_all_rows($conn, "SELECT source FROM lead_source"));

    $configurationOptions = array_map(function($row) {
        return ['name' => $row['configuration']];
    }, query_call_all_rows($conn, "SELECT configuration FROM configuration"));


    $sqlToJsTypes = [
        'int' => 'number',
        'varchar' => 'string',
        'text' => 'string',
        'datetime' => 'string',
        'date' => 'string',
        'time' => 'string',
    ];

    $fieldList = array_map(function($row) use ($sqlToJsTypes) {
        $type = $sqlToJsTypes[$row['Type']] ?? 'string';
        return ['name' => $row['Field'], 'type' => $type];
    }, query_call_all_rows($conn, "DESC leads"));

    
    $fieldList = array_filter($fieldList, function($field) {
        return !in_array($field['name'], [
            'name', 'contact', 'email', 'country', 'state', 'city', 'property',
            'status', 'assigned_to_id', 'configuration', 'source' , 'lead_id' , 'id',
            'lead_entry_time','Description','NextCallDate','pid'
        ]);
    });

    $facingOptions = array_map(function($direction) {
        return ['name' => $direction];
    }, ["North", "South", "East", "West"]);

    $options = [
        'statusOptions' => $statusOptions,
        'propertyOptions' => $propertyOptions,
        'assignedOptions' => $assignedOptions,
        'sourceOptions' => $sourceOptions,
        'configurationOptions' => $configurationOptions,
        'facingOptions' => $facingOptions,
        'newFields' => array_values($fieldList)
    ];

    // Send the options as a JSON response
    echo json_encode(apiResponse(200, "Success", $options, true));
    exit;
}


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    error_log("---------------------------------------- Logs : Add Leads -------------------------------------------------------");
    $errors = [];
    foreach ($validationRules as $field => $regex) {
        if (!isset($data[$field])) {
            echo json_encode(apiResponse(400, "Validation failed.", ['errors' => [$field . " is required"]]));
            exit;
        } else if (!preg_match($regex, $data[$field])) {
            $errors[] = $field;
        }
    }

    if (count($errors)) {
        echo json_encode(apiResponse(400, "Validation failed.", ['errors' => $errors]));
        exit;
    }

    // Extract broker_id from nested brokerDetails if exists
    $broker_id = isset($data['brokerDetails']['id']) ? (int)$data['brokerDetails']['id'] : null;

    $used_columns = [
       'name', 'contact', 'email', 'country', 'state', 'city', 'property',
       'status', 'assigned_to_id', 'configuration', 'source'
    ];

    if ($broker_id !== null) {
        $used_columns[] = 'broker_id';
        $data['broker_id'] = $broker_id;
    }

    $all_desc_data = query_call_all_rows($conn, "DESC leads");
    $all_columns = array_map(function($row) {
        return $row['Field'];
    }, $all_desc_data);

    $columns_diff = array_diff($all_columns, $used_columns);
    $columns_diff = array_diff($columns_diff, [ 'id', 'lead_id', 'lead_entry_time']);

    $used_columns_in_query = array_merge(array_diff($used_columns, ['lead_id', 'id']), $columns_diff);

    $columns_list = implode(', ', $used_columns_in_query);

    $query_total = "INSERT INTO `leads` ($columns_list) VALUES (";

    foreach ($used_columns_in_query as $column) {
        $type = $all_desc_data[array_search($column, $all_columns)]['Type'];
        if (strpos($type, 'int') === 0) {
            $query_total .= (int)($data[$column] ?? 'NULL') . ",";
        } else if (strpos($type, 'varchar') === 0) {
            $val = isset($data[$column]) ? $data[$column] : null;
            $query_total .= isset($val) ? "'" . mysqli_real_escape_string($conn, $val) . "'," : "NULL,";
        } else {
            $query_total .= "NULL,";
        }
    }
    $query_total = rtrim($query_total, ',') . ")";

    $stmt = mysqli_prepare($conn, $query_total);
    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement.", ['error' => mysqli_error($conn)]));
        exit;
    }

    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(apiResponse(500, "Failed to execute statement.", ['error' => mysqli_stmt_error($stmt)]));
        exit;
    }

    $id = mysqli_insert_id($conn); // Get the last inserted ID
    $lead_id = query_call_single_row($conn, "select lead_id from leads where id = $id limit 1")["lead_id"];
    $remark_by_emp_id = $data['assigned_to_id'];
    $comment = 'Lead added to System';

    // Insert the first entry into the history table
    $history_query = "INSERT INTO `history`
            (`lead_id`, `remark_by_emp_id`, `remark`) 
            VALUES 
            ('{$lead_id}',{$remark_by_emp_id},'{$comment}');";   

    $stmt = $conn->prepare($history_query);
    $stmt->execute();

    // Insert into notification table
    $title = 'New Lead';
    $description = "New Lead for {$data['assigned_to_id']} From Source {$data['source']}";
    $notification_query = "INSERT INTO `notification` (`title`, `description`, `emp_id`) VALUES (?, ?, ?)";
    $stmt = $conn->prepare($notification_query);

    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare notification statement.", ['error' => $conn->error]));
        exit;
    }
    $stmt->bind_param('ssi', $title, $description, $data['assigned_to_id']);

    if (!$stmt->execute()) {
        echo json_encode(apiResponse(500, "Failed to execute notification statement.", ['error' => $stmt->error]));
        exit;
    }

    echo json_encode(apiResponse(200, "Lead added successfully.", ['lead_id' => $lead_id , 'columns_diff' => $used_columns_in_query]));

    mysqli_close($conn);
}

elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}

