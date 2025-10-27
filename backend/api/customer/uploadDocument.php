<?php
// uploadBookingDocument.php

// -----------------------------------------------------
// 1. Set Headers for CORS and Content-Type
// -----------------------------------------------------
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

// -----------------------------------------------------
// 2. Include Database Connection and Utility Functions
// -----------------------------------------------------
$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../db_no_redirect.php"); // Assumes this file initializes a $conn variable for MySQLi
include("../components/utils.php"); // Any utility functions you might need

// -----------------------------------------------------
// 3. Helper Function to Send JSON Responses
// -----------------------------------------------------
function send_response($status_code, $message, $data = null) {
    http_response_code($status_code);
    $response = ['status' => $status_code, 'message' => $message];
    if (!is_null($data)) {
        $response['data'] = $data;
    }
    echo json_encode($response);
    exit;
}

// -----------------------------------------------------
// 4. Handle OPTIONS Request (CORS Preflight)
// -----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// -----------------------------------------------------
// 5. Proceed if the Request Method is POST
// -----------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // -----------------------------------------------------
    // 6. Validate Presence of Customer ID
    // -----------------------------------------------------
    if (!isset($_POST['customer_id']) || empty($_POST['customer_id'])) {
        send_response(400, 'Invalid input', ['error' => "Missing 'customer_id' field"]);
    }

    // Sanitize Customer ID
    $customer_id = intval($_POST['customer_id']);

    // -----------------------------------------------------
    // 7. Check if Customer Exists
    // -----------------------------------------------------
    $query_check_customer = "SELECT `id` FROM `customer` WHERE `id` = ?";
    if ($stmt_check = mysqli_prepare($conn, $query_check_customer)) {
        mysqli_stmt_bind_param($stmt_check, 'i', $customer_id);
        mysqli_stmt_execute($stmt_check);
        mysqli_stmt_store_result($stmt_check);

        if (mysqli_stmt_num_rows($stmt_check) === 0) {
            mysqli_stmt_close($stmt_check);
            send_response(404, 'Customer Not Found', ['error' => "No customer exists with id: $customer_id"]);
        }

        mysqli_stmt_close($stmt_check);
    } else {
        send_response(500, 'Database Error', ['error' => mysqli_error($conn)]);
    }

    // -----------------------------------------------------
    // 8. Validate and Process Uploaded Files
    // -----------------------------------------------------
    // Check if files are uploaded
    if (empty($_FILES)) {
        send_response(400, 'No files uploaded', ['error' => 'Please upload at least one document']);
    }

    // Define allowed file types and size (example: max 5MB per file)
    $allowed_mime_types = [
        'image/jpeg',
        'image/png',
        'application/pdf',
        // Add more MIME types as needed
    ];
    $max_file_size = 5 * 1024 * 1024; // 5MB

    // Initialize an array to hold upload details
    $uploaded_files = [];

    // Directory where documents will be stored
    $base_dir = realpath(__DIR__ . '/../../documents/booking_document');

    if ($base_dir === false) {
        send_response(500, 'Server Configuration Error', ['error' => 'Base documents directory not found']);
    }

    // Create customer-specific directory if it doesn't exist
    $customer_dir = $base_dir . DIRECTORY_SEPARATOR . $customer_id;
    if (!is_dir($customer_dir)) {
        if (!mkdir($customer_dir, 0755, true)) {
            send_response(500, 'Directory Creation Failed', ['error' => "Failed to create directory for customer id: $customer_id"]);
        }
    }

    // -----------------------------------------------------
    // 9. Begin Database Transaction
    // -----------------------------------------------------
    mysqli_begin_transaction($conn);

    try {
        // Prepare the INSERT statement
        $insertSQL = "INSERT INTO `booking_document` (
                        `customer_id`,
                        `document_path`,
                        `uploaded_at`
                      ) VALUES (?, ?, NOW())";

        if (!($stmt_insert = mysqli_prepare($conn, $insertSQL))) {
            throw new Exception("Failed to prepare insert statement: " . mysqli_error($conn));
        }

        // -----------------------------------------------------
        // 10. Iterate Over Uploaded Files
        // -----------------------------------------------------
        foreach ($_FILES as $key => $file) {
            // Check if the file input name matches 'document1', 'document2', etc.
            if (preg_match('/^document\d+$/', $key)) {
                // Check for upload errors
                if ($file['error'] !== UPLOAD_ERR_OK) {
                    throw new Exception("Error uploading file '$key': " . file_upload_error_message($file['error']));
                }

                // Validate file size
                if ($file['size'] > $max_file_size) {
                    throw new Exception("File '$key' exceeds the maximum allowed size of 5MB");
                }

                // Validate MIME type
                $finfo = finfo_open(FILEINFO_MIME_TYPE);
                $mime_type = finfo_file($finfo, $file['tmp_name']);
                finfo_close($finfo);

                if (!in_array($mime_type, $allowed_mime_types)) {
                    throw new Exception("File '$key' has an invalid file type: $mime_type");
                }

                // Sanitize original filename to prevent security issues
                $original_filename = basename($file['name']);
                $original_filename = preg_replace("/[^A-Za-z0-9\.\-_]/", '_', $original_filename); // Replace unwanted characters with underscores

                // Destination path
                $destination = $customer_dir . DIRECTORY_SEPARATOR . $original_filename;

                // Check if file already exists
                if (file_exists($destination)) {
                    // Replace the existing file
                    if (!unlink($destination)) {
                        throw new Exception("Failed to replace existing file '$original_filename'");
                    }
                }

                // Move the uploaded file to the destination directory
                if (!move_uploaded_file($file['tmp_name'], $destination)) {
                    throw new Exception("Failed to move uploaded file '$key' to destination directory");
                }

                // Prepare the document path relative to a base URL or as needed
                $document_path = "/documents/booking_document/$customer_id/$original_filename";

                // Bind parameters and execute the insert statement
                mysqli_stmt_bind_param($stmt_insert, 'is', $customer_id, $document_path);
                if (!mysqli_stmt_execute($stmt_insert)) {
                    throw new Exception("Failed to insert document record for '$key': " . mysqli_stmt_error($stmt_insert));
                }

                // Collect details of the uploaded file
                $uploaded_files[] = [
                    'original_name' => $file['name'],
                    'document_path' => $document_path,
                    'status' => 'replaced' // Indicate whether the file was replaced or newly uploaded
                ];
            }
        }

        // Close the insert statement
        mysqli_stmt_close($stmt_insert);

        // -----------------------------------------------------
        // 11. Commit the Transaction
        // -----------------------------------------------------
        if (!mysqli_commit($conn)) {
            throw new Exception("Failed to commit transaction: " . mysqli_error($conn));
        }

        // -----------------------------------------------------
        // 12. Send Success Response
        // -----------------------------------------------------
        send_response(201, 'Documents uploaded successfully', ['uploaded_files' => $uploaded_files]);

    } catch (Exception $e) {
        // -----------------------------------------------------
        // 13. Rollback Transaction on Error
        // -----------------------------------------------------
        mysqli_roll_back($conn);

        // Optionally, remove any files that were already uploaded before the error occurred
        if (!empty($uploaded_files)) {
            foreach ($uploaded_files as $file_info) {
                $full_path = realpath(__DIR__ . '/..' . $file_info['document_path']);
                if ($full_path && file_exists($full_path)) {
                    unlink($full_path);
                }
            }
        }

        // Log the error server-side for debugging
        error_log($e->getMessage());

        // Send Error Response
        send_response(400, 'Document Upload Failed', ['error' => $e->getMessage()]);
    }

} else {
    // -----------------------------------------------------
    // 14. Method Not Allowed
    // -----------------------------------------------------
    send_response(405, 'Method Not Allowed', ['error' => 'Only POST requests are allowed']);
}

// -----------------------------------------------------
// 15. Utility Function to Translate File Upload Errors
// -----------------------------------------------------
/**
 * Returns a human-readable message for file upload errors.
 *
 * @param int $error_code The error code from the $_FILES array.
 * @return string A descriptive error message.
 */
function file_upload_error_message($error_code) {
    switch ($error_code) {
        case UPLOAD_ERR_INI_SIZE:
            return 'The uploaded file exceeds the server\'s maximum allowed size';
        case UPLOAD_ERR_FORM_SIZE:
            return 'The uploaded file exceeds the maximum size specified in the form';
        case UPLOAD_ERR_PARTIAL:
            return 'The uploaded file was only partially uploaded';
        case UPLOAD_ERR_NO_FILE:
            return 'No file was uploaded';
        case UPLOAD_ERR_NO_TMP_DIR:
            return 'Missing a temporary folder on the server';
        case UPLOAD_ERR_CANT_WRITE:
            return 'Failed to write the file to disk';
        case UPLOAD_ERR_EXTENSION:
            return 'A PHP extension stopped the file upload';
        default:
            return 'Unknown upload error';
    }
}
?>