<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS, GET, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { 
    http_response_code(200); 
    exit(); 
}

include("../db_no_redirect.php");
include("../components/utils.php");

function sanitize($data) { 
    return htmlspecialchars(strip_tags(trim($data))); 
}

// ------------ CREATE WITH BASE64 FILE UPLOAD (UPSERT) ----------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents("php://input"), true);

    $company_id = isset($input['company_id']) ? intval($input['company_id']) : 0;
    $document_name = isset($input['document_name']) ? sanitize($input['document_name']) : '';
    $base64_file = $input['base64_file'] ?? '';

    if (!$company_id || !$document_name || empty($base64_file)) {
        echo json_encode(apiResponse(400, 'company_id, document_name, and base64_file are required.'));
        exit();
    }

    // Check if document already exists
    $check_query = "SELECT document_id, document_path FROM company_document WHERE company_id = ? AND document_name = ?";
    $check_stmt = mysqli_prepare($conn, $check_query);
    mysqli_stmt_bind_param($check_stmt, 'is', $company_id, $document_name);
    mysqli_stmt_execute($check_stmt);
    $check_result = mysqli_stmt_get_result($check_stmt);
    $existing_doc = mysqli_fetch_assoc($check_result);
    mysqli_stmt_close($check_stmt);

    // Decode base64 file data
    if (preg_match('/^data:(.*);base64,/', $base64_file, $matches)) {
        $base64_file = substr($base64_file, strpos($base64_file, ',') + 1);
        $file_mime_type = $matches[1];
    } else {
        $file_mime_type = null;
    }

    $file_data = base64_decode($base64_file);
    if ($file_data === false) {
        echo json_encode(apiResponse(400, 'Invalid base64 file data.'));
        exit();
    }

    // Figure out file extension from MIME
    $ext = 'bin';
    if ($file_mime_type) {
        $mime_map = [
            'application/pdf' => 'pdf',
            'image/jpeg' => 'jpg',
            'image/png' => 'png',
            'image/gif' => 'gif',
            'application/msword' => 'doc',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document' => 'docx',
            'application/vnd.ms-excel' => 'xls',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' => 'xlsx',
        ];
        if (array_key_exists($file_mime_type, $mime_map)) {
            $ext = $mime_map[$file_mime_type];
        }
    }

    $upload_dir = __DIR__ . '/uploads/documents/';
    if (!file_exists($upload_dir)) {
        mkdir($upload_dir, 0755, true);
    }

    $file_name = uniqid('doc_') . '.' . $ext;
    $file_path_server = $upload_dir . $file_name;
    $file_path_db = '/uploads/documents/' . $file_name;

    if (file_put_contents($file_path_server, $file_data) === false) {
        echo json_encode(apiResponse(500, 'Failed to save file on server.'));
        exit();
    }

    if ($existing_doc) {
        // UPDATE existing document
        $document_id = $existing_doc['document_id'];
        $old_file_path = __DIR__ . $existing_doc['document_path'];
        
        $update_query = "UPDATE company_document SET document_path = ? WHERE document_id = ?";
        $update_stmt = mysqli_prepare($conn, $update_query);
        mysqli_stmt_bind_param($update_stmt, 'si', $file_path_db, $document_id);

        if (mysqli_stmt_execute($update_stmt)) {
            // Delete old file if exists
            if (file_exists($old_file_path)) {
                unlink($old_file_path);
            }
            
            echo json_encode(apiResponse(200, "Document updated successfully", [
                'document_id' => $document_id,
                'document_path' => $file_path_db
            ]));
        } else {
            unlink($file_path_server);
            echo json_encode(apiResponse(500, "Database update failed: " . mysqli_error($conn)));
        }
        mysqli_stmt_close($update_stmt);
    } else {
        // INSERT new document
        $insert_query = "INSERT INTO company_document (company_id, document_name, document_path) VALUES (?, ?, ?)";
        $insert_stmt = mysqli_prepare($conn, $insert_query);
        mysqli_stmt_bind_param($insert_stmt, 'iss', $company_id, $document_name, $file_path_db);

        if (mysqli_stmt_execute($insert_stmt)) {
            echo json_encode(apiResponse(201, "Document uploaded successfully", [
                'document_id' => mysqli_insert_id($conn),
                'document_path' => $file_path_db
            ]));
        } else {
            unlink($file_path_server);
            echo json_encode(apiResponse(500, "Database insert failed: " . mysqli_error($conn)));
        }
        mysqli_stmt_close($insert_stmt);
    }
    
    mysqli_close($conn);
    exit();
}

