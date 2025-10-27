<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $data = json_decode(file_get_contents('php://input'), true);
  $propertyid = $data['id'] ?? null;

  if (empty($propertyid)) {
    echo json_encode(apiResponse(400, "Invalid Property ID", [], true));
    exit;
  }

  if (!preg_match('/^[0-9]+$/', $propertyid)) {
    echo json_encode(apiResponse(400, "Invalid Property ID. It should be a number.", [], true));
    exit;
  }

  // base query to retrieve properties
  $query = "SELECT property.id,
                    null as cover,
                    property.name AS title,
                    property.city AS location,
                    type as propertytype,
                    category,
                    property.name as builder,
                    amenities as accessibilityFeatures,
                    (
                        SELECT GROUP_CONCAT(DISTINCT flat.configuration SEPARATOR ', ')
                        FROM flat
                        WHERE flat.property_id = property.id
                    ) as configuration,
                    (
                        SELECT GROUP_CONCAT(DISTINCT flat.amount SEPARATOR ', ')
                        FROM flat
                        WHERE flat.property_id = property.id
                    ) as price,
                    (
                        SELECT GROUP_CONCAT(DISTINCT CONCAT(ROUND(flat.sales_area, 0), 'sqft ') SEPARATOR ', ')
                        FROM flat
                        WHERE flat.property_id = property.id
                    ) as sqft,
                    description,
                    CASE 
                        WHEN EXISTS (
                        SELECT 1
                        FROM flat
                        WHERE flat.property_id = property.id AND flat.status = 'Available'
                        ) THEN 'Available'
                        ELSE 'Sold'
                    END as status,
                    null as coordinates,
                    areamin,
                    areamax,
                    costmin,
                    costmax,
                    city,
                    owner_name,
                    owner_mobile_number,
                    project_status,
                    COALESCE(facebook_url, 'https://facebook.com') AS facebook_url,
                    COALESCE(instagram_url, 'https://instagram.com') AS instagram_url,
                    COALESCE(whatsapp_url, 'https://whatsapp.com') AS whatsapp_url
                FROM property
                LEFT JOIN flat ON property.id = flat.property_id
                WHERE property.id = $propertyid";

  $property_list_data = query_call_single_row($conn, $query);
  $property_list_data['coordinates'] = getCoordinates($property_list_data['city']);

  // use property data if flat data is not available
  if ($property_list_data['sqft'] == null) {
    $property_list_data['sqft'] = array(
      (float) $property_list_data['areamin'],
      (float) $property_list_data['areamax']
    );
  }

  if ($property_list_data['price'] == null) {
    $property_list_data['price'] = [
      (float) $property_list_data['costmin'],
      (float) $property_list_data['costmax']
    ];
  }

  $property_list_data['accessibilityFeatures'] = empty($property_list_data['accessibilityFeatures']) ? [] : explode(",", $property_list_data['accessibilityFeatures']);

  // remove unwanted columns from the result
  unset($property_list_data['areamin']);
  unset($property_list_data['areamax']);
  unset($property_list_data['costmin']);
  unset($property_list_data['costmax']);

  // Fetch plans for this property
  $plan_query = "SELECT plan_name, plan_file_path FROM property_plan WHERE property_id = $propertyid";
  $plan_results = query_call_all_rows($conn, $plan_query);

  $plans = [];
  foreach ($plan_results as $plan) {
    $plans[] = [
      'name' => $plan['plan_name'],
      'path' => 'https://www.uponlytech.com/uponly_one_realestate_uat_backend/' . $plan['plan_file_path']
    ];
  }

  $property_list_data['plans'] = $plans;

  // Calculate counts of flats by status
  $flat_count_query = "
    SELECT
      COUNT(*) AS totalFlats,
      SUM(CASE WHEN status = 'Booked' THEN 1 ELSE 0 END) AS BookedFlats,
      SUM(CASE WHEN status = 'Available' THEN 1 ELSE 0 END) AS availableFlats,
      SUM(CASE WHEN status = 'Blocked' THEN 1 ELSE 0 END) AS blockedFlats
    FROM flat
    WHERE property_id = $propertyid
  ";

  $flat_counts = query_call_single_row($conn, $flat_count_query);

  // Null value check (if no flats)
  foreach ($flat_counts as $key => $value) {
    if ($value === null) {
      $flat_counts[$key] = 0;
    }
  }

  // Assign flat counts to response
  $property_list_data['flats'] = $flat_counts;


  // demo data for aggregate amounts 
  $amounts = [
    'totalAggregateAmount' => 'inr 0M',
    'totalCollectedAmount' => 'inr 0M',
    'totalPendingAmount' => 'inr 0M'
  ];

  $property_list_data['amounts'] = $amounts;

  // Inject cover image
  $file_path = "/images/property/" . str_replace(' ', '_', $property_list_data['title']) . "_" . $property_list_data['id'];
  $base_path = "../../.." . $file_path;
  $file_url =  "https://www.uponlytech.com/uponly_one_realestate_uat_backend" . $file_path;
  $extensions = ['jpg', 'jpeg', 'png']; // Add more extensions if needed
  $cover = null;

  foreach ($extensions as $ext) {
    $cover_path = $base_path . "/coverphoto." . $ext;
    $cover_url = $file_url . "/coverphoto." . $ext;
    if (file_exists($cover_path)) {
      $cover = $cover_url;
      break;
    }
  }
  $property_list_data['cover'] = $cover;

  // Inject gallery
  $gallery = [];
  $i = 1;
  while (true) {
    $found = false;
    foreach ($extensions as $ext) {
      $gallery_path = $base_path . "/gallery" . $i . "." . $ext;
      $gallery_url = $file_url . "/gallery" . $i . "." . $ext;
      if (file_exists($gallery_path)) {
        $gallery[] = $gallery_url;
        $found = true;
        break;
      }
    }
    if (!$found) {
      break;
    }
    $i++;
  }
  $property_list_data['gallery'] = $gallery;

  // Property documents if present
  $file_path = "/documents/properties/" . $property_list_data['id'];
  $pdf_base_path = "../../.." . $file_path;
  $pdf_url = "https://www.uponlytech.com/uponly_one_realestate_uat_backend" . $file_path;

  $files = scandir($pdf_base_path);
  $docs = [];
  foreach ($files as $file) {
    if ($file != '.' && $file != '..') {
      $docs[] = $pdf_url . "/" . $file;
    }
  }
  $property_list_data['docs'] = $docs;

  echo json_encode(apiResponse(200, 'Property list fetched successfully', $property_list_data));
}
