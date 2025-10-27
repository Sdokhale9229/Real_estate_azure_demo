<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include("../db_no_redirect.php");

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents('php://input'), true);
    $letter_id = $data['letter_id'] ?? null;
    $customer_id = $data['customer_id'] ?? null;

    if (!$letter_id && !$customer_id) {
        echo json_encode(["status" => false, "message" => "letter_id or customer_id is required"]);
        exit;
    }

    // Fetch letter
    if ($letter_id) {
        $sql_letter = "SELECT * FROM welcome_letter WHERE id = ?";
        $stmt_letter = $conn->prepare($sql_letter);
        $stmt_letter->bind_param("i", $letter_id);
    } else {
        $sql_letter = "SELECT * FROM welcome_letter WHERE customer_id = ? ORDER BY generated_date DESC LIMIT 1";
        $stmt_letter = $conn->prepare($sql_letter);
        $stmt_letter->bind_param("i", $customer_id);
    }
    
    $stmt_letter->execute();
    $result_letter = $stmt_letter->get_result();

    if ($result_letter->num_rows == 0) {
        echo json_encode(["status" => false, "message" => "Welcome letter not found"]);
        exit;
    }

    $letter = $result_letter->fetch_assoc();
    $customer_id = $letter['customer_id'];
    $stmt_letter->close();

    // Fetch customer
    $sql_customer = "SELECT * FROM customer WHERE id = ?";
    $stmt_customer = $conn->prepare($sql_customer);
    $stmt_customer->bind_param("i", $customer_id);
    $stmt_customer->execute();
    $result_customer = $stmt_customer->get_result();

    if ($result_customer->num_rows > 0) {
        $customer = $result_customer->fetch_assoc();
    } else {
        echo json_encode(["status" => false, "message" => "Customer not found"]);
        exit;
    }
    $stmt_customer->close();

    if (empty($customer['email'])) {
        echo json_encode(["status" => false, "message" => "Customer email not found"]);
        exit;
    }

    // Check PDF file
    $pdf_full_path = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $letter['pdf_path']);
    
    if (!file_exists($pdf_full_path)) {
        echo json_encode(["status" => false, "message" => "PDF file not found"]);
        exit;
    }

    // Send email
    require_once "Mail/phpmailer/PHPMailerAutoload.php";
    $mail = new PHPMailer;
    $mail->isSMTP();
    $mail->Host = "uponlytech.com";
    $mail->SMTPAuth = true;
    $mail->Username = "bd@uponlytech.com";
    $mail->Password = "bduponlytech@321";
    $mail->SMTPSecure = "tls";
    $mail->Port = 587;
    $mail->From = "bd@uponlytech.com";
    $mail->FromName = "Uponly";
    $mail->addAddress($customer['email']);
    
    $pdf_filename = basename($letter['pdf_path']);
    $mail->addAttachment($pdf_full_path, $pdf_filename);
    $mail->isHTML(true);
    $mail->Subject = "Welcome Letter - Your Journey Begins!";
    
    $emailBody = "<html><head><title>Welcome Letter</title></head><body>
                  <p>Dear " . ($customer['name'] ?? 'Customer') . ",</p>
                  <p>Welcome to our family! We are delighted to have you with us.</p>
                  <p>Please find attached your Welcome Letter with important information about your property and our services.</p>
                  <p>If you have any questions, please don't hesitate to reach out to us.</p>
                  <p>Best Regards,<br>Customer Support Team</p>
                  </body></html>";
    
    $mail->Body = $emailBody;
    $mail->AltBody = "Please find your Welcome Letter attached.";
    
    if ($mail->send()) {
        $sql_update = "UPDATE welcome_letter SET status = 'sent' WHERE id = ?";
        $stmt_update = $conn->prepare($sql_update);
        $stmt_update->bind_param("i", $letter['id']);
        $stmt_update->execute();
        $stmt_update->close();
        
        http_response_code(200);
        echo json_encode([
            'status' => true,
            'message' => 'Welcome letter sent successfully',
            'sent_to' => $customer['email']
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'status' => false,
            'message' => 'Failed to send email: ' . $mail->ErrorInfo
        ]);
    }
    
    mysqli_close($conn);
}
?>
