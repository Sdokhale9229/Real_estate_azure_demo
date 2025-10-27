<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include("../db_no_redirect.php");
require('fpdf184/fpdf.php');

// Debug endpoint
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
            'test_paths' => $testPaths,
            'found_path' => $foundPath,
            'found_type' => $foundType,
            'exists' => $foundPath ? file_exists($foundPath) : false
        ];
    }
    
    echo json_encode(['status' => true, 'paths' => $paths], JSON_PRETTY_PRINT);
    exit;
}

class AgreementPDF extends FPDF
{
    private $logoPath;
    
    function __construct($logoPath = null) {
        parent::__construct();
        $this->logoPath = $logoPath;
    }
    
    function Header() {
        if (!empty($this->logoPath) && file_exists($this->logoPath)) {
            $this->Image($this->logoPath, 85, 5, 40);
        } else {
            $imagePath = 'logo.png';
            if (!file_exists($imagePath)) {
                file_put_contents($imagePath, file_get_contents('https://www.uponlytech.com/assets/techlogo-Biqr-Gk4.png'));
            }
            $this->Image($imagePath, 85, 5, 40);
        }
        
        $this->SetY(30);
        $this->SetLineWidth(0.5);
        $this->Line(10, 30, 200, 30);
        
        $this->SetY(33);
        $this->SetFont('Arial', 'BU', 14);
        $this->Cell(0, 10, "DRAFT AGREEMENT", 0, 1, 'C');
        $this->Ln(3);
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
    
    function ChapterTitle($title, $size = 12, $underline = false, $align = 'L') {
        if ($this->GetY() > 250) {
            $this->AddPage();
        }
        
        $this->SetFont('Arial', $underline ? 'BU' : 'B', $size);
        $this->MultiCell(0, 6, $title, 0, $align);
        $this->Ln(2);
    }
    
    function ChapterBody($body, $size = 9, $style = '') {
        if ($this->GetY() > 265) {
            $this->AddPage();
        }
        
        $this->SetFont('Arial', $style, $size);
        $this->MultiCell(0, 4.5, $body);
        $this->Ln(2);
    }
    
    function NumberedClause($num, $title, $body = '') {
        if ($this->GetY() > 255) {
            $this->AddPage();
        }
        
        $this->SetFont('Arial', 'B', 10);
        $this->MultiCell(0, 5, $num . '. ' . $title);
        $this->Ln(1);
        
        if ($body) {
            $this->SetFont('Arial', '', 9);
            $this->MultiCell(0, 4.5, $body);
            $this->Ln(2);
        }
    }
    
    function SubClause($letter, $text) {
        if ($this->GetY() > 268) {
            $this->AddPage();
        }
        
        $this->SetFont('Arial', '', 9);
        $x = $this->GetX();
        $this->Cell(8, 4.5, $letter . '.', 0, 0);
        $this->MultiCell(0, 4.5, $text);
        $this->Ln(1);
    }
}

function convertNumberToWords($number) {
    $words = [
        0 => '', 1 => 'one', 2 => 'two', 3 => 'three', 4 => 'four', 5 => 'five',
        6 => 'six', 7 => 'seven', 8 => 'eight', 9 => 'nine', 10 => 'ten',
        11 => 'eleven', 12 => 'twelve', 13 => 'thirteen', 14 => 'fourteen', 15 => 'fifteen',
        16 => 'sixteen', 17 => 'seventeen', 18 => 'eighteen', 19 => 'nineteen', 20 => 'twenty',
        30 => 'thirty', 40 => 'forty', 50 => 'fifty', 60 => 'sixty',
        70 => 'seventy', 80 => 'eighty', 90 => 'ninety'
    ];
    
    $number = floor($number);
    
    if ($number < 21) {
        return $words[$number];
    } elseif ($number < 100) {
        return $words[10 * floor($number / 10)] . ($number % 10 > 0 ? ' ' . $words[$number % 10] : '');
    } elseif ($number < 1000) {
        return $words[floor($number / 100)] . ' hundred' . ($number % 100 > 0 ? ' ' . convertNumberToWords($number % 100) : '');
    } elseif ($number < 100000) {
        return convertNumberToWords(floor($number / 1000)) . ' thousand' . ($number % 1000 > 0 ? ' ' . convertNumberToWords($number % 1000) : '');
    } elseif ($number < 10000000) {
        return convertNumberToWords(floor($number / 100000)) . ' lakh' . ($number % 100000 > 0 ? ' ' . convertNumberToWords($number % 100000) : '');
    } else {
        return convertNumberToWords(floor($number / 10000000)) . ' crore' . ($number % 10000000 > 0 ? ' ' . convertNumberToWords($number % 10000000) : '');
    }
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents('php://input'), true);
    $customer_id = $data['customer_id'];
    $flat_id = $data['flat_id'];
    $company_id = $data['company_id'] ?? 1;

