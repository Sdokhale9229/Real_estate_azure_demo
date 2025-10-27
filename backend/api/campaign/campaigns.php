<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php");
include("../components/utils.php");

$validationRules = [
    'name' => '/^[a-zA-Z ]+$/',
    'contact' => '/^[0-9]{10}+$/',
    'email' => '/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/',
    'country' => '/^[a-zA-Z ]+$/',
    'state' => '/^[a-zA-Z ]+$/',
    'city' => '/^[a-zA-Z ]+$/',
    'property' => '/^[a-zA-Z ]+$/',
    'status' => '/^[a-zA-Z ]+$/',
    'assigned_to_id' => '/^[0-9]+$/',
    'configuration' => '/^[a-zA-Z0-9_\- ]+$/',
    'source' => '/^[a-zA-Z0-9_\- ]+$/',
];



if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $data = json_decode(file_get_contents('php://input'), true);

    $emp_id = $data['emp_id'] ?? [];

    $campaignOptions = array_map(function($row) {
        return ['id' => $row['id'], 'name' => $row['name'], 'template' => $row['template']];
    }, query_call_all_rows($conn, "SELECT id, name, template FROM campaigns"));


    $options = [
        'campaignOptions' => $campaignOptions,
    ];

    // Send the options as a JSON response
    echo json_encode(apiResponse(200, "Success", $options, true));
    exit;
}


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!is_array($data) || empty($data)) {
        echo json_encode(apiResponse(400, "Invalid input. Expected a non-empty JSON array."));
        exit;
    }

    $currentMonth = date('Y-m'); // Format: YYYY-MM
    $limit = 900;

    // Check the existing record count for the current month
    $countQuery = "SELECT COUNT(*) AS total FROM `whatsapp_campaign` WHERE DATE_FORMAT(entry_time, '%Y-%m') = ?";
    $stmtCount = mysqli_prepare($conn, $countQuery);
    mysqli_stmt_bind_param($stmtCount, 's', $currentMonth);
    mysqli_stmt_execute($stmtCount);
    $resultCount = mysqli_stmt_get_result($stmtCount);
    $rowCount = mysqli_fetch_assoc($resultCount);
    $existingCount = $rowCount['total'];
    $remainingCount = $limit - $existingCount;

    if ($remainingCount <= 0) {
        echo json_encode(apiResponse(400, "The limit of 900 records for the current month has been reached. No more records can be added."));
        exit;
    }

    $insertedCount = 0;
    $errors = [];
    $query = "INSERT INTO `whatsapp_campaign` 
              (`campaign_id`, `campaign_name`, `template`, `lead_id`, `lead_name`, `phone_number`, `tracking_id`, `status`) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt = mysqli_prepare($conn, $query);

    if (!$stmt) {
        echo json_encode(apiResponse(500, "Failed to prepare statement.", ['error' => mysqli_error($conn)]));
        exit;
    }

    foreach ($data as $index => $lead) {
        if ($insertedCount >= $remainingCount) {
            $errors[] = [
                'index' => $index,
                'error' => "Monthly limit reached. No further records will be processed.",
                'data' => $lead,
            ];
            break;
        }

        if (empty($lead['lead_name']) || empty($lead['phone_number']) || empty($lead['template'])) {
            $errors[] = [
                'index' => $index,
                'error' => "Missing lead_name, phone_number, or template.",
                'data' => $lead,
            ];
            continue;
        }

        // Prepare cURL request
        $curlData = [
            "to" => $lead['phone_number'],
            "messaging_product" => "whatsapp",
            "type" => "template",
            "template" => [
                "namespace" => "Kartik",
                "language" => [
                    "policy" => "deterministic",
                    "code" => "en"
                ],
                "name" => $lead['template'],
                "components" => [
                    [
                        "type" => "header",
                        "parameters" => [
                            [
                                "type" => "image",
                                "image" => [
                                    "link" => "https://uponlytech.com/admin/images/logo.jpg"
                                ]
                            ]
                        ]
                    ],
                    [
                        "type" => "body",
                        "parameters" => [
                            [
                                "type" => "text",
                                "text" => $lead['lead_name']
                            ]
                        ]
                    ]
                ]
            ]
        ];

        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, 'https://graph.facebook.com/v21.0/527780067075384/messages');
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($curlData));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json',
            'Authorization: Bearer EAANAfMivd28BO3OFZBDAPdmWKiaD5XB574FdTKWdX2iBtG67ZBBWZB2pxT9ZAWkgZANFXq2WoEmU7VOpANZC491zOaWfqNjQheKbX4h0LYXGhZAZCiCzAym9KFvClUZCNfcGyJUawHX0RclemV10z3LrWbyI0Eykq7h3beFuAIGZAdo7dPgQZBJ5zi5MLuwpBzRt8cdfipYEKI4RcUS6A8A'
        ]);
        $response = curl_exec($ch);
        $httpStatus = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpStatus !== 200) {
            $errors[] = [
                'index' => $index,
                'error' => "Failed to send request to WhatsApp API.",
                'response' => $response,
                'data' => $lead,
            ];
            continue;
        }

        $responseDecoded = json_decode($response, true);
        if (json_last_error() !== JSON_ERROR_NONE || empty($responseDecoded['messages'][0]['id']) || empty($responseDecoded['messages'][0]['message_status'])) {
            $errors[] = [
                'index' => $index,
                'error' => "Invalid response from WhatsApp API.",
                'response' => $response,
                'data' => $lead,
            ];
            continue;
        }

        mysqli_stmt_bind_param(
            $stmt,
            'ssssssss',
            $lead['campaign_id'],
            $lead['campaign_name'],
            $lead['template'],
            $lead['lead_id'],
            $lead['lead_name'],
            $lead['phone_number'],
            $responseDecoded['messages'][0]['id'],
            $responseDecoded['messages'][0]['message_status']
        );

        if (!mysqli_stmt_execute($stmt)) {
            $errors[] = [
                'index' => $index,
                'error' => mysqli_stmt_error($stmt),
                'data' => $lead,
            ];
            continue;
        }

        $insertedCount++;
    }

    echo json_encode(apiResponse(200, "Bulk upload processed.", [
        'totalInserted' => $insertedCount,
        'errors' => $errors,
    ]));
    mysqli_close($conn);
}
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}

