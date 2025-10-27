<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Your existing sendNotification function
function sendNotification($title, $body, $token) {
    $url = 'https://fcm.googleapis.com/fcm/send';
    $serverKey = 'AAAARrZthwA:APA91bEtbJ2lDlvG-iRw6WKDGNw511IXo6gmwfe00niKrWo0TY7dX1DdOZ5a8n7NtjJyqvQf_9aEGuz2-EBt6IEcg6fE-uN6v0Dhk6GD9gIneT-HbtmzK4EQZgusi1UkhNPhldxYLgK8';

    $headers = [
        'Authorization: key=' . $serverKey,
        'Content-Type: application/json'
    ];

    $notification = [
        'title' => $title,
        'body' => $body,
    ];

    $data = [
        'notification' => $notification,
        'to' => $token,
    ];

    $payload = json_encode($data);

    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

    $result = curl_exec($ch);

    // Check for errors or process the response as needed
    if ($result === false) {
        echo 'Error: ' . curl_error($ch);
    } 

    curl_close($ch);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Get the data from the request body
    $data = json_decode(file_get_contents('php://input'), true);

    // Extract required and optional fields from the request
    $lead_id = $data["lead_id"] ?? [];
    $emp_id = $data["emp_id"] ?? [];
    $status = $data["status"] ?? [];
    $remark = $data["remark"] ?? null; // Optional
    $next_call_time = $data["next_call_time"] ?? null; // Optional

    // Validate required fields
    if (empty($lead_id)) {
        echo json_encode(apiResponse(400, 'Lead ID is required'));
        exit;
    }

    if (empty($emp_id)) {
        echo json_encode(apiResponse(400, 'Employee ID is required'));
        exit;
    }

    if (empty($status)) {
        echo json_encode(apiResponse(400, 'Status is required'));
        exit;
    }

    // Update the status in the leads table
    $update_lead_query = "UPDATE leads 
                          SET status = ? 
                          WHERE lead_id = ?";

    $stmt = $conn->prepare($update_lead_query);
    $stmt->bind_param("ss", $status, $lead_id);

    if (!$stmt->execute()) {
        echo json_encode(apiResponse(500, 'Failed to update lead status'));
        exit;
    }

    // Insert the update into the history table
    // For optional fields (remark, next_call_time), only insert if they are provided
    $insert_history_query = "INSERT INTO history (lead_id, emp_id, status, remark, next_update_time) 
                             VALUES (?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($insert_history_query);
    
    // Bind parameters, if remark and next_call_time are not provided, pass NULL
    $stmt->bind_param("sssss", $lead_id, $emp_id, $status, $remark, $next_call_time);

    if (!$stmt->execute()) {
        echo json_encode(apiResponse(500, 'Failed to insert into history'));
        exit;
    }

    $title = 'Lead Status Changed';
$description = "Lead $lead_id status changed to $status";

// Step 1: Insert the notification into the 'notification' table
$notification_query = "INSERT INTO `notification` (`title`, `description`, `emp_id`) VALUES (?, ?, ?)";
$stmt = $conn->prepare($notification_query);

if (!$stmt) {
    echo json_encode(apiResponse(500, "Failed to prepare notification statement.", ['error' => $conn->error]));
    exit;
}

$stmt->bind_param('ssi', $title, $description, $data['emp_id']);

if (!$stmt->execute()) {
    echo json_encode(apiResponse(500, "Failed to execute notification statement.", ['error' => $stmt->error]));
    exit;
}

// Step 2: Retrieve the FCM token (device token) for the user
$fcm_token_query = "SELECT `device_token` FROM `fcm_token` WHERE `usercode` = ?";
$fcm_stmt = $conn->prepare($fcm_token_query);

if (!$fcm_stmt) {
    echo json_encode(apiResponse(500, "Failed to prepare FCM token query.", ['error' => $conn->error]));
    exit;
}

$fcm_stmt->bind_param('i', $data['emp_id']);
$fcm_stmt->execute();
$fcm_stmt->store_result();
$fcm_stmt->bind_result($device_token);

// Check if a device token exists for the given user
if ($fcm_stmt->num_rows > 0) {
    $fcm_stmt->fetch();
    if ($device_token) {
        // Step 3: Send the notification using the FCM token
        sendNotification($title, $description, $device_token);
    } else {
        echo json_encode(apiResponse(404, "Device token not found for user."));
        exit;
    }
} else {
    echo json_encode(apiResponse(404, "No FCM token found for this user."));
    exit;
}

    // Return success response
    echo json_encode(apiResponse(200, 'Lead status updated and history recorded successfully'));

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "Method not allowed"));
    exit;
}
?>