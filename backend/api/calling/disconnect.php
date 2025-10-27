<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $agentNumber = $data["agentNumber"] ?? [];

    if (empty($agentNumber)) {
        echo json_encode(apiResponse(400, "Agent Number is required in the request body.", [
            'error' => 'Agent Number is required'
        ]));
        exit;
    }

    // ------------------------------ get call instance id from database --------------------------------------------
    $query_call_history = "SELECT call_instance_id,call_status as status from caller_history where caller_number = {$agentNumber}";
    $dbResult = query_call_single_row($conn, $query_call_history);

    // if empty , then no existing current call
    if (empty($dbResult)) {
        echo json_encode(apiResponse(200, "Call state retrieved successfully (entry Not found)", ["call_state" => "Disconnected"]));
        exit;
    }
    $call_id = $dbResult["call_instance_id"];


    // ----------------------------- call hangup api call --------------------------------------------
    $curl = curl_init();

    curl_setopt_array($curl, [
        CURLOPT_URL => "https://api-smartflo.tatateleservices.com/v1/call/hangup",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => "POST",
        CURLOPT_POSTFIELDS => json_encode([
            'call_id' => "$call_id"
        ]),
        CURLOPT_HTTPHEADER => [
            "Authorization: eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI1NDk0NDEiLCJpc3MiOiJodHRwczovL2Nsb3VkcGhvbmUudGF0YXRlbGVzZXJ2aWNlcy5jb20vdG9rZW4vZ2VuZXJhdGUiLCJpYXQiOjE3MzEzMjUxMTMsImV4cCI6MjAzMTMyNTExMywibmJmIjoxNzMxMzI1MTEzLCJqdGkiOiI3cEVvMWZlWFRqOXBzcTJtIn0.jypGRRRijMpG4vUzeWxT3qxGaOSmQbzZK-vzTFTtDKs",
            "accept: application/json",
            "content-type: application/json"
        ],
    ]);

    $response = curl_exec($curl);
    $err = curl_error($curl);

    curl_close($curl);

    error_log("response is $response and err is $err");



    // ------------------------- delete from database --------------------------------------------
    $deleteQuery = "DELETE FROM caller_history WHERE call_instance_id = '{$call_id}'";
    mysqli_query($conn, $deleteQuery);


    // -------------------------- info to user ------------------------------------------------
    echo json_encode(apiResponse(200, "Call disconnected successfully", ["call_state" => "Disconnected"]));

}
