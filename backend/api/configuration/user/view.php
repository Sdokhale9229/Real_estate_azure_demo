<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../../db_no_redirect.php");
include("../../components/utils.php");


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $emp_id = $data['emp_id'] ?? null;

    if (is_null($emp_id)) {
        echo json_encode(apiResponse(400, 'Employee ID is required'));
        exit;
    }

    $query = "SELECT
                    emp_id AS `id`,
                    joindate AS `created`,
                    profileimg AS image,
                    ename AS `userName`,
                    reporting_manager as rm_id,
                    get_employee_name(reporting_manager) AS reportingManager,
                    mno AS mobile,
                    post AS designation,
                    password AS password,
                    email
                FROM employee
            WHERE emp_id = {$emp_id}";

    $result = query_call_single_row($conn, $query);

    echo json_encode(apiResponse(200, 'Success', $result));

    $conn->close();


    // // debugging
    // if ($result) {
    //     echo json_encode(apiResponse(200, 'Employee deleted successfully (rollback)'));
    // } else {
    //     echo json_encode(apiResponse(400, 'Failed to delete employee (rollback): ' . $conn->error));
    // }

    // // Rollback the transaction
    // $conn->rollback();

    exit;

}
else if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}
else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, 'Method Not Allowed', []));
    exit;
}

