<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Query for calculating statistics
    $query_total = "SELECT 
                        COALESCE(COUNT(*), 0) AS UserLicenses,
                        COALESCE(SUM(CASE WHEN IFNULL(active_inactive_status, '') = 'active' THEN 1 ELSE 0 END), 0) AS CurrentUsers,
                        COALESCE(SUM(CASE WHEN IFNULL(active_inactive_status, '') = 'inactive' THEN 1 ELSE 0 END), 0) AS InactiveUsers
                    FROM employee";

    $stmt_total = mysqli_prepare($conn, $query_total);
    if (!$stmt_total) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to prepare statistics query', ['error' => mysqli_error($conn)]));
        exit;
    }

    $result_total = mysqli_stmt_execute($stmt_total);
    if (!$result_total) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to execute statistics query', ['error' => mysqli_stmt_error($stmt_total)]));
        exit;
    }

    $result_set_total = mysqli_stmt_get_result($stmt_total);
    $row_total = mysqli_fetch_assoc($result_set_total);

    // Fetching statistics values
    $userLicenses = (int) $row_total['UserLicenses'];
    $currentUsers = (int) $row_total['CurrentUsers'];
    $inactiveUsers = (int) $row_total['InactiveUsers'];

    mysqli_stmt_close($stmt_total);

    // Query for fetching employee details
    $query_employee = "SELECT
                            emp_id AS `id`,
                            joindate AS `created`,
                            profileimg AS image,
                            ename AS `userName`,
                            get_employee_name(reporting_manager) AS `reportingManager`,
                            mno AS mobile,
                            post AS designation,
                            password AS password,
                            email
                        FROM employee";

    $stmt_employee = mysqli_prepare($conn, $query_employee);
    if (!$stmt_employee) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to prepare employee query', ['error' => mysqli_error($conn)]));
        exit;
    }

    $result_employee = mysqli_stmt_execute($stmt_employee);
    if (!$result_employee) {
        http_response_code(500);
        echo json_encode(apiResponse(500, 'Failed to execute employee query', ['error' => mysqli_stmt_error($stmt_employee)]));
        exit;
    }

    $result_set_employee = mysqli_stmt_get_result($stmt_employee);
    $employees = [];
    while ($row_employee = mysqli_fetch_assoc($result_set_employee)) {
        $employees[] = $row_employee;
    }

    mysqli_stmt_close($stmt_employee);

    // Preparing the response data
    $userData = [ 
        [
            'text' => 'User Licenses',
            'value' => $userLicenses, 
        ],
        [
            'text' => 'Current Users',
            'value' => $currentUsers, 
        ],
        [
            'text' => 'Inactive Users',
            'value' => $inactiveUsers, 
        ],
    ];

    // Sending the JSON response
    echo json_encode(apiResponse(200, 'Success', [
        'userData' => $userData,
        'employees' => $employees
    ]));

    mysqli_close($conn);
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
} else {
    http_response_code(405);
    echo json_encode(apiResponse(405, 'Method Not Allowed'));
    exit;
}
