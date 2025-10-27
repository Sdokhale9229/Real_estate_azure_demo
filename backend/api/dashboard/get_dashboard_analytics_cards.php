<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    // Property Overview Cards
    $query_cards = "SELECT 
        COUNT(*) AS TotalUnits, 
        COALESCE(SUM(CASE WHEN LOWER(status) = 'sold' THEN 1 ELSE 0 END), 0) AS SoldUnits, 
        COALESCE(SUM(CASE WHEN LOWER(status) = 'booked' THEN 1 ELSE 0 END), 0) AS BookedUnits, 
        COALESCE(SUM(CASE WHEN LOWER(status) = 'rent' THEN 1 ELSE 0 END), 0) AS RentUnits
    FROM 
        flat;";

    $result_cards = query_call_single_row($conn, $query_cards);

    // Total Revenue and Amount Received from payment_receipts
    $query_revenue = "SELECT COALESCE(SUM(amount),0) AS TotalRevenue 
                      FROM payment_receipts 
                      WHERE LOWER(receipt_type) = 'payment';";
    $result_revenue = query_call_single_row($conn, $query_revenue);
    $totalRevenue = $result_revenue['TotalRevenue'] ?? 0;

    // Calculate Property Booked amount from flat_cost joined with booked flats
    $queryBookedAmount = "
        SELECT COALESCE(SUM(CAST(fc.amount AS DECIMAL(15,2))), 0) AS totalBookedAmount
        FROM flat_cost fc
        JOIN flat f ON fc.flat_id = CAST(f.id AS CHAR)
        WHERE LOWER(f.status) = 'booked';
    ";
    $resultBookedAmount = query_call_single_row($conn, $queryBookedAmount);
    $totalBookedAmount = $resultBookedAmount['totalBookedAmount'] ?? 0;

    $PropertyOverwiewCards = [
        [
            'text' => "No. of Property Units",
            'salesEarning' => $result_cards['TotalUnits'],
            'salesPercentage' => "0%",
            'alt' => "LocationCityIcon",
        ],
        [
            'text' => "Property Units Booked",
            'salesEarning' => $result_cards['BookedUnits'],
            'salesPercentage' => "0%",
            'alt' => "CottageIcon",
        ],
        [
            'text' => "Total Revenue",
            'salesEarning' => $totalRevenue,
            'salesPercentage' => "0%",
            'alt' => "CurrencyRupeeIcon",
        ]
    ];

    // Weekly property stats
    $query_weekly_property = "SELECT 
        DATE(updated_at) AS date,
        COUNT(*) AS TotalUnits,
        SUM(CASE WHEN LOWER(status) = 'sold' THEN 1 ELSE 0 END) AS PropertiesSold,
        SUM(CASE WHEN LOWER(status) = 'rent' THEN 1 ELSE 0 END) AS PropertiesOnRent,
        SUM(CASE WHEN LOWER(status) = 'booked' THEN 1 ELSE 0 END) AS PropertiesBooked
    FROM flat
    WHERE updated_at >= CURDATE() - INTERVAL 7 DAY
    GROUP BY DATE(updated_at)
    ORDER BY DATE(updated_at);";

    $result_weekly_property = query_call_all_rows($conn, $query_weekly_property);

    // Weekly revenue from payment_receipts
    $query_weekly_revenue = "SELECT 
        DATE(created_at) AS date,
        SUM(amount) AS TotalRevenue
    FROM payment_receipts
    WHERE created_at >= CURDATE() - INTERVAL 7 DAY
    AND LOWER(receipt_type) = 'payment'
    GROUP BY DATE(created_at)
    ORDER BY DATE(created_at);";

    $result_weekly_revenue = query_call_all_rows($conn, $query_weekly_revenue);

    $PropertyWeeklydetails = [
        "No. of Property Units" => [],
        "Property Units Sold" => [],
        "Property Units on rent" => [],
        "Property Units Booked" => [],
        "Total Revenue" => []
    ];

    $revenueByDate = [];
    foreach ($result_weekly_revenue as $rev) {
        $revenueByDate[$rev['date']] = (float)$rev['TotalRevenue'];
    }

    foreach ($result_weekly_property as $row) {
        $date = $row['date'];
        $PropertyWeeklydetails["No. of Property Units"][] = (int)$row['TotalUnits'];
        $PropertyWeeklydetails["Property Units Sold"][] = (int)$row['PropertiesSold'];
        $PropertyWeeklydetails["Property Units on rent"][] = (int)$row['PropertiesOnRent'];
        $PropertyWeeklydetails["Property Units Booked"][] = (int)$row['PropertiesBooked'];
        $PropertyWeeklydetails["Total Revenue"][] = $revenueByDate[$date] ?? 0;
    }

    $missing_days = 7 - count($PropertyWeeklydetails["No. of Property Units"]);
    if ($missing_days > 0) {
        foreach ($PropertyWeeklydetails as &$cat) {
            $cat = array_merge(array_fill(0, $missing_days, 0), $cat);
        }
    }

    // Monthly stats for Sold, Rent, Booked
    $query_monthly_property_count = "
        SELECT 
            MONTH(updated_at) AS month, 
            status, 
            COUNT(*) AS PropertiesCount
        FROM flat
        WHERE updated_at >= DATE_FORMAT(CURDATE() - INTERVAL 12 MONTH, '%Y-%m-01')
        AND MONTH(updated_at) <= MONTH(CURDATE())
        AND LOWER(status) IN ('sold', 'rent', 'booked')
        GROUP BY MONTH(updated_at), status
        ORDER BY MONTH(updated_at), status;";

    $result_monthly_property_count = query_call_all_rows($conn, $query_monthly_property_count);

    $monthlySoldData = array_fill_keys(range(1, 12), 0);
    $monthlyRentData = array_fill_keys(range(1, 12), 0);
    $monthlyBookedData = array_fill_keys(range(1, 12), 0);

    foreach ($result_monthly_property_count as $row) {
        $month = (int)$row['month'];
        switch (strtolower($row['status'])) {
            case 'sold': $monthlySoldData[$month] = (int)$row['PropertiesCount']; break;
            case 'rent': $monthlyRentData[$month] = (int)$row['PropertiesCount']; break;
            case 'booked': $monthlyBookedData[$month] = (int)$row['PropertiesCount']; break;
        }
    }

    $monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    $currentMonth = (int)date('m');
    $soldData = ["labels" => [], "datasets" => [["label" => "Sold", "data" => []]]];
    $rentData = ["labels" => [], "datasets" => [["label" => "Rent", "data" => []]]];
    $bookedData = ["labels" => [], "datasets" => [["label" => "Booked", "data" => []]]];

    for ($m = 1; $m <= $currentMonth; $m++) {
        $soldData["labels"][] = $monthNames[$m-1];
        $soldData["datasets"][0]["data"][] = $monthlySoldData[$m];
        $rentData["labels"][] = $monthNames[$m-1];
        $rentData["datasets"][0]["data"][] = $monthlyRentData[$m];
        $bookedData["labels"][] = $monthNames[$m-1];
        $bookedData["datasets"][0]["data"][] = $monthlyBookedData[$m];
    }

    // Sales Summary
    $querySoldAmount = "SELECT SUM(amount) AS totalSoldAmount FROM flat WHERE LOWER(status) = 'sold';";
    $queryRentAmount = "SELECT SUM(amount) AS totalRentAmount FROM flat WHERE LOWER(status) = 'rent';";
    // Use flat_cost based query for Booked amount (already defined above)
    $queryReceivedAmount = "SELECT COALESCE(SUM(amount), 0) AS totalReceivedAmount FROM payment_receipts WHERE LOWER(receipt_type) = 'payment';";
    $queryExpenseAmount = "SELECT SUM(total_amount) AS totalExpenseAmount FROM purchase_record WHERE LOWER(status) = 'expense';";

    $resultSoldAmount = query_call_single_row($conn, $querySoldAmount);
    $resultRentAmount = query_call_single_row($conn, $queryRentAmount);
    // bookedAmount from flat_cost is already retrieved so no need to re-fetch below
    $resultReceivedAmount = query_call_single_row($conn, $queryReceivedAmount);
    $resultExpenseAmount = query_call_single_row($conn, $queryExpenseAmount);

    $totalSoldAmount = $resultSoldAmount['totalSoldAmount'] ?? 0;
    $totalRentAmount = $resultRentAmount['totalRentAmount'] ?? 0;
    // $totalBookedAmount set above
    $totalReceivedAmount = $resultReceivedAmount['totalReceivedAmount'] ?? 0;
    $totalExpenseAmount = $resultExpenseAmount['totalExpenseAmount'] ?? 0;

    function formatAmount($amount) {
        return number_format((float)$amount, 2, '.', ',');
    }

    $SaleSummary = [
        // ["text" => "Property Sold", "salesFigure" => formatAmount($totalSoldAmount)],
        ["text" => "Property Booked", "salesFigure" => formatAmount($totalBookedAmount)],
        // ["text" => "Property Rented", "salesFigure" => formatAmount($totalRentAmount)],
        ["text" => "Amount Received", "salesFigure" => formatAmount($totalReceivedAmount)],
        ["text" => "Expenses", "salesFigure" => formatAmount($totalExpenseAmount)]
    ];

    // Top 5 cities
    $queryTopCities = "SELECT p.city, COUNT(f.property_id) AS salesCount
                        FROM flat f
                        JOIN property p ON f.property_id = p.id
                        WHERE LOWER(f.status) IN ('sold','rent','booked')
                        GROUP BY p.city
                        ORDER BY salesCount DESC LIMIT 5;";
    $resultTopCities = query_call_all_rows($conn, $queryTopCities);
    $salesData = [];
    $defaultCities = ["Thane","Vashi","Borivali","Andheri","Dadar","Colaba"];
    if (!empty($resultTopCities)) {
        foreach ($resultTopCities as $row) {
            $city = $row['city'];
            $coords = getCoordinates($city);
            $salesData[] = ["city" => $city, "coordinates" => $coords, "sales" => (float)$row['salesCount']];
        }
    } else {
        foreach ($defaultCities as $city) {
            $coords = getCoordinates($city);
            $salesData[] = ["city" => $city, "coordinates" => $coords, "sales" => 0];
        }
    }

    // Transactions from payment_receipts with customer name mapping and invoice as purchaseId
    $query = "
        SELECT 
            receipt_id,
            transaction_id,
            customer_id,
            receipt_number,
            receipt_type,
            amount,
            receipt_date,
            issued_by,
            remarks,
            receipt_file_url,
            created_at
        FROM payment_receipts
        ORDER BY created_at DESC;
    ";
    $result = query_call_all_rows($conn, $query);

    $customer_map = [];
    $cust_query = "SELECT customer_id, name FROM customer";
    $customers = query_call_all_rows($conn, $cust_query);
    foreach ($customers as $cust) {
        $customer_map[$cust['customer_id']] = $cust['name'];
    }

    $transactions = [];
    foreach ($result as $row) {
        $purchaseDate = $row['receipt_date'] ? date("d M, Y", strtotime($row['receipt_date'])) : "";
        $totalAmount = $row['amount'];
        if ($row['amount'] >= 100000) {
            $totalAmount = round($row['amount'] / 100000, 1) . " Lacs";
        }
        $transactions[] = [
            "purchaseId" => "#" . ($row['receipt_number'] ?? $row['receipt_id']),
            "CustomerName" => $customer_map[$row['customer_id']] ?? $row['customer_id'],
            "invoice" => $row['receipt_number'] ?? '',
            "purchaseDate" => $purchaseDate,
            "totalAmount" => $totalAmount,
            "payMode" => $row['receipt_type'],
            "status" => $row['receipt_type']
        ];
    }

    $response = apiResponse(200, 'Property overview retrieved successfully', [
        'PropertyOverwiewCards' => $PropertyOverwiewCards,
        'PropertyWeeklydetails' => $PropertyWeeklydetails,
        'soldData' => $soldData,
        'rentData' => $rentData,
        'bookedData' => $bookedData,
        'SaleSummary' => $SaleSummary,
        'salesData' => $salesData,
        'transactions' => $transactions
    ], true);

    echo json_encode($response);

} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}
