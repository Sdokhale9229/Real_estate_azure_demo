<?php
require('fpdf184/fpdf.php');

class PDF extends FPDF
{
    function Header()
    {
        $this->SetFont('Arial', 'B', 14);
        $this->Cell(0, 10, 'PAYMENT REMINDER LETTER', 0, 1, 'C');
        $this->Ln(5);
    }

    function Footer()
    {
        $this->SetY(-15);
        $this->SetFont('Arial', 'I', 10);
        $this->Cell(0, 10, 'This is a system-generated letter and does not require a signature.', 0, 0, 'C');
    }
}

$pdf = new PDF();
$pdf->AddPage();
$pdf->SetFont('Arial', '', 10);

// Letter Header
$pdf->Cell(100, 6, "Letter No: REM/RBB3/2024-25/3670", 0, 0, 'L');
$pdf->Cell(90, 6, "Date: 10/03/2025", 0, 1, 'R');
$pdf->Ln(5);

// Recipient Details
$pdf->SetFont('Arial', 'B', 12);
$pdf->Cell(60, 6, "To,", 0, 1);
$pdf->SetFont('Arial', '', 10);
$pdf->MultiCell(0, 6, "Mr. Manesh Dnyaneshwar Pingale\nB-1404, Natasha Enclave\nPokharan Rd, Thane (W) - 400606\nMaharashtra, India\nPhone: +919975808096", 0);
$pdf->Ln(5);

// Subject
$pdf->SetFont('Arial', 'B', 12);
$pdf->Cell(0, 6, "Subject: Payment Reminder for Outstanding Dues", 0, 1);
$pdf->Ln(5);

// Letter Body
$pdf->SetFont('Arial', '', 10);
$pdf->MultiCell(0, 6, "Dear Mr. Pingale,\n\nThis is a gentle reminder regarding your pending payment for Raunak Bliss - Sector B, Subproject: B3, Unit No: 108. As per our records, the following amount remains unpaid:", 0);
$pdf->Ln(5);

// Payment Details Table
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(50, 7, "Due Date", 1);
$pdf->Cell(80, 7, "Description", 1);
$pdf->Cell(40, 7, "Amount (INR)", 1);
$pdf->Ln();

$pdf->SetFont('Arial', '', 10);
$data = [
    ["25/02/2025", "On completion of Slab 24", "47,449"],
    ["25/02/2025", "On completion of Slab 25", "47,449"]
];

foreach ($data as $row) {
    $pdf->Cell(50, 7, $row[0], 1);
    $pdf->Cell(80, 7, $row[1], 1);
    $pdf->Cell(40, 7, $row[2], 1);
    $pdf->Ln();
}

// Total Amount Due
$pdf->Ln(5);
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(130, 7, "Total Amount Due", 1);
$pdf->Cell(40, 7, "94,898", 1, 1);
$pdf->Ln(5);

// Payment Instructions
$pdf->SetFont('Arial', '', 10);
$pdf->MultiCell(0, 6, "Kindly arrange for the payment at the earliest to avoid any late fee charges. The payment details are as follows:\n\nCheque for Rs. 94,898 should be drawn in favour of 'UNNATHI ASSOCIATES - RAUNAK BLISS B3 COLLECTION ACCOUNT, ICICI Bank A/c No. 003505019056, IFSC Code: ICIC0000035, Branch- Ram Maruti Road, Thane (W).'\n\nCheque for Government Taxes Rs. 4,744 should be drawn in favour of 'UNNATHI ASSOCIATES, NKGSB CO.OP. BANK LTD. A/C CD. 020110100000449, Branch: Naupada, Thane (W), IFSC Code: NKGS0000020'.", 0);
$pdf->Ln(5);

$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(0, 7, "For Unnathi Associates", 0, 1);
$pdf->Ln(5);

$pdf->SetFont('Arial', '', 9);
$pdf->MultiCell(0, 6, "In case of delay, an interest @ 2% above maximum SBI MCLR will be charged. Debit note for interest will be raised separately with applicable GST.", 0);

// Save PDF
if (!file_exists("reminders")) {
    mkdir("reminders", 0777, true);
}
$file_name = "reminders/Payment_Reminder_3670.pdf";
$pdf->Output($file_name, 'F');

// Return API response
header("Content-Type: application/json");
echo json_encode([
    "status" => "success",
    "message" => "Payment Reminder Letter Generated Successfully",
    "pdf_url" => "http://yourdomain.com/" . $file_name
]);
?>
