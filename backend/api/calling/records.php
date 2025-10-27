<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST");
include("../db_no_redirect.php");
include("../components/utils.php");


if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    $curl = curl_init();

    curl_setopt_array($curl, [
      CURLOPT_URL => "https://api-smartflo.tatateleservices.com/v1/users",
      CURLOPT_RETURNTRANSFER => true,
      CURLOPT_ENCODING => "",
      CURLOPT_MAXREDIRS => 10,
      CURLOPT_TIMEOUT => 30,
      CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
      CURLOPT_CUSTOMREQUEST => "GET",
      CURLOPT_HTTPHEADER => [
        "accept: application/json",
        "authorization: Bearer " . "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI1NDk0NDEiLCJpc3MiOiJodHRwczovL2Nsb3VkcGhvbmUudGF0YXRlbGVzZXJ2aWNlcy5jb20vdG9rZW4vZ2VuZXJhdGUiLCJpYXQiOjE3MzM5MDU2NzIsImV4cCI6MjAzMzkwNTY3MiwibmJmIjoxNzMzOTA1NjcyLCJqdGkiOiJySXhaYzRmT2EzSEg3Q2NFIn0.JS9Ug984mmhO4Lorg8XS-JU4_qfafbJDz4WOWlYAgG4"
      ],
    ]);
    
    $response = curl_exec($curl);
    $err = curl_error($curl);
    
    curl_close($curl);
    
    if ($err) {
      echo "cURL Error #:" . $err;
    } else {
      echo $response;
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $params = [
        'agents' => $data['agents'] ?? null,
        'destination' => $data['destination'] ?? null,
        'duration' => $data['duration'] ?? null,
        'call_type' => $data['call_type'] ?? null,
        'direction' => $data['direction'] ?? null,
        'did_numbers' => $data['did_numbers'] ?? null,
        'call_id' => $data['call_id'] ?? null,
        'callerid' => $data['callerid'] ?? null,
        'department' => $data['department'] ?? null,
        'operator' => $data['operator'] ?? null,
        'limit' => $data['limit'] ?? null,
        'to_date' => $data['to_date'] ?? null,
        'broadcast' => $data['broadcast'] ?? null,
        'ivr' => $data['ivr'] ?? null,
        'call_direction' => $data['call_direction'] ?? null,
        'page' => $data['page'] ?? null,
        'from_date' => $data['from_date'] ?? null,
        'services' => $data['services'] ?? null
    ];


    $newParams = array_filter($params, function($value) {
        return !is_null($value);
    });


    $paramString = '';


    if (!empty($newParams)) {
        $paramString = http_build_query($newParams);
        $paramString = "?" . $paramString;
    }

    error_log("paramString: " . $paramString);
    
    $curl = curl_init();
    
    curl_setopt_array($curl, [
      CURLOPT_URL => "https://api-smartflo.tatateleservices.com/v1/call/records" . $paramString,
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
    
    if ($err) {
      echo "cURL Error #:" . $err;
    } else {
      echo $response;
    }

    exit;
}
