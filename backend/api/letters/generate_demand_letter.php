<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

include("../db_no_redirect.php");
require('fpdf184/fpdf.php');

// Enhanced debug endpoint to test paths
if (isset($_GET['test_paths'])) {
    $company_id = $_GET['company_id'] ?? 1;

    $sql_docs = "SELECT document_name, document_path FROM company_document WHERE company_id = ?";
    $stmt_docs = $conn->prepare($sql_docs);
    $stmt_docs->bind_param("i", $company_id);
    $stmt_docs->execute();
    $result_docs = $stmt_docs->get_result();

    $paths = [];
    $doc_root = $_SERVER['DOCUMENT_ROOT'];

    while ($doc = $result_docs->fetch_assoc()) {
        $filename = basename($doc['document_path']);

        $testPaths = [
            'relative_1' => '../company' . $doc['document_path'],
            'relative_2' => '../../company' . $doc['document_path'],
            'relative_3' => '../company/uploads/documents/' . $filename,
            'relative_4' => '../../company/uploads/documents/' . $filename,
            'absolute_1' => $doc_root . '/uponly_one_realestate_uat_backend/api/company' . $doc['document_path'],
            'absolute_2' => '/home4/uponlcln/public_html/uponly_one_realestate_uat_backend/api/company' . $doc['document_path'],
            'url' => 'https://uponlytech.com/uponly_one_realestate_uat_backend/api/company' . $doc['document_path']
        ];

        $foundPath = null;
        $foundType = null;
        foreach ($testPaths as $type => $testPath) {
            if (strpos($type, 'url') === false && file_exists($testPath)) {
                $foundPath = $testPath;
                $foundType = $type;
                break;
            }
        }

        $paths[] = [
            'name' => $doc['document_name'],
            'db_path' => $doc['document_path'],
            'filename' => $filename,
            'doc_root' => $doc_root,
            'current_dir' => __DIR__,
            'test_paths' => $testPaths,
            'found_path' => $foundPath,
            'found_type' => $foundType,
            'exists' => $foundPath ? file_exists($foundPath) : false,
            'is_readable' => $foundPath ? is_readable($foundPath) : false
        ];
    }

    echo json_encode(['status' => true, 'paths' => $paths], JSON_PRETTY_PRINT);
    exit;
}

class DemandLetterPDF extends FPDF
{
    // Initialize with customer & flat info for dynamic content
    public $customerName = '';
    public $flatNo = '';
    public $floor = '';
    public $buildingName = '';
    public $location = '';
    public $signaturePath = null;
    public $companyName = 'SATYAM SUPERSTRUCTURES PRIVATE LIMITED';
    public $dateStr = '';
    public $isSign = 1; // 1=with signature, 0=without signature
    public $bankDetailsGST = null; // Bank details for GST payments
    public $bankDetailsNonGST = null; // Bank details for Non-GST payments

    function Header()
    {
        // Page title
        $this->SetFont('Arial', 'B', 14);
        $this->Cell(0, 10, 'DEMAND LETTER', 0, 1, 'C');
        $this->Ln(2);
    }

    function Footer()
    {
        $this->SetY(-20);
        $this->SetFont('Arial', '', 8);
        $this->Cell(0, 10, 'Page ' . $this->PageNo(), 0, 0, 'R');
    }

    // Draw a line item in the table format
    function TableRow($cols, $widths, $aligns, $fill = false)
    {
        $this->SetFont('Arial', '', 10);
        $this->SetFillColor(230, 230, 230);
        foreach ($cols as $i => $col) {
            $this->Cell($widths[$i], 8, $col, 1, 0, $aligns[$i], $fill);
        }
        $this->Ln();
    }

