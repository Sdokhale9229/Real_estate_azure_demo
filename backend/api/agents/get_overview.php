<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    // ----------Agent Overview Cards -------------------------------
    $query_cards = "SELECT 
                COALESCE(SUM(CASE WHEN DATE(entry_time) = CURDATE() THEN amount END), 0) AS today,
                COALESCE(SUM(CASE WHEN WEEKOFYEAR(entry_time) = WEEKOFYEAR(CURDATE()) THEN amount END), 0) AS week,
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = MONTH(CURDATE()) THEN amount END), 0) AS month,
                COALESCE(SUM(CASE WHEN YEAR(entry_time) = YEAR(CURDATE()) THEN amount END), 0) AS year
            FROM customer;
";

    $result_cards = query_call_single_row($conn, $query_cards);
    $AgentOverwiewCards = [
        [
            'text' => "Today's Sales",
            'salesEarning' => $result_cards['today'],
            'alt' => "BagIcon",
        ],
        [
            'text' => "This Week Sales",
            'salesEarning' => $result_cards['week'],
            'alt' => "GrowthIcon",
        ],
        [
            'text' => "This Month Sales",
            'salesEarning' => $result_cards['month'],
            'alt' => "CommunicationIcon",
        ],
        [
            'text' => "This Year Sales",
            'salesEarning' => $result_cards['year'],
            'alt' => "GrossProfitIcon",
        ],
    ];
    
    // demo data
    // $AgentOverwiewCards = [
    //     [
    //         'text' => "Today's Sales",
    //         'salesEarning' => 1500.50,
    //         'alt' => "BagIcon",
    //     ],
    //     [
    //         'text' => "This Week Sales",
    //         'salesEarning' => 10500.75,
    //         'alt' => "GrowthIcon",
    //     ],
    //     [
    //         'text' => "This Month Sales",
    //         'salesEarning' => 45000,
    //         'alt' => "CommunicationIcon",
    //     ],
    //     [
    //         'text' => "This Year Sales",
    //         'salesEarning' => 540000,
    //         'alt' => "GrossProfitIcon",
    //     ],
    // ];


    // ----------Leads from Source -------------------------------
    $query_leads_from_source_this_month = "SELECT
    COUNT(CASE WHEN get_source_type(source) COLLATE utf8mb4_unicode_ci = 'Referral' THEN 1 END) AS Referral,
    COUNT(CASE WHEN get_source_type(source) COLLATE utf8mb4_unicode_ci = 'Advertisement' THEN 1 END) AS Advertisement,
    COUNT(CASE WHEN get_source_type(source) COLLATE utf8mb4_unicode_ci = 'Direct' THEN 1 END) AS Direct,
    COUNT(CASE WHEN get_source_type(source) COLLATE utf8mb4_unicode_ci = 'Other' THEN 1 END) AS Other
FROM leads
WHERE MONTH(lead_entry_time) = MONTH(CURDATE());
                ";

    $query_leads_from_source_this_year = "SELECT
    SUM(CASE WHEN get_source_type(source) COLLATE utf8mb4_unicode_ci = 'Referral' THEN 1 ELSE 0 END) AS Referral,
    SUM(CASE WHEN get_source_type(source) COLLATE utf8mb4_unicode_ci = 'Advertisement' THEN 1 ELSE 0 END) AS Advertisement,
    SUM(CASE WHEN get_source_type(source) COLLATE utf8mb4_unicode_ci = 'Direct' THEN 1 ELSE 0 END) AS Direct,
    SUM(CASE WHEN get_source_type(source) COLLATE utf8mb4_unicode_ci = 'Other' THEN 1 ELSE 0 END) AS Other
