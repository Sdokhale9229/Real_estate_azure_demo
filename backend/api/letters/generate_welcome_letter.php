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

class WelcomePDF extends FPDF
{
    private $logoPath;
    
    function __construct($logoPath = null) {
        parent::__construct();
        $this->logoPath = $logoPath;
    }
    
    function Header() {
        // More top padding/margin and no line/logo.
        $this->SetY(15);
        $this->SetY(25);
        $this->SetFont('Arial', 'BU', 14);
        $this->Cell(0, 10, "WELCOME LETTER", 0, 1, 'C');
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
    
    function ChapterBody($body) {
        $this->SetFont('Arial', '', 11);
        $this->MultiCell(0, 6, $body);
        $this->Ln(3);
    }
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    $data = json_decode(file_get_contents('php://input'), true);
    $customer_id = $data['customer_id'];
    $flat_id = $data['flat_id'] ?? null;
    $company_id = $data['company_id'] ?? 1;
    $emp_id = $data['emp_id'];
    $lead_id = $data['lead_id'] ?? '';
    
    if (!$customer_id || empty($customer_id)) {
        echo json_encode(["status" => false, "message" => "Customer ID is required"]);
        exit;
    }

    // Fetch company logo logic (still present, not used in header)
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

    // Fetch flat details if flat_id provided
    $flat = null;
    $property = null;
    if ($flat_id) {
        $sql_flat = "SELECT f.*, p.name as property_name, p.address as property_address, 
                            p.city, p.rera_number, p.owner_name
                     FROM flat f
                     LEFT JOIN property p ON f.property_id = p.id
                     WHERE f.id = ?";
        $stmt_flat = $conn->prepare($sql_flat);
        $stmt_flat->bind_param("i", $flat_id);
        $stmt_flat->execute();
        $result_flat = $stmt_flat->get_result();
        
        if ($result_flat->num_rows > 0) {
            $flat = $result_flat->fetch_assoc();
            $property = [
                'name' => $flat['property_name'],
                'address' => $flat['property_address'],
                'city' => $flat['city'],
                'rera_number' => $flat['rera_number'],
                'owner_name' => $flat['owner_name']
            ];
        }
        $stmt_flat->close();
    }

    // Generate PDF
    $pdf = new WelcomePDF($logoPath);
    $pdf->AddPage();

    $pdf->SetFont('Arial', 'B', 10);
    $pdf->Cell(0, 8, 'Date: ' . date('d/m/Y'), 0, 1, 'R');
    $pdf->Ln(5);

    $pdf->SetFont('Arial', '', 10);
    $pdf->Cell(0, 6, 'To,', 0, 1, 'L');
    $pdf->Ln(2);
    
    $pdf->SetFont('Arial', 'B', 10);
    $pdf->Cell(0, 6, 'Mr. ' . strtoupper($customer['name'] ?? ''), 0, 1, 'L');
    $pdf->SetFont('Arial', '', 10);
    $pdf->Cell(0, 6, 'Mobile: ' . ($customer['mobile'] ?? 'N/A'), 0, 1, 'L');
    $pdf->Cell(0, 6, 'Email: ' . ($customer['email'] ?? 'N/A'), 0, 1, 'L');
    $pdf->Ln(5);

    $welcomeMsg = "Dear Mr. " . $customer['name'] . ",\n\n";
    $welcomeMsg .= "On behalf of " . ($property['owner_name'] ?? 'our team') . ", I take this opportunity to welcome you as a new member of our family. ";
    $welcomeMsg .= "We are privileged to have you with us and are looking forward to a lifetime association with you.";
    $pdf->ChapterBody($welcomeMsg);

    if ($flat) {
        $helpfulInfo = "Helpful Information For You\n\n";
        $helpfulInfo .= "Applicant Name: " . $customer['name'] . "\n";
        $helpfulInfo .= "Project: " . ($property['name'] ?? 'N/A') . "\n";
        $helpfulInfo .= "Building: " . ($flat['wing_name'] ?? 'N/A') . " Wing\n";
        $helpfulInfo .= "Flat: " . ($flat['flat_no'] ?? 'N/A') . "\n";
        $helpfulInfo .= "Configuration: " . ($flat['configuration'] ?? 'N/A') . "\n";
        $helpfulInfo .= "Agreement Value: Rs. " . number_format($flat['amount'] ?? 0, 2) . "/-\n";
        $helpfulInfo .= "Booking Date: " . date('d/m/Y');
        $pdf->ChapterBody($helpfulInfo);
    }

    $contactInfo = "We Are Happy To Help\n\n";
    $contactInfo .= "Call us on: " . ($property['owner_name'] ?? '1800-XXX-XXXX') . "\n";
    $contactInfo .= "For Project Information: www.uponlytech.com\n";
    $contactInfo .= "For any query mail us: bd@uponlytech.com";
    $pdf->ChapterBody($contactInfo);

    $charges = "Avoidable Charges\n\n";
    $charges .= "Late Payment Charges: As per agreement terms\n";
    $charges .= "Cancellation Charges: As per cancellation policy\n";
    $charges .= "Bounced Cheque Charges: Rs. 1,000/- per bounced cheque";
    $pdf->ChapterBody($charges);

    $closing = "We once again thank you for entrusting us with your most important decision of buying your dream home.";
    $pdf->ChapterBody($closing);

    $pdf->Ln(10);
    $pdf->SetFont('Arial', '', 10);
    $pdf->Cell(0, 6, 'Sincerely,', 0, 1, 'L');
    $pdf->Cell(0, 6, 'Manager Customer Support', 0, 1, 'L');
    $pdf->Cell(0, 6, $property['name'] ?? 'Real Estate Team', 0, 1, 'L');

    $customer_folder = "../../documents/customers/" . $customer_id;
    if (!file_exists($customer_folder)) {
        mkdir($customer_folder, 0777, true);
    }

    $current_datetime = date('Y-m-d_H-i-s');
    $pdf_filename = "Welcome_Letter_" . $customer['id'] . "_" . str_replace(' ', '_', $customer['name']) . "_" . $current_datetime . ".pdf";
    $pdf_output_path = $customer_folder . "/" . $pdf_filename;
    $pdf->Output('F', $pdf_output_path);

    if ($logoPath && strpos($logoPath, 'temp_') === 0 && file_exists($logoPath)) {
        unlink($logoPath);
    }

    $pdf_path_cleaned = str_replace('../', '', $pdf_output_path);
    $pdf_path_cleaned = 'uponly_one_realestate_uat_backend/' . $pdf_path_cleaned;

    $sql_check = "SELECT id, pdf_path FROM welcome_letter WHERE customer_id = ?";
    $stmt_check = $conn->prepare($sql_check);
    $stmt_check->bind_param("i", $customer_id);
    $stmt_check->execute();
    $result_check = $stmt_check->get_result();
    
    if ($result_check->num_rows > 0) {
        $existing = $result_check->fetch_assoc();
        $letter_id = $existing['id'];
        
        $old_pdf = '../../' . str_replace('uponly_one_realestate_uat_backend/', '', $existing['pdf_path']);
        if (file_exists($old_pdf)) {
            unlink($old_pdf);
        }
        
        $sql_update = "UPDATE welcome_letter SET pdf_path = ?, generated_date = NOW(), status = 'generated' WHERE id = ?";
        $stmt_update = $conn->prepare($sql_update);
        $stmt_update->bind_param("si", $pdf_path_cleaned, $letter_id);
        $stmt_update->execute();
        $stmt_update->close();
        
        $action = 'updated';
    } else {
        $sql_insert = "INSERT INTO welcome_letter (customer_id, pdf_path, generated_date, status) VALUES (?, ?, NOW(), 'generated')";
        $stmt_insert = $conn->prepare($sql_insert);
        $stmt_insert->bind_param("is", $customer_id, $pdf_path_cleaned);
        $stmt_insert->execute();
        $letter_id = $conn->insert_id;
        $stmt_insert->close();
        
        $action = 'created';
    }
    $stmt_check->close();

    // Add history_post entry with current next_update_time
    $title = 'Welcome Letter Generated';
    $remark = 'Welcome letter created for customer.';
    $remark_by_emp_id = $emp_id;
    $status_history = 'pending';
    $next_update_time = date('Y-m-d H:i:s'); // Current time

    $sql_history = "INSERT INTO history_post 
        (customer_id, entry_time, lead_id, title, remark_by_emp_id, remark, next_update_time, status, emp_id)
        VALUES (?, CURRENT_TIMESTAMP, ?, ?, ?, ?, ?, ?, ?)";
    $stmt_history = $conn->prepare($sql_history);
    $stmt_history->bind_param(
        "isssissi", 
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

    http_response_code(200);
    echo json_encode([
        'status' => true,
        'message' => 'Welcome letter ' . $action . ' successfully',
        'action' => $action,
        'letter_id' => $letter_id,
        'pdf_path' => $pdf_path_cleaned,
        'pdf_filename' => $pdf_filename,
        'customer_email' => $customer['email'] ?? null,
        'logo_used' => 'No logo in header'
    ]);
    
    mysqli_close($conn);
}
?>