    // Draw the section header & body text
    function AddDemandSection($sectionNumber, $title, $totalValue, $duePercent, $received, $balance, $isGST = false)
    {
        $this->AddPage();
        $this->SetFont('Arial', 'BU', 12);
        $this->Cell(0, 10, $sectionNumber . '. ' . $title, 0, 1, 'L');

        $this->Ln(5);
        $this->SetFont('Arial', '', 11);
        $to = "To,\nMR. " . strtoupper($this->customerName);
        $this->MultiCell(0, 6, $to);
        $this->Ln(4);

        // Subject underline style
        $subject = sprintf(
            "Sub: %s for Payment of Flat No. %s, In the Building \"%s\", %s",
            $isGST ? "GST Demand Due" : "Demand Due",
            $this->flatNo, 
            $this->buildingName, 
            $this->location
        );
        $this->SetFont('Arial', 'U', 11);
        $this->MultiCell(0, 7, $subject);
        $this->Ln(4);

        $this->SetFont('Arial', '', 11);
        $salutation = "Dear Sir/Madam,";
        $this->Cell(0, 6, $salutation, 0, 1, 'L');

        $this->Ln(3);
        
        if ($isGST) {
            $bodyText = sprintf(
                "In accordance with the agreed terms for your booking of FLAT NO. %s on %s FLOOR, in the building known as \"%s\", under construction at %s, we request you to remit the below GST due payments:",
                $this->flatNo, $this->floor, $this->buildingName, $this->location
            );
        } else {
            $bodyText = sprintf(
                "In accordance with the agreed terms for your booking of FLAT NO. %s on %s FLOOR, in the building known as \"%s\", under construction at %s, we request you to remit the below due payments for the work completed and other work in progress of the said building, payable to us as per agreed \"SCHEDULE OF PAYMENT\".",
                $this->flatNo, $this->floor, $this->buildingName, $this->location
            );
        }
        $this->MultiCell(0, 7, $bodyText);
        $this->Ln(5);

        // Print table headers and data
        $this->SetFont('Arial', 'B', 10);
        $this->SetFillColor(230, 230, 230);
        $this->Cell(95, 8, 'Description', 1, 0, 'C', true);
        $this->Cell(95, 8, 'Amount (Rs.)', 1, 1, 'C', true);

        $this->SetFont('Arial', '', 10);
        
        if ($isGST) {
            $this->Cell(95, 8, "Total GST payable towards Flat No. " . $this->flatNo, 1, 0, 'L');
        } else {
            $this->Cell(95, 8, "Total value of Flat No. " . $this->flatNo, 1, 0, 'L');
        }
        $this->Cell(95, 8, number_format($totalValue, 2), 1, 1, 'R');

        $dueLabelSuffix = $isGST ? "GST Due" : "Due payment";
        $this->Cell(95, 8, $dueLabelSuffix . " @ " . $duePercent . "%", 1, 0, 'L');
        $duePayment = round($totalValue * ($duePercent / 100), 2);
        $this->Cell(95, 8, number_format($duePayment, 2), 1, 1, 'R');

        $this->Cell(95, 8, "Less: Received", 1, 0, 'L');
        $this->Cell(95, 8, number_format($received, 2), 1, 1, 'R');

        $balanceLabel = $isGST ? "Balance GST due" : "Balance Amount due";
        $this->Cell(95, 8, $balanceLabel, 1, 0, 'L');
        $this->Cell(95, 8, number_format($balance, 2), 1, 1, 'R');

        $this->Ln(5);
        $this->SetFont('Arial', 'I', 10);
        $balanceWords = $this->NumberToWords($balance);
        $this->MultiCell(0, 7, $balanceLabel . " (Rs. in Words) :- " . $balanceWords);
        $this->Ln(8);

        $this->SetFont('Arial', '', 11);
        $payPrompt = "You are also requested to make the payment within 7 days of this letter. It is specifically agreed by and between us that \"time of payment according to the Schedule of payment is the utmost important part of the contract\" for all installments.";
        $this->MultiCell(0, 7, $payPrompt);
        
        $this->Ln(3);
        $delayNote = "However, any delay in payment attracts delayed payment charges as per terms and conditions mentioned in the Allotment Letter / Agreement, which gets accumulated in your account.";
        $this->MultiCell(0, 7, $delayNote);
        
        $this->Ln(5);
        $this->Cell(0, 7, "Thanking you,", 0, 1, 'L');

        // Signature block
        $this->Ln(15);
        $this->SetFont('Arial', 'B', 11);
        $this->Cell(0, 7, "For " . $this->companyName, 0, 1, 'L');

        // Use isSign parameter to determine signature display
        if (!$this->isSign) {
            // Text signature line if isSign=0
            $this->Ln(20);
            $this->Cell(50, 7, str_repeat("_", 30), 0, 1, 'L');
        } else if ($this->signaturePath && file_exists($this->signaturePath)) {
            $this->Image($this->signaturePath, $this->GetX(), $this->GetY(), 50);
            $this->Ln(25);
        } else {
            $this->Ln(20);
            $this->Cell(50, 7, str_repeat("_", 30), 0, 1, 'L');
        }

        $this->SetFont('Arial', '', 10);
        $this->Cell(0, 7, "(Authorized Signatory)", 0, 1, 'L');
        
        // Add bank details section
        $this->Ln(10);
        $this->AddBankDetails($isGST);
    }
    
