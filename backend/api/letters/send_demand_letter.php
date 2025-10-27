<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include("../db_no_redirect.php");

// Handle OPTIONS request for CORS preflight
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    header("Access-Control-Allow-Methods: POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    http_response_code(204); // No Content
    exit;
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents('php://input'), true);
    $letter_id = $data['letter_id'] ?? null;
    $customer_id = $data['customer_id'] ?? null;
    $payment_plan_id = $data['payment_plan_id'] ?? null;

    // Validate input - need at least customer_id or letter_id
    if (!$letter_id && !$customer_id) {
        echo json_encode(["status" => false, "message" => "customer_id or letter_id is required"]);
        exit;
    }

    // Fetch demand letter(s) based on input
    if ($letter_id) {
        // Get specific letter by ID
        $sql_letter = "SELECT * FROM customer_demand_letter WHERE id = ?";
        $stmt_letter = $conn->prepare($sql_letter);
        $stmt_letter->bind_param("i", $letter_id);
    } elseif ($customer_id && $payment_plan_id) {
        // Get specific letter by customer_id + payment_plan_id
        $sql_letter = "SELECT * FROM customer_demand_letter WHERE customer_id = ? AND payment_plan_id = ? ORDER BY generated_date DESC LIMIT 1";
        $stmt_letter = $conn->prepare($sql_letter);
        $stmt_letter->bind_param("ii", $customer_id, $payment_plan_id);
    } else {
        // Get all letters for customer_id
        $sql_letter = "SELECT * FROM customer_demand_letter WHERE customer_id = ? ORDER BY generated_date DESC";
        $stmt_letter = $conn->prepare($sql_letter);
        $stmt_letter->bind_param("i", $customer_id);
    }
    
    $stmt_letter->execute();
    $result_letter = $stmt_letter->get_result();

    if ($result_letter->num_rows == 0) {
        echo json_encode(["status" => false, "message" => "No demand letter found"]);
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
    
    // Attach all PDF files and collect payment plan details
    $attachments = [];
    $demand_details = [];
    $sent_letter_ids = [];
    
    foreach ($letters_to_send as $letter) {
        // Check if file exists
        $pdf_full_path = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $letter['pdf_path']);
        
        if (file_exists($pdf_full_path)) {
            $pdf_filename = basename($letter['pdf_path']);
            $mail->addAttachment($pdf_full_path, $pdf_filename);
            $attachments[] = $pdf_filename;
            $sent_letter_ids[] = $letter['id'];
            
            // Store demand details for this letter
            $demand_details[] = [
                'payment_plan_id' => $letter['payment_plan_id'],
                'flat_no' => $letter['flat_no'],
                'building_name' => $letter['building_name'],
                'location' => $letter['location'],
                'total_non_gst' => $letter['total_non_gst_amount'],
                'total_gst' => $letter['total_gst_amount'],
                'total_paid' => $letter['total_paid_amount'],
                'balance_non_gst' => $letter['balance_non_gst'],
                'balance_gst' => $letter['balance_gst']
            ];
        }
    }

    if (empty($attachments)) {
        echo json_encode(["status" => false, "message" => "No valid PDF files found to send"]);
        exit;
    }

    // Build email subject and body
    $buildingName = !empty($demand_details[0]['building_name']) ? $demand_details[0]['building_name'] : 'Property';
    
    if (count($attachments) > 1) {
        $mail->Subject = "Demand Letters - Payment Due";
    } else {
        $mail->Subject = "Demand Letter - Payment Due for " . $buildingName;
    }
    
    $mail->isHTML(true);
    
    // Email body
    $emailBody = "<html><head><title>Demand Letter(s)</title></head><body>
                  <p>Dear " . ($customer['name'] ?? 'Customer') . ",</p>";
    
    if (count($attachments) > 1) {
        $emailBody .= "<p>Please find attached your Demand Letters for the following payment plans:</p>";
    } else {
        $emailBody .= "<p>Please find attached your Demand Letter for payment due.</p>";
    }
    
    $emailBody .= "<p><strong>Payment Details:</strong></p>";
    
    foreach ($demand_details as $index => $demand) {
        $emailBody .= "<p><strong>Payment Plan " . ($index + 1) . ":</strong></p><ul>
                        <li>Flat Number: " . ($demand['flat_no'] ?? 'N/A') . "</li>
                        <li>Building: " . ($demand['building_name'] ?? 'N/A') . "</li>
                        <li>Location: " . ($demand['location'] ?? 'N/A') . "</li>
                        <li>Total Amount (Non-GST): Rs. " . number_format($demand['total_non_gst'], 2) . "</li>
                        <li>Total Amount (GST): Rs. " . number_format($demand['total_gst'], 2) . "</li>
                        <li>Amount Paid: Rs. " . number_format($demand['total_paid'], 2) . "</li>
                        <li><strong style='color: red;'>Balance Due (Non-GST): Rs. " . number_format($demand['balance_non_gst'], 2) . "</strong></li>
                        <li><strong style='color: red;'>Balance Due (GST): Rs. " . number_format($demand['balance_gst'], 2) . "</strong></li>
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
    
    $emailBody .= "<p><strong>Important:</strong> Please make the payment within 7 days of this letter as mentioned in the demand letter. Timely payments are crucial as per the terms and conditions.</p>";
    
    $emailBody .= "<p>Best Regards,<br>Property Management Team</p></body></html>";
    
    $mail->Body = $emailBody;
    $mail->AltBody = "Please find your Demand Letter(s) attached. Payment is due as per the terms mentioned in the attached document(s).";
    
    if ($mail->send()) {
        // Update status for all sent letters
        foreach ($sent_letter_ids as $letter_id) {
            $sql_update = "UPDATE customer_demand_letter SET status = 'sent', last_updated = NOW() WHERE id = ?";
            $stmt_update = $conn->prepare($sql_update);
            $stmt_update->bind_param("i", $letter_id);
            $stmt_update->execute();
            $stmt_update->close();
        }
        
        http_response_code(200);
        echo json_encode([
            'status' => true,
            'message' => 'Demand letter(s) sent successfully',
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
} else {
    http_response_code(405);
    echo json_encode([
        'status' => false,
        'message' => 'Method not allowed. Use POST request.'
    ]);
}
?>
