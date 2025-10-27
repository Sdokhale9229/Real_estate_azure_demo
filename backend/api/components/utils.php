<?php


/**
 * @param string $callType The type of call records to fetch.
 * @param string $phoneNumber The phone number to filter the call records by.
 *
 * @return string The JSON response from the SmartFlo API.
 */
function getCallRecords($phoneNumber) {
  $curl = curl_init();

  curl_setopt_array($curl, [
    CURLOPT_URL => "https://api-smartflo.tatateleservices.com/v1/call/records?"."callerid=" . $phoneNumber . "&" . "limit=500",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => "",
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => "GET",
    CURLOPT_HTTPHEADER => [
      "Authorization: eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI1NDk0NDEiLCJpc3MiOiJodHRwczovL2Nsb3VkcGhvbmUudGF0YXRlbGVzZXJ2aWNlcy5jb20vdG9rZW4vZ2VuZXJhdGUiLCJpYXQiOjE3MzEzMjUxMTMsImV4cCI6MjAzMTMyNTExMywibmJmIjoxNzMxMzI1MTEzLCJqdGkiOiI3cEVvMWZlWFRqOXBzcTJtIn0.jypGRRRijMpG4vUzeWxT3qxGaOSmQbzZK-vzTFTtDKs",
      "accept: application/json"
    ],
  ]);

  $response = curl_exec($curl);
  $err = curl_error($curl);
  curl_close($curl);

  return json_decode($response, true);
}


/**
 * Fetches the geographical coordinates (latitude and longitude) for a given city name using the Nominatim API.
 *
 * @param string $cityName The name of the city for which to retrieve coordinates.
 * @return array An array containing the latitude and longitude of the city. 
 *               Returns [0, 0] if the API request fails or no coordinates are found.
 */
function getCoordinates($cityName)
{
    // Nominatim API endpoint
    $apiUrl = "https://nominatim.openstreetmap.org/search?q=" . urlencode($cityName) . "&format=json&limit=1";

    // Initialize cURL
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $apiUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_USERAGENT, 'Uponly'); // Required by Nominatim API

    // Execute the request
    $response = curl_exec($ch);
    curl_close($ch);

    // Decode the JSON response
    $data = json_decode($response, true);

    // Extract coordinates if available
    if (!empty($data) && isset($data[0]['lat'], $data[0]['lon'])) {
        return [
            (float)$data[0]['lat'],
            (float)$data[0]['lon']
        ];
    }

    // Default coordinates if API fails
    return [0, 0];
}


function validateDate($date, $format = 'Y-m-d')
{
    $d = \DateTime::createFromFormat($format, $date);
    return $d && $d->format($format) === $date;
}

/**
 * Fetch paginated leads Queries based on employee IDs.
 *
 * @param int|array $emp_ids A single employee ID or an array of IDs.
 * @param int $page_number [optional] Page number to fetch. Defaults to 1.
 * @param int $page_size [optional] Number of records to fetch per page. Defaults to 20.
 *
 * @return array An array containing two keys: "paginatedQuery" and "page_count_query".
 *               "paginatedQuery" is the SQL query to fetch the paginated leads,
 *               and "page_count_query" is the SQL query to fetch the total count of leads.
 */
