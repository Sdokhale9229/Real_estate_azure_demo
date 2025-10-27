<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

include("../db_no_redirect.php");

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    
    $customer_id = $_GET['customer_id'] ?? null;
    $payment_plan_id = $_GET['payment_plan_id'] ?? null;

    if (!$customer_id || empty($customer_id)) {
        echo json_encode(["status" => false, "message" => "Customer ID is required"]);
        exit;
    }

    // Build query based on provided parameters
    if ($payment_plan_id) {
        // Get specific demand letter for customer and payment plan
        $sql = "SELECT dl.*, 
                       c.name as customer_name, c.email as customer_email, c.contact as customer_mobile,
                       f.flat_no, f.configuration, f.floor, f.wing_name,
                       p.name as property_name
                FROM customer_demand_letter dl
                LEFT JOIN customer c ON dl.customer_id = c.id
                LEFT JOIN flat f ON c.flat = f.id
                LEFT JOIN property p ON f.property_id = p.id
                WHERE dl.customer_id = ? AND dl.payment_plan_id = ?
                ORDER BY dl.generated_date DESC
                LIMIT 1";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("ii", $customer_id, $payment_plan_id);
    } else {
        // Get all demand letters for customer
        $sql = "SELECT dl.*, 
                       c.name as customer_name, c.email as customer_email, c.contact as customer_mobile,
                       f.flat_no, f.configuration, f.floor, f.wing_name,
                       p.name as property_name
                FROM customer_demand_letter dl
                LEFT JOIN customer c ON dl.customer_id = c.id
                LEFT JOIN flat f ON c.flat = f.id
                LEFT JOIN property p ON f.property_id = p.id
                WHERE dl.customer_id = ?
                ORDER BY dl.generated_date DESC";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("i", $customer_id);
    }

    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $letters = [];
        
        while ($row = $result->fetch_assoc()) {
            // Convert database path to full URL
            $filename = basename($row['pdf_path']);
            $file_url = 'https://uponlytech.com/uponly_one_realestate_uat_backend/documents/customers/' . $customer_id . '/' . $filename;
            
            // Check if file exists
            $local_path = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $row['pdf_path']);
            $file_exists = file_exists($local_path);
            
            $letters[] = [
                'letter_id' => $row['id'],
                'customer_id' => $row['customer_id'],
                'payment_plan_id' => $row['payment_plan_id'],
                'customer_name' => $row['customer_name'],
                'customer_email' => $row['customer_email'],
                'customer_mobile' => $row['customer_mobile'],
                'flat_no' => $row['flat_no'],
                'configuration' => $row['configuration'],
                'floor' => $row['floor'],
                'wing_name' => $row['wing_name'],
                'property_name' => $row['property_name'],
                'building_name' => $row['building_name'],
                'location' => $row['location'],
                'total_non_gst_amount' => $row['total_non_gst_amount'],
                'total_gst_amount' => $row['total_gst_amount'],
                'total_paid_amount' => $row['total_paid_amount'],
                'balance_non_gst' => $row['balance_non_gst'],
                'balance_gst' => $row['balance_gst'],
                'pdf_path' => $row['pdf_path'],
                'pdf_url' => $file_url,
                'pdf_filename' => $row['pdf_filename'],
                'file_exists' => $file_exists,
                'is_signed' => $row['is_signed'],
                'generated_date' => $row['generated_date'],
                'status' => $row['status'] ?? 'generated',
                'last_updated' => $row['last_updated']
            ];
        }
        
        $stmt->close();
        
        if ($payment_plan_id) {
            // Single letter request
            http_response_code(200);
            echo json_encode([
                'status' => true,
                'message' => 'Demand letter found',
                'data' => $letters[0]
            ]);
        } else {
            // Multiple letters request
            http_response_code(200);
            echo json_encode([
                'status' => true,
                'message' => 'Demand letters found',
                'count' => count($letters),
                'data' => $letters
            ]);
        }
    } else {
        http_response_code(404);
        echo json_encode([
            'status' => false,
            'message' => 'No demand letter found for this customer'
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