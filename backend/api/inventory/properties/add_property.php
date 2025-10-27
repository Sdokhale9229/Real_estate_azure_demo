<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");

$siteroot = $_SERVER['DOCUMENT_ROOT'];
include("../../db_no_redirect.php");
include("../../components/utils.php");

// Validation rules, including optional URLs and rera_number
$validationRules = [
    'name' => '/^.+$/',
    'description' => '/^.+$/',
    'country' => '/^.+$/',
    'state' => '/^.+$/',
    'city' => '/^.+$/',
    'address' => '/^.+$/',
    'type' => '/^.+$/',
    'category' => '/^.+$/',
    'size' => '/^\d+$/',
    'year_built' => '/^\d{4}$/',
    'parking_available' => '/^(0|1)$/',
    // 'amenities' => '/^.+$/',
    'owner_name' => '/^.+$/',
    'owner_mobile_number' => '/^\d{10}$/',
    'areamin' => '/^\d+$/',
    'areamax' => '/^\d+$/',
    'costmin' => '/^\d+$/',
    'costmax' => '/^\d+$/',
    'project_status' => '/^(Completed|Ongoing)$/',
    'rera_number' => '/^[A-Za-z0-9\/-]+$/',
    'facebook_url' => '/^$|^https?:\/\/[^\s]+$/',
    'instagram_url' => '/^$|^https?:\/\/[^\s]+$/',
    'whatsapp_url' => '/^$|^https?:\/\/[^\s]+$/'
];

// GET for dropdowns
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $data = json_decode(file_get_contents('php://input'), true);

    $property_category = array_map(function($r) {
        return ['name' => $r['property_category']];
    }, query_call_all_rows($conn, "SELECT DISTINCT property_category FROM property_type"));

    $property_type = array_map(function($r) {
        return ['name' => $r['property_type']];
    }, query_call_all_rows($conn, "SELECT property_type FROM property_type"));

    $amenities = array_map(function($r) {
        return ['name' => $r['amenities']];
    }, query_call_all_rows($conn, "SELECT amenities FROM property_amenities"));

    $configuration = array_map(function($r) {
        return ['name' => $r['configuration']];
    }, query_call_all_rows($conn, "SELECT DISTINCT configuration FROM configuration"));

    $options = [
        'property_category' => $property_category,
        'property_type' => $property_type,
        'amenities' => $amenities,
        'configuration' => $configuration
    ];

    echo json_encode(apiResponse(200, "Success", $options, true));
    exit;
}