function fetchPaginatedLeadQuery($emp_ids, $page_number = 1, $page_size = 10, $filters = []) {
    $offset = ($page_number * $page_size) - $page_size;
    $limit = $page_size;

    // Extract 'emp_id' values from the array
    if (is_array($emp_ids) && isset($emp_ids[0]['emp_id'])) {
        $emp_ids = array_column($emp_ids, 'emp_id');
    }

    if (is_array($emp_ids)) {
        $emp_ids = implode(',', array_map('intval', $emp_ids)); // Convert IDs to a comma-separated string
    } else {
        $emp_ids = intval($emp_ids); // If it's not an array, just use the single ID
    }

    $query_total = "SELECT
        leads.lead_id AS 'LeadID',
        leads.lead_entry_time AS 'Created',
        leads.assigned_to_id AS 'AssignedTo',
        CAST(get_employee_name(leads.assigned_to_id) AS CHAR(100)) AS 'AssignedToName',
        leads.name AS 'Name',
        leads.contact AS 'Mobile',
        leads.source AS 'Source',
        leads.status AS 'Status',
        leads.city AS 'City',
        leads.property AS 'Project',
        (
            SELECT COALESCE(h.remark, 'No recent remarks') 
            FROM history h 
            WHERE h.lead_id = leads.lead_id 
            ORDER BY h.entry_time DESC 
            LIMIT 1
        ) AS 'Description',
        (
            SELECT COALESCE(h.next_update_time, NOW()) 
            FROM history h 
            WHERE h.lead_id = leads.lead_id 
            ORDER BY h.entry_time DESC 
            LIMIT 1
        ) AS 'NextCallDate',
        leads.email AS 'Email',
        leads.*
    FROM leads";

    $conditions = [];

    // Assigned to filter
    if (!empty($filters['assignedTo'])) {
        $conditions[] = "leads.assigned_to_id IN (" . $filters['assignedTo'] . ")";
    } else {
        $conditions[] = "leads.assigned_to_id IN ($emp_ids)";
    }

    // Additional filters
    $allowedKeys = ['status', 'city', 'property'];
    foreach ($filters as $key => $value) {
        if (in_array($key, $allowedKeys) && strlen($value) > 0) {
            $conditions[] = "leads.$key = '$value'";
        }
    }

    // Source filter
    if (!empty($filters['source'])) {
        $source_string = implode(" OR ", array_map(function($source) { return "leads.source LIKE '%" . str_replace(' ', '%', $source) . "%'"; }, $filters['source']));
        error_log( "source - string is " . $source_string);
        $conditions[] = "($source_string)";
    }

    // Entry date filter
    if (!empty($filters['entryDate'])) {
        $conditions[] = "STR_TO_DATE('" . $filters['entryDate']['start'] . "', '%Y-%m-%d') <= DATE(leads.lead_entry_time)";
        $conditions[] = "DATE(leads.lead_entry_time) <= STR_TO_DATE('" . $filters['entryDate']['end'] . "', '%Y-%m-%d')";
    }

    // Next call date filter with proper NULL and date range check
    if (!empty($filters['nextCallDate'])) {
        $conditions[] = "EXISTS (
            SELECT 1 
            FROM history h 
            WHERE h.lead_id = leads.lead_id 
              AND h.next_update_time IS NOT NULL 
              AND h.next_update_time <> '' 
              AND h.next_update_time BETWEEN '" . $filters['nextCallDate']['start'] . "' AND '" . $filters['nextCallDate']['end'] . "'
        )";
    }

    // Combine conditions
    if (!empty($conditions)) {
        $query_total .= " WHERE " . implode(" AND ", $conditions);
    }

    $query_total .= " ORDER BY leads.lead_entry_time DESC LIMIT $offset, $limit";

    // Count query for pagination
    $page_count_query = "SELECT COUNT(*) AS 'total' FROM leads";
    if (!empty($conditions)) {
        $page_count_query .= " WHERE " . implode(" AND ", $conditions);
    }

    error_log($query_total);

    return ["paginatedQuery" => $query_total, "page_count_query" => $page_count_query];
}


function apiResponse($statusCode, $msg = null, $data = [], $status = false) {

    $statusMessages = array(
        200 => 'OK',
        400 => 'Bad Request',
        401 => 'Unauthorized',
        404 => 'Not Found',
        500 => 'Internal Server Error'
    );

    if (empty($msg)) {
        $msg = isset($statusMessages[$statusCode]) ? $statusMessages[$statusCode] : '';
    }

    // http_response_code($statusCode);

    $response = new stdClass();
    $response->status =($statusCode === 200) ?true : false ;
    $response->statusCode = $statusCode;
    $response->message = $msg;
    $response->data = $data;

    return $response;
}

