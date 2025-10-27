<?php
include("../db_no_redirect.php");

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit();
}

// Utility for calculating percent delta for stats cards
function getPercentage($current, $previous) {
    if ($previous == 0) return "0%";
    $percent = (($current - $previous) / $previous) * 100;
    $sign = $percent >= 0 ? "+" : "";
    return $sign . round($percent) . "%";
}

try {
    // 1. Total Leads
    $result = $conn->query("SELECT COUNT(*) AS total FROM leads");
    $leadsTotal = $result->fetch_assoc()['total'] ?? 0;

    // 2. Total Flats
    $result = $conn->query("SELECT COUNT(*) AS total FROM flat");
    $flatsTotal = $result->fetch_assoc()['total'] ?? 0;

    // 3. Total Properties
    $result = $conn->query("SELECT COUNT(*) AS total FROM property");
    $propertyTotal = $result->fetch_assoc()['total'] ?? 0;

    // 4. Booked Customers (booking_status = 'Completed')
    $result = $conn->query("SELECT COUNT(*) AS total FROM customer WHERE booking_status = 'Completed'");
    $bookedTotal = $result->fetch_assoc()['total'] ?? 0;

    // 5. Total Revenue
    $result = $conn->query("SELECT IFNULL(SUM(amount),0) AS total FROM transactions");
    $revenueTotal = $result->fetch_assoc()['total'] ?? 0.0;

    // 6. Weekly stats for each card (last 7 days)
    $weeklyStats = [
        'Total Leads' => [],
        'Total Flats' => [],
        'Total Properties' => [],
        'Bookings' => [],
        'Total Revenue' => []
    ];
    for ($i = 6; $i >= 0; $i--) {
        $date = date('Y-m-d', strtotime("-$i days"));
        // Leads
        $res = $conn->query("SELECT COUNT(*) AS day_total FROM leads WHERE DATE(lead_entry_time) = '$date'");
        $weeklyStats['Total Leads'][] = (int)($res->fetch_assoc()['day_total']);
        // Flats
        $res = $conn->query("SELECT COUNT(*) AS day_total FROM flat WHERE DATE(entry_time) = '$date'");
        $weeklyStats['Total Flats'][] = (int)($res->fetch_assoc()['day_total']);
        // Properties
        $res = $conn->query("SELECT COUNT(*) AS day_total FROM property WHERE DATE(entry_time) = '$date'");
        $weeklyStats['Total Properties'][] = (int)($res->fetch_assoc()['day_total']);
        // Bookings (customers with booking_status = 'Completed')
        $res = $conn->query("SELECT COUNT(*) AS day_total FROM customer WHERE booking_status = 'Completed' AND DATE(booking_date) = '$date'");
        $weeklyStats['Bookings'][] = (int)($res->fetch_assoc()['day_total']);
        // Revenue
        $res = $conn->query("SELECT IFNULL(SUM(amount),0) AS day_total FROM transactions WHERE DATE(receipt_date) = '$date'");
        $weeklyStats['Total Revenue'][] = (float)($res->fetch_assoc()['day_total']);
    }

    // 7. Compose salesData array for cards
    $salesData = [
        [
            "text" => "Total Leads",
            "salesEarning" => $leadsTotal,
            "salesPercentage" => getPercentage($weeklyStats['Total Leads'][6], $weeklyStats['Total Leads'][5]),
            "alt" => "LocationCityIcon"
        ],
         [
            "text" => "Total Properties",
            "salesEarning" => $propertyTotal,
            "salesPercentage" => getPercentage($weeklyStats['Total Properties'][6], $weeklyStats['Total Properties'][5]),
            "alt" => "ApartmentIcon"
        ],
        [
            "text" => "Total Flats",
            "salesEarning" => $flatsTotal,
            "salesPercentage" => getPercentage($weeklyStats['Total Flats'][6], $weeklyStats['Total Flats'][5]),
            "alt" => "HomeIcon"
        ],
       
        [
            "text" => "Bookings",
            "salesEarning" => $bookedTotal,
            "salesPercentage" => getPercentage($weeklyStats['Bookings'][6], $weeklyStats['Bookings'][5]),
            "alt" => "CottageIcon"
        ],
        [
            "text" => "Total Revenue",
            "salesEarning" => $revenueTotal,
            "salesPercentage" => getPercentage($weeklyStats['Total Revenue'][6], $weeklyStats['Total Revenue'][5]),
            "alt" => "CurrencyRupeeIcon"
        ]
    ];

    $cardSalesData = [
        "Total Leads" => $weeklyStats['Total Leads'],
         "Total Properties" => $weeklyStats['Total Properties'],
        "Total Flats" => $weeklyStats['Total Flats'],
       
        "Bookings" => $weeklyStats['Bookings'],
        "Total Revenue" => $weeklyStats['Total Revenue']
    ];

    $response = [
        "status" => true,
        "message" => "Analytics data fetched successfully",
        "data" => [
            "salesData" => $salesData,
            "cardSalesData" => $cardSalesData
        ]
    ];
    http_response_code(200);

} catch (Exception $e) {
    http_response_code(500);
    $response = [
        "status" => false,
        "message" => "Error: " . $e->getMessage(),
        "data" => null
    ];
}

echo json_encode($response);
$conn->close();
?>
