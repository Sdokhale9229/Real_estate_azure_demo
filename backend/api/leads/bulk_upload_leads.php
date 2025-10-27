<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

$validationRules = [
'contact' => '/^[0-9]+$/'
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!is_array($data) || empty($data)) {
        echo json_encode(apiResponse(400, "Invalid input. Expected a non-empty JSON array."));
        exit;
    }

    $validationErrors = [];
    $validData = [];

    // Phase 1: Validation
    foreach ($data as $index => $lead) {
        $leadErrors = [];

        foreach ($validationRules as $field => $regex) {
            if (empty($lead[$field]) || !preg_match($regex, $lead[$field])) {
                $leadErrors[] = $field;
            }
        }

        if (!empty($leadErrors)) {
            $validationErrors[] = [
                'index' => $index,
                'errors' => $leadErrors,
                'data' => $lead,
            ];
        } else {
            $lead['status'] = empty($lead['status']) ? 'new lead' : $lead['status'];
            $validData[] = $lead;
        }
    }

    if (!empty($validationErrors)) {
        echo json_encode(apiResponse(400, "Validation failed for some records.", [
            'validationErrors' => $validationErrors
        ]));
        exit;
    }

    // Phase 2: Transaction and Insertion
    mysqli_begin_transaction($conn);

    // Prepare statement for leads table
    $leads_query = "INSERT INTO `leads`
        (`name`, `contact`, `email`, `country`, `state`, `city`, `property`, `status`, `assigned_to_id`, `configuration`, `source`)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    $leads_stmt = mysqli_prepare($conn, $leads_query);
    if (!$leads_stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare leads statement.", ['error' => mysqli_error($conn)]));
        exit;
    }

    // Prepare statement for history table
    $history_query = "INSERT INTO `history`
        (`lead_id`, `remark_by_emp_id`, `remark`)
        VALUES (?, ?, ?)";

    $history_stmt = mysqli_prepare($conn, $history_query);
    if (!$history_stmt) {
        mysqli_rollback($conn);
        echo json_encode(apiResponse(500, "Failed to prepare history statement.", ['error' => mysqli_error($conn)]));
        exit;
    }

    $insertedCount = 0;
    $executionErrors = [];
    $comment = 'Lead added via bulk upload';

    foreach ($validData as $index => $lead) {
        // Insert into leads table
        mysqli_stmt_bind_param(
            $leads_stmt,
            'sssssssssss',
            $lead['name'],
            $lead['contact'],
            $lead['email'],
            $lead['country'],
            $lead['state'],
            $lead['city'],
            $lead['property'],
            $lead['status'],
            $lead['assigned_to_id'],
            $lead['configuration'],
            $lead['source']
        );

        if (!mysqli_stmt_execute($leads_stmt)) {
            $executionErrors[] = [
                'index' => $index,
                'error' => 'Leads table insertion failed: ' . mysqli_stmt_error($leads_stmt),
                'data' => $lead,
            ];
            continue;
        }

        $lead_id = mysqli_insert_id($conn);
        $remark_by_emp_id = $lead['assigned_to_id'];

        // Insert into history table
        mysqli_stmt_bind_param(
            $history_stmt,
            'iis',
            $lead_id,
            $remark_by_emp_id,
            $comment
        );

        if (!mysqli_stmt_execute($history_stmt)) {
            $executionErrors[] = [
                'index' => $index,
                'error' => 'History table insertion failed: ' . mysqli_stmt_error($history_stmt),
                'data' => $lead,
            ];
            continue;
        }

        $insertedCount++;
    }

    // Close prepared statements
    mysqli_stmt_close($leads_stmt);
    mysqli_stmt_close($history_stmt);

    if (!empty($executionErrors)) {
        mysqli_rollback($conn);
        echo json_encode(apiResponse(500, "Error during bulk upload. Rolled back transaction.", [
            'executionErrors' => $executionErrors,
            'totalInserted' => 0
        ]));
    } else {
        mysqli_commit($conn);
        echo json_encode(apiResponse(200, "Bulk upload successful.", [
            'totalInserted' => $insertedCount
        ]));
    }

    mysqli_close($conn);
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}
?>