    if (!$customer_id || empty($customer_id)) {
        echo json_encode(["status" => false, "message" => "Customer ID is required"]);
        exit;
    }
    
    if (!$flat_id || empty($flat_id)) {
        echo json_encode(["status" => false, "message" => "Flat ID is required"]);
        exit;
    }

    // Fetch company logo
    $logoPath = null;
    
    $sql_docs = "SELECT document_name, document_path FROM company_document WHERE company_id = ?";
    $stmt_docs = $conn->prepare($sql_docs);
    $stmt_docs->bind_param("i", $company_id);
    $stmt_docs->execute();
    $result_docs = $stmt_docs->get_result();
    
    $doc_root = $_SERVER['DOCUMENT_ROOT'];
    $baseURL = 'https://uponlytech.com/uponly_one_realestate_uat_backend/api/company';
    
    while ($doc = $result_docs->fetch_assoc()) {
        if ($doc['document_name'] != 'Company Logo') continue;
        
        $filename = basename($doc['document_path']);
        
        $possiblePaths = [
            '../company' . $doc['document_path'],
            '../../company' . $doc['document_path'],
            '../company/uploads/documents/' . $filename,
            '../../company/uploads/documents/' . $filename,
            $doc_root . '/uponly_one_realestate_uat_backend/api/company' . $doc['document_path']
        ];
        
        foreach ($possiblePaths as $testPath) {
            if (file_exists($testPath) && is_readable($testPath)) {
                $logoPath = $testPath;
                break 2;
            }
        }
        
        if (!$logoPath) {
            $fullURL = $baseURL . $doc['document_path'];
            $tempFile = 'temp_logo_' . time() . '_' . $filename;
            
            $fileContent = @file_get_contents($fullURL);
            if ($fileContent !== false) {
                file_put_contents($tempFile, $fileContent);
                $logoPath = $tempFile;
            }
        }
    }
    $stmt_docs->close();

    // Fetch customer
    $sql_customer = "SELECT * FROM customer WHERE id = ?";
    $stmt_customer = $conn->prepare($sql_customer);
    $stmt_customer->bind_param("i", $customer_id);
    $stmt_customer->execute();
    $result_customer = $stmt_customer->get_result();

    if ($result_customer->num_rows > 0) {
        $customer = $result_customer->fetch_assoc();
    } else {
        echo json_encode(["status" => false, "message" => "Customer not found"]);
        exit;
    }
    $stmt_customer->close();

    // Fetch flat details
    $sql_flat = "SELECT f.*, p.name as property_name, p.address as property_address, 
                        p.city, p.rera_number, p.owner_name, p.owner_mobile_number
                 FROM flat f
                 LEFT JOIN property p ON f.property_id = p.id
                 WHERE f.id = ?";
    $stmt_flat = $conn->prepare($sql_flat);
    $stmt_flat->bind_param("i", $flat_id);
    $stmt_flat->execute();
    $result_flat = $stmt_flat->get_result();
    
    if ($result_flat->num_rows > 0) {
        $flat = $result_flat->fetch_assoc();
    } else {
        echo json_encode(["status" => false, "message" => "Flat not found"]);
        exit;
    }
    $stmt_flat->close();

    // Generate PDF
    $pdf = new AgreementPDF($logoPath);
    $pdf->AddPage();
    $pdf->SetAutoPageBreak(true, 25);