    function AddBankDetails($isGST = false)
    {
        $bankDetails = $isGST ? $this->bankDetailsGST : $this->bankDetailsNonGST;
        
        if (!$bankDetails) {
            return; // No bank details available
        }
        
        $this->SetFont('Arial', 'B', 11);
        $this->Cell(0, 7, 'We request you to remit above payments in following Bank A/c:', 0, 1, 'L');
        $this->Ln(3);
        
        // Create bank details table
        $this->SetFont('Arial', 'B', 10);
        $this->SetFillColor(230, 230, 230);
        
        // Row 1: Account Name
        $this->Cell(10, 8, '1.', 1, 0, 'C', true);
        $this->Cell(80, 8, 'Name of the Account', 1, 0, 'L', true);
        $this->SetFont('Arial', '', 10);
        $this->Cell(100, 8, $bankDetails['account_name'] ?? 'N/A', 1, 1, 'L');
        
        // Row 2: Bank Name
        $this->SetFont('Arial', 'B', 10);
        $this->Cell(10, 8, '2.', 1, 0, 'C', true);
        $this->Cell(80, 8, 'Bank Name', 1, 0, 'L', true);
        $this->SetFont('Arial', '', 10);
        $this->Cell(100, 8, $bankDetails['bank_name'] ?? 'N/A', 1, 1, 'L');
        
        // Row 3: Branch
        $this->SetFont('Arial', 'B', 10);
        $this->Cell(10, 8, '3.', 1, 0, 'C', true);
        $this->Cell(80, 8, 'Branch', 1, 0, 'L', true);
        $this->SetFont('Arial', '', 10);
        $this->Cell(100, 8, $bankDetails['branch'] ?? 'N/A', 1, 1, 'L');
        
        // Row 4: Account Number
        $this->SetFont('Arial', 'B', 10);
        $this->Cell(10, 8, '4.', 1, 0, 'C', true);
        $this->Cell(80, 8, 'A/C No', 1, 0, 'L', true);
        $this->SetFont('Arial', '', 10);
        $this->Cell(100, 8, $bankDetails['account_number'] ?? 'N/A', 1, 1, 'L');
        
        // Row 5: IFSC Code
        $this->SetFont('Arial', 'B', 10);
        $this->Cell(10, 8, '5.', 1, 0, 'C', true);
        $this->Cell(80, 8, 'IFSC Code', 1, 0, 'L', true);
        $this->SetFont('Arial', '', 10);
        $this->Cell(100, 8, $bankDetails['ifsc_code'] ?? 'N/A', 1, 1, 'L');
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
            1000000             => 'million',
            1000000000          => 'billion',
            1000000000000       => 'trillion',
            1000000000000000    => 'quadrillion',
            1000000000000000000 => 'quintillion'
        ];

        if (!is_numeric($number)) {
            return false;
        }

        if (($number >= 0 && (int) $number < 0) || (int) $number < 0 - PHP_INT_MAX) {
            trigger_error(
                'convertNumberToWords only accepts numbers between -' . PHP_INT_MAX . ' and ' . PHP_INT_MAX,
                E_USER_WARNING
            );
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
            default:
                $baseUnit = pow(1000, floor(log($number, 1000)));
                $numBaseUnits = (int) ($number / $baseUnit);
                $remainder = $number % $baseUnit;
                $string = $this->NumberToWords($numBaseUnits) . ' ' . $dictionary[$baseUnit];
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

        return ucfirst($string) . ' Only';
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

    $postData = json_decode(file_get_contents('php://input'), true);

    $customer_id = $postData['customer_id'] ?? null;
    $payment_plan_id = $postData['payment_plan_id'] ?? null;
    $company_id = $postData['company_id'] ?? 1;
    $isSign = isset($postData['isSign']) ? intval($postData['isSign']) : 1;
    $emp_id = $postData['emp_id'] ?? null;
    $lead_id = $postData['lead_id'] ?? "";

    if (!$customer_id || !$payment_plan_id) {
        echo json_encode(["status" => false, "message" => "customer_id and payment_plan_id required"]);
        exit;
    }

    if (!$emp_id) {
        echo json_encode(["status" => false, "message" => "emp_id is required"]);
        exit;
    }

    // ========== ENHANCED DOCUMENT PATH HANDLING ==========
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
        
        if ($foundPath && $doc['document_name'] == 'Signature') {
            $signaturePath = $foundPath;
        }
    }
    $stmt_docs->close();
    // ========== END DOCUMENT PATH HANDLING ==========

    // ========== FETCH BANK DETAILS ==========
    $bankDetailsGST = null;
    $bankDetailsNonGST = null;
    
    $sql_bank = "SELECT * FROM company_bank_details WHERE company_id = ?";
    $stmt_bank = $conn->prepare($sql_bank);
    $stmt_bank->bind_param("i", $company_id);
    $stmt_bank->execute();
    $result_bank = $stmt_bank->get_result();
    
