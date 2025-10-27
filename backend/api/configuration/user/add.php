<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../../db_no_redirect.php");
include("../../components/utils.php");
include("formfields.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // designation Optionss
    $designationOptions = ["Manager" , "Pre Sales" , "Admin"];

    // reporting manager Options 
    $reportingManagerOptions = query_call_all_rows($conn, "SELECT emp_id as id, ename FROM employee");

    echo json_encode(apiResponse(200, "Success", 
                            [
                            "designationOptions" => $designationOptions, 
                            "reportingManagerOptions" => $reportingManagerOptions
                            ], true));
} 
elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Capture POST data
    $ename = $_POST['ename'] ?? '';
    $mno = $_POST['mno'] ?? '';
    $password = $_POST['password'] ?? '';
    $designation = $_POST['designation'] ?? '';
    $rm_id = $_POST['rm_id'] ?? '';
    $emp_id = $_POST['emp_id'] ?? null;
    $email = $_POST['email'] ?? '';

    if (empty($ename) || empty($mno) || empty($password) || empty($designation) || empty($rm_id)) {
        echo json_encode(apiResponse(400, "Invalid data", [], true));
        exit;
    }

    // Prepare employee data
    $employee_data = [
        'ename' => $ename,
        'mno' => $mno,
        'password' => $password,
        'reporting_manager' => $rm_id,
        'post' => $designation,
        'profileimg' => "",  // Empty initially
        'email' => $email,
        'joindate' => is_null($emp_id) ? date('Y-m-d') : null  // Only set join date for new records
    ];

    // ---------------- SQL data insertion or modification --------------------
    if (is_null($emp_id)) {
        $query = "INSERT INTO employee (`" . implode('`, `', array_keys($employee_data)) . "`) 
                  VALUES ('" . implode("', '", array_map([$conn, 'real_escape_string'], array_values($employee_data))) . "')";
        $stmt = $conn->prepare($query);
        if($stmt === false) {
            echo json_encode(apiResponse(500, "SQL Error", ["error" => $conn->error], true));
            exit;
        }
        $stmt->execute();
        $emp_id = $conn->insert_id;  // Get the inserted emp_id
    } else {
        $setValues = [];
        foreach ($employee_data as $column => $value) {
            if ($value !== null) {
                $setValues[] = "`$column` = '" . $conn->real_escape_string($value) . "'";
            }
        }
        $query = "UPDATE employee SET " . implode(", ", $setValues) . " WHERE emp_id = $emp_id";
        $stmt = $conn->prepare($query);
        if ($stmt === false) {
            echo json_encode(apiResponse(500, "SQL Error", ["error" => $conn->error], true));
            exit;
        }
        $stmt->execute();
    }

    // Handle profile image upload
    $image = $_FILES['profile_image'] ?? null;
    if ($image) {
        // Image upload logic...
    }

    echo json_encode(apiResponse(200, "User added/updated successfully", []));
}
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, 'Method Not Allowed', []));
}