    // Title
    $pdf->ChapterTitle('AGREEMENT', 14, true, 'C');
    $pdf->Ln(2);

    // Date line
    $agreementText = 'THIS AGREEMENT ("Agreement") is made and entered into at ' . ($flat['city'] ?? 'Navi Mumbai') . ' on this ____ day of _________ ' . date('Y') . '.';
    $pdf->ChapterBody($agreementText, 10);
    $pdf->Ln(4);

    // BY AND BETWEEN
    $pdf->ChapterTitle('BY AND BETWEEN', 11, false, 'C');
    $pdf->Ln(2);

    // Promoter Details  
    $promoterText = 'M/s. ' . strtoupper($flat['owner_name'] ?? 'SATYAM SUPERSTRUCTURES PRIVATE LIMITED') . ' (PAN: __________) a Private Limited Company incorporated under the provisions of Companies Act, 2013 having its registered office at ' . ($flat['property_address'] ?? 'Address') . ' through its Director(s) authorised vide Board Resolution (hereinafter referred to as the "Promoter") which expression shall unless repugnant to the context or meaning thereof be deemed to mean and include its Shareholder, Directors and their respective successor-in-interest, executors, administrators and permitted assignees being party of the FIRST PART.';
    $pdf->ChapterBody($promoterText, 9);
    $pdf->Ln(3);

    $pdf->ChapterTitle('AND', 10, false, 'C');
    $pdf->Ln(2);

    // Allottee Details
    $allotteeText = $customer['name'] . ', aged ' . ($customer['age'] ?? '____') . ' Years, (PAN NO. ' . ($customer['pan_number'] ?? '__________') . ') (AADHAR NO. ' . ($customer['aadhar_number'] ?? '__________') . ') having address at ' . ($customer['address'] ?? '____________') . ' (hereinafter referred to as the "Allottee") (which expression shall unless it be repugnant to the context or meaning thereof be deemed to mean and include his/her/their heirs, successors executors, administrators, assigns and nominees) being party of the SECOND PART.';
    $pdf->ChapterBody($allotteeText, 9);
    $pdf->Ln(2);

    $partiesText = 'The Promoter and Allottee shall hereinafter collectively be referred to as the "Parties" and individually as "Party".';
    $pdf->ChapterBody($partiesText, 9);
    $pdf->Ln(4);

    // WHEREAS CLAUSES
    $pdf->ChapterTitle('WHEREAS', 11, false);
    $pdf->Ln(2);

    $whereas_clauses = [
        'A' => 'The Promoter is the owner/leaseholder of the plot of land situated at ' . ($flat['property_address'] ?? 'Address') . ' (hereinafter referred to as the "Said Plot").',
        'B' => 'The Promoter has proposed to develop a residential project named "' . ($flat['property_name'] ?? 'Project Name') . '" having MAHARERA Registration No ' . ($flat['rera_number'] ?? 'N/A') . ' on the Said Plot.',
        'C' => 'The Promoter has obtained all necessary approvals and permissions from the competent authorities for developing the said Project including commencement certificate and has registered the Project under the Real Estate (Regulation and Development) Act, 2016.',
        'D' => 'This agreement shall be subject to rules contained in REAL ESTATE (REGULATIONS AND DEVELOPMENT) ACT, or any amendment there in or any re-enactment thereof from time to time or any law as applicable from time to time.',
        'E' => 'The Promoter has disclosed all drawings, sale plans and obtained title report in respect of the Said Plot which confirms the Promoter has clear and marketable title with respect to the Plot.',
        'F' => 'The Allottee has approached the Promoter and offered to purchase Flat No. ' . ($flat['flat_no'] ?? '____') . ' admeasuring ' . ($flat['carpet_area'] ?? '____') . ' sq. ft RERA Carpet area on the ' . ($flat['floor'] ?? '____') . ' Floor (the "Unit") in the said Project.',
        'G' => 'The Allottee has paid to the Promoter a sum of Rs. ' . number_format($data['booking_amount'] ?? 0, 2) . '/- (Rupees ' . ucwords(convertNumberToWords($data['booking_amount'] ?? 0)) . ' Only) being "Initial Booking Amount" for the purchase of the said Unit.',
        'H' => 'For the purpose of this Agreement, "RERA Carpet Area" shall mean as stated in the Real Estate (Regulation and Development) Act, 2016, being the net usable floor area of an apartment, excluding the area covered by the external walls, areas under services shafts, but includes the area covered by the internal partition walls of the apartment.',
        'I' => 'The Parties have gone through all the terms and conditions set out in this Agreement and understood the mutual rights and obligations detailed herein.'
    ];

