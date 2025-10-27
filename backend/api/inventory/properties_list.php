<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = "https://www.uponlytech.com/uponly_one_demo_realestate_backend";
include("../db_no_redirect.php");
include("../components/utils.php");

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $data = json_decode(file_get_contents('php://input'), true);

    // properties list query
    $query = "SELECT 
                id,
                name as title,
                city as location,
                type as propertytype,
                name as builder,
                amenities as accessibilityFeatures,
                size as sqft,
                (select group_concat(distinct configuration) from flat where flat.property_id = property.id) as config,
                description,
                (select amount from flat where flat.property_id = property.id limit 1) as price, -- Assuming 'price' is not available, using NULL
                (select status from flat where flat.property_id = property.id limit 1) as status -- Assuming 'status' is not available, using NULL
            from 
                property
            ";

    $property_list_data = query_call_all_rows($conn, $query);

    // Fetch coordinates for each city
    $enhanced_property_list = [];
    foreach ($property_list_data as $propertyData) {
        $cityName = $propertyData['location'];
        $coordinates = getCoordinates($cityName);
        $propertyData['coordinates'] = $coordinates;

        $propertyName = $propertyData['title'];
        $propertyId = $propertyData['id'];
        $imagePath = "$siteroot/images/properties/$propertyName-$propertyId.png";

        if (file_exists($imagePath)) {
            $propertyData['image'] = $imagePath;
        }
        else {
            $propertyData['image'] = "image_not_found";
        }

        $enhanced_property_list[] = $propertyData;
    }
    $propertyData = [
        "properties" => $enhanced_property_list
    ];

    echo json_encode(apiResponse(200, "property list fetched", $propertyData));


    mysqli_close($conn);
    exit;
} 

elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}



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
