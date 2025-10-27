<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include("../db_no_redirect.php");

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents('php://input'), true);
    $agreement_id = $data['agreement_id'] ?? null;
    $customer_id = $data['customer_id'] ?? null;
    $flat_id = $data['flat_id'] ?? null;

    if (!$agreement_id && (!$customer_id || !$flat_id)) {
        echo json_encode(["status" => false, "message" => "agreement_id or (customer_id and flat_id) is required"]);
        exit;
    }

    // Fetch agreement
    if ($agreement_id) {
        $sql_agreement = "SELECT * FROM draft_agreement WHERE id = ?";
        $stmt_agreement = $conn->prepare($sql_agreement);
        $stmt_agreement->bind_param("i", $agreement_id);
    } else {
        $sql_agreement = "SELECT * FROM draft_agreement WHERE customer_id = ? AND flat_id = ? ORDER BY generated_date DESC LIMIT 1";
        $stmt_agreement = $conn->prepare($sql_agreement);
        $stmt_agreement->bind_param("ii", $customer_id, $flat_id);
    }
    
    $stmt_agreement->execute();
    $result_agreement = $stmt_agreement->get_result();

    if ($result_agreement->num_rows == 0) {
        echo json_encode(["status" => false, "message" => "Draft agreement not found"]);
        exit;
    }

    $agreement = $result_agreement->fetch_assoc();
    $customer_id = $agreement['customer_id'];
    $flat_id = $agreement['flat_id'];
    $stmt_agreement->close();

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

    // Fetch co-purchasers
    $sql_copurchasers = "SELECT * FROM co_purchasers WHERE customer_id = ? AND is_shared_holder = 1";
    $stmt_copurchasers = $conn->prepare($sql_copurchasers);
    $stmt_copurchasers->bind_param("i", $customer_id);
    $stmt_copurchasers->execute();
    $result_copurchasers = $stmt_copurchasers->get_result();
    $copurchasers = [];
    while ($row = $result_copurchasers->fetch_assoc()) {
        $copurchasers[] = $row;
    }
    $stmt_copurchasers->close();

    // Fetch flat details
    $sql_flat = "SELECT f.*, p.name as property_name_full, p.rera_number 
                 FROM flat f
                 LEFT JOIN property p ON f.property_id = p.id
                 WHERE f.id = ?";
    $stmt_flat = $conn->prepare($sql_flat);
    $stmt_flat->bind_param("i", $flat_id);
    $stmt_flat->execute();
    $result_flat = $stmt_flat->get_result();

    if ($result_flat->num_rows > 0) {
        $flat = $result_flat->fetch_assoc();
    } else {
        echo json_encode(["status" => false, "message" => "Flat not found"]);
        exit;
    }
    $stmt_flat->close();

    // Check PDF file
    $pdf_full_path = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $agreement['pdf_path']);
    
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
    
    // Add co-purchaser emails
    if (!empty($copurchasers)) {
        foreach ($copurchasers as $copurchaser) {
            if (!empty($copurchaser['email_id'])) {
                $mail->addCC($copurchaser['email_id']);
            }
        }
    }
    
    $propertyName = !empty($flat['property_name_full']) ? $flat['property_name_full'] : $flat['property_name'];
    
    $pdf_filename = basename($agreement['pdf_path']);
    $mail->addAttachment($pdf_full_path, $pdf_filename);
    $mail->isHTML(true);
    $mail->Subject = "Draft Agreement - " . $propertyName;
    
    $emailBody = "<html><head><title>Draft Agreement</title></head><body>
                  <p>Dear " . ($customer['name'] ?? 'Customer') . ",</p>
                  <p>Please find attached the Draft Agreement for " . $propertyName . ".</p>
                  <p><strong>Property Details:</strong></p>
                  <ul>
                    <li>Flat Number: " . ($flat['flat_no'] ?? 'N/A') . "</li>
                    <li>Configuration: " . ($flat['configuration'] ?? 'N/A') . "</li>
                    <li>Floor: " . ($flat['floor'] ?? 'N/A') . "</li>
                    <li>RERA Number: " . ($flat['rera_number'] ?? 'N/A') . "</li>
                  </ul>";
    
    if (!empty($copurchasers)) {
        $emailBody .= "<p><strong>Co-Applicants:</strong></p><ul>";
        foreach ($copurchasers as $copurchaser) {
            $emailBody .= "<li>" . ($copurchaser['name'] ?? 'N/A');
            if (!empty($copurchaser['shared_ownership'])) {
                $emailBody .= " (" . $copurchaser['shared_ownership'] . ")";
            }
            $emailBody .= "</li>";
        }
        $emailBody .= "</ul>";
    }
    
    $emailBody .= "<p>Please review the agreement carefully and let us know if you have any questions.</p>
                  <p>Best Regards,<br>" . $propertyName . " Team</p></body></html>";
    
    $mail->Body = $emailBody;
    $mail->AltBody = "Please find your Draft Agreement attached.";
    
    if ($mail->send()) {
        $sql_update = "UPDATE draft_agreement SET status = 'sent' WHERE id = ?";
        $stmt_update = $conn->prepare($sql_update);
        $stmt_update->bind_param("i", $agreement['id']);
        $stmt_update->execute();
        $stmt_update->close();
        
        http_response_code(200);
        echo json_encode([
            'status' => true,
            'message' => 'Draft agreement sent successfully',
            'sent_to' => $customer['email'],
            'cc_count' => count($copurchasers)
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