    foreach ($whereas_clauses as $key => $text) {
        $pdf->SubClause($key, $text);
    }

    $pdf->Ln(3);
    $nowText = 'NOW THEREFORE, THIS AGREEMENT WITNESSETH AND IT IS HEREBY AGREED BY AND BETWEEN THE PARTIES HERETO AS FOLLOWS:';
    $pdf->ChapterBody($nowText, 10, 'B');
    $pdf->Ln(3);

    // Main Clauses
    $pdf->NumberedClause('1', 'SALE OF THE UNIT', 
        'The Promoter hereby agrees to sell to the Allottee and the Allottee hereby agrees to purchase from the Promoter, Flat No. ' . ($flat['flat_no'] ?? '____') . ' admeasuring ' . ($flat['carpet_area'] ?? '____') . ' sq. ft RERA Carpet area on the ' . ($flat['floor'] ?? '____') . ' Floor along with ' . ($data['parking'] ?? '0') . ' parking space(s) in the Project for a total consideration of Rs. ' . number_format($flat['amount'] ?? 0, 2) . '/- (Rupees ' . ucwords(convertNumberToWords($flat['amount'] ?? 0)) . ' Only).');

    $pdf->NumberedClause('2', 'TOTAL CONSIDERATION AND PAYMENT SCHEDULE');
    $pdf->ChapterBody('The Total Consideration for the Unit is Rs. ' . number_format($flat['amount'] ?? 0, 2) . '/- (Rupees ' . ucwords(convertNumberToWords($flat['amount'] ?? 0)) . ' Only). The Allottee has paid Rs. ' . number_format($data['booking_amount'] ?? 0, 2) . '/- as booking amount and hereby agrees to pay the balance amount in the following manner:', 9);
    
    // Payment Schedule Table
    $pdf->Ln(2);
    $pdf->SetFont('Arial', 'B', 8);
    $pdf->SetFillColor(230, 230, 230);
    $pdf->Cell(15, 6, 'Sr. No.', 1, 0, 'C', true);
    $pdf->Cell(130, 6, 'Schedule of Payment', 1, 0, 'C', true);
    $pdf->Cell(45, 6, 'Percentage', 1, 1, 'C', true);
    
    $pdf->SetFont('Arial', '', 7);
    $payment_schedule = [
        ['1', 'On Booking', '10%'],
        ['2', 'Within 30 days from booking or at time of agreement', '15%'],
        ['3', 'On commencement of Foundation/Plinth Work', '20%'],
        ['4', 'On completion of 1st Slab Work', '4%'],
        ['5', 'On completion of 3rd Slab Work', '4%'],
        ['6', 'On completion of 5th Slab Work', '3%'],
        ['7', 'On completion of 7th Slab Work', '3%'],
        ['8', 'On completion of 9th Slab Work', '3%'],
        ['9', 'On completion of 11th Slab Work', '3%'],
        ['10', 'On completion of 13th Slab Work', '3%'],
        ['11', 'On completion of 15th Slab Work', '3%'],
        ['12', 'On completion of 17th Slab Work', '3%'],
        ['13', 'On completion of 19th Slab Work', '3%'],
        ['14', 'On completion of 21th Slab Work', '3%'],
        ['15', 'On completion of 23th Slab Work', '3%'],
        ['16', 'On completion of 24th Slab Work', '2%'],
        ['17', 'On completion of internal & external walls', '5%'],
        ['18', 'On completion of Flooring and windows', '5%'],
        ['19', 'On Intimation of Possession', '5%']
    ];
    
