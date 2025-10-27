<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

include("../db_no_redirect.php");
require('fpdf184/fpdf.php');

class PaymentReceiptPDF extends FPDF
{
    public $companyName = '';
    public $companyAddress = '';
    public $companyEmail = '';
    public $companyCIN = '';
    public $logoPath = null;
    public $signaturePath = null;
    
    // Receipt details
    public $receiptNo = '';
    public $receiptDate = '';
    public $customerName = '';
    public $amount = 0;
    public $amountInWords = '';
    public $paymentType = 'Part';
    public $flatNo = '';
    public $floor = '';
    public $buildingName = '';
    public $propertyAddress = '';
    public $paymentMode = 'Cheque';
    public $chequeNo = '';
    public $chequeDate = '';
    public $bankName = '';
    public $isSign = 1;

    function __construct()
    {
        parent::__construct('L', 'mm', 'A4');
        $this->SetMargins(15, 15, 15);
        $this->SetAutoPageBreak(false);
    }

    function Header()
    {
        $pageWidth = $this->GetPageWidth();
        $leftMargin = 15;
        
        // Company logo on the left
        if ($this->logoPath && file_exists($this->logoPath)) {
            $this->Image($this->logoPath, $leftMargin, 12, 40);
        }
        
        // Company name and details - centered
        $this->SetFont('Arial', 'B', 18);
        $this->SetTextColor(218, 94, 39); // Orange color
        $this->SetY(15);
        $this->Cell(0, 8, strtoupper($this->companyName), 0, 1, 'C');
        
        $this->SetFont('Arial', '', 9);
        $this->SetTextColor(0, 0, 0);
        $this->Cell(0, 5, $this->companyAddress, 0, 1, 'C');
        $this->Cell(0, 5, 'Email : ' . $this->companyEmail . ', CIN NO : ' . $this->companyCIN, 0, 1, 'C');
        
        // Horizontal line
        $this->SetLineWidth(0.5);
        $this->SetDrawColor(0, 0, 0);
        $this->Line($leftMargin, $this->GetY() + 2, $pageWidth - $leftMargin, $this->GetY() + 2);
        $this->Ln(5);
    }

    function AddReceiptContent()
    {
        $leftMargin = 15;
        $pageWidth = $this->GetPageWidth();
        $contentWidth = $pageWidth - 30; // Total usable width
        
        // Receipt title with orange background - centered
        $this->SetFillColor(218, 94, 39);
        $this->SetTextColor(255, 255, 255);
        $this->SetFont('Arial', 'B', 16);
        $titleWidth = 60;
        $titleX = ($pageWidth - $titleWidth) / 2;
        $this->SetX($titleX);
        $this->Cell($titleWidth, 10, 'RECEIPT', 0, 1, 'C', true);
        $this->SetTextColor(0, 0, 0);
        $this->Ln(8);
        
        // Receipt No. and Date on same line
        $this->SetFont('Arial', 'B', 11);
        $this->SetX($leftMargin);
        $this->Cell(15, 7, 'No.', 0, 0, 'L');
        $this->SetFont('Arial', '', 11);
        $this->Cell(120, 7, $this->receiptNo, 0, 0, 'L');
        
        $this->SetFont('Arial', 'B', 11);
        $this->Cell(30, 7, 'Date:', 0, 0, 'R');
        $this->SetFont('Arial', '', 11);
        $this->Cell(0, 7, $this->receiptDate, 0, 1, 'L');
        $this->Ln(5);
        
        // Customer name
        $this->SetFont('Arial', '', 11);
        $this->SetX($leftMargin);
        $this->Cell(80, 7, 'Received with thanks from Mr./Mrs.', 0, 0, 'L');
        $this->SetFont('Arial', '', 11);
        $nameWidth = $contentWidth - 80;
        $this->Cell($nameWidth, 7, strtoupper($this->customerName), 'B', 1, 'L');
        $this->Ln(5);
        
        // Amount
        $this->SetFont('Arial', '', 11);
        $this->SetX($leftMargin);
        $this->Cell(30, 7, 'a sum of Rupees', 0, 0, 'L');
        $this->SetFont('Arial', '', 11);
        $this->Cell($contentWidth - 30, 7, $this->GetRupeeSymbol() . ' ' . number_format($this->amount, 2), 'B', 1, 'L');
        $this->Ln(3);
        
        // Amount in words
        $this->SetFont('Arial', '', 11);
        $this->SetX($leftMargin);
        $this->MultiCell($contentWidth, 6, $this->amountInWords);
        $this->Ln(5);
        
        // Payment details line
        $this->SetFont('Arial', '', 11);
        $this->SetX($leftMargin);
        $line = 'being ' . $this->paymentType . ' Payment towards Shop/Flat No. ';
        $this->Write(7, $line);
        $this->Write(7, $this->flatNo);
        
        if ($this->floor) {
            $this->Write(7, ' Floor ' . $this->floor);
        }
        
        $this->Write(7, ' in  ');
        $this->SetTextColor(218, 94, 39);
        $this->SetFont('Arial', 'B', 11);
        $this->Write(7, strtoupper($this->buildingName));
        $this->SetTextColor(0, 0, 0);
        $this->SetFont('Arial', '', 11);
        $this->Ln(10);
        
        // Property address
        $this->SetFont('Arial', '', 11);
        $this->SetX($leftMargin);
        $this->Write(7, 'at  ' . $this->propertyAddress . '.');
        $this->Ln(10);
        
        // Payment mode
        $this->SetFont('Arial', '', 11);
        $this->SetX($leftMargin);
        $this->Write(7, 'by ' . $this->paymentMode);
        $this->Ln(12);
        
        // Payment details box
        if (in_array($this->paymentMode, ['Cheque', 'RTGS', 'NEFT', 'DD'])) {
            $this->DrawPaymentDetailsBox();
        }
        
        $this->Ln(8);
        
        // Signature
        $this->DrawSignatureSection();
    }
    