    while ($bank = $result_bank->fetch_assoc()) {
        if ($bank['account_type'] == 'GST') {
            $bankDetailsGST = $bank;
        } elseif ($bank['account_type'] == 'Non-GST') {
            $bankDetailsNonGST = $bank;
        }
    }
    $stmt_bank->close();
    // ========== END BANK DETAILS ==========

    // Fetch customer and property details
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

    // Format floor number
    function formatFloor($floor) {
        if ($floor === null || $floor === '') {
            return 'N/A';
        }
        
        $floorNum = intval($floor);
        
        if ($floorNum == 0) {
            return 'Ground';
        } elseif ($floorNum == 1) {
            return 'First';
        } elseif ($floorNum == 2) {
            return 'Second';
        } elseif ($floorNum == 3) {
            return 'Third';
        } elseif ($floorNum == 4) {
            return 'Fourth';
        } elseif ($floorNum == 5) {
            return 'Fifth';
        } elseif ($floorNum == 6) {
            return 'Sixth';
        } elseif ($floorNum == 7) {
            return 'Seventh';
        } elseif ($floorNum == 8) {
            return 'Eighth';
        } elseif ($floorNum == 9) {
            return 'Ninth';
        } elseif ($floorNum == 10) {
            return 'Tenth';
        } else {
            $suffix = 'th';
            if ($floorNum % 10 == 1 && $floorNum != 11) {
                $suffix = 'st';
            } elseif ($floorNum % 10 == 2 && $floorNum != 12) {
                $suffix = 'nd';
            } elseif ($floorNum % 10 == 3 && $floorNum != 13) {
                $suffix = 'rd';
            }
            return $floorNum . $suffix;
        }
    }