    foreach ($payment_schedule as $row) {
        $pdf->Cell(15, 5, $row[0], 1, 0, 'C');
        $pdf->Cell(130, 5, $row[1], 1, 0, 'L');
        $pdf->Cell(45, 5, $row[2], 1, 1, 'C');
    }
    $pdf->Ln(2);

    $pdf->ChapterBody('The said Consideration above excludes Taxes (consisting of GST, and cess or any other similar taxes which may be levied) payable by the Promoter up to the date of handing over the possession of the Unit.', 9);

    $pdf->NumberedClause('3', 'MODE OF PAYMENT', 
        'The Allottee shall make all payments to the Promoter through account payee cheque/demand draft/RTGS/NEFT in favor of the Promoter. The Allottee shall be liable to pay GST and any other taxes if made applicable under any law by the government on this transaction.');

    $pdf->NumberedClause('4', 'TIME IS ESSENCE');
    $pdf->ChapterBody('Time is essence for the Promoter as well as the Allottee. The Promoter shall abide by the time schedule for completing the Project and the Allottee shall make timely payments as per the payment schedule.', 9);
    $pdf->ChapterBody('If the Promoter fails to complete the Project and hand over possession within the stipulated time, the Promoter agrees to pay interest as specified under RERA rules on all amounts paid by the Allottee for every month of delay. Similarly, if the Allottee delays payment, the Allottee shall pay interest as specified under RERA rules on the delayed amount.', 9);

    $pdf->NumberedClause('5', 'CANCELLATION BY PROMOTER', 
        'On the Allottee committing default in payment and on the Allottee committing three defaults of payment reminders, the Promoter shall give notice of 7 days to the Allottee to rectify the breach. If the Allottee fails to rectify within notice period, the Promoter may terminate this Agreement and forfeit up to 10% of Agreement value as liquidated damages and refund the balance within 60 days.');

    $pdf->NumberedClause('6', 'POSSESSION', 
        'The Promoter shall give possession of the Unit to the Allottee on or before ' . date('d/m/Y', strtotime('+24 months')) . ' subject to the Allottee having complied with all terms and paid all amounts due. The Promoter shall be entitled to reasonable extension if completion is delayed due to force majeure events or government orders.');

    $pdf->NumberedClause('7', 'PROCEDURE FOR TAKING POSSESSION');
    $pdf->ChapterBody('The Promoter, upon obtaining the occupancy certificate and payment made by the Allottee shall offer in writing the possession of the said Unit. The Allottee shall take possession within 15 days of written notice.', 9);
    $pdf->ChapterBody('Upon receiving intimation, the Allottee shall take possession by executing necessary documents. Failure to take possession within time shall make the Allottee liable for maintenance charges, property tax and other expenses.', 9);
    $pdf->ChapterBody('If within 5 years from handing over the Unit, the Allottee brings to notice any structural defect or defects on account of workmanship, the Promoter shall rectify such defects at own cost or provide compensation as per the Act.', 9);

    $pdf->NumberedClause('8', 'REPRESENTATIONS AND WARRANTIES OF THE PROMOTER');
    $warranties = [
        'a' => 'The Promoter has clear and marketable title with respect to the Plot and has the requisite rights to carry out development.',
        'b' => 'The Promoter has obtained all necessary approvals and permissions to carry out development of the Project.',
        'c' => 'There are no encumbrances upon the Plot or the Project except those disclosed.',
        'd' => 'The Promoter has registered the Project under RERA and all approvals are valid and subsisting.',
        'e' => 'After completion, the Promoter shall execute conveyance deed to the Society of Allottees and handover peaceful possession of common areas.',
        'f' => 'The Promoter has duly paid all governmental dues, rates and charges with respect to the Project.'
    ];
    foreach ($warranties as $key => $text) {
        $pdf->SubClause($key, $text);
    }

