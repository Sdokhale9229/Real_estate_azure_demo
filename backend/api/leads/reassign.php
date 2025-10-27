<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");



if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $data = json_decode(file_get_contents('php://input'), true);

    $emp_id = $data['emp_id'] ?? [];

    $employeeList = array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT emp_id as id, ename as name FROM employee"));

    $options = [
        'employeeList' => $employeeList
    ];

    // Send the options as a JSON response
    echo json_encode(apiResponse(200, "Success", $options, true));
    exit;
}

else if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Retrieve data from the request body
    $data = json_decode(file_get_contents('php://input'), true);

    // Validate required fields
    if (empty($data['emp_id']) || !is_array($data['leads_to_be_updated']) || count($data['leads_to_be_updated']) === 0) {
        echo json_encode(apiResponse(400, 'emp_id and leads_to_be_updated are required and leads_to_be_updated must be an array', []));
        exit;
    }

    $emp_id = $data['emp_id'];
    $leads_to_be_updated = $data['leads_to_be_updated'];

    // Prepare the SQL query to update the leads
    $query = "UPDATE leads SET assigned_to_id = ? WHERE lead_id = ?";

    $stmt = mysqli_prepare($conn, $query);

    if (!$stmt) {
        echo json_encode(apiResponse(500, 'Failed to prepare statement', [
                                        'error' => mysqli_error($conn)
                                        ]
                                    ));
        mysqli_close($conn);
        exit;
    }

    // Bind parameters and execute update for each lead
    foreach ($leads_to_be_updated as $lead_id) {
        mysqli_stmt_bind_param($stmt, 'ss', $emp_id, $lead_id);
        $result = mysqli_stmt_execute($stmt);

        if (!$result) {
            echo json_encode(apiResponse(500, 'Failed to update lead', [
                                        'error' => mysqli_stmt_error($stmt)
                                    ]));
            mysqli_close($conn);
            exit;
        }
    }
    
    // check if remark_by_emp_id and comment exist or not in data
    if (isset($data['remark_by_emp_id']) && isset($data['comment'])) {
        // remark_by_emp_id key and comment exists , then use lead id and update 
        // history table , else dont do it but no error 
        foreach ($leads_to_be_updated as $lead_id) {
            $remark_by_emp_id = $data['remark_by_emp_id'];
            $comment = $data['comment'];
            $query = "INSERT INTO history
                            (lead_id, remark_by_emp_id, remark, emp_id) 
                            VALUES 
                            ('{$lead_id}' , {$remark_by_emp_id} , '{$comment}',  {$emp_id} );";

            $stmt = $conn->prepare($query);
            $stmt->execute();
        }
    }

    // Insert into notification table

    foreach ($leads_to_be_updated as $lead_id) {
    $title = 'Lead Reassigned';
    $description = "Lead $lead_id reassigned by {$data['remark_by_emp_id']}";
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
}
    

    // Return a success response
    echo json_encode(apiResponse(200, 'Leads updated successfully', [ 
                                        'updated_leads' => $leads_to_be_updated, 
                                        // 'most_recent_query' => $query
                                        ]));
    mysqli_close($conn);

    exit;
} 

elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}