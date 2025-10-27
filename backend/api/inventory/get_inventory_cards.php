<?php
// CORS headers for all requests
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

// Handle preflight OPTIONS request for CORS and exit early
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");

// Standardized API response builder
function apiResponse($status, $message, $data = [], $success = true) {
    return [
        'status' => $status,
        'message' => $message,
        'success' => $success,
        'data' => $data
    ];
}

// Safe percent change calculator
function percentChange($current, $last) {
    if ($last == 0) {
        return $current > 0 ? 100 : 0;
    }
    return round((($current - $last) / $last) * 100, 2);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    // 1. Total Properties (use entry_time instead of created_at)
    $totalProperties = 0;
    $lastTotalProperties = 0;
    $query = "SELECT COUNT(*) AS cnt FROM property WHERE YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $totalProperties = (int)$row['cnt'];

    $query = "SELECT COUNT(*) AS cnt FROM property WHERE YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)-1";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $lastTotalProperties = (int)$row['cnt'];

    // 2. Total Flats
    $totalFlats = 0;
    $lastTotalFlats = 0;
    $query = "SELECT COUNT(*) AS cnt FROM flat WHERE YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $totalFlats = (int)$row['cnt'];

    $query = "SELECT COUNT(*) AS cnt FROM flat WHERE YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)-1";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $lastTotalFlats = (int)$row['cnt'];

    // 3. Total Available Flats
    $totalAvailableFlats = 0;
    $lastTotalAvailableFlats = 0;
    $query = "SELECT COUNT(*) AS cnt FROM flat WHERE status='Available' AND YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $totalAvailableFlats = (int)$row['cnt'];

    $query = "SELECT COUNT(*) AS cnt FROM flat WHERE status='Available' AND YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)-1";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $lastTotalAvailableFlats = (int)$row['cnt'];

    // 4. Total Booked Flats
    $totalBookedFlats = 0;
    $lastTotalBookedFlats = 0;
    $query = "SELECT COUNT(*) AS cnt FROM flat WHERE status='Booked' AND YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $totalBookedFlats = (int)$row['cnt'];

    $query = "SELECT COUNT(*) AS cnt FROM flat WHERE status='Booked' AND YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)-1";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $lastTotalBookedFlats = (int)$row['cnt'];

    // 5. Total Blocked Flats
    $totalBlockedFlats = 0;
    $lastTotalBlockedFlats = 0;
    $query = "SELECT COUNT(*) AS cnt FROM flat WHERE status='Blocked' AND YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $totalBlockedFlats = (int)$row['cnt'];

    $query = "SELECT COUNT(*) AS cnt FROM flat WHERE status='Blocked' AND YEARWEEK(entry_time, 1) = YEARWEEK(CURDATE(), 1)-1";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $lastTotalBlockedFlats = (int)$row['cnt'];

    // 6. Total Revenue
    $totalRevenue = 0;
    $lastTotalRevenue = 0;
    $query = "SELECT COALESCE(SUM(amount), 0) AS amt FROM transactions WHERE YEARWEEK(receipt_date, 1) = YEARWEEK(CURDATE(), 1)";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $totalRevenue = (float)$row['amt'];

    $query = "SELECT COALESCE(SUM(amount), 0) AS amt FROM transactions WHERE YEARWEEK(receipt_date, 1) = YEARWEEK(CURDATE(), 1)-1";
    $result = mysqli_query($conn, $query);
    if ($row = mysqli_fetch_assoc($result)) $lastTotalRevenue = (float)$row['amt'];

    $salesData = [
        [
            'text' => 'Total Properties',
            'salesFigure' => $totalProperties,
            'lastWeekFigure' => $lastTotalProperties,
            'salesPercentage' => percentChange($totalProperties, $lastTotalProperties)
        ],
        [
            'text' => 'Total Flats',
            'salesFigure' => $totalFlats,
            'lastWeekFigure' => $lastTotalFlats,
            'salesPercentage' => percentChange($totalFlats, $lastTotalFlats)
        ],
        // [
        //     'text' => 'Total Available Flats',
        //     'salesFigure' => $totalAvailableFlats,
        //     'lastWeekFigure' => $lastTotalAvailableFlats,
        //     'salesPercentage' => percentChange($totalAvailableFlats, $lastTotalAvailableFlats)
        // ],
        [
            'text' => 'Total Booked Flats',
            'salesFigure' => $totalBookedFlats,
            'lastWeekFigure' => $lastTotalBookedFlats,
            'salesPercentage' => percentChange($totalBookedFlats, $lastTotalBookedFlats)
        ],
        [
            'text' => 'Total Blocked Flats',
            'salesFigure' => $totalBlockedFlats,
            'lastWeekFigure' => $lastTotalBlockedFlats,
            'salesPercentage' => percentChange($totalBlockedFlats, $lastTotalBlockedFlats)
        ],
        [
            'text' => 'Total Revenue',
            'salesFigure' => $totalRevenue,
            'lastWeekFigure' => $lastTotalRevenue,
            'salesPercentage' => percentChange($totalRevenue, $lastTotalRevenue)
        ],
    ];

    echo json_encode(apiResponse(200, 'Success', ["salesData" => $salesData]));
    mysqli_close($conn);

} else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, 'Method Not Allowed'));
    exit;
}
?>