    function DrawPaymentDetailsBox()
    {
        $leftMargin = 15;
        $startY = $this->GetY();
        
        // Rupee symbol box - dark background
        $this->SetFillColor(50, 50, 50);
        $this->SetTextColor(255, 255, 255);
        $this->SetFont('Arial', 'B', 24);
        $this->SetXY($leftMargin, $startY);
        $this->Cell(50, 25, $this->GetRupeeSymbol(), 1, 0, 'C', true);
        
        // Amount box - white background
        $this->SetFillColor(255, 255, 255);
        $this->SetTextColor(0, 0, 0);
        $this->SetFont('Arial', '', 11);
        $this->Cell(70, 25, number_format($this->amount, 2), 1, 0, 'C');
        
        // Cheque details table
        $detailsX = $leftMargin + 140;
        $boxWidth = 120;
        $rowHeight = 8.33;
        
        $this->SetXY($detailsX, $startY);
        $this->SetFont('Arial', '', 10);
        
        // Row 1: Cheque/DD No
        $this->Cell(50, $rowHeight, 'Cheque /DD No.:', 1, 0, 'L');
        $this->Cell(70, $rowHeight, $this->chequeNo, 1, 1, 'L');
        
        // Row 2: Date
        $this->SetX($detailsX);
        $this->Cell(50, $rowHeight, 'Date:', 1, 0, 'L');
        $this->Cell(70, $rowHeight, $this->chequeDate, 1, 1, 'L');
        
        // Row 3: Bank
        $this->SetX($detailsX);
        $this->Cell(50, $rowHeight, 'Bank:', 1, 0, 'L');
        $this->Cell(70, $rowHeight, $this->bankName, 1, 1, 'L');
        
        // Subject to Bank Realisation
        $this->Ln(2);
        $this->SetFont('Arial', 'I', 9);
        $this->SetX($leftMargin);
        $this->Cell(260, 5, 'Subject to Bank Realisation', 0, 1, 'C');
    }
    
    function DrawSignatureSection()
    {
        $pageWidth = $this->GetPageWidth();
        $rightMargin = 15;
        $signatureBoxWidth = 80;
        $signatureBoxHeight = 30;
        
        // Position signature box on right side
        $signatureX = $pageWidth - $rightMargin - $signatureBoxWidth;
        $signatureY = $this->GetY();
        
        // Draw signature box border
        $this->Rect($signatureX, $signatureY, $signatureBoxWidth, $signatureBoxHeight);
        
        // Add signature image if available
        if ($this->isSign && $this->signaturePath && file_exists($this->signaturePath)) {
            $imgY = $signatureY + 3;
            $this->Image($this->signaturePath, $signatureX + 15, $imgY, 50, 0);
        }
        
        // Signature text at bottom of box
        $this->SetXY($signatureX, $signatureY + $signatureBoxHeight - 8);
        $this->SetFont('Arial', 'I', 10);
        $this->Cell($signatureBoxWidth, 5, 'Receivers Signature', 0, 0, 'C');
    }
    
