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
    $sql_check = "SELECT COUNT(*) FROM registration_intimation_letter WHERE customer_id = ? AND DATE(created_at) = CURDATE()";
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
    $response['message'] = 'Registration Intimation already generated for today';
        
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

class PDF extends FPDF
{
    // Header
    // function Header()
    // {
    //     $this->SetFont('Arial', 'B', 14);
    //     $this->Cell(0, 10, 'Formal Intimation of Registration Formalities', 0, 1, 'C');
    //     $this->Ln(10);
    // }
    
      function Header() {
        // Add Company Logo
        $imagePath = 'logo.png';
        if (!file_exists($imagePath)) {
            file_put_contents($imagePath, file_get_contents('https://www.uponlytech.com/assets/techlogo-Biqr-Gk4.png'));
        }
        $this->Image($imagePath, 80, 3, 40);
        
            // Draw a separator line below the logo (starting from X=10 to X=200)
    $this->SetLineWidth(0.5);  // Set the line width for the separator
    $this->Line(10, 15, 200,15);  // Draw a horizontal line at Y = 45, from X = 10 to X = 200


        // Title
        $this->SetFont('Arial', 'BU', 14);
        $this->Cell(0, 20, "Formal Intimation of Registration Formalities", 0, 1, 'C');
        $this->Ln(10);
    }

    // // Footer
    // function Footer()
    // {
    //     $this->SetY(-15);
    //     $this->SetFont('Arial', 'I', 8);
    //     $this->Cell(0, 10, 'Page ' . $this->PageNo(), 0, 0, 'C');
    // }
    
    
function Footer()
{
    // Position at 1.5 cm from the bottom of the page
    $this->SetY(-20); // Move up to leave enough space for both address and page number

    // Draw a separator line just above the address
    $this->SetLineWidth(0.5);
    $this->Line(10, $this->GetY(), 200, $this->GetY());  // Draw a line from X=10 to X=200 at the current Y position

    // Move to the next line for the address (5 mm gap)
    $this->Ln(1); // Adds space below the line before the address

    // Set font for the footer text
    $this->SetFont('Arial', '', 8);

    // Calculate the position for the address to be centered
    $address = 'Uponly Technologies Pvt. Ltd., M-0042, Ground Floor, Akshar Business Park, Plot no. 3, Vashi - Navi Mumbai-400703';
    $address_width = $this->GetStringWidth($address);

    // Set X to center the address
    $this->SetX((210 - $address_width) / 2);  // A4 width is 210 mm
    $this->Cell(0, 10, $address, 0, 1, 'L');  // Address centered

    // Add the page number below the address (move Y 10 mm down to avoid overlap)
    $this->SetY(-15); // Set the Y position to ensure page number stays below address
    $this->SetX(0); // Center the page number
    $this->Cell(0, 10, 'Page ' . $this->PageNo(), 0, 0, 'R');
}


    
    

    // Function to add content to letter
    function ChapterTitle($title)
    {
        $this->SetFont('Arial', 'B', 12);
        $this->Cell(0, 10, $title, 0, 1, 'L');
        $this->Ln(5);
    }

    function ChapterBody($body)
    {
        $this->SetFont('Arial', '', 12);
        $this->MultiCell(0, 10, $body);
        $this->Ln();
    }

    function Table($header, $data)
    {
        $this->SetFont('Arial', 'B', 12);
        $this->Cell(70, 10, $header[0], 1, 0, 'C');
        $this->Cell(60, 10, $header[1], 1, 0, 'C');
        $this->Cell(60, 10, $header[2], 1, 1, 'C');

        $this->SetFont('Arial', '', 12);
        foreach ($data as $row) {
            $this->Cell(70, 10, $row[0], 1, 0, 'C');
            $this->Cell(60, 10, $row[1], 1, 0, 'C');
            $this->Cell(60, 10, $row[2], 1, 1, 'C');
        }
    }
}

// Create instance of PDF class
$pdf = new PDF();
$pdf->AddPage();

// Title and Date
$pdf->SetFont('Arial', '', 12);
$pdf->Cell(0, 10, 'Date: 17/02/2025', 0, 1, 'R');
$pdf->Ln(5);

// Customer details
$pdf->SetFont('Arial', '', 12);
$pdf->Cell(0, 10, 'Customer ID: Mr Test', 0, 1, 'L');
$pdf->Cell(0, 10, 'Mobile No: ', 0, 1, 'L');
$pdf->Cell(0, 10, 'Email ID: Test@gmail.com', 0, 1, 'L');
$pdf->Cell(0, 10, 'Address: ', 0, 1, 'L');
$pdf->Ln(5);

// Subject
// $pdf->ChapterTitle('Sub: Invitation for Registration of the Agreement to Sell for Residential Flat No. 101, A Wing in the project West Park');
$pdf->SetFont('Arial', 'B', 12);
$pdf->MultiCell(0, 10, 'Sub: Invitation for Registration of the Agreement to Sell for Residential Flat No. 101, A Wing in the project West Park');
$pdf->Ln(5); // Adds space after the title

// Body of the letter
$body = "Dear Mr Test,\n\n";
$body .= "We are pleased to inform you that the stamping and registration process for the captioned building has been initiated. We request you to make the following payments immediately upon the receipt of this letter to enable us to commence the stamping and registration formalities:-\n\n";
$pdf->ChapterBody($body);