    $pdf->NumberedClause('9', 'ALLOTTEE\'S OBLIGATIONS');
    $obligations = [
        'a' => 'To maintain the Unit at own cost in good and tenantable repair and condition.',
        'b' => 'Not to make any structural changes or alterations without prior written consent.',
        'c' => 'To use the Unit only for residential purposes as agreed.',
        'd' => 'To pay maintenance charges, property tax, and other outgoings regularly.',
        'e' => 'To observe and comply with all rules and regulations of the Society.',
        'f' => 'Not to store hazardous or combustible goods in the Unit.',
        'g' => 'Not to chisel or break columns, beams, walls or structural members.',
        'h' => 'Not to enclose balconies or make alterations in elevation without permission.',
        'i' => 'Not to let, sub-let or part with possession until all dues are paid.',
        'j' => 'To join in forming and registering the Society and sign all necessary documents.'
    ];
    foreach ($obligations as $key => $text) {
        $pdf->SubClause($key, $text);
    }

    $pdf->NumberedClause('10', 'FORMATION OF SOCIETY', 
        'The Allottee shall join in forming and registering a Society/Association for the Project and shall sign all necessary documents. The Promoter shall transfer all rights in the Project to the Society after completion.');

    $pdf->NumberedClause('11', 'MAINTENANCE CHARGES');
    $pdf->ChapterBody('The Allottee shall pay provisional monthly contribution of Rs. ' . number_format($data['maintenance_amount'] ?? 5000, 2) . '/- per month towards maintenance for two years as advance. The Allottee shall also deposit Rs. 1,00,000/- (Rupees One Lakh Only) as advance maintenance deposit with the Society before taking possession.', 9);

    $pdf->NumberedClause('12', 'ADDITIONAL PAYMENTS', 
        'Before taking possession, the Allottee shall deposit amounts towards: (i) share money of Society, (ii) formation and registration charges, (iii) proportionate taxes, (iv) utility connection charges, (v) stamp duty and registration charges for conveyance.');

    $pdf->NumberedClause('13', 'SPECIFICATIONS AND AMENITIES', 
        'The Unit shall be constructed as per specifications described in the Third Schedule. The fixtures, fittings, flooring and sanitary fittings shall be as per approved plans and specifications.');

    $pdf->NumberedClause('14', 'LOAN, FINANCE AND MORTGAGE');
    $pdf->ChapterBody('After execution of this agreement, the Promoter shall not mortgage or create charge on the Unit. The Promoter shall have first lien on the Unit for any unpaid amounts.', 9);
    $pdf->ChapterBody('The Allottee may mortgage the Unit to a Bank for securing loan with prior written permission of Promoter. Such mortgage shall be subject to Promoter\'s first lien for unpaid amounts.', 9);

    $pdf->NumberedClause('15', 'UNSOLD UNITS', 
        'All unsold units and parking spaces shall belong to the Promoter who shall be at liberty to sell or dispose of same without reference to Allottees. The Promoter shall not be liable to pay non-occupancy charges for unsold units.');

    $pdf->NumberedClause('16', 'DISPUTE RESOLUTION', 
        'Any dispute between Parties shall be settled amicably. In case of failure, dispute shall be referred to the Maharashtra Real Estate Regulatory Authority as per provisions of the Real Estate (Regulation and Development) Act, 2016 and rules thereunder.');

    $pdf->NumberedClause('17', 'GOVERNING LAW', 
        'This Agreement shall be governed by and construed in accordance with the laws of India. The rights and obligations under this Agreement shall be subject to the provisions of RERA and rules made thereunder.');

    $pdf->NumberedClause('18', 'ENTIRE AGREEMENT', 
        'This Agreement contains the whole agreement between Parties and shall not be modified except by writing signed by all Parties. This Agreement constitutes the entire understanding and there are no promises or representations other than those contained herein.');

    $pdf->NumberedClause('19', 'NOTICES');
    $pdf->ChapterBody('All notices shall be deemed served if sent by Registered Post/Speed Post/Email to:', 9);
    $pdf->ChapterBody('Allottee: ' . $customer['name'] . ', Address: ' . ($customer['address'] ?? '____') . ', Email: ' . ($customer['email'] ?? '____'), 9);
    $pdf->ChapterBody('Promoter: ' . ($flat['owner_name'] ?? 'Company Name') . ', Address: ' . ($flat['property_address'] ?? '____'), 9);

