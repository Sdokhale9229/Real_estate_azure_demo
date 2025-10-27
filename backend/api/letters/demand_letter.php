<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include("../db_no_redirect.php");
require('fpdf184/fpdf.php');

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents('php://input'), true);
    $customer_id = $data['customer_id'];

    // Check if customer_id is provided
    if (!$customer_id || empty($customer_id)) {
        echo json_encode(["status" => false, "message" => "Customer Details are required"]);
        exit;
    }

    // Check for duplicate entry before generating PDF
    $sql_check = "SELECT COUNT(*) FROM demand_letter WHERE customer_id = ? AND DATE(created_at) = CURDATE()";
    $stmt_check = $conn->prepare($sql_check);
    $stmt_check->bind_param("i", $customer_id);
    $stmt_check->execute();
    $stmt_check->bind_result($count);
    $stmt_check->fetch();
    $stmt_check->close();

    if ($count > 0) {
        
        
    $response = array();
    http_response_code(201);
    $response['status'] = false;
    $response['message'] = 'Demand letter already generated for today';
        
        echo json_encode($response);
        exit;
    }

    // Fetch customer details
    $sql = "SELECT * FROM customer WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $customer_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $customer = $result->fetch_assoc();
    } else {
        echo json_encode(["status" => false, "message" => "Customer not found"]);
        exit;
    }

    // PDF Generation
    class PDF extends FPDF {
        function Header() {
            $imagePath = 'logo.png';
            if (!file_exists($imagePath)) {
                file_put_contents($imagePath, file_get_contents('https://www.uponlytech.com/assets/techlogo-Biqr-Gk4.png'));
            }
            $this->Image($imagePath, 80, 3, 40);
            $this->SetLineWidth(0.5);
            $this->Line(10, 15, 200, 15);
            $this->SetFont('Arial', 'BU', 14);
            $this->Cell(0, 20, "Demand Letter", 0, 1, 'C');
            $this->Ln(1);
        }

        function Footer() {
            $this->SetY(-20);
            $this->SetLineWidth(0.5);
            $this->Line(10, $this->GetY(), 200, $this->GetY());
            $this->Ln(1);
            $this->SetFont('Arial', '', 8);
            $address = 'Uponly Technologies Pvt. Ltd., M-0042, Ground Floor, Akshar Business Park, Plot no. 3, Vashi - Navi Mumbai-400703';
            $address_width = $this->GetStringWidth($address);
            $this->SetX((210 - $address_width) / 2);  
            $this->Cell(0, 10, $address, 0, 1, 'L');
            $this->SetY(-15);
            $this->SetX(0);
            $this->Cell(0, 10, 'Page ' . $this->PageNo(), 0, 0, 'R');
        }
    }

     // Create PDF object
    $pdf = new PDF('P', 'mm', 'A4');
    $pdf->AddPage();
    $pdf->SetFont('Arial', '', 12);

    // Date Section
    $pdf->Cell(0, 7, "Date: 17/02/2025", 0, 1, 'R');
    $pdf->Ln(12);

    // Recipient Details
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(0, 7, "To,", 0, 1);
    $pdf->SetFont('Arial', '', 12);
    $pdf->Cell(0, 7, "Name: " . $customer['name'], 0, 1);
    $pdf->Cell(0, 7, "Mobile: " . $customer['mobile'], 0, 1);
    $pdf->Cell(0, 7, "Address: " . $customer['address'], 0, 1);
    $pdf->Ln(5);

    // Subject
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(0, 7, "Subject: Demand for Payment - Construction Milestone Achieved", 0, 1);
    $pdf->Ln(5);

    // Body Text
    $pdf->SetFont('Arial', '', 12);
    $pdf->MultiCell(0, 7, "Dear Sir/Madam,\n\nWe are pleased to inform you that in Building A Wing, we have successfully reached the construction stage of the 1st Slab. Accordingly, we request payment as per the agreed terms.");
    $pdf->Ln(5);

    // Table Headers
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(95, 7, "Project Name", 1);
    $pdf->Cell(95, 7, "West Park", 1, 1);
    $pdf->Cell(95, 7, "Building Name - Unit Number", 1);
    $pdf->Cell(95, 7, "A Wing - 101", 1, 1);
    $pdf->Cell(95, 7, "Agreement Value of the Unit", 1);
    $pdf->Cell(95, 7, "Rs. 10,000,000", 1, 1);
    $pdf->Cell(95, 7, "Construction Stage Completed", 1);
    $pdf->Cell(95, 7, "1st Slab", 1, 1);
    $pdf->Ln(5);

    // Payment Table
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(95, 7, "Agreement Amount Due %", 1);
    $pdf->Cell(95, 7, "100%", 1, 1);
    $pdf->Cell(95, 7, "Agreement Amount Due (A)", 1);
    $pdf->Cell(95, 7, "Rs. 10,000,000", 1, 1);
    $pdf->Cell(95, 7, "Agreement Amount Paid (B)", 1);
    $pdf->Cell(95, 7, "Rs. 0", 1, 1);
    $pdf->Cell(95, 7, "Agreement Amount Payable (C = A - B)", 1);
    $pdf->Cell(95, 7, "Rs. 10,000,000", 1, 1);
    $pdf->Cell(95, 7, "Due Date", 1);
    $pdf->Cell(95, 7, "2024-09-01", 1, 1);
    $pdf->Ln(5);

    // GST Table
    $pdf->Cell(95, 7, "Service Tax/ GST Due (D)", 1);
    $pdf->Cell(95, 7, "Rs. 1,200,000", 1, 1);
    $pdf->Cell(95, 7, "Service Tax/ GST Paid (E)", 1);
    $pdf->Cell(95, 7, "Rs. 0", 1, 1);
    $pdf->Cell(95, 7, "Service Tax/ GST Payable (F = D - E)", 1);
    $pdf->Cell(95, 7, "Rs. 1,200,000", 1, 1);
    $pdf->Ln(5);

    // Delay Payment Penalty
    $pdf->Cell(95, 7, "Delay Payment Penalty Due (G)", 1);
    $pdf->Cell(95, 7, "Rs. 479,178", 1, 1);
    $pdf->Cell(95, 7, "Delay Payment Paid (H)", 1);
    $pdf->Cell(95, 7, "Rs. 0", 1, 1);
    $pdf->Cell(95, 7, "Delay Payment Payable (I = G - H)", 1);
    $pdf->Cell(95, 7, "Rs. 479,178", 1, 1);
    $pdf->Ln(5);

    // Total Amount Payable
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(95, 7, "Total Amount Payable (J = C + F + I)", 1);
    $pdf->Cell(95, 7, "Rs. 11,679,178", 1, 1);
    $pdf->Ln(10);

    // Bank Details
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(0, 7, "Payment Instructions:", 0, 1);
    $pdf->SetFont('Arial', '', 12);
    $pdf->MultiCell(0, 7, "For Agreement Amount & Other Charges\nBank Name: Axis Bank Ltd, Kolkata Branch\nAccount No.: 123456678888\nIFSC Code: UTIB0000005");
    $pdf->Ln(5);
    $pdf->MultiCell(0, 7, "For GST / Service Tax Payment (Dummy Project)\nBank Name: Axis Bank Ltd, Kharghar Branch\nAccount Name: DummyBuilder\nAccount No.: 1234567890\nIFSC Code: UTIB0000489");
    $pdf->Ln(10);

    // Closing Statement
    $pdf->MultiCell(0, 7, "We kindly request you to make the payment before the due date to avoid any late penalties. If you have already completed the payment, please share the transaction details for our records.\n\nFor any queries or assistance, feel free to contact us.");
    $pdf->Ln(10);

    // Signature Section
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(95, 7, "Authorized Signatory", 0, 0);
    $pdf->Cell(95, 7, "For DummyProjects", 0, 1);
    $pdf->Ln(10);

    $customer_folder = "../../documents/customers/" . $customer_id;
    if (!file_exists($customer_folder)) {
        mkdir($customer_folder, 0777, true);
    }

    $current_datetime = date('Y-m-d');
    $pdf_output_path = $customer_folder . "/Demand_Letter_" . $customer['id'] . "_" . $customer['name'] . "_" . $current_datetime . ".pdf";
    $pdf->Output('F', $pdf_output_path);

    // Sending Email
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
    $mail->addAttachment($pdf_output_path, 'Demand_Letter.pdf');
    $mail->isHTML(true);
    $mail->Subject = "Demand Letter";
    $mail->Body = "<html><head><title>Demand Letter</title></head><body><p>Please find your Demand Letter.</p></body></html>";
    $mail->AltBody = "Please find your Demand Letter attached.";
    $mail->send();

    // Insert into database
    $pdf_path_cleaned = str_replace('../', '', $pdf_output_path);
    $pdf_path_cleaned = 'uponly_one_demo_realestate_backend/' . $pdf_path_cleaned;
    $sql_insert = "INSERT INTO demand_letter (customer_id, pdf_path, created_at) VALUES (?, ?, NOW())";
    $stmt_insert = $conn->prepare($sql_insert);
    $stmt_insert->bind_param("is", $customer_id, $pdf_path_cleaned);
    $stmt_insert->execute();
    $stmt_insert->close();
    
        $response = array();
    http_response_code(200);
    $response['status'] = true;
    $response['message'] = 'Mail sent successfully';

    // Response
    // echo json_encode(["status" => true, "message" => "Mail sent successfully"]);
    echo json_encode($response);
    mysqli_close($conn);
}
?>
