<?php
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
$allowedOrigins = ['http://localhost:5173', 'https://uponly.in', 'https://uponlytech.com', 'https://www.uponly.in', 'https://www.uponlytech.com'];

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");


if (in_array($origin, $allowedOrigins)) {
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
}




function executeQuery($conn, $query) {
   
    try {
        $result =$conn->query($query);

        if ($result) {  
            return $result;
        }else
        {
        $error_message = "Query failed: " . mysqli_error($conn);
        echo json_encode(apiResponse(500, $error_message));
        exit;
        }
    } catch (mysqli_sql_exception $e) {
        $error_message = "MySQL Error: " . $e->getMessage();
        echo json_encode(apiResponse(500, $error_message));
        exit;
    } catch (Exception $e) {
        $error_message = "General Error: " . $e->getMessage();
        echo json_encode(apiResponse(500, $error_message));
        exit;
    }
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

    http_response_code($statusCode);

    $response = new stdClass();
    $response->status =($statusCode === 200) ?true : false ;
    $response->statusCode = $statusCode;
    $response->message = $msg;
    $response->data = $data;

    return $response;
}

?>