    $pdf->NumberedClause('20', 'STAMP DUTY AND REGISTRATION', 
        'The charges towards stamp duty and registration of this Agreement shall be borne by the Allottee. The Agreement shall be registered at the office of Sub-Registrar.');

    // Add more space before schedules
    $pdf->Ln(5);

    // SCHEDULES
    $pdf->AddPage();
    $pdf->ChapterTitle('FIRST SCHEDULE', 12, true);
    $pdf->ChapterBody('(The Plot)', 10, 'B');
    $pdf->Ln(1);
    $plotDesc = 'All that piece and parcel of land bearing ' . ($data['plot_no'] ?? 'Plot No. __') . ' situated at ' . ($flat['property_address'] ?? 'Address') . '.';
    $pdf->ChapterBody($plotDesc, 9);

    $pdf->Ln(4);
    $pdf->ChapterTitle('SECOND SCHEDULE', 12, true);
    $pdf->ChapterBody('(The Project)', 10, 'B');
    $pdf->Ln(1);
    $projectDesc = 'A residential project named "' . ($flat['property_name'] ?? 'Project Name') . '" having MAHARERA Registration No ' . ($flat['rera_number'] ?? 'N/A') . ' comprising building on the Said Plot.';
    $pdf->ChapterBody($projectDesc, 9);

    $pdf->Ln(4);
    $pdf->ChapterTitle('THIRD SCHEDULE', 12, true);
    $pdf->ChapterBody('(Specifications and Amenities)', 10, 'B');
    $pdf->Ln(1);
    
    $specs = [
        'FLOORING' => [
            '32" X 32" Vitrified flooring in all rooms.',
            'Anti-Skid flooring in all toilets.'
        ],
        'KITCHEN' => [
            'Granite Kitchen platform with S.S. Sink.',
            'Designer glazed tiles up to beam height.',
            'Provision for water purifier, Mixer, Exhaust Fan, Refrigerator & Microwave.'
        ],
        'DOORS & WINDOWS' => [
            'Decorative laminated doors with wooden frame.',
            'FRP/Hardener doors in Toilets.',
            'Heavy section coated Aluminum sliding windows with tinted glass.'
        ],
        'ELECTRIFICATION' => [
            'Heavy Concealed copper wiring with circuit breaker ELCB/MCB\'s.',
            'Adequate electrical points in all rooms.',
            'ISI modular switches of premium make.'
        ],
        'WALLS AND PAINTS' => [
            'Luster finish paints for internal walls.',
            'Acrylic paints for external walls.',
            'POP/Gypsum finished internal walls.'
        ],
        'TOILETS' => [
            '24" X 12" Designer glazed tiles up to beam level.',
            'Premium quality Sanitary wares and C.P. Fittings.',
            'Provision for Exhaust & Geyser point.'
        ],
        'SECURITY' => [
            '24x7 round the clock security.',
            'CCTV surveillance system.',
            'Intercom facility in each Unit.'
        ],
        'GENERAL' => [
            'Water proofing treatment on terrace floor.',
            'Water Tank with adequate storage capacity.'
        ]
    ];
    
    foreach ($specs as $category => $items) {
        $pdf->SetFont('Arial', 'BU', 9);
        $pdf->Cell(0, 5, $category, 0, 1);
        $pdf->SetFont('Arial', '', 9);
        foreach ($items as $item) {
            $pdf->Cell(5, 4, '-', 0, 0);
            $pdf->MultiCell(0, 4, $item);
        }
        $pdf->Ln(1);
    }

    $pdf->Ln(4);
    $pdf->ChapterTitle('FOURTH SCHEDULE', 12, true);
    $pdf->ChapterBody('(The Unit)', 10, 'B');
    $pdf->Ln(1);
    $unitDesc = '1. Unit Flat No. ' . ($flat['flat_no'] ?? '____') . ' admeasuring ' . ($flat['carpet_area'] ?? '____') . ' sq. ft RERA Carpet area on ' . ($flat['floor'] ?? '____') . ' Floor.';
    $pdf->ChapterBody($unitDesc, 9);
    $pdf->ChapterBody('2. ' . ($data['parking'] ?? '0') . ' nos. of covered mechanical car parking space in the Project.', 9);

