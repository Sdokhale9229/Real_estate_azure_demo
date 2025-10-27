<?php
header("Access-Control-Allow-Origin: *"); 
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

// Include necessary files
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

// Handle OPTIONS request for preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}

// Main logic for POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Parse incoming JSON data
    $data = json_decode(file_get_contents('php://input'), true);

    $leadID = $data['lead_id'] ?? null;

    if (empty($leadID)) {
        echo json_encode(apiResponse(400, 'Lead ID is required'));
        exit;
    }

    // Check lead in history table
    $lead_count_query = "SELECT COUNT(*) as count FROM history WHERE lead_id = ?";
    $stmt = $conn->prepare($lead_count_query);
    $stmt->bind_param("s", $leadID);
    $stmt->execute();
    $lead_count = $stmt->get_result()->fetch_assoc()["count"] ?? 0;

    $leadData = [];
    
    // list of all columns that are mandatorily used 
    $leadColumns = ["id" , "lead_id" , "name" , "email" , "state" , "city" , "country" 
                    , "assigned_to_id" , "status" , "lead_entry_time" , "source"];
                    
    $allColumns = query_call_all_rows($conn , "desc leads");
    $allColumns = array_column($allColumns, 'Field');

    $extraColumns = array_diff($allColumns, $leadColumns);

    $extraColumnsString = implode(",", $extraColumns);

    // Fetch lead data based on presence in history
    if ($lead_count > 0) {
        $lead_info_query = "SELECT 
                leads.lead_id as leadId,
                name,
                contact as mobile,
                email,
                state,
                city,
                country,
                get_employee_name(assigned_to_id) as assignTo,
                history.next_update_time as 'update',
                leads.status as status,
                history.remark as latestRemark,
                DATE(lead_entry_time) as createdDetails,
                UNIX_TIMESTAMP(lead_entry_time)*1000 as createdTime,
                source,
                $extraColumnsString
            FROM leads
            INNER JOIN history ON leads.lead_id = history.lead_id
            WHERE leads.lead_id = ?";
    } else {
        $lead_info_query = "SELECT 
                leads.lead_id as leadId,
                name,
                contact as mobile,
                email,
                state,
                city,
                country,
                get_employee_name(assigned_to_id) as assignTo,
                NULL as 'update',
                leads.status as status,
                NULL as latestRemark,
                DATE(lead_entry_time) as createdDetails,
                UNIX_TIMESTAMP(lead_entry_time)*1000 as createdTime,
                source,
                $extraColumnsString
            FROM leads
            WHERE leads.lead_id = ?";
    }

    $stmt = $conn->prepare($lead_info_query);
    $stmt->bind_param("s", $leadID);
    $stmt->execute();
    $leadData = $stmt->get_result()->fetch_assoc();
    
    // ------------------ Lead Activities Overview -----------------------------
    // site visit conducted and total followups from history table 
    $leadActivitesQuery = "SELECT 
                    COUNT(CASE WHEN status like '%Site%Done%' THEN 1 END) as 'Site Visits Conducted',
                    COUNT(CASE WHEN status like '%Follow%Up%' THEN 1 END) as 'Total Follow Up'
                FROM history WHERE lead_id = '{$leadID}'";

    $result = query_call_single_row($conn , $leadActivitesQuery);
    $leadActivitiesOverviewData = array_map(function($key, $value) {
                                return ['name' => $key,'value' => $value];
                                }, array_keys($result), $result);
    
    // call data from tatatele
    $phoneNumber = $leadData['mobile'];
    
    $callRecords = getCallRecords($phoneNumber);
    $call_data = [];

    if (isset($callRecords['results']) && is_array($callRecords['results'])) {
        $call_data = $callRecords['results'];
    } else {
        $call_data = [];
    }

    $missed_count = count(array_filter($call_data, function($call) {
        return isset($call['status']) && $call['status'] === 'missed';
    }));

    $answered_count = count(array_filter($call_data, function($call) {
        return isset($call['status']) && $call['status'] === 'answered';
    }));
    
    $outgoing_not_answered_calls = ['name' => 'Outgoing Not Answered Calls' , 'value' => $missed_count];
    $outgoing_answered_calls = ['name' => 'Outgoing Answered Calls' , 'value' => $answered_count];
    
    array_push($leadActivitiesOverviewData, $outgoing_answered_calls);
    array_push($leadActivitiesOverviewData, $outgoing_not_answered_calls);
    
    // ---------------------- Lead Entire History ------------------------------
    $leadHistory = [];
    
    // activity section 
    $query = "SELECT 
            TIME_FORMAT(entry_time, '%h:%i %p') as time,
            DATE_FORMAT(entry_time, '%d %M %Y') as date,
            remark as comment,
            status,
            get_employee_name(emp_id) as assignee,
            DATE_FORMAT(next_update_time, '%d %M %Y')  as next_call_date,
            get_employee_name(remark_by_emp_id) as task_assignee
        from history 
        where lead_id = '{$leadID}'
        order by entry_time desc";
        
    $activity = query_call_all_rows($conn , $query);
    
    // call section
    $used_keys = ['direction', 'status', 'description', 'recording_url', 'date', 'time', 'agent_name']; // define the keys you want to keep

    $calls = array_map(function($call) use ($used_keys) {
        return array_filter($call, function($key) use ($used_keys) {
            return in_array($key, $used_keys);
        }, ARRAY_FILTER_USE_KEY);
    }, $call_data);

    foreach ($calls as &$call) {
        if (isset($call['date'])) {
            $date = DateTime::createFromFormat('Y-m-d', $call['date']);
            $call['date'] = $date ? $date->format('jS F Y') : $call['date'];
        }
        if (isset($call['time'])) {
            $time = DateTime::createFromFormat('H:i:s', $call['time']);
            $call['time'] = $time ? $time->format('h:i A') : $call['time'];
        }
    }
    
    // follow up section 
    $followup = array();
    foreach ($activity as $item) {
        $filteredItem = $item;
        if ($filteredItem['status'] === 'Follow Up') {
            unset($filteredItem['status']);
            $followup[] = $filteredItem;
        }
    }
    
    // site visit section
    $sitevisit = array();
    foreach ($activity as $item) {
        $filteredItem = $item;
        if (strpos($filteredItem['status'], 'Site') === 0) {
            $sitevisit[] = $filteredItem;
        }
    }
    
    // comments section
    $comments = array();
    foreach ($activity as $item) {
        $filteredItem = $item;
        if (is_null($filteredItem['status'])) {
            unset($filteredItem['status']);
            $comments[] = $filteredItem;
        }
    }
    
    $leadHistory["ACTIVITY"] = $activity;
    $leadHistory['CALLS'] = $calls;
    $leadHistory['FOLLOW UP'] = $followup;
    $leadHistory['SITE VISIT'] = $sitevisit;
    $leadHistory['COMMENTS'] = $comments;
    
    $leadData["leadActivitiesOverview"] = $leadActivitiesOverviewData;
    $leadData["leadHistory"] = $leadHistory;
    
    // Respond with data
    echo json_encode(apiResponse(200, 'Details retrieved successfully.', $leadData));
} else {
    // Respond for unsupported methods
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "Method not allowed"));
    exit;
}
?>