// Table with payment details
$header = array('Sr. No.', 'Payment Towards', 'Amount (Rs.)');
$data = array(
    array('1', 'Stamp Duty', '0'),
    array('2', 'Registration Fee', '0'),
    array('3', 'Legal Charges', '10000')
);
$pdf->Table($header, $data);

// Additional instructions
$body = "Mandatory Compliances:\n\n";
$body .= "1. Payment of the first 10% of the consideration value is mandatory before registration and this payment must be made from your personal funds, irrespective of the loan sanction amount.\n";
$body .= "2. Also, please note that as per guidelines of Real Estate Regulatory Authority Act (RERA), we will not be able to accept any payments beyond the initial 10% unless you have registered your agreement before the same.\n";
$body .= "3. In case you are seeking a home bank loan for funding your home purchase, you will need sufficient time to register, collect the agreement from registrar and activate your bank loan disbursement, to make the payments in time. Hence registration at the earliest is imperative to avoid delayed payments charges thereon.\n\n";
$pdf->ChapterBody($body);

// Operational guidelines
$body = "Operational guidelines for registration payments:\n\n";
$body .= "1. Maharashtra Resident Customers - Please note that after the payment for Registration and Stamp duty fee is done, please send the original payment receipt / e-SBTR to our Kharghar office so as to reach us at least 3 working days before the date of Registration.\n";
$body .= "2. At the time of Agreement/On Intimation of Registration or Agreement instalment if mentioned in your payment schedule becomes payable now and you will receive a demand letter for the same shortly.\n\n";
$pdf->ChapterBody($body);

// Applicant Details and Presence for process
$body = "Applicant Details and Presence for process:\n\n";
$body .= "1. To ensure 100% accuracy in the Agreement for sale, kindly update your personal and payment details in the annexed PERSONAL & PAYMENT DETAILS FORM (Annexure 2).\n";
$body .= "2. Your presence (i.e. Applicant and Co- Applicants, if applicable) at the time of registration of the Agreement for Sale is mandatory.\n";
$body .= "3. If any applicant cannot be personally present, then a duly executed Power of Attorney (POA) may be provided. Please contact your Relationship manager at least 7 days prior to understand the POA process.\n";
$body .= "4. Please contact the Sub-registrar's office after your registration process to collect your registered agreement. This responsibility of agreement collections will solely rest with the customer.\n\n";
$pdf->ChapterBody($body);

// Closing statement
$body = "We request you to make the aforementioned payments at the earliest, and send us the completed Personal & Payment Details form so that a registration appointment may be fixed with the Registrar's office. We are available from Monday to Friday between 10:00am to 6:00pm for any further assistance.\n\n";
$body .= "Warm Regards,\n\n";
$body .= "Direct Line: 022 62828300\n";
$body .= "E-mail: info@dummy-builder.in\n";
$body .= "Annexure 1.  Documents required on the day of Registration\n";
$body .= "Annexure 2.  Personal Details & Payment Details Form for Registration\n\n";
$pdf->ChapterBody($body);

// Annexure 1 – Documents Required
$pdf->ChapterTitle('ANNEXURE 1  DOCUMENTS REQUIRED ON THE DAY OF REGISTRATION');
$body = "A. Both the Applicant and the Co-Applicant /s need to carry:-\n";
$body .= "1. Four Passport sized Photographs each\n";
$body .= "2. Original Pan Card\n";
$body .= "3. Two photo copies each of the Pan Card\n\n";
$body .= "B. Special Cases\n";
$body .= "1. If a power of attorney has been provided for either the applicant/co-applicant, you will need to carry the original power of attorney along with one photo copy of the same. Please contact your relationship manager for further details of the process\n";
$body .= "2. The holder of the power of attorney would need to carry the documents mentioned above in point A\n\n";
$body .= "C. Witnesses\n";
$body .= "1. Two witnesses would be required to accompany you during the registration process\n";
$body .= "2. Two passport sized photographs\n";
$body .= "3. Two photocopies of their pan cards/driving license/passport copy\n\n";
$pdf->ChapterBody($body);

// Output the PDF
// $pdf->Output();
// $pdf->Output('I', 'Intimation_of_Registration.pdf');

    $customer_folder = "../../documents/customers/" . $customer_id;
    if (!file_exists($customer_folder)) {
        mkdir($customer_folder, 0777, true);
    }

    $current_datetime = date('Y-m-d');
    $pdf_output_path = $customer_folder . "/Registration_Int_Letter_" . $customer['id'] . "_" . $customer['name'] . "_" . $current_datetime . ".pdf";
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
    $mail->addAttachment($pdf_output_path, 'Registration_Intimation_Letter.pdf');
    $mail->isHTML(true);
    $mail->Subject = "Registration Intimation Letter";
    $mail->Body = "<html><head><title>Registration Intimation Letter</title></head><body><p>Please find your Registration Intimation Letter.</p></body></html>";
    $mail->AltBody = "Please find your Registration Intimation Letter attached.";
    $mail->send();

    // Insert into database
    $pdf_path_cleaned = str_replace('../', '', $pdf_output_path);
    $pdf_path_cleaned = 'uponly_one_demo_realestate_backend/' . $pdf_path_cleaned;
    $sql_insert = "INSERT INTO registration_intimation_letter (customer_id, pdf_path, created_at) VALUES (?, ?, NOW())";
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