    // Signatures
    $pdf->Ln(10);
    $pdf->ChapterBody('IN WITNESS WHEREOF the parties have executed this Agreement on the date first above written.', 9);
    $pdf->Ln(15);

    $pdf->SetFont('Arial', 'B', 10);
    $pdf->Cell(95, 6, 'FOR THE PROMOTER', 0, 0, 'L');
    $pdf->Cell(95, 6, 'ALLOTTEE', 0, 1, 'L');
    $pdf->Ln(15);
    $pdf->SetFont('Arial', '', 9);
    $pdf->Cell(95, 6, '________________________', 0, 0, 'L');
    $pdf->Cell(95, 6, '________________________', 0, 1, 'L');
    $pdf->Cell(95, 6, 'Authorized Signatory', 0, 0, 'L');
    $pdf->Cell(95, 6, $customer['name'], 0, 1, 'L');
    $pdf->Ln(2);
    $pdf->Cell(95, 6, $flat['owner_name'] ?? 'Company Name', 0, 0, 'L');
    $pdf->Cell(95, 6, 'PAN: ' . ($customer['pan_number'] ?? '____'), 0, 1, 'L');

    // Save PDF
    $customer_folder = "../../documents/customers/" . $customer_id;
    if (!file_exists($customer_folder)) {
        mkdir($customer_folder, 0777, true);
    }

    $current_datetime = date('Y-m-d_H-i-s');
    $pdf_filename = "Draft_Agreement_" . $customer['id'] . "_" . str_replace(' ', '_', $customer['name']) . "_" . ($flat['flat_no'] ?? 'NA') . "_" . $current_datetime . ".pdf";
    $pdf_output_path = $customer_folder . "/" . $pdf_filename;
    $pdf->Output('F', $pdf_output_path);

    // Clean up temp logo
    if ($logoPath && strpos($logoPath, 'temp_') === 0 && file_exists($logoPath)) {
        unlink($logoPath);
    }

    // Clean path for database
    $pdf_path_cleaned = str_replace('../', '', $pdf_output_path);
    $pdf_path_cleaned = 'uponly_one_realestate_uat_backend/' . $pdf_path_cleaned;

    // Check if exists and update/insert
    $sql_check = "SELECT id, pdf_path FROM draft_agreement WHERE customer_id = ? AND flat_id = ?";
    $stmt_check = $conn->prepare($sql_check);
    $stmt_check->bind_param("ii", $customer_id, $flat_id);
    $stmt_check->execute();
    $result_check = $stmt_check->get_result();
    
    if ($result_check->num_rows > 0) {
        $existing = $result_check->fetch_assoc();
        $agreement_id = $existing['id'];
        
        $old_pdf = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $existing['pdf_path']);
        if (file_exists($old_pdf)) {
            unlink($old_pdf);
        }
        
        $sql_update = "UPDATE draft_agreement SET pdf_path = ?, generated_date = NOW(), status = 'generated' WHERE id = ?";
        $stmt_update = $conn->prepare($sql_update);
        $stmt_update->bind_param("si", $pdf_path_cleaned, $agreement_id);
        $stmt_update->execute();
        $stmt_update->close();
        
        $action = 'updated';
    } else {
        $sql_insert = "INSERT INTO draft_agreement (customer_id, flat_id, pdf_path, generated_date, status) VALUES (?, ?, ?, NOW(), 'generated')";
        $stmt_insert = $conn->prepare($sql_insert);
        $stmt_insert->bind_param("iis", $customer_id, $flat_id, $pdf_path_cleaned);
        $stmt_insert->execute();
        $agreement_id = $conn->insert_id;
        $stmt_insert->close();
        
        $action = 'created';
    }
    $stmt_check->close();

    http_response_code(200);
    echo json_encode([
        'status' => true,
        'message' => 'Draft agreement ' . $action . ' successfully',
        'action' => $action,
        'agreement_id' => $agreement_id,
        'pdf_path' => $pdf_path_cleaned,
        'pdf_filename' => $pdf_filename,
        'customer_email' => $customer['email'] ?? null
    ]);
    
    mysqli_close($conn);
}
?>
