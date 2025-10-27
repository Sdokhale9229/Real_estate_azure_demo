<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Validation rules
$validationRules = [
    'name' => '/^[a-zA-Z ]+$/',
    'contact' => '/^[0-9]{10}$/'
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $errors = [];

    // Validation
    foreach ($validationRules as $field => $regex) {
        if (isset($data[$field]) && !preg_match($regex, $data[$field])) {
            $errors[] = $field;
        }
    }

    if (count($errors)) {
        echo json_encode(apiResponse(400, "Validation failed.", ['errors' => $errors]));
        exit;
    }

    // Insert into leads table
    $query_total = "INSERT INTO `leads` (`name`, `contact`, `email`, `country`, `state`, `city`, `property`, `status`, `assigned_to_id`, `configuration`, `source`, `source_name`) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($query_total);

    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement.", ['error' => $conn->error]));
        exit;
    }

    $data['status'] = (empty($data['status']) || trim($data['status']) === '') ? 'New Lead' : $data['status'];
    $params = [
        $data['name'], $data['contact'], $data['email'] ?? " ", $data['country'] ?? " ",
        $data['state'] ?? " ", $data['city'] ?? " ", $data['property'] ?? "",
        $data['status'], $data['assigned_to_id'] ?? "", $data['configuration'] ?? "", $data['source'] ?? " " ?? "", $data['source_name'] ?? " "
    ];
    $stmt->bind_param('ssssssssssss', ...$params);

    if (!$stmt->execute()) {
        echo json_encode(apiResponse(500, "Failed to execute statement.", ['error' => $stmt->error]));
        exit;
    }

    $id = $conn->insert_id; // Get last inserted ID
    $lead_id = query_call_single_row($conn, "SELECT lead_id FROM leads WHERE id = $id LIMIT 1")['lead_id'];
    $remark_by_emp_id = $data['assigned_to_id'];
    
    error_log("During lead addition to system , '$id', '$lead_id' , '$remark_by_emp_id' 022020");
    $comment = 'Lead added to System';

    // Insert into history table
    $history_query = "INSERT INTO `history` (`lead_id`, `remark_by_emp_id`, `remark`) VALUES (?, ?, ?)";
    $stmt = $conn->prepare($history_query);

    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare history statement.", ['error' => $conn->error]));
        exit;
    }
    $stmt->bind_param('sss', $lead_id, $remark_by_emp_id, $comment);

    if (!$stmt->execute()) {
        echo json_encode(apiResponse(500, "Failed to execute history statement.", ['error' => $stmt->error]));
        exit;
    }

    // Insert into notification table
    $title = 'New Lead';
    $description = "New Lead for {$data['assigned_to_id']} From {$data['source']}";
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

    echo json_encode(apiResponse(201, "Lead added successfully.", ['lead_id' => $lead_id]));
    $conn->close();
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "Forbidden"));
    exit;
}