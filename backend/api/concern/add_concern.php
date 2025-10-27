<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    // Get the emp_id from the query string
    $emp_id = $_GET['emp_id'] ?? '';

    // Check if emp_id is provided
    if (empty($emp_id)) {
        echo json_encode(apiResponse(400, "Error: Employee ID is required", [], false));
        exit;
    }

    // Prepare the SQL query to fetch the reporting managers
    $query = "SELECT reporting_manager AS manager_id, get_employee_name(reporting_manager) AS manager_name 
              FROM employee WHERE emp_id = ?";
              
    $query = "  SELECT 
                    t.manager_id,
                    get_employee_name(t.manager_id) AS manager_name
                FROM (
                    -- Level 1 Manager
                    SELECT 
                        e1.reporting_manager AS manager_id
                    FROM 
                        employee e1
                    WHERE 
                        e1.emp_id = ?
                    
                    UNION ALL
                    
                    -- Level 2 Manager
                    SELECT 
                        e2.reporting_manager AS manager_id
                    FROM 
                        employee e2
                    WHERE 
                        e2.emp_id = (
                            SELECT e1.reporting_manager
                            FROM employee e1
                            WHERE e1.emp_id = 100002
                        )
                ) AS t;
                ";

    // Prepare the statement
    $stmt = $conn->prepare($query);

    // Check if the statement preparation was successful
    if ($stmt === false) {
        echo json_encode(apiResponse(500, "Error: Could not prepare query", [], false));
        exit;
    }

    // Bind the emp_id to the query (parameter is a string)
    $stmt->bind_param("s", $emp_id); // 's' means the parameter is a string

    // Execute the query
    $stmt->execute();

    $result = $stmt->get_result();

// Fetch all the rows from the result
$ReportingOptions = [];
while ($row = $result->fetch_assoc()) {
    // Only include entries with a valid reporting manager
    if (!empty($row['manager_name']) && !empty($row['manager_id'])) {
        $ReportingOptions[] = ['name' => $row['manager_name'], 'id' => $row['manager_id']];
    }
}

// Prepare the response
$options = [
    'ReportingOptions' => $ReportingOptions,
];

// Send the options as a JSON response
echo json_encode(apiResponse(200, "Success", $options, true));
exit;
}

// Handle POST request to insert data into the 'concern' table
elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the input data from the request
    $data = json_decode(file_get_contents('php://input'), true);

    // Extract values from the POST data
    $from_employee_id = $data['from_employee_id'] ?? null;
    $to_employee_id = $data['to_employee_id'] ?? null;
    $to_user_type = $data['to_user_type'] ?? null;
    $subject = $data['subject'] ?? null;
    $description = $data['description'] ?? null;
    $status = $data['status'] ?? 'Pending';  // Default status to 'open'

    // Validate required fields
    if (!$from_employee_id || !$to_employee_id || !$to_user_type || !$subject || !$description) {
        echo json_encode(apiResponse(400, "Missing required fields"));
        exit;
    }
    
    // SQL query to insert data into the 'concern' table
    $query = "
        INSERT INTO concern (from_employee_id, to_employee_id, to_user_type, subject, description, status)
        VALUES ('$from_employee_id', '$to_employee_id', '$to_user_type', '$subject', '$description', '$status')
    ";
    
    // echo $query;

    // Execute the query
    if (mysqli_query($conn, $query)) {
        echo json_encode(apiResponse(200, "Concern created successfully"));
    } else {
        echo json_encode(apiResponse(500, "Failed to create concern", ['error' => mysqli_error($conn)]));
    }

    mysqli_close($conn);
    exit;
}

// Handle OPTIONS request
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}
