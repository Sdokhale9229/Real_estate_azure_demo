<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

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

class AllotmentPDF extends FPDF
{
    private $signaturePath;

    function __construct($signaturePath = null) {
        parent::__construct();
        $this->signaturePath = $signaturePath;
    }

    function Header() {
        // No logo. Adjusted header margin
        $this->SetY(15);
        $this->SetFont('Arial', 'BU', 14);
        $this->Cell(0, 10, "ALLOTMENT LETTER", 0, 1, 'C');
        $this->Ln(2);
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

    function AddSignature($signaturePath, $ownerName, $isSign) {
        if (!$isSign) {
            // Text signature line if isSign=0
            $this->Cell(50, 6, str_repeat('_', 25), 0, 1, 'L');
        } else if (!empty($signaturePath) && file_exists($signaturePath)) {
            $currentY = $this->GetY();
            $this->Image($signaturePath, 15, $currentY, 50, 20);
            $this->SetY($currentY + 22);
        } else {
            $this->Cell(50, 6, str_repeat('_', 25), 0, 1, 'L');
        }
        $this->SetFont('Arial', 'B', 10);
        $this->Cell(0, 6, ($ownerName ?? 'Authorized Signatory'), 0, 1, 'L');
        $this->SetFont('Arial', '', 10);
        $this->Cell(0, 6, '(Authorised Signatory)', 0, 1, 'L');
    }

    function SectionTitle($num, $title) {
        if ($this->GetY() > 260) {
            $this->AddPage();
        }
        
        $this->SetFont('Arial', 'BU', 11);
        $this->Cell(0, 8, $num . '. ' . $title . ':', 0, 1, 'L');
        $this->Ln(2);
    }
    
    function SectionBody($body, $bold = false) {
        if ($this->GetY() > 250) {
            $this->AddPage();
        }
        
        $this->SetFont('Arial', $bold ? 'B' : '', 10);
        $this->MultiCell(0, 6, $body, 0, 'L');
        $this->Ln(2);
    }
    
    function SubList($items) {
        $this->SetFont('Arial', '', 10);
        foreach ($items as $key => $item) {
            if ($this->GetY() > 260) {
                $this->AddPage();
            }
            
            $this->Cell(10, 6, $key . ')', 0, 0, 'L');
            $this->MultiCell(0, 6, $item, 0, 'L');
        }
        $this->Ln(2);
    }
    
    function CancellationTable() {
        if ($this->GetY() > 220) {
            $this->AddPage();
        }
        
        $this->SetFont('Arial', 'B', 9);
        $this->SetFillColor(230, 230, 230);
        $this->Cell(20, 8, 'Sr. No', 1, 0, 'C', true);
        $this->Cell(120, 8, 'If the letter requesting to cancel the booking is received,', 1, 0, 'C', true);
        $this->Cell(50, 8, 'Amount to be deducted', 1, 1, 'C', true);
        
        $this->SetFont('Arial', '', 9);
        $cancellationData = [
            ['1.', 'Within 15 days from issuance of the allotment letter;', 'Nil;'],
            ['2.', 'Within 16 to 30 days from issuance of the allotment letter;', '1% of the cost of the said unit;'],
            ['3.', 'Within 31 to 60 days from issuance of the allotment letter;', '1.5% of the cost of the said unit;'],
            ['4.', 'After 61 days from issuance of the allotment letter;', '2% of the cost of the said unit.']
        ];
        
        foreach ($cancellationData as $row) {
            $this->Cell(20, 8, $row[0], 1, 0, 'C');
            $this->Cell(120, 8, $row[1], 1, 0, 'L');
            $this->Cell(50, 8, $row[2], 1, 1, 'L');
        }
        $this->Ln(3);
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
    $isSign = intval($data['isSign'] ?? 1); // 1=with sign, 0=without sign
    $emp_id = $data['emp_id'] ?? null;
    $lead_id = $data['lead_id'] ?? "";

    if (!$customer_id) {
        echo json_encode(["status" => false, "message" => "Customer ID is required"]);
        exit;
    }
    if (!$flat_id) {
        echo json_encode(["status" => false, "message" => "Flat ID is required"]);
        exit;
    }
    if (!$emp_id) {
        echo json_encode(["status" => false, "message" => "emp_id is required"]);
        exit;
    }

    // Fetch company documents (only signature relevant now)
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

    // Fetch customer
    $sql_customer = "SELECT c.* FROM customer c WHERE c.id = ? LIMIT 1";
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

    // Fetch co-purchasers
    $sql_copurchasers = "SELECT * FROM co_purchasers WHERE customer_id = ? AND is_shared_holder = 1";
    $stmt_copurchasers = $conn->prepare($sql_copurchasers);
    $stmt_copurchasers->bind_param("i", $customer_id);
    $stmt_copurchasers->execute();
    $result_copurchasers = $stmt_copurchasers->get_result();
    $copurchasers = [];
    while ($row = $result_copurchasers->fetch_assoc()) {
        $copurchasers[] = $row;
    }
    $stmt_copurchasers->close();

    // Fetch flat details
    $sql_flat = "SELECT f.id, f.flat_no, f.floor, f.carpet_area, f.sales_area, 
                        f.facing, f.balcony, f.balcony_area, f.amount, 
                        f.status, f.configuration, f.property_name, f.wing_name, f.entry_time,
                        p.name as property_name_full, p.rera_number, p.address as property_address,
                        p.city, p.state, p.country, p.owner_name, p.owner_mobile_number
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

    // Fetch costs
    $sql_costs = "SELECT flat_cost_title, flat_cost_type, amount FROM flat_cost WHERE flat_id = ?";
    $stmt_costs = $conn->prepare($sql_costs);
    $stmt_costs->bind_param("s", $flat_id);
    $stmt_costs->execute();
    $result_costs = $stmt_costs->get_result();
    
    $costDetails = [];
    $totalAmount = 0;
    
    while ($cost = $result_costs->fetch_assoc()) {
        $costDetails[] = $cost;
        $totalAmount += floatval($cost['amount']);
    }
    $stmt_costs->close();
    
    if ($totalAmount == 0 && !empty($flat['amount'])) {
        $totalAmount = floatval($flat['amount']);
    }

    // Generate PDF
    $pdf = new AllotmentPDF($signaturePath);
    $pdf->AddPage();

     // Date
    $pdf->SetFont('Arial', 'B', 10);
    $pdf->Cell(0, 8, 'Date: ' . date('d/m/Y'), 0, 1, 'R');
    $pdf->Ln(5);
    
    // Recipient
    $pdf->SetFont('Arial', '', 10);
    $pdf->Cell(0, 6, 'To,', 0, 1, 'L');
    $pdf->Ln(2);
    
    $recipientName = 'MR. ' . strtoupper($customer['name'] ?? '');
    if (!empty($customer['pan_number'])) {
        $recipientName .= ' (PAN: ' . $customer['pan_number'] . ')';
    }
    $pdf->SetFont('Arial', 'B', 10);
    $pdf->Cell(0, 6, $recipientName, 0, 1, 'L');
    $pdf->Ln(5);
    
    // Subject
    $propertyName = !empty($flat['property_name_full']) ? $flat['property_name_full'] : $flat['property_name'];
    $pdf->SetFont('Arial', 'BU', 11);
    $subject = 'Sub: Your request for allotment of Flat in the project known as "' . $propertyName . '", having MAHARERA Registration No ' . ($flat['rera_number'] ?? 'N/A');
    $pdf->MultiCell(0, 6, $subject, 0, 'L');
    $pdf->Ln(5);
    
    $pdf->SetFont('Arial', '', 10);
    $pdf->Cell(0, 6, 'Sir/Madam,', 0, 1, 'L');
    $pdf->Ln(3);
    
    // SECTION 1: ALLOTMENT
    $pdf->SectionTitle('1', 'Allotment of the said unit');
    
    $carpetAreaSqm = !empty($flat['carpet_area']) ? round($flat['carpet_area'] * 0.092903, 2) : 'N/A';
    
    $section1 = sprintf(
        'This has reference to your request referred at the above subject. In that regard, we have the pleasure to inform that you have been allotted a %s BHK Flat premises bearing No %s admeasuring RERA Carpet area %s Sq. mtrs situated on %s Floor in Building in the project known as "%s", having MahaRERA Registration No %s hereinafter referred to as "the said Unit", being developed on %s, for a total lumpsum consideration of Rs. %s/- (Rupees: %s Only) including %s car parking.',
        $flat['configuration'] ?? 'N/A',
        $flat['flat_no'] ?? 'N/A',
        $carpetAreaSqm,
        $flat['floor'] ?? 'N/A',
        $propertyName ?? 'N/A',
        $flat['rera_number'] ?? 'N/A',
        $flat['property_address'] ?? 'N/A',
        number_format($totalAmount, 2),
        ucwords(convertNumberToWords($totalAmount)),
        $data['parking'] ?? '0'
    );
    $pdf->SectionBody($section1);
    
    $pdf->SectionBody('The Purchase price mentioned above is exclusive of the following and shall be borne and paid entirely by you alone i.e.');
    
    $exclusions = [
        'a' => 'Stamp Duty, Registration, payable to the concerned authorities for registration of Agreement.',
        'b' => 'GST/Cess or any other taxes or charges levied by the State or Government authorities.',
        'c' => 'Proportionate share for Service charges payable to CIDCO Ltd., from the date of Agreement for Lease with CIDCO Ltd., at actual.',
        'd' => 'Any other taxes/charges that shall be levied or become leviable by any Government authorities.',
        'e' => 'Proportionate share of expenses for execution and registration of Conveyance in favour of Co-op. Hsg. Soc. to be formed.',
        'f' => 'CIDCO Transfer payable as applicable',
        'g' => 'Deposit towards provisional monthly contribution towards outgoings of Society or Limited Company/Federation/ Apex body.',
        'h' => 'Annual deposit for proportionate share of taxes and other charges/levies in respect of the Society or Limited Company/Federation/ Apex body',
        'i' => 'Share money application or entrance fee or formation and registration of the Society or Limited Company/Federation/Apex body.'
    ];
    $pdf->SubList($exclusions);
    
    $pdf->SectionBody('The Purchaser at the time of taking possession agrees to bind himself/herself/themselves to pay to the builders in advance as per demand being the lump sum deposit towards the general maintenance charges/ provisional monthly contribution towards the outgoing for a period of two years form the date of occupancy for the said premises.');
    
    $pdf->SectionBody('Further, the Allottee/s shall be obliged to deposit with the Promoters/Owners such sum of money as may be indicated by the Promoters/ Owners towards payment GST (Goods and Sales Tax) (as applicable) and/or other taxes, duties, charges, levies, cesses, surcharge such as / demands / levy/ welfare or any fund / betterment tax /sales tax/ transfer tax / turnover tax / works contract tax/, Service Tax and other Taxes as are or as may be levied by the State or Central Government or any other Authority and arising from or incidental to the sale of the said Apartment/ Unit.');
    
    $pdf->SectionBody('It is further agreed that in case of delay/ default in making payment of the GST /other taxes amount demanded/payable, we shall be entitled to, without prejudice to any other rights or remedies available with us, adjust the GST/other taxes amount along with interest payable thereon from the due date till the date of adjustment against any subsequent amounts received from you.');
    
    // SECTION 2: RECEIPT
    $pdf->SectionTitle('2', 'Receipt of part consideration');
    $bookingAmount = $data['booking_amount'] ?? 0;
    $section2 = sprintf(
        'We confirm to have received from you an amount of Rs. %s/- (Rupees %s Only) towards the said Unit as booking amount/advance payment.',
        number_format($bookingAmount, 2),
        ucwords(convertNumberToWords($bookingAmount))
    );
    $pdf->SectionBody($section2);
    
    // SECTION 3: DISCLOSURES
    $pdf->SectionTitle('3', 'Disclosures of information');
    $pdf->SectionBody('We have made available to you all the documents and you have inspected all documents and details pertaining to real estate project to your satisfaction including but not limited to following information namely: -');
    
    $disclosures = [
        'i' => 'The sanctioned plans, layout plans, alongwith specifications, approved by the competent authority are displayed at the project site and has also been uploaded on MahaRERA websites.',
        'ii' => 'The time schedule of completion of the project, including the provisions for civic infrastructure like water, sanitation and electricity and',
        'iii' => 'The websites address of MahaRERA is https://maharera.mahaonline.gov.in'
    ];
    $pdf->SubList($disclosures);
    
    // SECTION 4: ENCUMBRANCES
    $pdf->SectionTitle('4', 'Encumbrances');
    $pdf->SectionBody('We hereby confirm that the said unit is free from encumbrances and we hereby further confirm that no encumbrances shall be created on the said unit.');
    
    // SECTION 5: FURTHER PAYMENTS
    $pdf->SectionTitle('5', 'Further payments');
    $pdf->SectionBody('Further payments towards the consideration of the said unit shall be made by you, in the manner and at the times as well as on the terms and conditions as more specifically enumerated/stated in the agreement for sale to be entered into between ourselves and yourselves.');
    
    // SECTION 6: POSSESSION
    $pdf->SectionTitle('6', 'Possession');
    $pdf->SectionBody('The said unit shall be handed over to you subject to the payment of the consideration amount of the said unit and any other charges or taxes (as applicable) in the manner and at the times as well as per the terms and conditions as more specifically enumerated/stated in the agreement for sale to be entered into between ourselves and yourselves.');
    
    // SECTION 7: INTEREST PAYMENT
    $pdf->SectionTitle('7', 'Interest payment');
    $pdf->SectionBody('It is agreed that you shall make payments due to us immediately as per the terms of the demand letters. If the due payments are not made as per the terms mentioned in the demand letters, you shall be required to pay the demanded amount with interest at 2% per month compounding, until realization of the cheques / payment. In the event you fail to make payment, this reservation/ shall automatically stand cancelled, rescinded/revoked without any further notice and amount paid by you till then shall stand forfeited as and by way of liquidated damages for cost and opportunity cost and we will be at liberty to sell or dispose the said Flat to any third party without any reference from you. The above remedy shall be without prejudice to any other right or remedy available to us against you.');
    
    // SECTION 8: CANCELLATION
    $pdf->SectionTitle('8', 'Cancellation of allotment');
    $pdf->SectionBody('In case you desire to cancel the booking an amount mentioned in the Table hereunder written* would be deducted and the balance amount due and payable shall be refunded to you without interest within 45 days from the date of receipt of your letter requesting to cancel the said booking.');
    $pdf->CancellationTable();
    $pdf->SectionBody('* The amount deducted shall not exceed the amount as mentioned in the table above.');
    
    // SECTION 9: OTHER PAYMENTS
    $pdf->SectionTitle('9', 'Other payments');
    $pdf->SectionBody('You shall make the payment of GST, Stamp Duty and Registration charges, as applicable and such other payments and taxes (as applicable) as more specifically mentioned in the agreement for sale to be executed between ourselves & yourselves.');
    
    // SECTION 10: EXECUTION
    $pdf->SectionTitle('10', 'Execution and registration of the agreement for sale');
    $execution = [
        'i' => 'You shall execute the agreement for sale and appear for registration of the same before the concerned Sub-Registrar within a period of one month from the date of issuance of this letter or within such a period as may be communicated to you.',
        'ii' => 'If you fail to execute the agreement for sale and appear for registration of the same before the concerned Sub-Registrar within the stipulated period one months from the date of issuance of this letter or within such period as may be communicated to you, we shall be entitled to serve upon you a notice calling upon you to execute the agreement for sale and appear for registration of the same within 15 (Fifteen) days, which if not complied, we shall be entitled to cancel this allotment letter without prior consent of the Allottee/s and further we shall be entitled to forfeit an amount not exceeding 2% of the cost of the said unit and the balance amount if any due and payable shall be refunded without interest within 45 days from the date of expiry of the notice period.'
    ];
    $pdf->SubList($execution);
    
    // SECTION 11: TDS
    $pdf->SectionTitle('11', 'TDS');
    $pdf->SectionBody('We have informed you and you are aware that as per Finance Act of 2013, TDS is applicable on transfer of immovable property, wherein the consideration of the property exceeds or is equal to Rs. 50 Lakhs. Section 194 IA of the Income Tax Act, 1961 for all such transactions with effect from June 1, 2013, Tax @ 1% should be deducted by the purchaser of the property at the time of making payment of sale consideration and submit copy of challans to us.');
    $pdf->SectionBody('TDS certificate in Form 16B is required to be issued by you as a final confirmation of credit to ' . ($propertyName ?? 'Promoter') . ', in respect of the taxes deducted and deposited into the Government Account.');
    
    // SECTION 12: VALIDITY
    $pdf->SectionTitle('12', 'Validity of allotment letter');
    $pdf->SectionBody('This allotment letter shall not be construed to limit your rights and interest upon execution and registration of the agreement for sale between ourselves and yourselves. Cancellation of allotment of the said unit thereafter shall be covered by the terms and conditions of the said registered document.');
    
    // SECTION 13: HEADINGS
    $pdf->SectionTitle('13', 'Headings');
    $pdf->SectionBody('Headings are inserted for convenience only and shall not affect the construction of the various Clauses of this allotment letter.');
    
    // Additional clauses
    $pdf->SetFont('Arial', '', 10);
    $pdf->MultiCell(0, 6, '14. All the terms and conditions mentioned herein and in the agreement to sale shall be binding on you and you confirm that this allotment is the basis of commercial understanding between us.', 0, 'L');
    $pdf->Ln(3);
    
    $pdf->MultiCell(0, 6, '15. By virtue of your having signed this allotment letter, it shall be deemed that you have read and understood the contents of this allotment letter and have accepted the same in to.', 0, 'L');
    $pdf->Ln(10);
    

    // Add Signature (pass isSign)
    $pdf->AddSignature($signaturePath, $flat['owner_name'], $isSign);

    $pdf->Ln(2);
    $pdf->Cell(0, 6, 'Date: ' . date('d/m/Y'), 0, 1, 'L');
    $pdf->Cell(0, 6, 'Place: ' . ($flat['city'] ?? 'Navi Mumbai'), 0, 1, 'L');
    $pdf->Ln(10);
    
    // CONFIRMATION SECTION
    $pdf->SetFont('Arial', 'BU', 11);
    $pdf->Cell(0, 8, 'CONFIRMATION & ACKNOWLEDGEMENT', 0, 1, 'C');
    $pdf->Ln(3);
    
    $pdf->SetFont('Arial', '', 10);
    $pdf->MultiCell(0, 6, 'I/We have read and understood the contents of this allotment letter. I/We hereby agree and accept the terms and conditions as stipulated in this allotment letter.', 0, 'L');
    $pdf->Ln(10);
    
    $pdf->Cell(0, 6, str_repeat('_', 50), 0, 1, 'L');
    $pdf->Cell(0, 6, '(Allottee/s)', 0, 1, 'L');
    $pdf->Ln(2);
    $pdf->Cell(0, 6, 'Date: _______________', 0, 1, 'L');
    $pdf->Cell(0, 6, 'Place: ' . ($flat['city'] ?? 'Navi Mumbai'), 0, 1, 'L');
    
    // Save PDF
    $customer_folder = "../../documents/customers/" . $customer_id;
    if (!file_exists($customer_folder)) {
        mkdir($customer_folder, 0777, true);
    }
    
    $current_datetime = date('Y-m-d_H-i-s');
    $pdf_filename = "Allotment_Letter_" . $customer['id'] . "_" . str_replace(' ', '_', $customer['name']) . "_" . ($flat['flat_no'] ?? 'NA') . "_" . $current_datetime . ".pdf";
    $pdf_output_path = $customer_folder . "/" . $pdf_filename;
    $pdf->Output('F', $pdf_output_path);

    // Clean up temp files
    // if ($logoPath && strpos($logoPath, 'temp_') === 0 && file_exists($logoPath)) {
    //     unlink($logoPath);
    // }
    if ($signaturePath && strpos($signaturePath, 'temp_') === 0 && file_exists($signaturePath)) {
        unlink($signaturePath);
    }

    // Clean path for database
    $pdf_path_cleaned = str_replace('../', '', $pdf_output_path);
    $pdf_path_cleaned = 'uponly_one_realestate_uat_backend/' . $pdf_path_cleaned;

    // Check if exists and update/insert
    $sql_check_existing = "SELECT id, file_path FROM allotment_letters WHERE customer_id = ? AND flat_id = ?";
    $stmt_check_existing = $conn->prepare($sql_check_existing);
    $stmt_check_existing->bind_param("ii", $customer_id, $flat_id);
    $stmt_check_existing->execute();
    $result_check_existing = $stmt_check_existing->get_result();
    
    if ($result_check_existing->num_rows > 0) {
        $existing_letter = $result_check_existing->fetch_assoc();
        $letter_id = $existing_letter['id'];
        
        $old_pdf_path = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $existing_letter['file_path']);
        if (file_exists($old_pdf_path)) {
            unlink($old_pdf_path);
        }
        
        $sql_update = "UPDATE allotment_letters SET file_path = ?, generated_date = NOW(), status = 'generated' WHERE id = ?";
        $stmt_update = $conn->prepare($sql_update);
        $stmt_update->bind_param("si", $pdf_path_cleaned, $letter_id);
        $stmt_update->execute();
        $stmt_update->close();
        
        $action = 'updated';
    } else {
        $sql_insert = "INSERT INTO allotment_letters (customer_id, flat_id, file_path, generated_date, status) VALUES (?, ?, ?, NOW(), 'generated')";
        $stmt_insert = $conn->prepare($sql_insert);
        $stmt_insert->bind_param("iis", $customer_id, $flat_id, $pdf_path_cleaned);
        $stmt_insert->execute();
        $letter_id = $conn->insert_id;
        $stmt_insert->close();
        
        $action = 'created';
    }
    $stmt_check_existing->close();
    // Insert into history_post
    $title = "Allotment Letter Generated";
    $remark = "Allotment letter created for customer.";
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

    // Response
    http_response_code(200);
    echo json_encode([
        'status' => true,
        'message' => 'Allotment letter ' . $action . ' successfully',
        'action' => $action,
        'letter_id' => $letter_id,
        'pdf_path' => $pdf_path_cleaned,
        'pdf_filename' => $pdf_filename,
        'customer_email' => $customer['email'] ?? null,
        'signature_used' => ($isSign && !empty($signaturePath)) ? 'Company Signature' : 'Text Signature'
    ]);
    mysqli_close($conn);
}
?>