function query_call_single_row($connection , $query){
    $conn = $connection;
    $query_total = $query;
    $stmt = mysqli_prepare($conn, $query_total);
    if (!$stmt) {
        echo json_encode(array('error' => 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit;
    }

    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(array('error' => 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
        exit;
    }

    $result_set = mysqli_stmt_get_result($stmt);
    $row = mysqli_fetch_assoc($result_set);

    return $row;
}


function query_call_all_rows($connection , $query){
        
    // debugging 
    error_log($query . " is the query ");
    $conn = $connection;
    $query_total = $query;
    $stmt = mysqli_prepare($conn, $query_total);

    if (!$stmt) {
        echo json_encode(array('error' => 'Failed to prepare statement: ' . mysqli_error($conn)));
        exit;
    }

    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(array('error' => 'Failed to execute statement: ' . mysqli_stmt_error($stmt)));
        exit;
    }

    $result_set = mysqli_stmt_get_result($stmt);
    $rows = mysqli_fetch_all($result_set, MYSQLI_ASSOC);

    return $rows;
}

class CommonFunction
{

    static function calculatePercentage($number, $total)
    {
        if ($total == 0) {
            return '0'; // Avoid division by zero
        }
        return strval(round(($number / $total) * 100));
    }

    // static function getEmployeesByManagerId($conn, $emp_id)
    // {
    //     // Base query to retrieve employees
    //     $query = '';
    
    //     // Superuser query to fetch all employees
    //     if ($emp_id === 'su') {
    //         $query = "SELECT emp_id, ename AS name, cdesig AS role 
    //                   FROM employee 
    //                   WHERE active_inactive_status = 'Active'";
    //     } else {
    //         // Recursive query to fetch employees under the manager
    //         $query = "
    //             WITH RECURSIVE employee_hierarchy AS (
    //                 SELECT emp_id, ename AS name, cdesig AS role, reporting_manager
    //                 FROM employee
    //                 WHERE reporting_manager = ? AND active_inactive_status = 'Active'
    //               UNION ALL
    //                 SELECT e.emp_id, e.ename AS name, e.cdesig AS role, e.reporting_manager
    //                 FROM employee e
    //                 INNER JOIN employee_hierarchy eh ON e.reporting_manager = eh.emp_id
    //                 WHERE e.active_inactive_status = 'Active'
    //             )
    //             SELECT emp_id, name, role 
    //             FROM employee_hierarchy";
    //     }
    
    //     // Prepare the statement
    //     $stmt = mysqli_prepare($conn, $query);
    //     if (!$stmt) {
    //         error_log("Error preparing statement: " . mysqli_error($conn));
    //         return [];
    //     }
    
    //     // Bind the parameter only for non-superuser
    //     if ($emp_id !== 'su') {
    //         mysqli_stmt_bind_param($stmt, 's', $emp_id);
    //     }
    
    //     // Execute the statement
    //     if (!mysqli_stmt_execute($stmt)) {
    //         error_log("Error executing statement: " . mysqli_stmt_error($stmt));
    //         return [];
    //     }
    
    //     // Fetch the result
    //     $result = mysqli_stmt_get_result($stmt);
    //     if (!$result) {
    //         error_log("Error fetching result: " . mysqli_error($conn));
    //         return [];
    //     }
    
    //     // Retrieve employees as an associative array
    //     $employees = mysqli_fetch_all($result, MYSQLI_ASSOC);
    
    //     // Clean up
    //     mysqli_stmt_close($stmt);
    
    //     return $employees;
    // }
    

    static function sendNotification($title, $body, $token)
    {
        $url = 'https://fcm.googleapis.com/fcm/send';
        $serverKey = 'AAAARrZthwA:APA91bEtbJ2lDlvG-iRw6WKDGNw511IXo6gmwfe00niKrWo0TY7dX1DdOZ5a8n7NtjJyqvQf_9aEGuz2-EBt6IEcg6fE-uN6v0Dhk6GD9gIneT-HbtmzK4EQZgusi1UkhNPhldxYLgK8';

        $headers = [
            'Authorization: key=' . $serverKey,
            'Content-Type: application/json'
        ];

        $notification = [
            'title' => $title,
            'body' => $body,
        ];

        $data = [
            'notification' => $notification,
            'to' => $token,
        ];


        $payload = json_encode($data);

        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

        $result = curl_exec($ch);

        // Check for errors or process the response as needed
        if ($result === false) {
            echo 'Error: ' . curl_error($ch);
        }

        curl_close($ch);
    }

    static function getEmpIdByEmpCode($conn, $userCode)
    {

        $query = "select emp_id from employee where usercode='" . $userCode . "'";

        $result = mysqli_query($conn, $query);

        $output = mysqli_fetch_all($result, MYSQLI_ASSOC);

        return $output[0];
    }

    static function getEmpDetailsByEmpCode($conn, $userCode)
    {

        $query = "select emp_id,emp_code,ename,usercode,post,(select value from revenu where designation= e.post) as revenue,(ctc/12) as grossCtc from employee e where usercode='" . $userCode . "'";

        $result = mysqli_query($conn, $query);

        $output = mysqli_fetch_all($result, MYSQLI_ASSOC);

        return $output[0];
    }


    static function processOutput($output, $conn, &$emp_array)
    {
        foreach ($output as $key => $value) {


            $emp_array[] = array('id' => $value['emp_id'], 'emp_id' => $value['emp_id'], 'usercode' => $value['usercode'], 'name' => $value['ename']);
            $query1 = 'SELECT emp_id, ename, usercode FROM employee WHERE reporting_manager = ' . $value['emp_id'];



            $result1 = $conn->query($query1);

            $output1 = mysqli_fetch_all($result1, MYSQLI_ASSOC);

            if (count($output1) > 0) {
                self::processOutput($output1, $conn, $emp_array);
            }
        }
    }
    
    
    static function getEmployeesByManagerId($conn, $emp_id)
{
    // Initialize the employee array and add the passed emp_id
    $emp_array = [];
    
    // Fetch details of the passed emp_id to include in the array
    $querySelf = "SELECT emp_id, ename, usercode FROM employee WHERE emp_code = '$emp_id' LIMIT 1";
    $resultSelf = mysqli_query($conn, $querySelf);
    $selfData = mysqli_fetch_assoc($resultSelf);

    if ($selfData) {
        $emp_array[] = array(
            'id' => $selfData['emp_id'],
            'emp_id' => $selfData['emp_id'],
            'usercode' => $selfData['usercode'],
            'name' => $selfData['ename']
        );
    }

    // Select employees based on the reporting manager logic
    if ($emp_id == '33') {
        $query = "SELECT emp_id, ename, usercode FROM employee WHERE emp_id != '' AND active_inactive_status = 'Active'";
    } else {
        $query = "SELECT emp_id, ename, usercode FROM employee WHERE reporting_manager = (SELECT emp_id FROM employee WHERE emp_code='$emp_id') AND emp_id != '' AND active_inactive_status = 'Active'";
    }

    $result = mysqli_query($conn, $query);
    $output = mysqli_fetch_all($result, MYSQLI_ASSOC);

    // Process the output recursively to add employees under the manager
    self::processOutput($output, $conn, $emp_array);

    return $emp_array;
}

    static function getManagersByEmpId($conn, $emp_id)
    {

        $query = "Select reporting_manager as emp_id,getEmployeeNameByEmpID(reporting_manager) as ename,getEmployeeCodeByEmpID(reporting_manager) as usercode from employee where emp_id=$emp_id and emp_id!='' and reporting_manager!='' and active_inactive_status='Active'";

        $result = mysqli_query($conn, $query);

        $output = mysqli_fetch_all($result, MYSQLI_ASSOC);

        $mng_array = [];
        self::processManagerOutput($output, $conn, $mng_array);

        return $mng_array;
    }

    static function processManagerOutput($output, $conn, &$mng_array)
    {
        foreach ($output as $key => $value) {
            $mng_array[] = array('emp_id' => $value['emp_id'], 'usercode' => $value['usercode'], 'name' => $value['ename']);
            $query1 = "Select reporting_manager as emp_id,getEmployeeNameByEmpID(reporting_manager) as ename,getEmployeeCodeByEmpID(reporting_manager) as usercode from employee where emp_id='" . $value['emp_id'] . "' and emp_id!='' and reporting_manager!='' and active_inactive_status='Active'";
            $result1 = $conn->query($query1);

            $output1 = mysqli_fetch_all($result1, MYSQLI_ASSOC);

            if (count($output1) > 0) {
                self::processManagerOutput($output1, $conn, $mng_array);
            }
        }
    }

    static function base64ToFile(array $fileDataArray, $lead_id, &$dumdata)
    {

        $filePaths = []; // To store the paths of the saved files

        foreach ($fileDataArray as $key => $fileData) {


            if (empty($fileData)) {

                $dumdata[$key] = '';
            } else {
                list($type, $fileData) = explode(';', $fileData);
                list(, $data) = explode(',', $fileData);

                // Extract MIME type without parameters
                $mimeTypeParts = explode(':', $type);
                $mimeType = $mimeTypeParts[1];

                // Extract file extension from MIME type
                $extensions = [
                    'image/jpeg' => 'jpg',
                    'image/png' => 'png',
                    'image/gif' => 'gif',
                    'application/pdf' => 'pdf',
                    // Add more MIME types and their corresponding extensions as needed
                ];

                // Default extension if MIME type is unknown
                $defaultExtension = 'dat';

                $extension = $extensions[$mimeType] ?? $defaultExtension;
                // Use the key as the filename
                $fileName = $lead_id . '_' . $key . '.' . $extension;
                $fileData = base64_decode($data);

                // Specify the path where you want to save the file
                $uploadPath = '../../Document/';
                $filePath = $uploadPath . $fileName;
                $dumdata[$key] = $lead_id . '_' . $key . '.' . $extension;

                // Save the file data to the file
                if (file_put_contents($filePath, $fileData)) {
                    // If the file was successfully saved, add its path to the array
                    $filePaths[$key] = $filePath;
                } else {
                    // Handle error if file saving fails
                    // You can add your custom error handling here
                    // For example: trigger_error("Failed to save file: $filePath", E_USER_WARNING);
                }
            }
        }

        // Return the array of file paths
        return $filePaths;
    }

    static function getDateListInCurrentMonth($format = 'd-m-Y')
    {
        // Get the current month and year
        $currentMonth = date('m');
        $currentYear = date('Y');

        // Get the number of days in the current month
        $numDays = cal_days_in_month(CAL_GREGORIAN, $currentMonth, $currentYear);

        // Create an array to store dates
        $dateList = [];

        // Loop through each day of the month
        for ($day = 1; $day <= $numDays; $day++) {
            // Create a DateTime object for the current date
            $date = new DateTime("$currentYear-$currentMonth-$day");
            // Format the date and add to the date list
            $dateList[] = $date->format($format);
        }

        return $dateList;
    }

    static function sendPushNotification($title, $body, $token)
    {
        $url = 'https://fcm.googleapis.com/fcm/send';
        $serverKey = 'AAAARrZthwA:APA91bEtbJ2lDlvG-iRw6WKDGNw511IXo6gmwfe00niKrWo0TY7dX1DdOZ5a8n7NtjJyqvQf_9aEGuz2-EBt6IEcg6fE-uN6v0Dhk6GD9gIneT-HbtmzK4EQZgusi1UkhNPhldxYLgK8';

        $headers = [
            'Authorization: key=' . $serverKey,
            'Content-Type: application/json'
        ];

        $notification = [
            'title' => $title,
            'body' => $body,
        ];

        $data = [
            'notification' => $notification,
            'to' => $token,
        ];


        $payload = json_encode($data);

        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);

        $result = curl_exec($ch);



        curl_close($ch);
    }
}