// ------------ READ OPERATIONS ----------------
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $document_id = isset($_GET['document_id']) ? intval($_GET['document_id']) : null;
    $company_id = isset($_GET['company_id']) ? intval($_GET['company_id']) : null;
    $document_name = isset($_GET['document_name']) ? sanitize($_GET['document_name']) : null;

    if ($company_id && $document_name) {
        // Fetch by company_id and document_name
        $query = "SELECT * FROM company_document WHERE company_id = ? AND document_name = ?";
        $stmt = mysqli_prepare($conn, $query);
        mysqli_stmt_bind_param($stmt, 'is', $company_id, $document_name);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        $data = mysqli_fetch_assoc($result);
        if ($data) {
            echo json_encode(apiResponse(200, "Document fetched successfully", $data));
        } else {
            echo json_encode(apiResponse(404, "Document not found"));
        }
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        exit();
    }
    elseif ($document_id) {
        // Fetch by document_id
        $query = "SELECT * FROM company_document WHERE document_id = ?";
        $stmt = mysqli_prepare($conn, $query);
        mysqli_stmt_bind_param($stmt, 'i', $document_id);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        $data = mysqli_fetch_assoc($result);
        if ($data) {
            echo json_encode(apiResponse(200, "Document fetched successfully", $data));
        } else {
            echo json_encode(apiResponse(404, "Document not found"));
        }
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        exit();
    }
    elseif ($company_id) {
        // Fetch all for company_id
        $query = "SELECT * FROM company_document WHERE company_id = ?";
        $stmt = mysqli_prepare($conn, $query);
        mysqli_stmt_bind_param($stmt, 'i', $company_id);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        $rows = [];
        while ($row = mysqli_fetch_assoc($result)) { 
            $rows[] = $row; 
        }
        echo json_encode(apiResponse(200, "Documents fetched successfully", $rows));
        mysqli_stmt_close($stmt);
        mysqli_close($conn);
        exit();
    } else {
        // Fetch all documents
        $query = "SELECT * FROM company_document";
        $result = mysqli_query($conn, $query);
        $rows = [];
        while ($row = mysqli_fetch_assoc($result)) { 
            $rows[] = $row; 
        }
        echo json_encode(apiResponse(200, "All documents fetched successfully", $rows));
        mysqli_close($conn);
        exit();
    }
}

// ------------ UPDATE ----------------
if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $input = json_decode(file_get_contents("php://input"), true);
    $document_id = intval($input['document_id'] ?? 0);

    if (!$document_id) {
        echo json_encode(apiResponse(400, "Document ID is required for update"));
        exit();
    }

    $update_fields = ['document_name', 'document_path', 'company_id'];
    $set_parts = [];
    $params = [];
    $types = '';

    foreach ($update_fields as $field) {
        if (isset($input[$field])) {
            $set_parts[] = "$field = ?";
            if ($field === 'company_id') {
                $params[] = intval($input[$field]);
                $types .= 'i';
            } else {
                $params[] = sanitize($input[$field]);
                $types .= 's';
            }
        }
    }

    if (empty($set_parts)) {
        echo json_encode(apiResponse(400, "No fields to update"));
        exit();
    }

    $params[] = $document_id;
    $types .= 'i';

    $query = "UPDATE company_document SET " . implode(', ', $set_parts) . " WHERE document_id = ?";
    $stmt = mysqli_prepare($conn, $query);
    mysqli_stmt_bind_param($stmt, $types, ...$params);

    if (mysqli_stmt_execute($stmt)) {
        echo json_encode(apiResponse(200, "Document updated successfully"));
    } else {
        echo json_encode(apiResponse(500, "Failed to update document: " . mysqli_error($conn)));
    }

    mysqli_stmt_close($stmt);
    mysqli_close($conn);
    exit();
}

// ------------ DELETE ----------------
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $input = json_decode(file_get_contents("php://input"), true);
    $document_id = isset($_GET['document_id']) ? intval($_GET['document_id']) : intval($input['document_id'] ?? 0);

    if (!$document_id) {
        echo json_encode(apiResponse(400, "Document ID is required for delete"));
        exit();
    }

    // Get document path before deleting
    $select_query = "SELECT document_path FROM company_document WHERE document_id = ?";
    $select_stmt = mysqli_prepare($conn, $select_query);
    mysqli_stmt_bind_param($select_stmt, 'i', $document_id);
    mysqli_stmt_execute($select_stmt);
    $result = mysqli_stmt_get_result($select_stmt);
    $doc_data = mysqli_fetch_assoc($result);
    mysqli_stmt_close($select_stmt);

    if ($doc_data) {
        $file_path = __DIR__ . $doc_data['document_path'];
        
        // Delete from database
        $delete_query = "DELETE FROM company_document WHERE document_id = ?";
        $delete_stmt = mysqli_prepare($conn, $delete_query);
        mysqli_stmt_bind_param($delete_stmt, 'i', $document_id);

        if (mysqli_stmt_execute($delete_stmt)) {
            // Delete file from server
            if (file_exists($file_path)) {
                unlink($file_path);
            }
            echo json_encode(apiResponse(200, "Document deleted successfully"));
        } else {
            echo json_encode(apiResponse(500, "Failed to delete document: " . mysqli_error($conn)));
        }
        mysqli_stmt_close($delete_stmt);
    } else {
        echo json_encode(apiResponse(404, "Document not found"));
    }

    mysqli_close($conn);
    exit();
}

// ------------ METHOD NOT ALLOWED ------------
http_response_code(405);
echo json_encode(apiResponse(405, "Method Not Allowed"));
exit();
?>
