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
    $sql_check = "SELECT COUNT(*) FROM transfer_letter WHERE customer_id = ? AND DATE(created_at) = CURDATE()";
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
    $response['message'] = 'Transfer Letter already generated for today';
        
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
        $this->Cell(0, 20, "Transfer Letter", 0, 1, 'C');
        $this->Ln(1);
    }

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


        function Body()
    {
        // Set font for the body text
        $this->SetFont('Arial', '', 12);
        $this->MultiCell(0, 10, 'Dated: 17/02/2025');
        $this->Ln(5);
        $this->MultiCell(0, 10, 'To,');
        $this->Ln(5);
        $this->MultiCell(0, 10, 'Ref.: Transfer of provisional reservation of Premises No. 101 in the name of New Applicant __________________________________ in the Project West Park');
        $this->Ln(10);
        $this->MultiCell(0, 10, 'Dear Sir,');
        $this->Ln(10);

        // Body text
        $this->MultiCell(0, 10, '1. With Application Form dated 23/07/2024, I/we,________________________had made provisional reservation of Residential Premises No. 101 in your residential complex known as West Park, Neral hereinafter referred to as the said Premises.');
        $this->Ln(5);
        $this->MultiCell(0, 10, '2. For the provisional reservation of the said Premises, I/we had till date deposited a sum of Rs.___________________ vide following details:');
        $this->Ln(5);
        $this->Cell(0, 10, 'Date Of Payment: ________________________');
        $this->Ln(5);
        $this->Cell(0, 10, 'Detail of Cheque/NEFT: ______________________');
        $this->Ln(5);
        $this->Cell(0, 10, 'Paid Amount: __________________________');
        $this->Ln(5);
        $this->Cell(0, 10, 'Receipt Number: ________________________');
        $this->Ln(10);
        $this->MultiCell(0, 10, '3. Due to some financial crisis I/we am/are facing, I/We have now decided to transfer the Provisional Allottment of the said Premises with your permission held in the name of __________________ to the new individual Applicant [Name of New Applicant].');
        $this->Ln(10);
        $this->MultiCell(0, 10, '4. We have no objection and give our express consent to the Dummy Builder to treat the deposit of Rs. [Paid Amount by first Applicant] as mentioned hereinabove as the payment made by [Name of New Applicant] in his/her/their individual capacity and we shall make no claims for return/refund of said deposit amount of Rs. [Paid Amount by first Applicant] in future with interest or otherwise.');
        $this->Ln(10);
        $this->MultiCell(0, 10, '5. Therefore, we request you to transfer provisional reservation of the said Premises in the name of the ___________________ as the new Applicants in place of _____________________');
        $this->Ln(10);
        $this->MultiCell(0, 10, '6. I/We have made this application for transfer of the said Provisional Allotment of Premises TOGETHERWITH with all our right, interest and benefits under the said Application Form in the name of [Name of New Applicant] as a New Applicant/s of the said Premises/Apartment.');
        $this->Ln(10);
        $this->MultiCell(0, 10, '7. When the name of [Name of New Applicant] is/are substituted as a New Applicants for the said Premises, the said [Name of New Applicant] shall have right, claim and interest in the said Provisional Allotment of Apartment and shall be liable to the Dummy Builder, for all the payments whether statutory or raised by the DummyBuilder, pertaining to the said Premises /Apartment.');
        $this->Ln(10);
        $this->MultiCell(0, 10, '8. I/We ______________________ indemnify and keep indemnified the Dummy Builder and [Name of new Applicant] against all claims, demand, action, proceeding, liens, damages, costs, charges for the above mentioned Provisional Reservation of Premises as a result of said transfer/ substitution.');
        $this->Ln(10);
        $this->MultiCell(0, 10, '9. That the indemnity shall be continuing and irrevocable and be binding on the legal heirs, executors, representatives, successors, nominees.');
        $this->Ln(10);
        $this->MultiCell(0, 10, '10. [Name of New Applicant] also agrees and undertake to sign Fresh Application Form for Provisional Allotment of Premises or such other documents as may be required by the Dummy Builder for such transfer and also agree to be bound by the terms and conditions as mentioned therein.');
        $this->Ln(10);
        $this->MultiCell(0, 10, 'Kindly do the needful at the earliest.');
        $this->Ln(10);
        $this->MultiCell(0, 10, 'Thanking you,');
        $this->Ln(10);
        $this->MultiCell(0, 10, 'Yours Faithfully,');
        $this->Ln(20);

        // Signatures section
        $this->Cell(50, 10, 'Signature of Existing First Applicant:');
        $this->Ln(5);  // Added space after signature label
        $this->Cell(50, 10, 'Signature of Existing Second Applicant:');
        $this->Ln(10); // Added more space between signatures and photos

        $this->Cell(50, 10, 'Signature of New Applicant:');
        $this->Ln(10); // Added space before photos section
        
        // Photos section
        $this->Cell(50, 10, 'Photo of Existing First Applicant');
        $this->Ln(5); // Added line break
        $this->Cell(50, 10, 'Photo of Existing Second Applicant');
        $this->Ln(5); // Added line break
        $this->Cell(50, 10, 'Photo of New Applicant');
        $this->Ln(10); // Added line break
        
        // Names section
        $this->Cell(50, 10, 'Name of Existing Applicant: ____________________');
        $this->Ln(5); // Added space
        $this->Cell(50, 10, 'Name of New Applicant: ____________________');
    }
}

// Create PDF instance and add content
$pdf = new PDF();
$pdf->AddPage();
$pdf->Body();
// $pdf->Output();
// Output PDF
// $pdf->Output('I', 'Transfer_Letter.pdf');

 $customer_folder = "../../documents/customers/" . $customer_id;
    if (!file_exists($customer_folder)) {
        mkdir($customer_folder, 0777, true);
    }

    $current_datetime = date('Y-m-d');
    $pdf_output_path = $customer_folder . "/Transfer_Letter_" . $customer['id'] . "_" . $customer['name'] . "_" . $current_datetime . ".pdf";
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
    $mail->addAttachment($pdf_output_path, 'Transfer_Letter.pdf');
    $mail->isHTML(true);
    $mail->Subject = "Transfer Letter";
    $mail->Body = "<html><head><title>Transfer Form</title></head><body><p>Please find your Transfer Form.</p></body></html>";
    $mail->AltBody = "Please find your Transfer Form attached.";
    $mail->send();

    // Insert into database
    $pdf_path_cleaned = str_replace('../', '', $pdf_output_path);
    $pdf_path_cleaned = 'uponly_one_demo_realestate_backend/' . $pdf_path_cleaned;
    $sql_insert = "INSERT INTO transfer_letter (customer_id, pdf_path, created_at) VALUES (?, ?, NOW())";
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
