<?php
////require('fpdf.php');
require('fpdf184/fpdf.php');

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
        $this->Cell(0, 20, "Provisional Allotment Letter", 0, 1, 'C');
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



    // Function to add content to letter
    function ChapterTitle($title)
    {
        $this->SetFont('Arial', 'B', 10);
        $this->Cell(0, 10, $title, 0, 1, 'L');
        $this->Ln(5);
    }

    function ChapterBody($body)
    {
        $this->SetFont('Arial', '', 10);
        $this->MultiCell(0, 10, $body);
        $this->Ln();
    }

    function Table($header, $data)
    {
        $this->SetFont('Arial', 'B', 10);
        $this->Cell(90, 10, $header[0], 1, 0, 'C');
        $this->Cell(60, 10, $header[1], 1, 0, 'C');
        $this->Cell(40, 10, $header[2], 1, 1, 'C');

        $this->SetFont('Arial', '', 10);
        foreach ($data as $row) {
            $this->Cell(90, 10, $row[0], 1, 0, 'C');
            $this->Cell(60, 10, $row[1], 1, 0, 'C');
            $this->Cell(40, 10, $row[2], 1, 1, 'C');
        }
    }
}

// Create instance of PDF class
$pdf = new PDF();
$pdf->AddPage();

// Title
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(0, 8, 'Date: 17/10/2019', 0, 1, 'R');
$pdf->Ln(10);

// Recipient details
$pdf->SetFont('Arial', '', 10);
$pdf->Cell(0, 10, 'To,', 0, 1, 'L');
$pdf->Cell(0, 10, 'Mr Test (First Applicant)', 0, 1, 'L');
$pdf->Ln(5);

// Subject
$pdf->ChapterTitle('Subject: Provisional allotment in the Project dummy-builder');

// Body of the letter
$body = "With regards to your enquiry for allotment of premises at Project dummy-builder and subsequent submission of your application form dated 23/07/2024, we are pleased to inform that you have been provisionally allotted Unit number: 101 in A Wing, 1st Floor and measuring carpet area 550 sqft booked on 23/07/2024. Kindly note the calculation of carpet area of the unit is subject to the variance of +/- 3% due to on site construction tolerance.\n";
$body .= "Following are consideration details of the provisional allotment, subject to the terms and conditions as defined in the application form.";
$pdf->ChapterBody($body);

// Table with allotment details
$header = array('Description', 'Amount', 'Cost Type');
$data = array(
    array('Flat Value', '5000000', 'Agreement'),
    array('Club House Charges', '2500000', 'Agreement'),
    array('Infrastructure Development Charge', '2500000', 'Agreement')
);

$pdf->Table($header, $data);

// Additional information
$body = "\n The total consideration value of the flat is Rs. 10000000 exclusive of taxes as applicable and other statutory charges. You are also requested to pay all the taxes and other statutory charges applicable as per prevailing government rate as and when called upon by the Promoter.\n";
$body .= "You will be kept informed about the latest construction development via our monthly update newsletter by e-mail only. On completion of specific construction milestone of your building, we will send you the demand letter. You are requested to make payment within the given period; otherwise, delayed payment will attract interest at the prevailing rate of State Bank of India highest marginal cost of lending rate plus 2% on the outstanding amount.\n";
$body .= "This allotted unit cannot be re-sold/transfer to any third party without written consent from the Promoter.\n";
$body .= "In case you have any further query, please do let us know on 12345660000 or mail us on info@dummy-builder.in. We assure you of our commitment towards providing high quality services at all stage of association with us and look forward to an enduring and fulfilling relationship with you.\n";
$pdf->ChapterBody($body);

// Signature
$pdf->Ln(10);
$pdf->Cell(0, 10, 'Yours Faithfully,', 0, 1, 'L');
$pdf->Cell(0, 10, 'For M/s. Dummy Project', 0, 1, 'L');
$pdf->Ln(10);
$pdf->Cell(0, 10, 'Authorised Signatory', 0, 1, 'L');

// Output the PDF
// $pdf->Output();
$pdf->Output('I', 'Allotment_Letter.pdf');
?>
