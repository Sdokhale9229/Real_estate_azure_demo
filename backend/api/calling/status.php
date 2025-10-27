<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    /*
    1. Get call instance id from request body
        a. if instance id not found in the table then return disconnected state
    2. Use the call instance id to get the call state from smartflo API
    3. Use the call state to get the state from the database
    4. If the state is Disconnected, delete the call instance from the database
        a. else update the state in the database
    5. Return the state to the user
    */

    // ------------------------- state from database --------------------------------------------
    $data = json_decode(file_get_contents('php://input'), true);

    $agentNumber = $data["agentNumber"] ?? [];

    if (empty($agentNumber)) {
        echo json_encode(apiResponse(400, "Agent Number is required in the request body.", [
            'error' => 'Agent Number is required'
        ]));
        exit;
    }

    $query_call_history = "SELECT call_instance_id,call_status as status from caller_history where caller_number = {$agentNumber}";
    $dbResult = query_call_single_row($conn, $query_call_history);

    // if empty , then no existing current call
    if (empty($dbResult)) {
        echo json_encode(apiResponse(200, "Call state retrieved successfully (entry Not found)", ["call_state" => "Disconnected"]));
        error_log("Entry not found for" . $agentNumber);
        exit;
    }


    // else a call is/was active till the last api call and we need to get status 
    $call_id = $dbResult["call_instance_id"];               // stored for future use

    $oldState = $dbResult["status"];
    // --------------------- ----------------------------------------------------------------


    // ------------------------- state from tatatele --------------------------------------------
    $curl = curl_init();
    curl_setopt_array($curl, [
        CURLOPT_URL => "https://api-smartflo.tatateleservices.com/v1/live_calls?call_id={$call_id}",
        CURLOPT_CUSTOMREQUEST => "GET",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_HTTPHEADER => [
            "Authorization: eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI1NDk0NDEiLCJpc3MiOiJodHRwczovL2Nsb3VkcGhvbmUudGF0YXRlbGVzZXJ2aWNlcy5jb20vdG9rZW4vZ2VuZXJhdGUiLCJpYXQiOjE3MzEzMjUxMTMsImV4cCI6MjAzMTMyNTExMywibmJmIjoxNzMxMzI1MTEzLCJqdGkiOiI3cEVvMWZlWFRqOXBzcTJtIn0.jypGRRRijMpG4vUzeWxT3qxGaOSmQbzZK-vzTFTtDKs",
            "accept: application/json"
        ],
    ]);

    $curl_response = curl_exec($curl);
    $err = curl_error($curl);

    curl_close($curl);

    $call_api_response = json_decode($curl_response, true);
    $state = $call_api_response[0]['state'] ?? null;
    $customer_number = $call_api_response[0]['customer_number'] ?? null;

    // --------------------------------------------------------------------------------------

    error_log("CALL API REQUEST" . " https://api-smartflo.tatateleservices.com/v1/live_calls?call_id={$call_id} ");
    error_log("CALL API RESPONSE : " . $curl_response );


    $stateTransition = [
        [
            'state' => 1,
            'number' => 0,
            'stateIs' => 'Ringing',
            'returnState' => 'Ringing'
        ],
        [
            'state' => 1,
            'number' => 0,
            'stateIs' => 'Answered',
            'returnState' => 'Ringing'
        ],
        [
            'state' => 1,
            'number' => 1,
            'stateIs' => 'Ringing',
            'returnState' => 'Ringing'
        ],
        [
            'state' => 1,
            'number' => 1,
            'stateIs' => 'Answered',
            'returnState' => 'Answered'
        ]
    ];


    $returnState = null;
    $stateInt = ($state !== null) ? 1 : 0;
    $customerNumberInt = ($customer_number !== null) ? 1 : 0;
    foreach ($stateTransition as $transition) {
        if ($stateInt == $transition['state'] && $customerNumberInt == $transition['number'] && $transition['stateIs'] == $state) {
            $returnState = $transition['returnState'];
            break;
        }
    }

    if ($stateInt == 0 & $customerNumberInt == 0) {
        $returnState = 'Disconnected';
    }

    error_log($state ?? "not received");
    error_log("stateInt is $stateInt, customerNumberInt is $customerNumberInt, state is $state, customer_number is $customer_number, return state is $returnState");
    error_log(print_r($call_api_response, true)); // Converts array to string before logging


    // ------------------------- state to database --------------------------------------------
    if ($returnState === 'Disconnected') {
        $deleteQuery = "DELETE FROM caller_history WHERE call_instance_id = '{$call_id}'";
        mysqli_query($conn, $deleteQuery);
        error_log("entry deleted for ".$call_id);
    }
    else{
        $updateQuery = "UPDATE caller_history SET call_status = '{$returnState}' WHERE call_instance_id = '{$call_id}'";
        mysqli_query($conn, $updateQuery);
        error_log("entry updated for ".$call_id);
    }


    echo json_encode(apiResponse(200, "Call state retrieved successfully", ["call_state" => $returnState]));

    // debugging
    // echo json_encode(apiResponse(200, "Call state retrieved successfully", ["statetransitiontableoutput" => $returnState, "call_state" => $oldState , "tatateleobject" => $call_api_response]));
    exit;
}
