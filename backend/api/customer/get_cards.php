<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {



    // ---------- customer overview cards --------------------------------
    $query_top_cities = "select city, count(*) as totalCustomers, sum(amount) as monthlyIncome
                    from customer
                    group by city
                    order by monthlyIncome desc
                    limit 6";

    $top_cities = query_call_all_rows($conn, $query_top_cities);


    $cardData = [];
    if (true) { 
    //if (empty($top_cities)) { // Fallback to default cities if query returns no rows
        $defaultCities = ["Thane", "Vashi", "Borivali", "Andheri", "Dadar", "Colaba"];
        foreach ($defaultCities as $city) {
            $cardData[$city] = [
                "city" => $city,
                "monthlyIncome" => 0,
                "todayGrowth" => 0,
                "totalCustomers" => 0,
                "goal" => 10000,
            ];
        }
    } else {
        foreach ($top_cities as $city) {
            $cardData[$city['city']] = [
                "city" => $city['city'],
                "monthlyIncome" => $city["monthlyIncome"],
                "todayGrowth" => rand(0, 50),
                "totalCustomers" => $city['totalCustomers'],
                "goal" => 10000,
            ];
        }
    }
        
        
    // demo data
    $cardData = [
            "Thane" => [
                "city" => "Thane",
                "monthlyIncome" => 15000,
                "todayGrowth" => 5,
                "totalCustomers" => 250,
                "goal" => 1000,
            ],
            "Vashi" => [
                "city" => "Vashi",
                "monthlyIncome" => 20000,
                "todayGrowth" => 8,
                "totalCustomers" => 320,
                "goal" => 1500,
            ],
            "Borivali" => [
                "city" => "Borivali",
                "monthlyIncome" => 18000,
                "todayGrowth" => 6,
                "totalCustomers" => 280,
                "goal" => 1200,
            ],
            "Andheri" => [
                "city" => "Andheri",
                "monthlyIncome" => 22000,
                "todayGrowth" => 10,
                "totalCustomers" => 350,
                "goal" => 1800,
            ],
            "Dadar" => [
                "city" => "Dadar",
                "monthlyIncome" => 17000,
                "todayGrowth" => 4,
                "totalCustomers" => 260,
                "goal" => 1100,
            ],
            "Colaba" => [
                "city" => "Colaba",
                "monthlyIncome" => 25000,
                "todayGrowth" => 12,
                "totalCustomers" => 400,
                "goal" => 2000,
            ],
        ];



    // ------------------ Recent Customers Invest ---------------
    // customer total investment this year vs last year comparison
    $query_revenue_agg_query = "SELECT
              COALESCE(SUM(CASE WHEN YEAR(customer.entry_time) = YEAR(CURDATE()) THEN customer.amount END), 0) AS current_year,
              COALESCE(SUM(CASE WHEN YEAR(customer.entry_time) = YEAR(CURDATE()) - 1 THEN customer.amount END), 0) AS previous_year
            FROM customer;";
    $customer_revenue_data_both_years = query_call_single_row($conn, $query_revenue_agg_query);
    $current_total = $customer_revenue_data_both_years["current_year"];
    $previous_total = $customer_revenue_data_both_years["previous_year"];
    
    $customer_revenue_data_agg = [
        "this_year" => $current_total,
        'percentage' => ($current_total != 0) ? (($current_total - $previous_total) * 100 / $current_total) : 0
    ];

    // monthly data for total revenue 

    $query_revenue = "SELECT 
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 1 THEN amount ELSE NULL END),0) as 'Jan',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 2 THEN amount ELSE NULL END),0) as 'Feb',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 3 THEN amount ELSE NULL END),0) as 'Mar',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 4 THEN amount ELSE NULL END),0) as 'Apr',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 5 THEN amount ELSE NULL END),0) as 'May',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 6 THEN amount ELSE NULL END),0) as 'Jun',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 7 THEN amount ELSE NULL END),0) as 'Jul',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 8 THEN amount ELSE NULL END),0) as 'Aug',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 9 THEN amount ELSE NULL END),0) as 'Sep',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 10 THEN amount ELSE NULL END),0) as 'Oct',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 11 THEN amount ELSE NULL END),0) as 'Nov',
                COALESCE(SUM(CASE WHEN MONTH(entry_time) = 12 THEN amount ELSE NULL END),0) as 'Dec'
            FROM customer
        ";

    $customer_revenue_data = query_call_single_row($conn, $query_revenue);
    
    // // fake data till presentation
    $customer_revenue_data = [
                "Jan" => "8000.00",
                "Feb" => "7200.50",
                "Mar" => "9000.75",
                "Apr" => "8600.00",
                "May" => "9300.25",
                "Jun" => "9800.00",
                "Jul" => "10200.00",
                "Aug" => "10800.50",
                "Sep" => "11400.75",
                "Oct" => "12200.00",
                "Nov" => "12800.25",
                "Dec" => "13500.00",
            ];



    // THIS MONTH TOTAL 
    $customer_agg_data = query_call_single_row($conn , "select sum(amount) as aggData from customer where MONTH(entry_time) = MONTH(NOW())")['aggData'] ?? 0;

    //------------------ top customer ------------------------------
    $top_customer_query = "select name,email,amount from customer order by amount desc limit 6";
    $top_customers_data =  query_call_all_rows($conn, $top_customer_query);

    // demo data
    $top_customers_data =[
            [
                "name" => "Amit Verma",
                "email" => "amit.verma@example.com",
                "amount" => "15000.00",
            ],
            [
                "name" => "Sneha Patil",
                "email" => "sneha.patil@example.com",
                "amount" => "12500.00",
            ],
            [
                "name" => "Rajesh Gupta",
                "email" => "rajesh.gupta@example.com",
                "amount" => "11000.00",
            ],
            [
                "name" => "Smita Desai",
                "email" => "smita.desai@example.com",
                "amount" => "10000.00",
            ],
            [
                "name" => "Nitin Bhat",
                "email" => "nitin.bhat@example.com",
                "amount" => "9500.00",
            ],
        ];




    // ---- customer visit by device => customer count by source type ---------------
    $customer_source_query = "SELECT type, count, 
                               round((count / total_count) * 100, 2) as percentage
                        from (
                            select 'Total' as type, count(*) as count, count(*) as total_count
                            from customer
                            union all
                            select convert(get_source_type(leads.source) using utf8) as type, count(*), 
                                   (select count(*) from customer) as total_count
                            from customer
                            join leads on customer.lead_id = leads.lead_id
                            where get_source_type(leads.source) is not null
                            group by get_source_type(leads.source)
                        ) as subquery;
                    ";
    $customer_source_data = query_call_all_rows($conn, $customer_source_query);
    $total_customer_source_data = array_shift($customer_source_data);
    
    // demo data
    $total_customer_source_data['count'] = 1200;
    $customer_source_data = [
                [
                    "type" => "Referral",
                    "count" => 600,
                    "percentage" => "50.00",
                ],
                [
                    "type" => "Advertisement",
                    "count" => 300,
                    "percentage" => "25.00",
                ],
                [
                    "type" => "Direct",
                    "count" => 180,
                    "percentage" => "15.00",
                ],
                [
                    "type" => "Other",
                    "count" => 120,
                    "percentage" => "10.00",
                ],
            ];



    // ---------- last card => most recently added property ----------------------------
    $recent_property_query = "SELECT (
                    select property.name
                    from property
                    where property_id = property.id
                    limit 1
                ) as property_name,
                (
                    select property.address
                    from property
                    where property_id = property.id
                    limit 1
                ) as `location`,
                amount as price,
                configuration,
                concat(sales_area, 'sqft') as area,
                floor as floors,
                (
                    select customer.name
                    from customer
                    where sold_to_customer_id = customer.customer_id
                    limit 1
                ) as owner_name,
                (
                    select customer.email
                    from customer
                    where sold_to_customer_id = customer.customer_id
                    limit 1
                ) as owner_email
                from flat
                where status = 'Sold'
                order by entry_time desc limit 1;
                ";
    $recent_property_data = query_call_all_rows($conn, $recent_property_query);

    foreach ($recent_property_data as &$data) {
        $owner = [
            "name" => $data["owner_name"],
            "email" => $data["owner_email"]
        ];

        unset($data["owner_name"], $data["owner_email"]);

        $data["owner"] = $owner;
    }


    $recent_property_data = [
            [
                "property_name" => "Sunshine Residency",
                "location" => "Sector 15, Thane",
                "price" => 1200000,
                "configuration" => "2 BHK",
                "area" => "850 sq.ft.",
                "floors" => 12,
                "owner" => [
                    "name" => "Ravi Kumar",
                    "email" => "ravi.kumar@sunshine.com",
                ],
            ]
        ];



    // ------------------ customer by city -------------------------------------
    $customerMapData = query_call_all_rows($conn, "select city, count(*) as 'customer' from customer group by city");

    // Fetch coordinates for each city
    foreach ($customerMapData as &$cityData) {
        $cityName = $cityData['city'];
        $coordinates = getCoordinates($cityName);
        $cityData['coordinates'] = $coordinates;
    }
    
    $customerMapData = [
            [
                "city" => "Mumbai",
                "customer" => 300,
                "coordinates" => [19.0760, 72.8777],
            ],
            [
                "city" => "Thane",
                "customer" => 250,
                "coordinates" => [19.2183, 73.0945],
            ],
            [
                "city" => "Vashi",
                "customer" => 320,
                "coordinates" => [18.9951, 72.8326],
            ],
            [
                "city" => "Borivali",
                "customer" => 280,
                "coordinates" => [19.2202, 72.8367],
            ],
            [
                "city" => "Andheri",
                "customer" => 350,
                "coordinates" => [19.1254, 72.8498],
            ],
            [
                "city" => "Dadar",
                "customer" => 260,
                "coordinates" => [19.0176, 72.8562],
            ],
            [
                "city" => "Colaba",
                "customer" => 400,
                "coordinates" => [18.9219, 72.8337],
            ],
        ];

    $customerData = [
        'cardData' => $cardData,
        'customerRecentData' => ['totalData' => $customer_agg_data , 'revenueData' => $customer_revenue_data , 'revenueDataAgg' => $customer_revenue_data_agg],
        'topCustomersData' => $top_customers_data,
        'customerSourcesData' => [
            'totalCustomers' => $total_customer_source_data['count'],
            'customerSources' => $customer_source_data
        ],
        'propertyData' => $recent_property_data,
        'customerMapData' => $customerMapData
    ];

    echo json_encode(apiResponse(200, "Customer page data retrieved successfully", $customerData));




    mysqli_close($conn);
} else if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    header("Access-Control-Allow-Origin: *");
    exit;
} else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit;
}

