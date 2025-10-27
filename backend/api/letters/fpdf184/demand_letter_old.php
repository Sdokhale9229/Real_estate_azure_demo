<?php
require('fpdf184/fpdf.php');

class PDF extends FPDF
{
    function Header()
    {
        $this->SetFont('Arial', 'B', 14);
        $this->Cell(0, 10, 'TAX INVOICE', 0, 1, 'C');
        $this->Ln(5);
    }

    function Footer()
    {
        $this->SetY(-15);
        $this->SetFont('Arial', 'I', 10);
        $this->Cell(0, 10, 'This is a system-generated invoice and does not require a signature.', 0, 0, 'C');
    }
}

$pdf = new PDF();
$pdf->AddPage();
$pdf->SetFont('Arial', '', 10);

// Invoice Header
$pdf->Cell(100, 6, "Invoice No: D/RBB3/2024-25/3670", 0, 0, 'L');
$pdf->Cell(90, 6, "Invoice Date: 04/02/2025", 0, 1, 'R');
$pdf->Ln(5);

// Customer, Project & Company Details
$pdf->SetFont('Arial', 'B', 12);
$pdf->Cell(60, 6, "Customer Details", 0, 0);
$pdf->Cell(65, 6, "Project Details", 0, 0);
$pdf->Cell(60, 6, "Company Details", 0, 1);

$pdf->SetFont('Arial', '', 10);
$pdf->MultiCell(60, 6, "Mr. Manesh Dnyaneshwar Pingale\nB-1404, Natasha Enclave\nPokharan Rd, Thane (W) - 400606\nMaharashtra, India\nPhone: +919975808096", 0);

$pdf->SetXY(70, 40);
$pdf->MultiCell(65, 6, "Raunak Bliss - Sector B\nSubproject: B3, Unit No: 108\nNear Parshwanath College\nGhodbunder Road\nThane (W) - 400615", 0);

$pdf->SetXY(140, 40);
$pdf->MultiCell(60, 6, "Unnathi Associates\n298, Princess Street, Marine Lines\nMumbai - 400002\nPhone: 022-25847000\nGSTIN: 27AABFU4497L1ZJ", 0);
$pdf->Ln(5);

// Invoice Table Header
// $pdf->SetFont('Arial', 'B', 10);
// $pdf->Cell(10, 7, "S.No", 1);
// $pdf->Cell(30, 7, "SAC Code", 1);
// $pdf->Cell(40, 7, "Due Date", 1);
// $pdf->Cell(80, 7, "Description", 1);
// $pdf->Cell(30, 7, "Amount (INR)", 1);
// $pdf->Ln();

// // Invoice Table Data
// $pdf->SetFont('Arial', '', 10);
// $data = [
//     ["1", "995414", "25/02/2025", "On completion of Slab 24", "47,449"],
//     ["2", "995414", "25/02/2025", "On completion of Slab 25", "47,449"]
// ];

// foreach ($data as $row) {
//     foreach ($row as $col) {
//         $pdf->Cell(30, 7, $col, 1);
//     }
//     $pdf->Ln();
// }



$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(10, 5, "S.No", 1);
$pdf->Cell(30, 7, "SAC Code", 1);
$pdf->Cell(30, 7, "Due Date", 1);
$pdf->Cell(80, 7, "Description", 1);
$pdf->Cell(30, 7, "Amount (INR)", 1);
$pdf->Ln();

$pdf->SetFont('Arial', '', 10);
$data = [
    ["1", "995414", "25/02/2025", "On completion of Slab 24 and Raising demand letter for this event", "47,449"],
    ["2", "995414", "25/02/2025", "On completion of Slab 25 and Raising demand letter for this event", "47,449"]
];

foreach ($data as $row) {
    $pdf->Cell(10, 5, $row[0], 1); // S.No
    $pdf->Cell(30, 7, $row[1], 1); // SAC Code
    $pdf->Cell(30, 7, $row[2], 1); // Due Date
    
    // MultiCell for description (wrap text)
    $x = $pdf->GetX(); // Get current X position
    $y = $pdf->GetY(); // Get current Y position
    $pdf->MultiCell(80, 7, $row[3], 1);
    
    // Reset X and move Y to align remaining cells properly
    $pdf->SetXY($x + 110, $y);  
    $pdf->Cell(30, 7, $row[4], 1); // Amount

    // Move Y position for next row
    $pdf->Ln();
}





// Invoice Totals
$pdf->Ln(5);
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(150, 7, "Total Amount", 1);
$pdf->Cell(30, 7, "94,898", 1, 1);

$pdf->Cell(150, 7, "Less Deemed Deduction for Land", 1);
$pdf->Cell(30, 7, "31,633", 1, 1);

$pdf->Cell(150, 7, "Taxable Value", 1);
$pdf->Cell(30, 7, "63,265", 1, 1);

$pdf->Cell(150, 7, "CGST @ 3.75%", 1);
$pdf->Cell(30, 7, "2,372", 1, 1);

$pdf->Cell(150, 7, "SGST @ 3.75%", 1);
$pdf->Cell(30, 7, "2,372", 1, 1);

$pdf->Cell(150, 7, "Total Invoice Amount (Including Tax)", 1);
$pdf->Cell(30, 7, "99,642", 1, 1);
$pdf->Ln(5);

// Amount in Words
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(0, 7, "Invoice Amount in Words: Ninety Nine Thousand Six Hundred Forty Two Only", 0, 1);

// Payment Instructions
$pdf->Ln(5);
$pdf->SetFont('Arial', '', 10);
$pdf->MultiCell(0, 6, "Cheque for total Installment due Rs. 94,898 should be drawn in favour of 'UNNATHI ASSOCIATES - RAUNAK BLISS B3 COLLECTION ACCOUNT, ICICI Bank A/c No. 003505019056, IFSC Code: ICIC0000035, Branch- Ram Maruti Road, Thane (W).'");

$pdf->Ln(2);
$pdf->MultiCell(0, 6, "Cheque for Government Taxes Rs. 4,744 should be drawn in favour of 'UNNATHI ASSOCIATES, NKGSB CO.OP. BANK LTD. A/C CD. 020110100000449, Branch: Naupada, Thane (W), IFSC Code: NKGS0000020'.");

$pdf->Ln(5);
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(0, 7, "For Unnathi Associates", 0, 1);

$pdf->SetFont('Arial', '', 9);
$pdf->MultiCell(0, 6, "In case of delay, an interest @ 2% above maximum SBI MCLR will be charged. Debit note for interest will be raised separately with applicable GST.");

// Save PDF
if (!file_exists("invoices")) {
    mkdir("invoices", 0777, true);
}
$file_name = "invoices/Tax_Invoice_3670.pdf";
$pdf->Output($file_name, 'F');

// Return API response
header("Content-Type: application/json");
echo json_encode([
    "status" => "success",
    "message" => "Tax Invoice Generated Successfully",
    "pdf_url" => "http://yourdomain.com/" . $file_name
]);
?>