FROM leads
WHERE YEAR(lead_entry_time) = YEAR(CURDATE());
;
                ";

    $result_this_month = query_call_single_row($conn, $query_leads_from_source_this_month);
    $result_this_year = query_call_single_row($conn, $query_leads_from_source_this_year);
    $monthlyData = [
        'referral' => $result_this_month['Referral'] ?? 0,
        'advertisement' => $result_this_month['Advertisement'] ?? 0,
        'direct' => $result_this_month['Direct'] ?? 0,
        'other' => $result_this_month['Other'] ?? 0,
        'chartData' => [
            $result_this_month['Referral'] ?? 0,
            $result_this_month['Advertisement'] ?? 0,
            $result_this_month['Direct'] ?? 0,
            $result_this_month['Other'] ?? 0
        ],
    ];

    $yearlyData = [
        'referral' => $result_this_year['Referral'] ?? 0,
        'advertisement' => $result_this_year['Advertisement'] ?? 0,
        'direct' => $result_this_year['Direct'] ?? 0,
        'other' => $result_this_year['Other'] ?? 0,
        'chartData' => [
            $result_this_year['Referral'] ?? 0,
            $result_this_year['Advertisement'] ?? 0,
            $result_this_year['Direct'] ?? 0,
            $result_this_year['Other'] ?? 0
        ],
    ];

    //----------- Total Revenue generated -------------------------- 
    $rent_query = "SELECT 
                SUM(flat.amount) AS rented_amount
                FROM 
                customer 
                INNER JOIN flat
                ON customer.property_id = flat.property_id AND customer.flat = flat.flat_no
                WHERE 
                flat.status = 'Rent'";
    $rent_revenue = query_call_single_row($conn, $rent_query);
    $rented_amount = $rent_revenue["rented_amount"];
    $rent_goal = query_call_single_row($conn, "select SUM(flat.amount) as rent_goal from flat WHERE status = 'Rent';")["rent_goal"];

    $sold_query = "SELECT 
                SUM(customer.amount) AS sold_amount
                FROM 
                customer 
                INNER JOIN flat
                ON customer.property_id = flat.property_id AND customer.flat = flat.flat_no
                WHERE 
                flat.status = 'Sold'";
    $sold_revenue = query_call_single_row($conn, $sold_query);
    $sold_amount = $sold_revenue["sold_amount"];
    $sold_goal = query_call_single_row($conn, "select SUM(flat.amount) as rent_goal from flat WHERE status = 'Available';")["rent_goal"];

    $broker_query = "SELECT 
                SUM(customer.amount) AS broker_deal
                FROM 
                customer
                WHERE 
                broker_id IS NOT NULL";
    $broker_revenue = query_call_single_row($conn, $broker_query);
    $broker_deal = $broker_revenue["broker_deal"];
    $broker_goal = 200000000;

    $market_query = "SELECT 
                SUM(customer.amount) AS market
                FROM 
                customer 
                INNER JOIN leads
                ON customer.lead_id = leads.lead_id
                WHERE 
                leads.source != 'Direct'";

    $market_query_result = query_call_single_row($conn, $market_query);
    $market = $market_query_result["market"];
    $market_goal = 200000000;

    $RevenueData = [
        'totalRevenue' => $rented_amount + $sold_amount + $broker_deal + $market,
        'gained' => $rented_amount + $sold_amount + $broker_deal + $market,
        'sources' => [
            ['name' => "Rent", 'amount' => $rented_amount, 'color' => "#6E76E5", 'progress' => min(100, floatval($rent_goal) ? floatval($rented_amount) * 100 / floatval($rent_goal) : 0)],
            ['name' => "Sales", 'amount' => $sold_amount, 'color' => "#37C61F", 'progress' => min(100, floatval($sold_goal) ? floatval($sold_amount) * 100 / floatval($sold_goal) : 0)],
            ['name' => "Broker Deal", 'amount' => $broker_deal, 'color' => "#F0DB1C", 'progress' => min(100, floatval($broker_goal) ? floatval($broker_deal) * 100 / floatval($broker_goal) : 0)],
            ['name' => "Market", 'amount' => $market, 'color' => "#29D3D3", 'progress' => min(100, floatval($market_goal) ? floatval($market) * 100 / floatval($market_goal) : 0)],
        ],
    ];
    
    
    
    // demo data
    // $RevenueData = [
    //         "totalRevenue" => 750000,
    //         "gained" => 500000,
    //         "sources" => [
    //             [
    //                 "name" => "Consulting",
    //                 "amount" => "200000.00",
    //                 "color" => "#FF5733",
    //                 "progress" => 27
    //             ],
    //             [
    //                 "name" => "Sales",
    //                 "amount" => "300000.00",
    //                 "color" => "#33FF57",
    //                 "progress" => 40
    //             ],
    //             [
    //                 "name" => "Affiliate",
    //                 "amount" => "150000.00",
    //                 "color" => "#3357FF",
    //                 "progress" => 20
    //             ],
    //             [
    //                 "name" => "Subscriptions",
    //                 "amount" => "100000.00",
    //                 "color" => "#FF33A8",
    //                 "progress" => 13
    //             ]
    //         ]
    //     ];


    // Recent Agent Status => Active Agents per month ------------------
    $total_leads_query = "SELECT 
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 1 THEN 1 END) as 'Jan',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 2 THEN 1 END) as 'Feb',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 3 THEN 1 END) as 'Mar',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 4 THEN 1 END) as 'Apr',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 5 THEN 1 END) as 'May',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 6 THEN 1 END) as 'Jun',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 7 THEN 1 END) as 'Jul',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 8 THEN 1 END) as 'Aug',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 9 THEN 1 END) as 'Sep',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 10 THEN 1 END) as 'Oct',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 11 THEN 1 END) as 'Nov',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 12 THEN 1 END) as 'Dec'
                FROM leads;";

    $planned_leads_query = "SELECT 
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 1 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Jan',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 2 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Feb',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 3 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Mar',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 4 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Apr',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 5 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'May',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 6 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Jun',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 7 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Jul',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 8 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Aug',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 9 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Sep',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 10 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Oct',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 11 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Nov',
                    COUNT(CASE WHEN MONTH(lead_entry_time) = 12 AND leads.status = 'Site Visit Planned' THEN 1 END) as 'Dec'
                FROM leads;";

    $total_leads = query_call_single_row($conn, $total_leads_query);
    $planned_leads = query_call_single_row($conn, $planned_leads_query);

    $labels = array_keys($total_leads);
    $total_leads_data = array_values($total_leads);
    $planned_leads_data = array_values($planned_leads);

    $activeAgentsData = [
        'labels' => $labels,
    'datasets' => [
        [
            'label' => "Leads this year",
            'data' => $total_leads_data,
            'fill' => true,
            'backgroundColor' => "rgba(136, 132, 216, 0.2)", // Light purple (semi-transparent)
            'borderColor' => "#8884d8", // Purple
            'pointBackgroundColor' => "#8884d8", // Purple
            'tension' => 0.4,
            'pointRadius' => 4,
            'pointBorderWidth' => 2,
        ],
        [
            'label' => "Lead with site visit planned this year",
            'data' => $planned_leads_data,
            'fill' => true,
            'backgroundColor' => "rgba(255, 99, 132, 0.2)", // Light red (semi-transparent)
            'borderColor' => "#ff6384", // Red
            'pointBackgroundColor' => "#ff6384", // Red
            'tension' => 0.4,
            'pointRadius' => 4,
            'pointBorderWidth' => 2,
        ]
    ]
    
    ];


    // demo data
    // $activeAgentsData = [
    //         "labels" => [
    //             "Jan",
    //             "Feb",
    //             "Mar",
    //             "Apr",
    //             "May",
    //             "Jun",
    //             "Jul",
    //             "Aug",
    //             "Sep",
    //             "Oct",
    //             "Nov",
    //             "Dec"
    //         ],
    //         "datasets" => [
    //             [
    //                 "label" => "Leads this year",
    //                 "data" => [
    //                     4000,
    //                     3500,
    //                     4200,
    //                     3900,
    //                     4500,
    //                     5000,
    //                     4800,
    //                     5300,
    //                     4700,
    //                     4900,
    //                     5100,
    //                     6000
    //                 ],
    //                 "fill" => true,
    //                 "backgroundColor" => "rgba(75, 192, 192, 0.2)",
    //                 "borderColor" => "#4BC0C0",
    //                 "pointBackgroundColor" => "#4BC0C0",
    //                 "tension" => 0.4,
    //                 "pointRadius" => 4,
    //                 "pointBorderWidth" => 2
    //             ],
    //             [
    //                 "label" => "Lead with site visit planned this year",
    //                 "data" => [
    //                     800,
    //                     750,
    //                     820,
    //                     790,
    //                     850,
    //                     900,
    //                     880,
    //                     930,
    //                     870,
    //                     890,
    //                     910,
    //                     1000
    //                 ],
    //                 "fill" => true,
    //                 "backgroundColor" => "rgba(255, 159, 64, 0.2)",
    //                 "borderColor" => "#FF9F40",
    //                 "pointBackgroundColor" => "#FF9F40",
    //                 "tension" => 0.4,
    //                 "pointRadius" => 4,
    //                 "pointBorderWidth" => 2
    //             ]
    //         ]
    //     ];



    // ---------- Goals - keep it constant till client asks ------------
    $goalsData = [
            "achievedPercent" => 85,
            "thisMonth" => 15000,
            "lastMonth" => 14000,
            "goal" => 120000
        ];


    // --------- Collection of Rent ---------------------------------------
    $rentCollectionData =  [
            "totalRent" => 750000,
            "collected" => 500000
        ];

    //---------- Sessions By State -----------------------------------------
    $sessionsByState = [
            "Delhi" => [
                "coordinates" => [
                    28.7041,
                    77.1025
                ],
                "visitors" => 250
            ],
            "Bengaluru" => [
                "coordinates" => [
                    12.9716,
                    77.5946
                ],
                "visitors" => 180
            ],
            "Kolkata" => [
                "coordinates" => [
                    22.5726,
                    88.3639
                ],
                "visitors" => 160
            ],
            "Chennai" => [
                "coordinates" => [
                    13.0827,
                    80.2707
                ],
                "visitors" => 200
            ]
    ];



    // --------- Recent Join Agent- Limit 7 -------------------------------------
    $recent_agents_query = "SELECT ename as name, email, CONCAT(LEFT(MONTHNAME(joindate), 4), ' ', YEAR(joindate)) AS date,profileimg as img
        FROM employee
        ORDER BY joindate DESC
        LIMIT 7";
    
    $recent_agents = query_call_all_rows($conn , $recent_agents_query);
    
    
    // --------- Agent Performance Data --------------------------------------
    $agent_performance_query = "SELECT
                	coalesce((select sum(amount) from customer where date(entry_time)=curdate()), 0) as today,
                	coalesce((select sum(amount) from customer where month(entry_time)=month(curdate()) and year(entry_time)=year(curdate())), 0) as this_month,
                	coalesce((select sum(amount) from customer where year(entry_time)=year(curdate())), 0) as this_year
                ";
    $performanceData = query_call_all_rows($conn , $agent_performance_query);
    
    
    // demo data
    $performanceData = [
            [
                "today" => "2500.00",
                "this_month" => "20000.00",
                "this_year" => "180000.00"
            ]
        ];
    

    $response = apiResponse(200, 'Agent overview retrieved successfully', [
        'agentOverwiewCards' => $AgentOverwiewCards,
        'monthlyData' => $monthlyData,
        'yearlyData' => $yearlyData,
        'revenueData' => $RevenueData,
        "activeAgentsData" => $activeAgentsData,
        'goalsData' => $goalsData,
        'rentCollectionData' => $rentCollectionData,
        'sessionsByState' => $sessionsByState,
        'recentAgents' => $recent_agents,
        'performanceData' => $performanceData
    ], true);
    echo json_encode($response);
    
    
    
    
    

    mysqli_close($conn);
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}