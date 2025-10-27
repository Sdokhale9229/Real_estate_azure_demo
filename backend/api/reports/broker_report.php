<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $data = json_decode(file_get_contents('php://input'), true);

    $emp_id = $data['emp_id'] ?? [];

    $brokerList = array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name']];
    }, query_call_all_rows($conn, "SELECT id , broker_name as name FROM broker"));

    $options = [
        'brokerList' => $brokerList
    ];

    // Send the options as a JSON response
    echo json_encode(apiResponse(200, "Success", $options, true));
    exit;
}


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $filters = $data['filters'] ?? [];

    $allowed_keys = ['start_date', 'end_date', "broker_id"];

    // Prepare the SQL query to fetch customer data
    $query = "SELECT 
                    broker.broker_name AS 'broker_name', 
                    COUNT(*) AS 'Customers Served', 
                    SUM(customer.amount) AS 'total sales', 
                    SUM(customer.amount * broker.brokerage) AS 'brokerage earned',
                    MAX(customer.booking_date) AS 'Most Recent Sale'
                FROM 
                    customer
                JOIN 
                    broker ON customer.broker_id = broker.id
                ";

    if (!empty($filters)) {
        $where = [];
        foreach ($filters as $key => $value) {
            if (in_array($key, $allowed_keys)) {
                switch ($key) {
                    case 'start_date':
                        $where[] = "customer.booking_date >= '" . $value . "'";
                        break;
                    case 'end_date':
                        $where[] = "customer.booking_date <= '" . $value . "'";
                        break;

                    case 'broker_id':
                        $where[] = "broker.id = '$value'" ;
                        break;

                }
            }
        }
        if (!empty($where)) {
            $query .= " WHERE " . implode(' AND ', $where);
        }
    }

    $query .= " GROUP BY broker.broker_name ORDER BY 'total sales' DESC";



    $broker_list = query_call_all_rows($conn, $query);

    if (empty($broker_list)) {
        echo json_encode(apiResponse(404, "No records found.", []));
        exit;
    }

    echo json_encode(apiResponse(200, "Broker report generated successfully.", $broker_list));
    exit;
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