<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = $_POST;

    if (empty($data['id'])) {
        echo json_encode(apiResponse(400, "Invalid Property ID", [], true));
        exit;
    }

    if (!preg_match('/^[0-9]+$/', $data['id'])) {
        echo json_encode(apiResponse(400, "Invalid Property ID. It should be a number.", [], true));
        exit;
    }

    $id = intval($data['id']);
    $changesMade = [];

    // Check if property exists
    $propertyCheck = query_call_single_row($conn, "SELECT name FROM property WHERE id = " . $id);
    if (!$propertyCheck) {
        echo json_encode(apiResponse(404, "Property not found", [], true));
        exit;
    }

    // Fields allowed to update
    $allowedTextFields = [
        'name', 'description', 'country', 'state', 'city', 'address', 'type', 'category', 
        'size', 'year_built', 'parking_available', 'amenities', 'owner_name', 'owner_mobile_number',
        'areamin', 'areamax', 'costmin', 'costmax', 'configuration', 'project_status', 
        'rera_number', 'facebook_url', 'instagram_url', 'whatsapp_url'
    ];

    // Update name with folder rename
    if (isset($data['name']) && $data['name'] !== $propertyCheck['name']) {
        $oldname = $propertyCheck['name'];
        $newname = $data['name'];
        $oldFolder = "../../../images/property/" . preg_replace('/[^a-zA-Z0-9_-]/', '_', $oldname) . '_' . $id;
        $newFolder = "../../../images/property/" . preg_replace('/[^a-zA-Z0-9_-]/', '_', $newname) . '_' . $id;
        
        if (file_exists($oldFolder) && !rename($oldFolder, $newFolder)) {
            echo json_encode(apiResponse(500, "Failed to rename property directory.", [], true));
            exit;
        }
        
        // Update image paths in property_images table
        $conn->query("UPDATE property_images SET image_path = REPLACE(image_path, 
            'images/property/" . preg_replace('/[^a-zA-Z0-9_-]/', '_', $oldname) . '_' . $id . "', 
            'images/property/" . preg_replace('/[^a-zA-Z0-9_-]/', '_', $newname) . '_' . $id . "') 
            WHERE property_id = $id");
        
        $stmt = $conn->prepare("UPDATE property SET name = ? WHERE id = ?");
        $stmt->bind_param("si", $newname, $id);
        $stmt->execute();
        $changesMade['name'] = $newname;
    }

    // Handle configuration separately (array to comma-separated string)
    if (isset($data['configuration']) && is_array($data['configuration'])) {
        $sanitizedConfigurations = [];
        foreach ($data['configuration'] as $config) {
            $config = htmlspecialchars(strip_tags(trim($config)), ENT_QUOTES, 'UTF-8');
            if (strlen($config) <= 255) {
                $sanitizedConfigurations[] = $config;
            }
        }
        $configString = implode(", ", $sanitizedConfigurations);
        $stmt = $conn->prepare("UPDATE property SET configuration = ? WHERE id = ?");
        $stmt->bind_param("si", $configString, $id);
        $stmt->execute();
        $changesMade['configuration'] = $configString;
    }

    // Update simple text fields
    $textFieldMapping = [
        'description' => 'description',
        'country' => 'country',
        'state' => 'state',
        'city' => 'city',
        'address' => 'address',
        'type' => 'type',
        'category' => 'category',
        'size' => 'size',
        'year_built' => 'year_built',
        'parking_available' => 'parking_available',
        'amenities' => 'amenities',
        'owner_name' => 'owner_name',
        'owner_mobile_number' => 'owner_mobile_number',
        'areamin' => 'areamin',
        'areamax' => 'areamax',
        'costmin' => 'costmin',
        'costmax' => 'costmax',
        'project_status' => 'project_status',
        'rera_number' => 'rera_number',
        'facebook_url' => 'facebook_url',
        'instagram_url' => 'instagram_url',
        'whatsapp_url' => 'whatsapp_url'
    ];

    foreach ($textFieldMapping as $postKey => $dbColumn) {
        if (isset($data[$postKey])) {
            $value = $data[$postKey];
            
            // Determine bind type based on field
            $intFields = ['size', 'year_built', 'parking_available', 'areamin', 'areamax', 'costmin', 'costmax'];
            $bindType = in_array($postKey, $intFields) ? 'ii' : 'si';
            
            $stmt = $conn->prepare("UPDATE property SET $dbColumn = ? WHERE id = ?");
            if ($bindType === 'ii') {
                $value = intval($value);
                $stmt->bind_param("ii", $value, $id);
            } else {
                $stmt->bind_param("si", $value, $id);
            }
            $stmt->execute();
            $changesMade[$postKey] = $value;
        }
    }

    // Helper functions
    function sanitizeFileName($name) {
        return preg_replace("/[^a-zA-Z0-9_\.-]/", "_", basename($name));
    }
    
    function compressAndSaveImage($source, $destination, $quality = 75) {
        $info = getimagesize($source);
        $mime = $info['mime'];
        switch ($mime) {
            case 'image/jpeg': $img = imagecreatefromjpeg($source); break;
            case 'image/png':
                $img = imagecreatefrompng($source);
                $bg = imagecreatetruecolor(imagesx($img), imagesy($img));
                $white = imagecolorallocate($bg, 255, 255, 255);
                imagefilledrectangle($bg, 0, 0, imagesx($img), imagesy($img), $white);
                imagecopy($bg, $img, 0, 0, 0, 0, imagesx($img), imagesy($img));
                imagedestroy($img); $img = $bg;
                break;
            case 'image/gif': $img = imagecreatefromgif($source); break;
            default: return false;
        }
        $saved = imagejpeg($img, $destination, $quality);
        imagedestroy($img); return $saved;
    }

    // Handle image updates
    $imageKeys = ['gallery1', 'gallery2', 'gallery3', 'gallery4', 'coverphoto', 'ownerphoto'];
    $propertyName = query_call_single_row($conn, "SELECT name FROM property WHERE id = " . $id)['name'];
    $imagesPropertyDir = "../../../images/property/" . preg_replace('/[^a-zA-Z0-9_-]/', '_', $propertyName) . '_' . $id;
    
    if (!file_exists($imagesPropertyDir)) {
        mkdir($imagesPropertyDir, 0777, true);
    }

    foreach ($imageKeys as $key) {
        if (isset($_FILES[$key]) && $_FILES[$key]['error'] === UPLOAD_ERR_OK) {
            $fileName = $key . '.jpg';
            $relativePath = "images/property/" . preg_replace('/[^a-zA-Z0-9_-]/', '_', $propertyName) . '_' . $id . '/' . $fileName;
            $dest = "../../../" . $relativePath;
            
            // Delete old image if exists
            if (file_exists($dest)) {
                unlink($dest);
            }
            
            if (compressAndSaveImage($_FILES[$key]['tmp_name'], $dest)) {
                $imageType = in_array($key, ['gallery1', 'gallery2', 'gallery3', 'gallery4']) ? 'gallery' : $key;
                
                // Check if image record exists, update or insert
                $existingImage = query_call_single_row($conn, 
                    "SELECT id FROM property_images WHERE property_id = $id AND image_type = '$imageType' AND image_path LIKE '%$fileName'");
                
                if ($existingImage) {
                    // Update existing record
                    $stmt = $conn->prepare("UPDATE property_images SET image_path = ?, uploaded_at = NOW() WHERE id = ?");
                    $stmt->bind_param("si", $relativePath, $existingImage['id']);
                    $stmt->execute();
                } else {
                    // Insert new record
                    $stmt = $conn->prepare("INSERT INTO property_images (property_id, image_type, image_path, uploaded_at) VALUES (?, ?, ?, NOW())");
                    $stmt->bind_param("iss", $id, $imageType, $relativePath);
                    $stmt->execute();
                }
                
                $changesMade[$key] = $fileName;
            }
        }
    }

    // Handle documents update
    if (isset($_FILES['documents'])) {
        $documentsPropertyDir = "../../../documents/properties/" . $id;
        if (!file_exists($documentsPropertyDir)) {
            mkdir($documentsPropertyDir, 0777, true);
        }

        $docFiles = $_FILES['documents'];
        $docCount = is_array($docFiles['name']) ? count($docFiles['name']) : 1;
        
        for ($i = 0; $i < $docCount; $i++) {
            $error = is_array($docFiles['error']) ? $docFiles['error'][$i] : $docFiles['error'];
            
            if ($error === UPLOAD_ERR_OK) {
                $tmpName = is_array($docFiles['tmp_name']) ? $docFiles['tmp_name'][$i] : $docFiles['tmp_name'];
                $fileName = is_array($docFiles['name']) ? $docFiles['name'][$i] : $docFiles['name'];
                
                $sanitizedName = sanitizeFileName($fileName);
                $extension = pathinfo($sanitizedName, PATHINFO_EXTENSION);
                $uniqueName = pathinfo($sanitizedName, PATHINFO_FILENAME) . '_' . uniqid() . '.' . $extension;
                $relativePath = "documents/properties/" . $id . '/' . $uniqueName;
                $destination = "../../../" . $relativePath;
                
                if (move_uploaded_file($tmpName, $destination)) {
                    // Insert into property_documents table
                    $stmt = $conn->prepare("INSERT INTO property_documents (property_id, document_name, document_path, document_type, uploaded_at) VALUES (?, ?, ?, ?, NOW())");
                    $stmt->bind_param("isss", $id, $sanitizedName, $relativePath, $extension);
                    $stmt->execute();
                    $changesMade['documents'][] = $sanitizedName;
                }
            }
        }
    }

    // Handle property plans update
    if (isset($data['plans'])) {
        $plans = json_decode($data['plans'], true);
        if (is_array($plans)) {
            $plansBaseDir = "../../../documents/property_plans/" . $id;
            if (!file_exists($plansBaseDir)) {
                mkdir($plansBaseDir, 0777, true);
            }

            // Delete old plans for this property
            $oldPlans = query_call_all_rows($conn, "SELECT plan_file_path FROM property_plan WHERE property_id = $id");
            foreach ($oldPlans as $oldPlan) {
                $filePath = "../../../" . $oldPlan['plan_file_path'];
                if (file_exists($filePath)) {
                    unlink($filePath);
                }
            }
            $conn->query("DELETE FROM property_plan WHERE property_id = $id");

            // Insert new plans
            foreach ($plans as $plan) {
                if (!isset($plan['name']) || !isset($plan['file'])) continue;
                
                $plan_name = preg_replace('/[^a-zA-Z0-9_-]/', '_', $plan['name']);
                $unique_file = $plan_name . '_' . uniqid() . '.pdf';
                $relative_path = "documents/property_plans/" . $id . '/' . $unique_file;
                $file_path = "../../../" . $relative_path;

                $plan_base64 = $plan['file'];
                if (strpos($plan_base64, ',') !== false) {
                    list(, $plan_base64) = explode(',', $plan_base64);
                }
                $file_data = base64_decode($plan_base64, true);

                if ($file_data && file_put_contents($file_path, $file_data)) {
                    $stmt = $conn->prepare("INSERT INTO property_plan (property_id, plan_name, plan_file_path, uploaded_at) VALUES (?, ?, ?, NOW())");
                    $stmt->bind_param("iss", $id, $plan_name, $relative_path);
                    $stmt->execute();
                    $changesMade['plans'][] = $plan_name;
                }
            }
        }
    }

    echo json_encode(apiResponse(200, "Property updated successfully.", $changesMade));
    exit;
}

elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header('HTTP/1.1 405 Method Not Allowed');
    header('Allow: POST');
    echo json_encode(apiResponse(405, "Method Not Allowed. Only POST is supported.", [], true));
    exit;
}
?>