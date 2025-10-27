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

    // Check if the welcome letter has already been sent
    $sql_check = "SELECT COUNT(*) FROM welcome_letter WHERE customer_id = ? AND DATE(created_at) = CURDATE()";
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
        $response['message'] = 'Welcome letter already sent for today';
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

class PDF extends FPDF {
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
        $this->Cell(0, 20, "Welcome Letter", 0, 1, 'C');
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


    function ChapterBody($body) {
        $this->SetFont('Arial', '', 12);
        $this->MultiCell(0, 10, $body);
        $this->Ln();
    }
}

$pdf = new PDF();
$pdf->AddPage();

$pdf->SetFont('Arial', '', 12);
$pdf->Cell(0, 10, 'Date: ' . date('d/m/Y'), 0, 1, 'R');
$pdf->Ln(5);

$pdf->Cell(0, 10, 'To,', 0, 1, 'L');
$pdf->Cell(0, 10, 'Mr ' . $customer['name'], 0, 1, 'L');
$pdf->Cell(0, 10, 'Mobile: ' . $customer['mobile'], 0, 1, 'L');
$pdf->Cell(0, 10, 'Email: ' . $customer['email'], 0, 1, 'L');
$pdf->Ln(5);

$pdf->ChapterBody("Dear Mr " . $customer['name'] . ",\n\nOn behalf of DummyBuilder, I take this opportunity to welcome you in West Park family as new member. We are privileged to have you with us and are looking forward to a lifetime association with you.");

$pdf->ChapterBody("Helpful Information For You\nApplicant Name: " . $customer['name'] . "\nProject: West Park, Neral\nBuilding: A Wing\nFlat (Blocked): 101\nAgreement Value: 10000000/-\nBooking Date: 23/07/2024");

$pdf->ChapterBody("We Are Happy To Help\nCall us on 7877044553\nFor Project Information: www.dummy-builder.in\nFor any query mail us: info@dummy-builder.in");

$pdf->ChapterBody("Avoidable Charges\nLate Payment Charges: SBI MCLR+2% p.a.\nCancellation Charges: Rs. 50000/-\nBounced Cheque Charges: Rs. 1000/- per bounced cheque.");

$pdf->ChapterBody("We once again thank you for entrusting Team DummyBuilder with your most important decision of buying your dream home.");

$pdf->ChapterBody("Sincerely,\nManager Customer Support\nWest Park");

$customer_folder = "../../documents/customers/" . $customer_id;
if (!file_exists($customer_folder)) {
    mkdir($customer_folder, 0777, true);
}

$current_datetime = date('Y-m-d');
$pdf_output_path = $customer_folder . "/Welcome_Letter_" . $customer['id'] . "_" . $customer['name'] . "_" . $current_datetime . ".pdf";
$pdf->Output('F', $pdf_output_path);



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
    $mail->addAttachment($pdf_output_path, 'Welcome_Letter.pdf');
    $mail->isHTML(true);
    $mail->Subject = "Welcome Letter";
    $mail->Body = "<html><head><title>Welcome Letter</title></head><body><p>Please find your Welcome Letter.</p></body></html>";
    $mail->AltBody = "Please find your Welcome Letter attached.";
    $mail->send();



    $pdf_path_cleaned = str_replace('../', '', $pdf_output_path);
    $pdf_path_cleaned = 'uponly_one_demo_realestate_backend/' . $pdf_path_cleaned;




$sql_insert = "INSERT INTO welcome_letter (customer_id, pdf_path, created_at) VALUES (?, ?, NOW())";
$stmt_insert = $conn->prepare($sql_insert);
$stmt_insert->bind_param("is", $customer_id, $pdf_path_cleaned);
$stmt_insert->execute();
$stmt_insert->close();

$response = array();
http_response_code(200);
$response['status'] = true;
$response['message'] = 'Welcome letter sent successfully';
echo json_encode($response);
mysqli_close($conn);
}
?>
