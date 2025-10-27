<?php
error_log("GET request for /productivity");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: *");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Get the current year
    $currentYear = date('Y');
    error_log("Year selected for productivity " . $currentYear);
    $monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    // SQL query to get accumulated data from the history table for the full year grouped by month and status
    $query = "SELECT 
            DATE_FORMAT(entry_time, '%Y-%m') AS month,
            status,
            COUNT(*) AS total
        FROM history
        WHERE 
            status IN ('Follow Up', 'Site Visit Planned', 'Site Visit Done', 'Booked', 'Inactive' ) 
        and year(entry_time) = ?
        GROUP BY month,status
        ORDER BY month ASC;
    ";
    error_log("Query for /productivity: " . $query);
    

    // Prepare and execute the query
    $stmt = mysqli_prepare($conn, $query);
    if (!$stmt) {
        error_log("Failed to prepare query for /productivity: " . mysqli_error($conn));
        echo json_encode(apiResponse(500, 'Failed to prepare query.', ['error' => mysqli_error($conn)]));
        mysqli_close($conn);
        exit;
    }
    
    $currentYear = $_GET['year'] ?? date('Y');

    mysqli_stmt_bind_param($stmt, 'i', $currentYear);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);

    if (!$result) {
        error_log("Failed to fetch data from database for /productivity: " . mysqli_error($conn));
        echo json_encode(apiResponse(500, 'Failed to fetch data from database', []));
        mysqli_close($conn);
        exit;
    }

    error_log("Query result for /productivity: " . json_encode($result));
    
    // Initialize data arrays
    $data = [];
    $totalFollowup = 0;
    $totalSiteVisitPlanned = 0;
    $totalSiteVisitDone = 0;
    $totalBooked = 0;

    foreach (range(1, 12) as $monthIndex) {
        $data[$monthNames[$monthIndex - 1]] = [
            'followup' => 0,
            'site_visit_planned' => 0,
            'site_visit_done' => 0,
            'booked' => 0,
        ];
    }

    // Populate data based on query results
    while ($row = mysqli_fetch_assoc($result)) {
        $monthYear = $row['month']; // e.g., "2024-01"
        $monthNumber = (int)date('n', strtotime($monthYear)); // 1 to 12
        $monthShort = $monthNames[$monthNumber - 1];

        if (isset($data[$monthShort])) {
            $count = (int)$row['total'];
            switch ($row['status']) {
                case 'Follow Up':
                    $data[$monthShort]['Follow Up'] += $count;
                    $totalFollowup += $count;
                    break;
                case 'Site Visit Planned':
                    $data[$monthShort]['Site Visit Planned'] += $count;
                    $totalSiteVisitPlanned += $count;
                    break;
                case 'Site Visit Done':
                    $data[$monthShort]['Site Visit Done'] += $count;
                    $totalSiteVisitDone += $count;
                    break;
                case 'Booked':
                    $data[$monthShort]['Booked'] += $count;
                    $totalBooked += $count;
                    break;
            }
        }
    }

    // Format the data into the requested structure
    $formattedData = [];
    foreach ($data as $month => $values) {
        $formattedData[] = [
            "name" => $month,
            "followup" => $values['Follow Up'] ?? 0,
            "site_visit_planned" => $values['Site Visit Planned'] ?? 0,
            "site_visit_done" => $values['Site Visit Done'] ?? 0,
            "booked" => $values['Booked'] ?? 0
        ];
    }

    // Create the data_card array
    $dataCard = [
        "totalFollowup" => $totalFollowup,
        "totalSiteVisitPlanned" => $totalSiteVisitPlanned,
        "totalSiteVisitDone" => $totalSiteVisitDone,
        "totalBooked" => $totalBooked,
        "totalOfAll" => $totalFollowup + $totalSiteVisitPlanned + $totalSiteVisitDone + $totalBooked
    ];

    // Send JSON response
    echo json_encode(apiResponse(200, 'Data fetched successfully', [
        'productivity' => $formattedData,
        'productivity_card' => $dataCard
    ]));
    mysqli_close($conn);
    exit;
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}