// POST for adding a property
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = $_POST;
    $errors = [];

    // Validate configuration array and sanitize
    if (!isset($data['configuration']) || !is_array($data['configuration']) || empty($data['configuration'])) {
        $errors[] = 'configuration_missing';
    } else {
        $sanitizedConfigurations = [];
        foreach ($data['configuration'] as $config) {
            if (!is_string($config)) {
                $errors[] = 'configuration_invalid_type';
                break;
            }
            $config = htmlspecialchars(strip_tags(trim($config)), ENT_QUOTES, 'UTF-8');
            if (strlen($config) > 255) {
                $errors[] = 'configuration_too_long';
                break;
            }
            $sanitizedConfigurations[] = $config;
        }
        $data['configuration'] = implode(", ", $sanitizedConfigurations);
    }

    // Set optional fields if missing and validate all
    $data['facebook_url'] = isset($data['facebook_url']) ? trim($data['facebook_url']) : '';
    $data['instagram_url'] = isset($data['instagram_url']) ? trim($data['instagram_url']) : '';
    $data['whatsapp_url'] = isset($data['whatsapp_url']) ? trim($data['whatsapp_url']) : '';
    $data['rera_number'] = isset($data['rera_number']) ? trim($data['rera_number']) : '';

    foreach ($validationRules as $field => $regex) {
        if (isset($data[$field]) && $data[$field] !== '') {
            if (!preg_match($regex, $data[$field])) {
                $errors[] = $field;
            }
        } elseif (!in_array($field, ['facebook_url', 'instagram_url', 'whatsapp_url', 'rera_number']) && (!isset($data[$field]) || $data[$field] === '')) {
            $errors[] = $field;
        }
    }

    if (count($errors)) {
        echo json_encode(['status' => 400, 'message' => 'Validation failed.', 'errors' => $errors]);
        exit;
    }

    // Insert property record with rera_number
    $query = "INSERT INTO `property` 
        (`name`, `description`, `country`, `state`, `city`, `address`, `type`, `category`, `size`, `year_built`, `parking_available`, `amenities`, `owner_name`, `owner_mobile_number`, `areamin`, `areamax`, `costmin`, `costmax`, `configuration`, `project_status`, `rera_number`, `facebook_url`, `instagram_url`, `whatsapp_url`)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = mysqli_prepare($conn, $query);
    if (!$stmt) {
        echo json_encode(['status' => 500, 'message' => 'Failed to prepare statement.', 'error' => mysqli_error($conn)]);
        exit;
    }

    // 24 parameters total: s=string, i=integer
    // Count: name(1) desc(2) country(3) state(4) city(5) address(6) type(7) category(8) size(9) year_built(10) 
    //        parking(11) amenities(12) owner_name(13) owner_mobile(14) areamin(15) areamax(16) costmin(17) 
    //        costmax(18) config(19) status(20) rera(21) facebook(22) instagram(23) whatsapp(24)
    mysqli_stmt_bind_param(
        $stmt, 'ssssssssiiisssiiiissssss',
        $data['name'],                  // 1 - string
        $data['description'],           // 2 - string
        $data['country'],               // 3 - string
        $data['state'],                 // 4 - string
        $data['city'],                  // 5 - string
        $data['address'],               // 6 - string
        $data['type'],                  // 7 - string
        $data['category'],              // 8 - string
        $data['size'],                  // 9 - integer
        $data['year_built'],            // 10 - integer
        $data['parking_available'],     // 11 - integer
        $data['amenities'],             // 12 - string
        $data['owner_name'],            // 13 - string
        $data['owner_mobile_number'],   // 14 - string
        $data['areamin'],               // 15 - integer
        $data['areamax'],               // 16 - integer
        $data['costmin'],               // 17 - integer
        $data['costmax'],               // 18 - integer
        $data['configuration'],         // 19 - string
        $data['project_status'],        // 20 - string
        $data['rera_number'],           // 21 - string
        $data['facebook_url'],          // 22 - string
        $data['instagram_url'],         // 23 - string
        $data['whatsapp_url']           // 24 - string
    );
    $result = mysqli_stmt_execute($stmt);
    if (!$result) {
        echo json_encode(['status' => 500, 'message' => 'Failed to execute statement.', 'error' => mysqli_stmt_error($stmt)]);
        exit;
    }
    $propertyId = mysqli_insert_id($conn);

    // Directories: create as required
    $propertyName = preg_replace('/[^a-zA-Z0-9_-]/', '_', $data['name']);
    $imagesBaseDir = "../../../images/property/";
    $documentsBaseDir = "../../../documents/properties/";
    $plansBaseDir = "../../../documents/property_plans/";
    $imagesPropertyDir = $imagesBaseDir . $propertyName . '_' . $propertyId;
    $documentsPropertyDir = $documentsBaseDir . $propertyId;
    $plansPropertyDir = $plansBaseDir . $propertyId;

    foreach ([$imagesPropertyDir, $documentsPropertyDir, $plansPropertyDir] as $dir) {
        if (!file_exists($dir)) mkdir($dir, 0777, true);
    }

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

    // Images - Save to property_images table
    $imageKeys = ['gallery1', 'gallery2', 'gallery3', 'gallery4', 'coverphoto', 'ownerphoto'];
    $imagesUploaded = 0;
    foreach ($imageKeys as $key) {
        if (isset($_FILES[$key]) && $_FILES[$key]['error'] === UPLOAD_ERR_OK) {
            // Keep original filename as key.jpg (e.g., gallery1.jpg, coverphoto.jpg)
            $fileName = $key . '.jpg';
            $relativePath = "images/property/" . $propertyName . '_' . $propertyId . '/' . $fileName;
            $dest = "../../../" . $relativePath;
            
            if (compressAndSaveImage($_FILES[$key]['tmp_name'], $dest)) {
                // Determine image type
                $imageType = in_array($key, ['gallery1', 'gallery2', 'gallery3', 'gallery4']) ? 'gallery' : $key;
                
                // Insert into property_images table
                $imgQuery = "INSERT INTO `property_images` (`property_id`, `image_type`, `image_path`, `uploaded_at`) VALUES (?, ?, ?, NOW())";
                $imgStmt = mysqli_prepare($conn, $imgQuery);
                mysqli_stmt_bind_param($imgStmt, 'iss', $propertyId, $imageType, $relativePath);
                mysqli_stmt_execute($imgStmt);
                mysqli_stmt_close($imgStmt);
                $imagesUploaded++;
            } else {
                echo json_encode(['status'=>500,'message'=>'Image error','file'=>$key]);
                exit;
            }
        }
    }

    // Handle general documents - Save to property_documents table
    $documentsUploaded = 0;
    if (isset($_FILES['documents'])) {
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
                $relativePath = "documents/properties/" . $propertyId . '/' . $uniqueName;
                $destination = "../../../" . $relativePath;
                
                if (move_uploaded_file($tmpName, $destination)) {
                    // Insert into property_documents table
                    $docQuery = "INSERT INTO `property_documents` (`property_id`, `document_name`, `document_path`, `document_type`, `uploaded_at`) VALUES (?, ?, ?, ?, NOW())";
                    $docStmt = mysqli_prepare($conn, $docQuery);
                    mysqli_stmt_bind_param($docStmt, 'isss', $propertyId, $sanitizedName, $relativePath, $extension);
                    mysqli_stmt_execute($docStmt);
                    mysqli_stmt_close($docStmt);
                    $documentsUploaded++;
                } else {
                    echo json_encode(['status'=>500,'message'=>'Document upload error','file'=>$fileName]);
                    exit;
                }
            }
        }
    }

    // Base64 property plans - Already saved to property_plan table (keeping existing logic)
    $plansUploaded = 0;
    if (isset($data['plans'])) {
        $plansData = json_decode($data['plans'], true);
        if (is_array($plansData)) {
            foreach ($plansData as $plan) {
                $plan_name = preg_replace('/[^a-zA-Z0-9_-]/', '_', $plan['name']);
                $unique_file = $plan_name . '_' . uniqid() . '.pdf';
                $relative_path = "documents/property_plans/" . $propertyId . '/' . $unique_file;
                $file_path = "../../../" . $relative_path;

                $plan_base64 = $plan['file'];
                if (strpos($plan_base64, ',') !== false) list(, $plan_base64) = explode(',', $plan_base64);
                $file_data = base64_decode($plan_base64, true);
                
                if ($file_data && file_put_contents($file_path, $file_data)) {
                    // Insert into property_plan table (existing table)
                    $planQuery = "INSERT INTO `property_plan` (`property_id`, `plan_name`, `plan_file_path`, `uploaded_at`) VALUES (?, ?, ?, NOW())";
                    $planStmt = mysqli_prepare($conn, $planQuery);
                    mysqli_stmt_bind_param($planStmt, 'iss', $propertyId, $plan_name, $relative_path);
                    mysqli_stmt_execute($planStmt);
                    mysqli_stmt_close($planStmt);
                    $plansUploaded++;
                }
            }
        }
    }

    echo json_encode([
        'status' => 201,
        'message' => 'Property added successfully.',
        'property_id' => $propertyId,
        'images_uploaded' => $imagesUploaded,
        'documents_uploaded' => $documentsUploaded,
        'plans_uploaded' => $plansUploaded
    ]);
    mysqli_close($conn);
    exit;
}

// OPTIONS
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}
// All other methods forbidden
else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}
?>