    function GetRupeeSymbol()
    {
        // Use simple Rs. instead of rupee symbol for better PDF compatibility
        return 'Rs.';
    }
    
    function NumberToWords($number)
    {
        $hyphen      = '-';
        $conjunction = ' and ';
        $separator   = ', ';
        $negative    = 'negative ';
        $decimal     = ' point ';
        $dictionary  = [
            0                   => 'zero',
            1                   => 'one',
            2                   => 'two',
            3                   => 'three',
            4                   => 'four',
            5                   => 'five',
            6                   => 'six',
            7                   => 'seven',
            8                   => 'eight',
            9                   => 'nine',
            10                  => 'ten',
            11                  => 'eleven',
            12                  => 'twelve',
            13                  => 'thirteen',
            14                  => 'fourteen',
            15                  => 'fifteen',
            16                  => 'sixteen',
            17                  => 'seventeen',
            18                  => 'eighteen',
            19                  => 'nineteen',
            20                  => 'twenty',
            30                  => 'thirty',
            40                  => 'forty',
            50                  => 'fifty',
            60                  => 'sixty',
            70                  => 'seventy',
            80                  => 'eighty',
            90                  => 'ninety',
            100                 => 'hundred',
            1000                => 'thousand',
            100000              => 'lakh',
            10000000            => 'crore'
        ];

        if (!is_numeric($number)) {
            return false;
        }

        if ($number < 0) {
            return $negative . $this->NumberToWords(abs($number));
        }

        $string = $fraction = null;

        if (strpos($number, '.') !== false) {
            list($number, $fraction) = explode('.', $number);
        }

        switch (true) {
            case $number < 21:
                $string = $dictionary[$number];
                break;
            case $number < 100:
                $tens   = ((int) ($number / 10)) * 10;
                $units  = $number % 10;
                $string = $dictionary[$tens];
                if ($units) {
                    $string .= $hyphen . $dictionary[$units];
                }
                break;
            case $number < 1000:
                $hundreds  = (int) ($number / 100);
                $remainder = $number % 100;
                $string = $dictionary[$hundreds] . ' ' . $dictionary[100];
                if ($remainder) {
                    $string .= $conjunction . $this->NumberToWords($remainder);
                }
                break;
            case $number < 100000:
                $thousands = (int) ($number / 1000);
                $remainder = $number % 1000;
                $string = $this->NumberToWords($thousands) . ' ' . $dictionary[1000];
                if ($remainder) {
                    $string .= $remainder < 100 ? $conjunction : $separator;
                    $string .= $this->NumberToWords($remainder);
                }
                break;
            case $number < 10000000:
                $lakhs = (int) ($number / 100000);
                $remainder = $number % 100000;
                $string = $this->NumberToWords($lakhs) . ' ' . $dictionary[100000];
                if ($remainder) {
                    $string .= $remainder < 100 ? $conjunction : $separator;
                    $string .= $this->NumberToWords($remainder);
                }
                break;
            default:
                $crores = (int) ($number / 10000000);
                $remainder = $number % 10000000;
                $string = $this->NumberToWords($crores) . ' ' . $dictionary[10000000];
                if ($remainder) {
                    $string .= $remainder < 100 ? $conjunction : $separator;
                    $string .= $this->NumberToWords($remainder);
                }
                break;
        }

        if (null !== $fraction && is_numeric($fraction)) {
            $string .= $decimal;
            $words = [];
            foreach (str_split((string) $fraction) as $number) {
                $words[] = $dictionary[$number];
            }
            $string .= implode(' ', $words);
        }

        return 'Rupees ' . ucfirst($string) . ' Only';
    }
}

