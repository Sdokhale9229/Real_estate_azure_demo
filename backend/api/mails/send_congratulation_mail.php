<?php
// send_congratulation_mail.php

// ------------------------------------------------------
// CORS and Headers
// ------------------------------------------------------
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed_origins = [
    'http://localhost:5173',
    'https://uponlytech.com'
];
if (in_array($origin, $allowed_origins)) {
    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");
}
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ------------------------------------------------------
// Include PHPMailer and dependencies
// ------------------------------------------------------
require_once __DIR__ . '/../phpmailer/class.phpmailer.php';
require_once __DIR__ . '/../phpmailer/class.smtp.php';
require_once __DIR__ . '/../phpmailer/PHPMailerAutoload.php';

// ------------------------------------------------------
// SMTP Configuration - customize for your email server
// ------------------------------------------------------
$SMTP_CONFIG = [
    'host' => 'uponly.in',
    'port' => 465,
    'username' => 'info@uponly.in',
    'password' => 'Info@Up0nly@2025',
    'from_email' => 'info@uponly.in',
    'from_name' => 'Satyam Reality'
];

// ------------------------------------------------------
// Validate and handle POST request
// ------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if (!$data || !isset($data['email']) || empty(trim($data['email']))) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Email address is required']);
        exit;
    }

    $email = trim(strtolower($data['email']));

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Invalid email format']);
        exit;
    }

    // Optional: you can use this purpose parameter for custom messages if needed
    $purpose = $data['purpose'] ?? 'congratulation';

    // Send congratulation email
    $sendResult = sendCongratulationEmail($email, $SMTP_CONFIG);

    if ($sendResult['success']) {
        echo json_encode(['success' => true, 'message' => 'Congratulation email sent successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Failed to send email: ' . $sendResult['error']]);
    }
    exit;
}

// Method Not Allowed
http_response_code(405);
echo json_encode(['success' => false, 'error' => 'Only POST requests allowed']);

// ------------------------------------------------------
// Function to send congratulation email
// ------------------------------------------------------
function sendCongratulationEmail($toEmail, $config) {
    try {
        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = $config['host'];
        $mail->SMTPAuth = true;
        $mail->Username = $config['username'];
        $mail->Password = $config['password'];
        $mail->SMTPSecure = 'ssl';
        $mail->Port = $config['port'];

        $mail->setFrom($config['from_email'], $config['from_name']);
        $mail->addAddress($toEmail);
        $mail->isHTML(true);
        $mail->CharSet = 'UTF-8';

        $subject = 'Congratulations on Your Booking!';
        $htmlBody = "
            <html>
            <head>
                <title>Congratulations!</title>
                <style>
                    body { font-family: Arial, sans-serif; background-color: #f9f9f9; color: #333; padding: 20px; }
                    .container { background-color: #fff; border-radius: 8px; box-shadow: 0 1px 5px rgba(0,0,0,0.1); max-width: 600px; margin: auto; padding: 30px; }
                    h1 { color: #2a9d8f; }
                    p { font-size: 16px; }
                    .footer { font-size: 13px; color: #999; margin-top: 30px; text-align: center; }
                </style>
            </head>
            <body>
                <div class='container'>
                    <h1>Congratulations!</h1>
                    <p>Thank you for booking your flat with us. We are excited to have you on board and look forward to serving you.</p>
                    <p>If you have any questions or need assistance, please don't hesitate to contact us.</p>
                    <p>Best regards,<br>The Satyam Reality Team</p>
                    <div class='footer'>This is an automated email, please do not reply.</div>
                </div>
            </body>
            </html>
        ";

        $mail->Subject = $subject;
        $mail->Body = $htmlBody;
        $mail->AltBody = "Congratulations! Thank you for booking your flat with us.\n\nBest regards,\nThe Satyam Reality Team";

        $mail->send();

        return ['success' => true];

    } catch (Exception $e) {
        return ['success' => false, 'error' => $mail->ErrorInfo];
    }
}
?>
