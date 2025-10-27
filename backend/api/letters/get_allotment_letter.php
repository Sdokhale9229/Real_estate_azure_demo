<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

include("../db_no_redirect.php");

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    
    $customer_id = $_GET['customer_id'] ?? null;
    $flat_id = $_GET['flat_id'] ?? null;

    if (!$customer_id || empty($customer_id)) {
        echo json_encode(["status" => false, "message" => "Customer ID is required"]);
        exit;
    }

    // Build query based on provided parameters
    if ($flat_id) {
        // Get specific letter for customer and flat
        $sql = "SELECT al.*, 
                       c.name as customer_name, c.email as customer_email, c.contact as customer_mobile,
                       f.flat_no, f.configuration, f.floor, f.wing_name,
                       p.name as property_name
                FROM allotment_letters al
                LEFT JOIN customer c ON al.customer_id = c.id
                LEFT JOIN flat f ON al.flat_id = f.id
                LEFT JOIN property p ON f.property_id = p.id
                WHERE al.customer_id = ? AND al.flat_id = ?
                ORDER BY al.generated_date DESC
                LIMIT 1";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("ii", $customer_id, $flat_id);
    } else {
        // Get all letters for customer
        $sql = "SELECT al.*, 
                       c.name as customer_name, c.email as customer_email, c.contact as customer_mobile,
                       f.flat_no, f.configuration, f.floor, f.wing_name,
                       p.name as property_name
                FROM allotment_letters al
                LEFT JOIN customer c ON al.customer_id = c.id
                LEFT JOIN flat f ON al.flat_id = f.id
                LEFT JOIN property p ON f.property_id = p.id
                WHERE al.customer_id = ?
                ORDER BY al.generated_date DESC";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("i", $customer_id);
    }

    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $letters = [];
        
        while ($row = $result->fetch_assoc()) {
            // Convert database path to full URL
            $filename = basename($row['file_path']);
            $file_url = 'https://uponlytech.com/uponly_one_realestate_uat_backend/documents/customers/' . $customer_id . '/' . $filename;
            
            // Check if file exists
            $local_path = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $row['file_path']);
            $file_exists = file_exists($local_path);
            
            $letters[] = [
                'letter_id' => $row['id'],
                'customer_id' => $row['customer_id'],
                'customer_name' => $row['customer_name'],
                'customer_email' => $row['customer_email'],
                'customer_mobile' => $row['customer_mobile'],
                'flat_id' => $row['flat_id'],
                'flat_no' => $row['flat_no'],
                'configuration' => $row['configuration'],
                'floor' => $row['floor'],
                'wing_name' => $row['wing_name'],
                'property_name' => $row['property_name'],
                'file_path' => $row['file_path'],
                'file_url' => $file_url,
                'file_name' => $filename,
                'file_exists' => $file_exists,
                'generated_date' => $row['generated_date'],
                'status' => $row['status'],
                'created_at' => $row['created_at']
            ];
        }
        
        $stmt->close();
        
        if ($flat_id) {
            // Single letter request
            http_response_code(200);
            echo json_encode([
                'status' => true,
                'message' => 'Allotment letter found',
                'data' => $letters[0]
            ]);
        } else {
            // Multiple letters request
            http_response_code(200);
            echo json_encode([
                'status' => true,
                'message' => 'Allotment letters found',
                'count' => count($letters),
                'data' => $letters
            ]);
        }
    } else {
        http_response_code(404);
        echo json_encode([
            'status' => false,
            'message' => 'No allotment letter found for this customer'
        ]);
    }
    
    mysqli_close($conn);
} else {
    http_response_code(405);
    echo json_encode([
        'status' => false,
        'message' => 'Method not allowed. Use GET request.'
    ]);
}
?>
