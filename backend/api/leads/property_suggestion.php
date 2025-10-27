<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

require '../db_no_redirect.php';
require '../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(apiResponse(405, "Only POST allowed"));
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
$lead_id = $data['lead_id'] ?? null;

if (!$lead_id) {
    echo json_encode(apiResponse(400, 'lead_id is required'));
    exit;
}

// Step 1: Fetch lead details
$lead_query = "SELECT city, property, configuration, budget FROM leads WHERE lead_id = ?";
$stmt = $conn->prepare($lead_query);
$stmt->bind_param("s", $lead_id);
$stmt->execute();
$lead_result = $stmt->get_result();
$lead = $lead_result->fetch_assoc();
$stmt->close();

if (!$lead) {
    echo json_encode(apiResponse(404, 'Lead not found'));
    exit;
}

$city = $lead['city'];
$property = $lead['property'];
$config = $lead['configuration'];
$budget = $lead['budget'];

// Step 2: Parse configurations
$configValues = array_map('trim', explode(',', $config));
$explicitConfigs = [];
$includeAllBHKs = false;

foreach ($configValues as $c) {
    $normalized = strtoupper($c);
    if (preg_match('/^\d+\s*BHK$/', $normalized)) {
        $explicitConfigs[] = $normalized;
    } elseif (strcasecmp($normalized, 'BHK') === 0) {
        $includeAllBHKs = true;
    }
}

// Step 3: Dynamic SQL construction
$query = "SELECT id, name, state, city, address, type, category, size, configuration
          FROM property 
          WHERE (UPPER(city) = UPPER(?) OR name = ?";

$params = [$city, $property];
$types = "ss";

if ($includeAllBHKs) {
    $query .= " OR configuration LIKE ?";
    $params[] = "%BHK%";
    $types .= "s";
} elseif (!empty($explicitConfigs)) {
    foreach ($explicitConfigs as $conf) {
        $query .= " OR configuration LIKE ?";
        $params[] = "%" . $conf . "%";
        $types .= "s";
    }
}

$query .= " OR (? BETWEEN costmin AND costmax)) LIMIT 50";
$params[] = $budget;
$types .= "d";

// Prepare and execute the final property query
$stmt = $conn->prepare($query);
$stmt->bind_param($types, ...$params);
$stmt->execute();
$result = $stmt->get_result();

// Step 4: Insert into suggestions
$insert_stmt = $conn->prepare("
    INSERT INTO suggestions 
    (lead_id, property_id, property_name, city, configuration, costmin, costmax, matched_fields)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
");

$suggestions = [];

while ($row = $result->fetch_assoc()) {
    $matched = [];

    if (strcasecmp($row['city'], $city) === 0) {
        $matched[] = 'city';
    }
    if ($row['name'] === $property) {
        $matched[] = 'property';
    }

    $configMatch = false;
    foreach ($explicitConfigs as $conf) {
        if (stripos($row['configuration'], $conf) !== false) {
            $configMatch = true;
            break;
        }
    }
    if ($includeAllBHKs && stripos($row['configuration'], 'BHK') !== false) {
        $configMatch = true;
    }
    if ($configMatch) {
        $matched[] = 'configuration';
    }

    if ($budget >= $row['costmin'] && $budget <= $row['costmax']) {
        $matched[] = 'budget';
    }

    if (!empty($matched)) {
        $row['suggested_fields'] = $matched;
        $suggestions[] = $row;

        $insert_stmt->bind_param(
            "sisssdds",
            $lead_id,
            $row['id'],
            $row['name'],
            $row['city'],
            $row['configuration'],
            $row['costmin'],
            $row['costmax'],
            json_encode($matched)
        );
        $insert_stmt->execute();
    }
}

$insert_stmt->close();
$stmt->close();
$conn->close();

echo json_encode(apiResponse(200, 'A-I Suggestions fetched and saved successfully', ['suggestions' => $suggestions]));
exit;
