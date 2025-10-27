<?php
require('fpdf184/fpdf.php');

class PDF extends FPDF {
    function Header() {
        $imagePath = 'logo.png';
        if (!file_exists($imagePath)) {
            file_put_contents($imagePath, file_get_contents('https://www.uponlytech.com/assets/techlogo-Biqr-Gk4.png'));
        }
        $this->Image($imagePath, 130, 7, 40);
        $this->SetY(10); 
        $this->SetFont('Arial', 'U', 14);
        $this->Cell(280, 20, "Cost Sheet", 0, 1, 'C');
        $this->Ln(5);
        
        
                // Draw Blue Border
        $this->SetDrawColor(114, 125, 115); // RGB for Bluergb(114, 125, 115)
        $this->SetLineWidth(1.5); // Set border thickness
        $this->Rect(5, 5, 287, 200); // (X, Y, Width, Height)
        
        
        
    }

    function Footer() {
        $this->SetY(-15);
        $this->SetFont('Arial', 'I', 8);
        $this->Cell(0, 10, 'Page ' . $this->PageNo(), 0, 0, 'C');
    }
}

$pdf = new PDF('L', 'mm', 'A4'); // Landscape mode

$pdf->AddPage();
$pdf->SetFont('Arial', '', 12);

// Table for Client & Project Details
$pdf->SetFillColor(200, 200, 200); // Gray Color
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(140, 5, "Client & Project Details", 1, 0, 'C', true);
$pdf->Cell(140, 5, "Financial Details", 1, 1, 'C', true);

$pdf->SetFont('Arial', '', 10);
$pdf->Cell(70, 5, "Client Name:", 1, 0, 'L', true);
$pdf->Cell(70, 5, "John Doe", 1);
$pdf->Cell(70, 5, "Agreement Value(In Rs.):", 1, 0, 'L', true);
$pdf->Cell(70, 5, "1,90,04,762", 1, 1, 'R');

$pdf->Cell(70, 5, "Date:", 1, 0, 'L', true);
$pdf->Cell(70, 5, "14-02-2025", 1);
$pdf->Cell(70, 5, "GST(In Rs.) @ 5%:", 1, 0, 'L', true);
$pdf->Cell(70, 5, "9,50,238", 1, 1, 'R');

$pdf->Cell(70, 5, "Project Name:", 1, 0, 'L', true);
$pdf->Cell(70, 5, "Signature By UPONLY", 1);
$pdf->Cell(70, 5, "Processing Fee(In Rs.):", 1, 0, 'L', true);
$pdf->Cell(70, 5, "15,000", 1, 1, 'R');

$pdf->Cell(70, 5, "Flat Typology:", 1, 0, 'L', true);
$pdf->Cell(70, 5, "1BHK", 1);
$pdf->Cell(70, 5, "Registration(In Rs.):", 1, 0, 'L', true);
$pdf->Cell(70, 5, "30,000", 1, 1, 'R');

$pdf->Cell(140, 5, "Total Payable:", 1);
$pdf->Cell(140, 5, "Rs. 2,00,00,000", 1, 1, 'R');
$pdf->Ln(5);

// Table Headers for Payment Schedule
$pdf->SetFillColor(200, 200, 200);
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(120, 5, "Payment Schedule", 1, 0, 'C', true);
$pdf->Cell(30, 5, "Percentage", 1, 0, 'C', true);
$pdf->Cell(40, 5, "Principle Amount", 1, 0, 'C', true);
$pdf->Cell(40, 5, "GST @5%", 1, 0, 'C', true);
$pdf->Cell(50, 5, "Net Installment", 1, 1, 'C', true);

// Table Data for Payment Schedule
$pdf->SetFont('Arial', '', 10);
$data = [
    ["On Booking / Agreement", "10.00%", "19,00,476", "95,024", "19,95,500"],
    ["On Plinth", "20.00%", "38,00,952", "1,90,048", "39,91,000"],
    ["Completion of 2nd Slab", "4.00%", "7,60,190", "38,010", "7,98,200"],
    ["Completion of 4th Slab", "4.00%", "7,60,190", "38,010", "7,98,200"],
    ["Completion of 6th Slab", "4.00%", "7,60,190", "38,010", "7,98,200"],
    ["Completion of 8th Slab", "4.00%", "7,60,190", "38,010", "7,98,200"],
    ["Completion of 10th Slab", "4.00%", "7,60,190", "38,010", "7,98,200"],
    ["Completion of 12th Slab", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["Completion of 14th Slab", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["Completion of 16th Slab", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["Completion of 18th Slab", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["Completion of Top Slab", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["Completion of Brick Work of the Said Unit", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["Completion of Internal Plaster of the said unit", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["Completion of Electrical of the said unit", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["Completion of Flooring of the said unit", "5.00%", "9,50,238", "47,512", "9,97,750"],
    ["At the time of Fit Out Possession", "5.00%", "9,50,238", "47,512", "9,97,750"]
];

$totalPercentage = 0;
$totalPrinciple = 0;
$totalGST = 0;
$totalNet = 0;

// Print Table Data
foreach ($data as $row) {
    $pdf->Cell(120, 5, $row[0], 1);
    $pdf->Cell(30, 5, $row[1], 1, 0, 'C'); 
    $pdf->Cell(40, 5, $row[2], 1, 0, 'R');
    $pdf->Cell(40, 5, $row[3], 1, 0, 'R');
    $pdf->Cell(50, 5, $row[4], 1, 1, 'R');

    $totalPercentage += floatval(str_replace('%', '', $row[1]));
    $totalPrinciple += str_replace(',', '', $row[2]);
    $totalGST += str_replace(',', '', $row[3]);
    $totalNet += str_replace(',', '', $row[4]);
}

// Print Total Row
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(120, 5, "Total", 1, 0, 'C', true);
$pdf->Cell(30, 5, number_format($totalPercentage, 2) . "%", 1, 0, 'C', true);
$pdf->Cell(40, 5, number_format($totalPrinciple), 1, 0, 'R', true);
$pdf->Cell(40, 5, number_format($totalGST), 1, 0, 'R', true);
$pdf->Cell(50, 5, number_format($totalNet), 1, 1, 'R', true);

// Notes Section
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(280, 7, "Important Notes:", 0, 1);
$pdf->SetFont('Arial', '', 9);
$notes = [
    "1. Application money 10% of agreement value to be handed over as PDC at the time of booking.",
    "2. Balance Application money of remaining own contribution to be paid within 7 days of booking.",
    "3. Loan sanction letter should be handed over at the time of booking.",
    "4. Net payment to be made as per the offered payment plan.",
    "5. Government Taxes are subject to change as per prevailing laws.",
    "6. TDS @1% of the Principal amount to be paid to tax authority by the customer.",
    "7. Delayed payment attracts 18% PA penalty as per MahaRERA norms.",
    "8. Booking / Token amount is non-refundable.",
];

foreach ($notes as $note) {
    $pdf->MultiCell(280, 5, $note);
}

$pdf->Ln(5);

// Signatures
$pdf->SetFont('Arial', 'B', 10);
$pdf->Cell(90, 7, "Sales Head", 0, 0);
$pdf->Cell(90, 7, "Sales Manager", 0, 0);
$pdf->Cell(90, 7, "Client Signature", 0, 1);

// Output the PDF
$pdf->Output('I', 'Cost_Sheet.pdf'); // 'D' forces download

?>
