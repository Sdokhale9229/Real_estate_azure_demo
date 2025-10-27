<?php
// Database connection parameters
$host = 'your_host';
$user = 'your_user';
$password = 'your_password';
$database = 'your_database';

// Establish the database connection
$conn = mysqli_connect($host, $user, $password, $database);

// Check for a successful connection
if (!$conn) {
    die(json_encode([
        'status' => 500,
        'message' => 'Database connection failed: ' . mysqli_connect_error()
    ]));
}

// Handle only POST requests
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Retrieve the raw POST data
    $rawData = file_get_contents('php://input');
    $data = json_decode($rawData, true);

    // Check for JSON decoding errors
    if (json_last_error() !== JSON_ERROR_NONE) {
        echo json_encode([
            'status' => 400,
            'message' => 'Invalid JSON payload.',
            'error' => json_last_error_msg()
        ]);
        exit;
    }

    // Initialize an array to collect validation errors
    $errors = [];

    // Validate the 'configuration' field
    if (
        !isset($data['configuration']) ||
        !is_array($data['configuration']) ||
        empty($data['configuration'])
    ) {
        $errors[] = 'configuration_missing';
    } else {
        // Sanitize each configuration entry
        $sanitizedConfigurations = [];
        foreach ($data['configuration'] as $config) {
            // Ensure each config is a string
            if (!is_string($config)) {
                $errors[] = 'configuration_invalid_type';
                break;
            }

            // Trim whitespace
            $config = trim($config);

            // Optional: Remove HTML tags to prevent XSS
            $config = strip_tags($config);

            // Optional: Limit the length to prevent excessively long entries
            if (strlen($config) > 255) { // Adjust the max length as needed
                $errors[] = 'configuration_too_long';
                break;
            }

            // Optional: Encode special characters
            $config = htmlspecialchars($config, ENT_QUOTES, 'UTF-8');

            $sanitizedConfigurations[] = $config;
        }

        // Assign sanitized configurations back to data
        $data['configuration'] = $sanitizedConfigurations;
    }

    // Additional validation for other fields can go here
    // Example:
    /*
    $requiredFields = ['name', 'description', 'country', 'state', 'city', 'address'];
    foreach ($requiredFields as $field) {
        if (empty($data[$field])) {
            $errors[] = $field . '_missing';
        }
    }
    */

    // If there are validation errors, return them
    if (!empty($errors)) {
        echo json_encode([
            'status' => 400,
            'message' => 'Validation failed.',
            'errors' => $errors,
        ]);
        exit;
    }

    // Proceed with processing the valid data

    // Example: Storing 'configuration' as JSON in the database
    $configurationJson = json_encode($data['configuration']);

    // Prepare and execute the INSERT statement
    $query = "INSERT INTO `property` 
        (`name`, `description`, `country`, `state`, `city`, `address`, `type`, `category`, `size`, `year_built`, `parking_available`, `amenities`, `owner_name`, `owner_mobile_number`, `areamin`, `areamax`, `costmin`, `costmax`, `configuration`) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = mysqli_prepare($conn, $query);

    if (!$stmt) {
        echo json_encode([
            'status' => 500,
            'message' => 'Failed to prepare statement.',
            'error' => mysqli_error($conn),
        ]);
        exit;
    }

    // Bind parameters safely (adjust types as needed)
    mysqli_stmt_bind_param(
        $stmt,
        'sssssssiisssssssss',
        $data['name'],
        $data['description'],
        $data['country'],
        $data['state'],
        $data['city'],
        $data['address'],
        $data['type'],
        $data['category'],
        $data['size'],
        $data['year_built'],
        $data['parking_available'],
        $data['amenities'],
        $data['owner_name'],
        $data['owner_mobile_number'],
        $data['areamin'],
        $data['areamax'],
        $data['costmin'],
        $data['costmax'],
        $configurationJson
    );

    $result = mysqli_stmt_execute($stmt);

    if (!$result) {
        echo json_encode([
            'status' => 500,
            'message' => 'Failed to execute statement.',
            'error' => mysqli_stmt_error($stmt),
        ]);
        exit;
    }

    // Retrieve the inserted property ID
    $propertyId = mysqli_insert_id($conn);

    // Close the statement and connection
    mysqli_stmt_close($stmt);
    mysqli_close($conn);

    // Return a success response
    echo json_encode([
        'status' => 201,
        'message' => 'Property added successfully.',
        'property_id' => $propertyId
        // Add other relevant information as needed
    ]);
}
?>