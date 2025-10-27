<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include("../db_no_redirect.php");

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents('php://input'), true);
    $letter_id = $data['letter_id'] ?? null;
    $customer_id = $data['customer_id'] ?? null;
    $flat_id = $data['flat_id'] ?? null;

    // Validate input - need at least customer_id or letter_id
    if (!$letter_id && !$customer_id) {
        echo json_encode(["status" => false, "message" => "customer_id or letter_id is required"]);
        exit;
    }

    // Fetch letter(s) based on input
    if ($letter_id) {
        // Get specific letter by ID
        $sql_letter = "SELECT * FROM allotment_letters WHERE id = ?";
        $stmt_letter = $conn->prepare($sql_letter);
        $stmt_letter->bind_param("i", $letter_id);
    } elseif ($customer_id && $flat_id) {
        // Get specific letter by customer_id + flat_id
        $sql_letter = "SELECT * FROM allotment_letters WHERE customer_id = ? AND flat_id = ? ORDER BY generated_date DESC LIMIT 1";
        $stmt_letter = $conn->prepare($sql_letter);
        $stmt_letter->bind_param("ii", $customer_id, $flat_id);
    } else {
        // Get all letters for customer_id
        $sql_letter = "SELECT * FROM allotment_letters WHERE customer_id = ? ORDER BY generated_date DESC";
        $stmt_letter = $conn->prepare($sql_letter);
        $stmt_letter->bind_param("i", $customer_id);
    }
    
    $stmt_letter->execute();
    $result_letter = $stmt_letter->get_result();

    if ($result_letter->num_rows == 0) {
        echo json_encode(["status" => false, "message" => "No allotment letter found"]);
        exit;
    }

    // Collect all letters to send
    $letters_to_send = [];
    while ($row = $result_letter->fetch_assoc()) {
        $letters_to_send[] = $row;
    }
    $stmt_letter->close();

    // Get customer_id from first letter
    $customer_id = $letters_to_send[0]['customer_id'];

    // Fetch customer details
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

    // Prepare to send email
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

    // Attach all PDF files and collect flat details
    $attachments = [];
    $flat_details = [];
    $sent_letter_ids = [];
    
    foreach ($letters_to_send as $letter) {
        // Check if file exists
        $pdf_full_path = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $letter['file_path']);
        
        if (file_exists($pdf_full_path)) {
            $pdf_filename = basename($letter['file_path']);
            $mail->addAttachment($pdf_full_path, $pdf_filename);
            $attachments[] = $pdf_filename;
            $sent_letter_ids[] = $letter['id'];
            
            // Get flat details for this letter
            $sql_flat = "SELECT f.*, p.name as property_name_full, p.rera_number 
                         FROM flat f
                         LEFT JOIN property p ON f.property_id = p.id
                         WHERE f.id = ?";
            $stmt_flat = $conn->prepare($sql_flat);
            $stmt_flat->bind_param("i", $letter['flat_id']);
            $stmt_flat->execute();
            $result_flat = $stmt_flat->get_result();
            
            if ($result_flat->num_rows > 0) {
                $flat_details[] = $result_flat->fetch_assoc();
            }
            $stmt_flat->close();
        }
    }

    if (empty($attachments)) {
        echo json_encode(["status" => false, "message" => "No valid PDF files found to send"]);
        exit;
    }

    // Build email subject and body
    $propertyName = !empty($flat_details[0]['property_name_full']) ? $flat_details[0]['property_name_full'] : $flat_details[0]['property_name'];
    
    if (count($attachments) > 1) {
        $mail->Subject = "Allotment Letters - Multiple Properties";
    } else {
        $mail->Subject = "Allotment Letter - " . $propertyName;
    }
    
    $mail->isHTML(true);
    
    // Email body
    $emailBody = "<html><head><title>Allotment Letter(s)</title></head><body>
                  <p>Dear " . ($customer['name'] ?? 'Customer') . ",</p>";
    
    if (count($attachments) > 1) {
        $emailBody .= "<p>Please find attached your Allotment Letters for the following properties:</p>";
    } else {
        $emailBody .= "<p>Please find attached your Allotment Letter for " . $propertyName . ".</p>";
    }
    
    $emailBody .= "<p><strong>Property Details:</strong></p>";
    
    foreach ($flat_details as $index => $flat) {
        $emailBody .= "<p><strong>Property " . ($index + 1) . ":</strong></p><ul>
                        <li>Property: " . (!empty($flat['property_name_full']) ? $flat['property_name_full'] : $flat['property_name']) . "</li>
                        <li>Flat Number: " . ($flat['flat_no'] ?? 'N/A') . "</li>
                        <li>Configuration: " . ($flat['configuration'] ?? 'N/A') . "</li>
                        <li>Floor: " . ($flat['floor'] ?? 'N/A') . "</li>
                        <li>RERA Number: " . ($flat['rera_number'] ?? 'N/A') . "</li>
                      </ul>";
    }
    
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
    
    $emailBody .= "<p><strong>Attached Documents:</strong></p><ul>";
    foreach ($attachments as $attachment) {
        $emailBody .= "<li>" . $attachment . "</li>";
    }
    $emailBody .= "</ul>";
    
    $emailBody .= "<p>Best Regards,<br>Property Management Team</p></body></html>";
    
    $mail->Body = $emailBody;
    $mail->AltBody = "Please find your Allotment Letter(s) attached.";
    
    if ($mail->send()) {
        // Update status for all sent letters
        foreach ($sent_letter_ids as $letter_id) {
            $sql_update = "UPDATE allotment_letters SET status = 'sent' WHERE id = ?";
            $stmt_update = $conn->prepare($sql_update);
            $stmt_update->bind_param("i", $letter_id);
            $stmt_update->execute();
            $stmt_update->close();
        }
        
        http_response_code(200);
        echo json_encode([
            'status' => true,
            'message' => 'Allotment letter(s) sent successfully',
            'sent_to' => $customer['email'],
            'cc_count' => count($copurchasers),
            'letters_sent' => count($sent_letter_ids),
            'letter_ids' => $sent_letter_ids,
            'attachments' => $attachments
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
