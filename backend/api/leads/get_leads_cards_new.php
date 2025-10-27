<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $emp_id = $_GET['emp_id'] ?? null;
    if (is_null($emp_id = $_GET['emp_id'] ?? null)) {
    echo json_encode(apiResponse(400, 'Employee ID is required'));
    exit;
}
    
    
    $emp_ids = CommonFunction::getEmployeesByManagerId($conn ,$emp_id);

    if (is_array($emp_ids) && isset($emp_ids[0]['emp_id'])) {
        $emp_ids = array_column($emp_ids, 'emp_id');
    }

    if (is_array($emp_ids)) {
        $emp_ids = implode(',', array_map('intval', $emp_ids)); // Convert IDs to a comma-separated string
    } else {
        $emp_ids = intval($emp_ids); // If it's not an array, just use the single ID
    }
    $cardSalesDataQuery = "SELECT 
                    day_of_week, 
                    COALESCE(SUM(this_week_follow_up_count), 0) as this_week_follow_up_count,
                    COALESCE(SUM(last_week_follow_up_count), 0) as last_week_follow_up_count,
                    COALESCE(SUM(this_week_backlog_count), 0) as this_week_backlog_count,
                    COALESCE(SUM(last_week_backlog_count), 0) as last_week_backlog_count,
                    COALESCE(SUM(this_week_hot_lead_count), 0) as this_week_hot_lead_count,
                    COALESCE(SUM(last_week_hot_lead_count), 0) as last_week_hot_lead_count,
                    COALESCE(SUM(this_week_new_lead_count), 0) as this_week_new_lead_count,
                    COALESCE(SUM(last_week_new_lead_count), 0) as last_week_new_lead_count,
                    COALESCE(SUM(this_week_booked_lead_count), 0) as this_week_booked_lead_count,
                    COALESCE(SUM(last_week_booked_lead_count), 0) as last_week_booked_lead_count,
                    COALESCE(SUM(this_week_inactive_lead_count), 0) as this_week_inactive_lead_count,
                    COALESCE(SUM(last_week_inactive_lead_count), 0) as last_week_inactive_lead_count,
                    COALESCE(SUM(this_week_dead_lead_count), 0) AS this_week_dead_lead_count,
                    COALESCE(SUM(last_week_dead_lead_count), 0) AS last_week_dead_lead_count,
                    COALESCE(SUM(this_week_dead_lead_count), 0) AS this_week_site_visit_done_count,
                    COALESCE(SUM(last_week_dead_lead_count), 0) AS last_week_site_visit_done_count,
                    COALESCE(SUM(this_week_dead_lead_count), 0) AS this_week_site_visit_planned_count,
                    COALESCE(SUM(last_week_dead_lead_count), 0) AS last_week_site_visit_planned_count,
                    COALESCE(SUM(this_week_count), 0) as this_week_count,
                    COALESCE(SUM(last_week_count), 0) as last_week_count
                FROM (
                    SELECT 
                        DAYNAME(lead_entry_time) as day_of_week,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status = 'Follow Up' THEN 1 ELSE 0 END as this_week_follow_up_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status = 'Follow Up' THEN 1 ELSE 0 END as last_week_follow_up_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status = 'Backlog' THEN 1 ELSE 0 END as this_week_backlog_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status = 'Backlog' THEN 1 ELSE 0 END as last_week_backlog_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status = 'Hot Lead' THEN 1 ELSE 0 END as this_week_hot_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status = 'Hot Lead' THEN 1 ELSE 0 END as last_week_hot_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status = 'New Lead' THEN 1 ELSE 0 END as this_week_new_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status = 'New Lead' THEN 1 ELSE 0 END as last_week_new_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status = 'Booked' THEN 1 ELSE 0 END as this_week_booked_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status = 'Booked' THEN 1 ELSE 0 END as last_week_booked_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status = 'Inactive' THEN 1 ELSE 0 END as this_week_inactive_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status = 'Inactive' THEN 1 ELSE 0 END as last_week_inactive_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status like '%Dead%' THEN 1 ELSE 0 END AS this_week_dead_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status like '%Dead%' THEN 1 ELSE 0 END AS last_week_dead_lead_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status like '%Dead%' THEN 1 ELSE 0 END AS this_week_site_visit_done_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status like '%Dead%' THEN 1 ELSE 0 END AS last_site_visit_done_count,	
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) AND status like '%Dead%' THEN 1 ELSE 0 END AS this_week_site_visit_planned_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 AND status like '%Dead%' THEN 1 ELSE 0 END AS last_site_visit_planned_count,	
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) THEN 1 ELSE 0 END as this_week_count,
                        CASE WHEN WEEK(lead_entry_time) = WEEK(CURDATE()) - 1 THEN 1 ELSE 0 END as last_week_count
                    FROM 
                        leads
                    WHERE 
                        lead_entry_time >= DATE_SUB(CURDATE(), INTERVAL 14 DAY) 
                    AND assigned_to_id IN ($emp_ids)
                    ) as lead_counts
                RIGHT JOIN (
                    SELECT 'Sunday' as day_of_week
                    UNION SELECT 'Monday'
                    UNION SELECT 'Tuesday'
                    UNION SELECT 'Wednesday'
                    UNION SELECT 'Thursday'
                    UNION SELECT 'Friday'
                    UNION SELECT 'Saturday'
                ) as all_days USING (day_of_week)
                GROUP BY 
                    day_of_week
                ORDER BY 
                    FIELD(day_of_week, 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday');
            ";
            
    $rows = query_call_all_rows($conn, $cardSalesDataQuery);

    $cardSalesData = [];
    $categories = [
        'Follow Up' => 'this_week_follow_up_count',
        'Backlog' => 'this_week_backlog_count',
        'Hot Lead' => 'this_week_hot_lead_count',
        'Dead Lead' => 'this_week_dead_lead_count',
        'New Lead' => 'this_week_new_lead_count',
        'Booked Lead' => 'this_week_booked_lead_count',
        'Inactive Lead' => 'this_week_inactive_lead_count',
        'Site Visit Planned' => 'this_week_site_visit_planned_count',
        'Site Visit Done' => 'this_week_site_visit_done_count'
    ];

    $max = max(array_map(function ($row) {
        return (int)$row['last_week_count'] ?: 1;
    }, $rows));
    foreach ($categories as $category => $field) {
        $cardSalesData[$category] = array_map(function ($row) use ($field, $max) {
            return round(((int)$row[$field] / $max) * 100, 2);
        }, $rows);
    }

    // // Fake data till real data is populated
    // $cardSalesData = [
    //     "Follow Up" => [0, 5, 10, 15, 20, 25, 30],
    //     "Backlog" => [1, 6, 11, 16, 21, 26, 31],
    //     "Hot Lead" => [2, 7, 12, 17, 22, 27, 32],
    //     "New Lead" => [3, 8, 13, 18, 23, 28, 33],
    //     "Booked Lead" => [4, 9, 14, 19, 24, 29, 34],
    //     "Inactive Lead" => [5, 10, 15, 20, 25, 30, 35]
    // ];




    $salesDataQuery = "SELECT 
                    SUM(IF(status = 'Backlog', 1, 0)) AS 'Backlog',
                    SUM(IF(status = 'New Lead', 1, 0)) AS 'NewLead',
                    SUM(IF(status = 'Dead Lead', 1, 0)) AS 'DeadLead',
                    SUM(IF(status = 'Follow Up', 1, 0)) AS 'FollowUp',
                    SUM(IF(status = 'Booked', 1, 0)) AS 'BookedLead',
                    SUM(IF(status = 'Hot Lead', 1, 0)) AS 'HotLead',
                    SUM(IF(status like '%Site%Visit%Planned%', 1, 0)) AS 'SiteVisitPlanned',
                    SUM(IF(status = 'Inactive', 1, 0)) AS 'InactiveLead',
                    SUM(IF(status like '%Site%Visit%Done%', 1, 0)) AS 'SiteVisitDone'
                    
                    FROM leads WHERE 
                    assigned_to_id IN ($emp_ids)";

    $row = query_call_single_row($conn, $salesDataQuery);


    $salesData = [
        [
            'text' => 'New Lead',
            'salesFigure' => $row['NewLead'],
            'salesPercentage' => "New leads count"
        ],
        [
            'text' => 'Follow Up',
            'salesFigure' => $row['FollowUp'],
            'salesPercentage' => "Follow-up leads"
        ],
        [
            'text' => 'Hot Lead',
            'salesFigure' => $row['HotLead'],
            'salesPercentage' => "Hot leads count"
        ],
         [
            'text' => 'Site Visit Planned',
            'salesFigure' => $row['SiteVisitPlanned'],
            'salesPercentage' => "Site Visit Planned"
        ],
        [
            'text' => 'Site Visit Done',
            'salesFigure' => $row['SiteVisitDone'],
            'salesPercentage' => "Site Visit Done"
        ],
        [
            'text' => 'Dead Lead',
            'salesFigure' => $row['DeadLead'],
            'salesPercentage' => "Dead leads total"
        ],
        [
            'text' => 'Booked Lead',
            'salesFigure' => $row['BookedLead'],
            'salesPercentage' => "Booked leads"
        ],
        [
            'text' => 'Backlog',
            'salesFigure' => $row['Backlog'],
            'salesPercentage' => "Backlog leads"
        ],
        [
            'text' => 'Inactive Lead',
            'salesFigure' => $row['InactiveLead'],
            'salesPercentage' => "Inactive leads"
        ],
    ];


    //---------------------- demo data till final presentation -----------------------------------------------
    // $salesData = [
    //     [
    //         "text" => "Follow Up",
    //         'salesFigure' => isset($row['FollowUp']) ? $row['FollowUp'] : 0,
    //         "salesPercentage" => "70.5%"
    //     ],
    //     [
    //         "text" => "Backlog",
    //         "salesFigure" => isset($row['Backlog']) ? $row['Backlog'] : 0,
    //         "salesPercentage" => "-45%",
    //     ],
    //     [
    //         "text" => "Hot Lead",
    //         'salesFigure' => isset($row['HotLead']) ? $row['HotLead'] : 0,
    //         "salesPercentage" => "30.5%",
    //     ],
    //     [
    //         "text" => "New Lead",
    //         'salesFigure' => isset($row['NewLead']) ? $row['NewLead'] : 0,
    //         "salesPercentage" => "-15%",
    //     ],
    //     [
    //         "text" => "Booked Lead",
    //         'salesFigure' => isset($row['BookedLead']) ? $row['BookedLead'] : 0,
    //         "salesPercentage" => "-15%",
    //     ],
    //     [
    //         "text" => "Inactive Lead",
    //         "salesFigure" => isset($row['InactiveLead']) ? $row['InactiveLead'] : 0,
    //         "salesPercentage" => "-15%",
    //     ],
    // ];

    // Output $LeadsData directly to check its structure
    echo json_encode(apiResponse(200,"Leads Retrieved successfully" ,['salesData' => $salesData, 'cardSalesData' => $cardSalesData])); // Temporary output for debugging

    // Comment out apiResponse temporarily to isolate the issue
    // echo json_encode(apiResponse($LeadsData));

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