try {
    if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
        http_response_code(200);
        exit;
    }

    if ($_SERVER['REQUEST_METHOD'] != 'POST') {
        http_response_code(405);
        echo json_encode(["status" => false, "message" => "Only POST allowed"]);
        exit;
    }

    $rawInput = file_get_contents('php://input');
    $postData = json_decode($rawInput, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        error_log("JSON Decode Error: " . json_last_error_msg());
        error_log("Raw Input was: " . $rawInput);
        echo json_encode(["status" => false, "message" => "Invalid JSON: " . json_last_error_msg()]);
        exit;
    }

    $customer_id = $postData['customer_id'] ?? null;
    $payment_id = $postData['payment_id'] ?? null;
    $company_id = $postData['company_id'] ?? 1;
    $emp_id = $postData['emp_id'] ?? null;
    $lead_id = $postData['lead_id'] ?? "";
    $transaction_id = $postData['transaction_id'] ?? null;
    
    $isSign = isset($postData['isSign']) ? intval($postData['isSign']) : 1;
    $receipt_no = $postData['receipt_no'] ?? null;
    $amount = $postData['amount'] ?? null;
    $payment_type = $postData['payment_type'] ?? 'Part';
    $payment_mode = $postData['payment_mode'] ?? 'Cheque';
    $cheque_no = $postData['cheque_no'] ?? '';
    $cheque_date = $postData['cheque_date'] ?? '';
    $bank_name = $postData['bank_name'] ?? '';

    if (!$customer_id || empty($customer_id)) {
        echo json_encode(["status" => false, "message" => "customer_id is required"]);
        exit;
    }

    if (!$emp_id || empty($emp_id)) {
        echo json_encode(["status" => false, "message" => "emp_id is required"]);
        exit;
    }

    if (!$amount || empty($amount)) {
        echo json_encode(["status" => false, "message" => "amount is required"]);
        exit;
    }

    // Get company details
    $stmt_company = $conn->prepare("SELECT company_name, company_cin_number, address, email FROM company WHERE company_id = ?");
    $stmt_company->bind_param("i", $company_id);
    $stmt_company->execute();
    $company_result = $stmt_company->get_result();
    
    if ($company_result->num_rows == 0) {
        echo json_encode(["status" => false, "message" => "Company not found"]);
        exit;
    }
    
    $company_data = $company_result->fetch_assoc();
    $stmt_company->close();

    // Generate receipt number if not provided
    if (!$receipt_no) {
        $stmt = $conn->prepare("SELECT MAX(CAST(SUBSTRING(receipt_no, 4) AS UNSIGNED)) as max_no FROM customer_payment_receipt WHERE company_id = ?");
        $stmt->bind_param("i", $company_id);
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        $next_no = ($row['max_no'] ?? 0) + 1;
        $receipt_no = 'RCP' . str_pad($next_no, 6, '0', STR_PAD_LEFT);
        $stmt->close();
    }

    // Get company logo
    $logoPath = null;
    $signaturePath = null;
    
    $sql_docs = "SELECT document_name, document_path FROM company_document WHERE company_id = ?";
    $stmt_docs = $conn->prepare($sql_docs);
    $stmt_docs->bind_param("i", $company_id);
    $stmt_docs->execute();
    $result_docs = $stmt_docs->get_result();

    $doc_root = $_SERVER['DOCUMENT_ROOT'];
    $baseURL = 'https://uponlytech.com/uponly_one_realestate_uat_backend/api/company';

    while ($doc = $result_docs->fetch_assoc()) {
        $filename = basename($doc['document_path']);
        
        $possiblePaths = [
            '../company' . $doc['document_path'],
            '../../company' . $doc['document_path'],
            '../company/uploads/documents/' . $filename,
            '../../company/uploads/documents/' . $filename,
            $doc_root . '/uponly_one_realestate_uat_backend/api/company' . $doc['document_path']
        ];
        
        $foundPath = null;
        foreach ($possiblePaths as $testPath) {
            if (file_exists($testPath) && is_readable($testPath)) {
                $foundPath = $testPath;
                break;
            }
        }
        
        if (!$foundPath) {
            $fullURL = $baseURL . $doc['document_path'];
            $tempFile = 'temp_' . time() . '_' . $filename;
            $fileContent = @file_get_contents($fullURL);
            if ($fileContent !== false) {
                file_put_contents($tempFile, $fileContent);
                $foundPath = $tempFile;
            }
        }
        
        if ($foundPath) {
            if ($doc['document_name'] == 'Company Logo') {
                $logoPath = $foundPath;
            } elseif ($doc['document_name'] == 'Signature') {
                $signaturePath = $foundPath;
            }
        }
    }
    $stmt_docs->close();

    // Get customer details
    $stmt = $conn->prepare("
        SELECT 
            c.name, 
            c.email,
            c.flat as flat_id,
            f.flat_no, 
            f.floor, 
            f.wing_name,
            f.property_name,
            p.address as location 
        FROM customer c 
        LEFT JOIN flat f ON c.flat = f.id 
        LEFT JOIN property p ON f.property_id = p.id 
        WHERE c.id = ?
    ");
    $stmt->bind_param("i", $customer_id);
    $stmt->execute();
    $res = $stmt->get_result();
    
    if ($res->num_rows == 0) {
        echo json_encode(["status" => false, "message" => "Customer or property info not found"]);
        exit;
    }
    
    $data = $res->fetch_assoc();
    $stmt->close();

    function formatFloor($floor) {
        if ($floor === null || $floor === '') {
            return '';
        }
        
        $floorNum = intval($floor);
        
        if ($floorNum == 0) return 'Ground';
        if ($floorNum == 1) return 'First';
        if ($floorNum == 2) return 'Second';
        if ($floorNum == 3) return 'Third';
        if ($floorNum == 4) return 'Fourth';
        if ($floorNum == 5) return 'Fifth';
        if ($floorNum == 6) return 'Sixth';
        if ($floorNum == 7) return 'Seventh';
        if ($floorNum == 8) return 'Eighth';
        if ($floorNum == 9) return 'Ninth';
        if ($floorNum == 10) return 'Tenth';
        
        $suffix = 'th';
        if ($floorNum % 10 == 1 && $floorNum != 11) $suffix = 'st';
        elseif ($floorNum % 10 == 2 && $floorNum != 12) $suffix = 'nd';
        elseif ($floorNum % 10 == 3 && $floorNum != 13) $suffix = 'rd';
        
        return $floorNum . $suffix;
    }

    // Create PDF
    $pdf = new PaymentReceiptPDF();
    
    // Set company details from database
    $pdf->companyName = $company_data['company_name'] ?? 'COMPANY NAME';
    $pdf->companyAddress = $company_data['address'] ?? '';
    $pdf->companyEmail = $company_data['email'] ?? '';
    $pdf->companyCIN = $company_data['company_cin_number'] ?? '';
    
    $pdf->logoPath = $logoPath;
    $pdf->signaturePath = $signaturePath;
    $pdf->isSign = $isSign;
    
    $pdf->receiptNo = $receipt_no;
    $pdf->receiptDate = date('d/m/Y');
    $pdf->customerName = $data['name'] ?? 'N/A';
    $pdf->amount = floatval($amount);
    $pdf->amountInWords = $pdf->NumberToWords($amount);
    $pdf->paymentType = $payment_type . '/Full';
    $pdf->flatNo = $data['flat_no'] ?? 'N/A';
    $pdf->floor = formatFloor($data['floor']);
    
    $buildingParts = [];
    if (!empty($data['wing_name']) && $data['wing_name'] !== 'N/A') {
        $buildingParts[] = 'Wing ' . $data['wing_name'];
    }
    if (!empty($data['property_name']) && $data['property_name'] !== 'N/A') {
        $buildingParts[] = $data['property_name'];
    }
    $pdf->buildingName = !empty($buildingParts) ? implode(', ', $buildingParts) : 'N/A';
    
    $pdf->propertyAddress = $data['location'] ?? 'N/A';
    $pdf->paymentMode = $payment_mode;
    $pdf->chequeNo = $cheque_no;
    $pdf->chequeDate = $cheque_date;
    $pdf->bankName = $bank_name;

    $pdf->AddPage();
    $pdf->AddReceiptContent();

    $customer_folder = "../../documents/customers/" . $customer_id;
    if (!file_exists($customer_folder)) {
        mkdir($customer_folder, 0777, true);
    }

    $filename = "Receipt_" . $receipt_no . "_" . date('Ymd_His') . ".pdf";
    $filepath = $customer_folder . "/" . $filename;
    $pdf->Output('F', $filepath);

    // Clean up temp files
    if ($logoPath && strpos($logoPath, 'temp_') === 0 && file_exists($logoPath)) {
        unlink($logoPath);
    }
    if ($signaturePath && strpos($signaturePath, 'temp_') === 0 && file_exists($signaturePath)) {
        unlink($signaturePath);
    }

    $pdf_path_for_response = str_replace('../../', '', $filepath);

    $payment_id_val = $payment_id !== null ? $payment_id : null;
    $receipt_date_db = date('Y-m-d');
    
    // Get created_at from transactions table if transaction_id is provided
    $generated_date = null;
    if ($transaction_id !== null) {
        $stmt_trans = $conn->prepare("SELECT created_at FROM transactions WHERE transaction_id = ?");
        $stmt_trans->bind_param("i", $transaction_id);
        $stmt_trans->execute();
        $trans_result = $stmt_trans->get_result();
        if ($trans_result->num_rows > 0) {
            $trans_data = $trans_result->fetch_assoc();
            $generated_date = $trans_data['created_at'];
        }
        $stmt_trans->close();
    }
    
    // If no transaction_id or created_at not found, use current timestamp
    if ($generated_date === null) {
        $generated_date = date('Y-m-d H:i:s');
    }
    
    if ($payment_id_val === null) {
        $stmt = $conn->prepare("
            INSERT INTO customer_payment_receipt 
            (customer_id, payment_id, company_id, receipt_no, receipt_date, customer_name, 
             flat_no, floor, building_name, property_address, amount, amount_in_words, 
             payment_type, payment_mode, cheque_no, cheque_date, bank_name, 
             pdf_filename, pdf_path, is_signed, generated_by_emp_id, transaction_id, generated_date)
            VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->bind_param(
            "issssssssdssssssssiiis",
            $customer_id,
            $company_id,
            $receipt_no,
            $receipt_date_db,
            $pdf->customerName,
            $pdf->flatNo,
            $pdf->floor,
            $pdf->buildingName,
            $pdf->propertyAddress,
            $pdf->amount,
            $pdf->amountInWords,
            $payment_type,
            $payment_mode,
            $cheque_no,
            $cheque_date,
            $bank_name,
            $filename,
            $pdf_path_for_response,
            $isSign,
            $emp_id,
            $transaction_id,
            $generated_date
        );
    } else {
        $stmt = $conn->prepare("
            INSERT INTO customer_payment_receipt 
            (customer_id, payment_id, company_id, receipt_no, receipt_date, customer_name, 
             flat_no, floor, building_name, property_address, amount, amount_in_words, 
             payment_type, payment_mode, cheque_no, cheque_date, bank_name, 
             pdf_filename, pdf_path, is_signed, generated_by_emp_id, transaction_id, generated_date)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->bind_param(
            "iiisssssssdssssssssiiis",
            $customer_id,
            $payment_id_val,
            $company_id,
            $receipt_no,
            $receipt_date_db,
            $pdf->customerName,
            $pdf->flatNo,
            $pdf->floor,
            $pdf->buildingName,
            $pdf->propertyAddress,
            $pdf->amount,
            $pdf->amountInWords,
            $payment_type,
            $payment_mode,
            $cheque_no,
            $cheque_date,
            $bank_name,
            $filename,
            $pdf_path_for_response,
            $isSign,
            $emp_id,
            $transaction_id,
            $generated_date
        );
    }
    
    if (!$stmt->execute()) {
        throw new Exception("Failed to insert receipt record: " . $stmt->error);
    }
    
    $receipt_id = $conn->insert_id;
    $stmt->close();

    // Add history entry
    $title = "Payment Receipt Generated";
    $remark = "Payment receipt " . $receipt_no . " generated for amount Rs. " . number_format($amount, 2);
    $status_history = "completed";
    $next_update_time = date('Y-m-d H:i:s');

    $sql_history = "INSERT INTO history_post (customer_id, entry_time, lead_id, title, remark_by_emp_id, remark, next_update_time, status, emp_id)
                    VALUES (?, CURRENT_TIMESTAMP, ?, ?, ?, ?, ?, ?, ?)";

    $stmt_history = $conn->prepare($sql_history);
    $stmt_history->bind_param(
        "ississsi",
        $customer_id,
        $lead_id,
        $title,
        $emp_id,
        $remark,
        $next_update_time,
        $status_history,
        $emp_id
    );
    $stmt_history->execute();
    $stmt_history->close();

    echo json_encode([
        "status" => true,
        "message" => "Payment receipt generated successfully",
        "receipt_id" => $receipt_id,
        "receipt_no" => $receipt_no,
        "pdf_path" => $pdf_path_for_response,
        "filename" => $filename,
        "customer_email" => $data['email'] ?? null,
        "amount" => $amount,
        "transaction_id" => $transaction_id,
        "generated_date" => $generated_date,
        "signature_used" => ($isSign && !empty($signaturePath)) ? 'Company Signature' : 'Text Signature',
        "logo_included" => !empty($logoPath)
    ]);

    $conn->close();

} catch (Exception $e) {
    error_log("Exception in generate_payment_receipt.php: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["status" => false, "message" => $e->getMessage()]);
}
?>