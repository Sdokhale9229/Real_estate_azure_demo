<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

include("../db_no_redirect.php");

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    
    $customer_id = $_GET['customer_id'] ?? null;

    if (!$customer_id || empty($customer_id)) {
        echo json_encode(["status" => false, "message" => "Customer ID is required"]);
        exit;
    }

    $sql = "SELECT wl.*, 
                   c.name as customer_name, 
                   c.email as customer_email, 
                   c.contact as customer_mobile
            FROM welcome_letter wl
            LEFT JOIN customer c ON wl.customer_id = c.id
            WHERE wl.customer_id = ?
            ORDER BY wl.generated_date DESC";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $customer_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $letters = [];
        
        while ($row = $result->fetch_assoc()) {
            $filename = basename($row['pdf_path']);
            $file_url = 'https://uponlytech.com/uponly_one_realestate_uat_backend/documents/customers/' . $customer_id . '/' . $filename;
            
            $local_path = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $row['pdf_path']);
            $file_exists = file_exists($local_path);
            
            $letters[] = [
                'letter_id' => $row['id'],
                'customer_id' => $row['customer_id'],
                'customer_name' => $row['customer_name'],
                'customer_email' => $row['customer_email'],
                'customer_mobile' => $row['customer_mobile'],
                'pdf_path' => $row['pdf_path'],
                'file_url' => $file_url,
                'file_name' => $filename,
                'file_exists' => $file_exists,
                'generated_date' => $row['generated_date'],
                'status' => $row['status'],
                'created_at' => $row['created_at']
            ];
        }
        
        $stmt->close();
        
        http_response_code(200);
        echo json_encode([
            'status' => true,
            'message' => 'Welcome letters found',
            'count' => count($letters),
            'data' => $letters
        ]);
    } else {
        http_response_code(404);
        echo json_encode([
            'status' => false,
            'message' => 'No welcome letter found for this customer'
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
