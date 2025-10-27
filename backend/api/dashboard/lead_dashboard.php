<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

include("../db_no_redirect.php");

// Standard API response format
function apiResponse($status, $message, $data = [], $success = true) {
    return [
        'status' => $status,
        'message' => $message,
        'success' => $success,
        'data' => $data
    ];
}

// Calculate percent change safely
function percentChange($current, $last) {
    if ($last == 0) return $current > 0 ? 100 : 0;
    return round((($current - $last) / $last) * 100, 2);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    $conn or die(json_encode(apiResponse(500, 'Database connection failed')));

    // Total leads
    $totalLeads = 0;
    $res = mysqli_query($conn, "SELECT COUNT(*) AS cnt FROM leads");
    if ($row = mysqli_fetch_assoc($res)) $totalLeads = (int)$row['cnt'];

    // Leads added this week and last week
    $res = mysqli_query($conn, "SELECT COUNT(*) AS cnt FROM leads WHERE YEARWEEK(lead_entry_time,1) = YEARWEEK(CURDATE(),1)");
    $thisWeek = ($row = mysqli_fetch_assoc($res)) ? (int)$row['cnt'] : 0;

    $res = mysqli_query($conn, "SELECT COUNT(*) AS cnt FROM leads WHERE YEARWEEK(lead_entry_time,1) = YEARWEEK(CURDATE(),1) - 1");
    $lastWeek = ($row = mysqli_fetch_assoc($res)) ? (int)$row['cnt'] : 0;

    $weeklyPercentChange = percentChange($thisWeek, $lastWeek);

    // Lead counts by status
    $statusCounts = [];
    $res = mysqli_query($conn, "SELECT status, COUNT(*) AS cnt FROM leads GROUP BY status");
    while ($row = mysqli_fetch_assoc($res)) {
        $statusCounts[$row['status'] ?: 'Unknown'] = (int)$row['cnt'];
    }

    // Lead counts by source
    $sourceCounts = [];
    $res = mysqli_query($conn, "SELECT source, COUNT(*) AS cnt FROM leads GROUP BY source");
    while ($row = mysqli_fetch_assoc($res)) {
        $sourceCounts[$row['source'] ?: 'Unknown'] = (int)$row['cnt'];
    }

    // Top 10 cities by lead count
    $cityCounts = [];
    $res = mysqli_query($conn, "SELECT city, COUNT(*) AS cnt FROM leads GROUP BY city ORDER BY cnt DESC LIMIT 10");
    while ($row = mysqli_fetch_assoc($res)) {
        $cityCounts[] = ['city' => $row['city'] ?: 'Unknown', 'count' => (int)$row['cnt']];
    }

    // Recent 20 leads with basic info
    $recentLeads = [];
    $res = mysqli_query($conn, "SELECT id, lead_id, name, contact, email, status, city, source, lead_entry_time FROM leads ORDER BY lead_entry_time DESC LIMIT 20");
    while ($row = mysqli_fetch_assoc($res)) {
        $recentLeads[] = $row;
    }

    $data = [
        'totalLeads' => $totalLeads,
        'thisWeekLeads' => $thisWeek,
        'lastWeekLeads' => $lastWeek,
        'weeklyPercentChange' => $weeklyPercentChange,
        'statusCounts' => $statusCounts,
        'sourceCounts' => $sourceCounts,
        'cityCounts' => $cityCounts,
        'recentLeads' => $recentLeads,
    ];

    echo json_encode(apiResponse(200, 'Leads dashboard data fetched successfully', $data));
    mysqli_close($conn);
    exit;
}

http_response_code(405);
echo json_encode(apiResponse(405, 'Method Not Allowed'));
exit;
?>