    // Sum amounts in payment plan table
    $stmt = $conn->prepare("
        SELECT 
            SUM(amount) AS total_non_gst, 
            SUM(gst_amount) AS total_gst 
        FROM customer_booking_demand_draft_plan 
        WHERE customer_id = ? AND id = ?
    ");
    $stmt->bind_param("ii", $customer_id, $payment_plan_id);
    $stmt->execute();
    $res = $stmt->get_result();
    $amounts = $res->fetch_assoc();
    $stmt->close();

    // Sum paid amount
    $stmt = $conn->prepare("
        SELECT 
            SUM(paid_amount) AS total_paid 
        FROM customer_booking_demand_draft_plan 
        WHERE customer_id = ? AND id = ? AND status = 'Completed'
    ");
    $stmt->bind_param("ii", $customer_id, $payment_plan_id);
    $stmt->execute();
    $res = $stmt->get_result();
    $paid = $res->fetch_assoc();
    $stmt->close();

    $total_non_gst = floatval($amounts['total_non_gst']);
    $total_gst = floatval($amounts['total_gst']);
    $total_paid = floatval($paid['total_paid']);

    $pdf = new DemandLetterPDF();

    // Assign info for the letter
    $pdf->customerName = $data['name'] ?? 'N/A';
    $pdf->flatNo = $data['flat_no'] ?? 'N/A';
    $pdf->floor = formatFloor($data['floor']);
    $pdf->isSign = $isSign;
    
    // Building name format
    $buildingParts = [];
    if (!empty($data['wing_name']) && $data['wing_name'] !== 'N/A') {
        $buildingParts[] = 'Wing ' . $data['wing_name'];
    }
    if (!empty($data['property_name']) && $data['property_name'] !== 'N/A') {
        $buildingParts[] = $data['property_name'];
    }
    $pdf->buildingName = !empty($buildingParts) ? implode(', ', $buildingParts) : 'N/A';
    
    $pdf->location = $data['location'] ?? 'N/A';
    $pdf->dateStr = date('d/m/Y');

    // Set bank details
    $pdf->bankDetailsGST = $bankDetailsGST;
    $pdf->bankDetailsNonGST = $bankDetailsNonGST;

    // Set signature path
    if ($isSign && $signaturePath) {
        $pdf->signaturePath = $signaturePath;
    }

    // Non GST demand
    $duePercent_non_gst = 100;
    $balance_non_gst = max(0, $total_non_gst - $total_paid);
    $pdf->AddDemandSection('1', 'Demand Due (Non-GST)', $total_non_gst, $duePercent_non_gst, $total_paid, $balance_non_gst, false);

    // GST demand
    $duePercent_gst = 100;
    $balance_gst = max(0, $total_gst);
    $pdf->AddDemandSection('2', 'Demand Due (GST)', $total_gst, $duePercent_gst, 0.00, $balance_gst, true);

    // Save PDF
    $customer_folder = "../../documents/customers/" . $customer_id;
    if (!file_exists($customer_folder)) {
        mkdir($customer_folder, 0777, true);
    }

    $filename = "Demand_Letter_" . $customer_id . "_" . $payment_plan_id . "_" . date('Ymd_His') . ".pdf";
    $filepath = $customer_folder . "/" . $filename;
    $pdf->Output('F', $filepath);

    // Clean up temp files
    if ($signaturePath && strpos($signaturePath, 'temp_') === 0 && file_exists($signaturePath)) {
        unlink($signaturePath);
    }

    // Clean path for response
    $pdf_path_for_response = str_replace('../../', '', $filepath);

    // Check if demand letter record exists
    $stmt = $conn->prepare("SELECT id FROM customer_demand_letter WHERE customer_id = ? AND payment_plan_id = ?");
    $stmt->bind_param("ii", $customer_id, $payment_plan_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $existing = $result->fetch_assoc();
    $stmt->close();

    if ($existing) {
        // Update existing record
        $stmt = $conn->prepare("
            UPDATE customer_demand_letter 
            SET customer_name = ?,
                flat_no = ?,
                floor = ?,
                building_name = ?,
                location = ?,
                total_non_gst_amount = ?,
                total_gst_amount = ?,
                total_paid_amount = ?,
                balance_non_gst = ?,
                balance_gst = ?,
                pdf_filename = ?,
                pdf_path = ?,
                is_signed = ?,
                last_updated = NOW()
            WHERE customer_id = ? AND payment_plan_id = ?
        ");
        $stmt->bind_param(
            "sssssdddddssiis",
            $pdf->customerName,
            $pdf->flatNo,
            $pdf->floor,
            $pdf->buildingName,
            $pdf->location,
            $total_non_gst,
            $total_gst,
            $total_paid,
            $balance_non_gst,
            $balance_gst,
            $filename,
            $pdf_path_for_response,
            $isSign,
            $customer_id,
            $payment_plan_id
        );
        $stmt->execute();
        $stmt->close();
        $message = "Demand Letter updated successfully";
    } else {
        // Insert new record
        $stmt = $conn->prepare("
            INSERT INTO customer_demand_letter 
            (customer_id, payment_plan_id, customer_name, flat_no, floor, building_name, 
             location, total_non_gst_amount, total_gst_amount, total_paid_amount, 
             balance_non_gst, balance_gst, pdf_filename, pdf_path, is_signed, generated_date)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
        ");
        $stmt->bind_param(
            "iisssssdddddssi",
            $customer_id,
            $payment_plan_id,
            $pdf->customerName,
            $pdf->flatNo,
            $pdf->floor,
            $pdf->buildingName,
            $pdf->location,
            $total_non_gst,
            $total_gst,
            $total_paid,
            $balance_non_gst,
            $balance_gst,
            $filename,
            $pdf_path_for_response,
            $isSign
        );
        $stmt->execute();
        $stmt->close();
        $message = "Demand Letter generated successfully";
    }

    // Insert into history_post
    $title = "Demand Letter Generated";
    $remark = "Demand letter created for customer - Payment Plan ID: " . $payment_plan_id;
    $remark_by_emp_id = $emp_id;
    $status_history = "pending";
    $next_update_time = date('Y-m-d H:i:s');

    $sql_history = "INSERT INTO history_post (customer_id, entry_time, lead_id, title, remark_by_emp_id, remark, next_update_time, status, emp_id)
                    VALUES (?, CURRENT_TIMESTAMP, ?, ?, ?, ?, ?, ?, ?)";

    $stmt_history = $conn->prepare($sql_history);
    $stmt_history->bind_param(
        "ississsi",
        $customer_id,
        $lead_id,
        $title,
        $remark_by_emp_id,
        $remark,
        $next_update_time,
        $status_history,
        $emp_id
    );
    $stmt_history->execute();
    $stmt_history->close();

    echo json_encode([
        "status" => true,
        "message" => $message,
        "pdf_path" => $pdf_path_for_response,
        "filename" => $filename,
        "customer_email" => $data['email'] ?? null,
        "is_update" => $existing ? true : false,
        "signature_used" => ($isSign && !empty($signaturePath)) ? 'Company Signature' : 'Text Signature',
        "bank_details_included" => [
            "non_gst" => $bankDetailsNonGST ? true : false,
            "gst" => $bankDetailsGST ? true : false
        ]
    ]);

    $conn->close();

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => false, "message" => $e->getMessage()]);
}
?>