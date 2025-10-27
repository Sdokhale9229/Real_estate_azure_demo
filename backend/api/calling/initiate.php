<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $data = json_decode(file_get_contents('php://input'), true);

  $agentNumber = $data["agentNumber"] ?? null;
  $destNumber = $data["destNumber"] ?? null;

  if (is_null($agentNumber) || is_null($destNumber)) {
    echo json_encode(apiResponse(400, "Missing required parameters.", ['errors' => ['agentNumber', 'destNumber']]));
    exit;
  }

  $curl = curl_init();

  curl_setopt_array($curl, [
    CURLOPT_URL => "https://api-smartflo.tatateleservices.com/v1/click_to_call",
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => "",
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_POSTFIELDS => json_encode([
      'async' => 1,
      'agent_number' => $agentNumber,
      'destination_number' => $destNumber,
      'get_call_id' => 1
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

  $response_from_api = json_decode($response);
  $call_instance_id = $response_from_api->call_id;
  $query_caller_history = "INSERT 
                        INTO caller_history 
                        (caller_number, destination_number, call_status,call_instance_id) 
                        VALUES 
                        ('{$agentNumber}','{$destNumber}','Ringing','{$call_instance_id}');";

  $stmt = mysqli_prepare($conn, $query_caller_history);
  $result = mysqli_stmt_execute($stmt);
  echo json_encode(apiResponse(200, "Call initiated successfully.", [
    "call_state" => "Ringing",
    // 'call_instance_id' => $call_instance_id
  ]));


}
