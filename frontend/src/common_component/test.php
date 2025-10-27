<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");
header("Access-Control-Allow-Headers: Access-Control-Allow-Headers,Content-Type,Access-Control-Allow-Methods,Authorization");

include 'controller/sales_login_controller.php';
include '../generics/api_response.php';
include '../token/jwt_token.php';
include '../component/comman_method.php';


$headers = getallheaders();
$token = isset($headers['Authorization']) ? $headers['Authorization'] : '';
$payload = Token::Verify($token);

if ($_SERVER['REQUEST_METHOD'] == "POST") {
    $lead_id = $_POST['lead_id'] ?? '';
    $name = $_POST['name'] ?? '';
    $emp_id = $_POST['emp_id'] ?? '';
    $loan_amount = $_POST['loan_amount'] ?? '';
    $aadhar_front =  '';
    $aadhar_back = $_POST['aadhar_back'] ?? '';
    $address_optional_image = $_POST['address_optional_image'] ?? '';
    $residence_address = $_POST['residence_address'] ?? '';
    $office_address = $_POST['office_address'] ?? '';
    $office_address_proof = $_POST['office_address_proof'] ?? '';
    $mobile_no = $_POST['mobile_no'] ?? '';
    $applicant_pan = $_POST['applicant_pan'] ?? '';
    $applicant_pan_no = $_POST['applicant_pan_no'] ?? '';

    //coapllicant details 
    $co_applicant_status = $_POST['co_applicant_status'] ?? '';
    $co_applicant_no = $_POST['co_applicant_no'] ?? null;
    $co_applicant_permanet_address = $_POST['co_applicant_permanet_address'] ?? null;
    $co_applicant_current_adddress = $_POST['co_applicant_current_adddress'] ?? null;
    $co_applicant_aadhar_front = $_POST['co_applicant_aadhar_front'] ?? null;


    $co_applicant_aadhar_back = $_POST['co_applicant_aadhar_back'] ?? null;
    $co_applicant_is_pan = $_POST['co_applicant_is_pan'] ?? null;
    $co_applicant_pan_no = $_POST['co_applicant_pan_no'] ?? null;
    $co_applicant_pan_image = $_POST['co_applicant_pan_image'] ?? null;
    $co_applicant_form16 = $_POST['co_applicant_form16'] ?? null;
    $co_applicant_from16_doucment_type = $_POST['co_applicant_from16_doucment_type'] ?? null;
    $co_applicant_from16_doucment = $_POST['co_applicant_from16_doucment'] ?? null;

    $co_applicant_first_name = $_POST['co_applicant_first_name'] ?? null;
    $co_applicant_last_name = $_POST['co_applicant_last_name'] ?? null;
    $co_applicant_dob = $_POST['co_applicant_dob'] ?? null;
    $co_applicant_gender = $_POST['co_applicant_gender'] ?? null;
    $co_applicant_contact_number = $_POST['co_applicant_contact_number'] ?? null;
    $co_applicant_email = $_POST['co_applicant_email'] ?? null;

    $co_applicant_finanancial = $_POST['co_applicant_finanancial'] ?? null;
    $co_applicant_office_image = $_POST['co_applicant_office_image'] ?? null;
    $co_applicant_office_address = $_POST['co_applicant_office_address'] ?? null;
    $co_applicant_bank_details = $_POST['co_applicant_bank_details'] ?? null;
    $co_applicant_no_of_bank = $_POST['co_applicant_no_of_bank'] ?? null;


    $co_applicant_bank_name = $_POST['co_applicant_bank_name'] ?? null;


    $co_applicant_bankimage = $_POST['co_applicant_bankimage'] ?? null;
    // echo $co_applicant_bankimage;
    // exit;

    // Decode the JSON string 
    $decoded_co_bank_List = json_decode($co_applicant_bankimage, true);

    // print_r(count($decodedList[0]));
    // exit;

    // // Check if the decoded value is valid
    // if ($decodedList === null) {
    //     echo "Invalid input string.";
    //     exit();
    // }else{
    //    echo  "dddddddd";
    // }

    // Initialize an array to store the decoded images


    // Return the decoded images array
    // print_r($decodedImagesArray[1]) ;
    // Output the matches to verify extraction



    // print_r($base64Code_af[1]);
    // exit;


    // Output the count



    // Output the extracted Base64 strings
    // foreach ($base64Code_af as $key => $base64String) {
    //     echo "Base64 string " . ($key + 1) . ": " . $base64String . PHP_EOL;
    // }





    $co_applicant_acount_number = $_POST['co_applicant_acount_number'] ?? null;
    $co_applicant_document_file = $_POST['co_applicant_document_file'] ?? null;

    $no_of_bank_accounts = $_POST['no_of_bank_accounts'] ?? null;
    $bank_status = $_POST['bank_status'] ?? null;
    $bank_name = $_POST['bank_name'] ?? null;
    $bank_account_no = $_POST['bank_account_no'] ?? null;
    $bank_account_image = $_POST['bank_account_image'] ?? null;
    $dsa_type = $_POST['dsa_type'] ?? null;
    $dsa_name = $_POST['dsa_name'] ?? null;
    $dsa_id = $_POST['dsa_id'] ?? null;
    $cibil = $_POST['cibil'] ?? null;
    $cibil_report = $_POST['cibil_report'] ?? null;
    $sales_pd = $_POST['sales_pd'] ?? null;
    $connector_name = $_POST['connector_name'] ?? null;
    $connector_contact_no = $_POST['connector_contact_no'] ?? null;
    $application_form = $_POST['application_form'] ?? null;
    $property_papers = $_POST['property_papers'] ?? null;
    $income_doc = $_POST['income_doc'] ?? null;

    function extractBase64Strings($inputString)
    {
        // Step 1: Remove square brackets from the input
        $trimmedInput = trim($inputString, '[]');
        preg_match_all('/data:image\/[a-zA-Z]+;base64,[^"]+/', $trimmedInput, $matches);
        return $matches[0];  // [0] contains the full matches
    }


    // exit;
    // Initialize $dumdata array
    $dumdata = [];

    // Assign file names to the $images array
    $images = [
        'aadhar_front' => $aadhar_front,
        'aadhar_back' => $aadhar_back,
        'address_optional_image' => $address_optional_image,
        'applicant_pan' => $applicant_pan,
        'office_address_proof' => $office_address_proof,
        'cibil_report' => $cibil_report,
        'application_form' => $application_form,
        'property_papers' => $property_papers,
        'income_doc' => $income_doc,
    ];

    $dumdata1 = [];




    if ($co_applicant_status == 0) {

        $numOfCoApplicants = json_decode($co_applicant_no);
        $co_apll_mob = json_decode($co_applicant_contact_number);

        // Initialize arrays to hold the final file names
        $adhar_front_final = [];
        $adhar_back_final = [];
        $office_address_final = [];
        $document_final = [];
        $form_16_final = [];
        $pan_final = [];

        $coapp_aadhar_front = [];
        $coapp_aadhar_back = [];
        $coapp_office_address_img = [];
        $coapp_document_img = [];
        $coapp_form_16_img = [];
        $coapp_pan_img = [];

        // Loop through each co-applicant
        for ($i = 0; $i < $numOfCoApplicants; $i++) {

            $base64Code_af = extractBase64Strings($co_applicant_aadhar_front);
            $base64Code_ab = extractBase64Strings($co_applicant_aadhar_back);
            $base64Code_ofi = extractBase64Strings($co_applicant_office_image);
            $base64Code_di = extractBase64Strings($co_applicant_document_file);
            $base64Code_f16 = extractBase64Strings($co_applicant_from16_doucment);
            $base64Code_pan = extractBase64Strings($co_applicant_pan_image);



            // Prepare the file data for each co-applicant document
            $images = [
                'aadhar_front' => $base64Code_af[$i],
                'aadhar_back' => $base64Code_ab[$i],
                'office_address' => $base64Code_ofi[$i],
                'document' => $base64Code_di[$i],
                'form_16' => $base64Code_f16[$i],
                'pan' => $base64Code_pan[$i],
            ];




            // Store file names after converting base64 to files
            $coapp_aadhar_front_img = [];
            CommanFunction::base64ToFile($images, $lead_id . "_" . $co_apll_mob[$i], $coapp_aadhar_front_img);



            // Append the generated file names to the respective final arrays
            $adhar_front_final[] = $coapp_aadhar_front_img['aadhar_front'];
            $adhar_back_final[] = $coapp_aadhar_front_img['aadhar_back'];
            $office_address_final[] = $coapp_aadhar_front_img['office_address'];
            $document_final[] = $coapp_aadhar_front_img['document'];
            $form_16_final[] = $coapp_aadhar_front_img['form_16'];
            $pan_final[] = $coapp_aadhar_front_img['pan'];
        }
    }



    if ($co_applicant_status == 0) {

        $numOfCoApplicants = json_decode($co_applicant_no);
        $decoded_co_bank_List_after_filesave = [];

        for ($i = 0; $i < $numOfCoApplicants; $i++) {

            $at = json_decode($co_applicant_finanancial); // No need to json_decode since it is already an array
            $co_app_bank_img_final = [];

            if ($at[$i] == 'Yes') {
                $numbanks = json_decode($co_applicant_no_of_bank); // No need to json_decode

                for ($j = 0; $j < $numbanks[$i]; $j++) {
                    $images = [
                        'co_app_bank_img' => $decoded_co_bank_List[$i][$j],
                    ];
        
        
        
                    // Store file names after converting base64 to files
                    $coapp_aadhar_front_img = [];
                    $converted_img_name = $lead_id . '_' .[$i][$j];
                   
                    CommanFunction::base64ToFile($images, $converted_img_name, $coapp_aadhar_front_img);
        
        
        
                    $co_app_bank_img_final[] = $coapp_aadhar_front_img['co_app_bank_img'];
                }

                // Add to the final result array
                $decoded_co_bank_List_after_filesave[] = $co_app_bank_img_final;
            }
        }

        // for ($i = 0; $i < $numOfCoApplicants; $i++) {

        //     $at=json_decode($co_applicant_finanancial);
        //     $co_app_bank_img_final = [];

        //     if($at[$i]=='Yes'){

        //         $numbanks = json_decode($co_applicant_no_of_bank);

        //         for ($j=0; $j < $numbanks[$i]; $j++) { 

        //             $images = [
        //                 'co_app_bank_img' => $decoded_co_bank_List[$i][$j],
        //             ];
        //             echo "...test.....".$decoded_co_bank_List[$i][$j];

        //             $coapp_aadhar_front_img = [];
        //             CommanFunction::base64ToFile($images, $lead_id, $coapp_aadhar_front_img);

        //             $co_app_bank_img_final[] = $coapp_aadhar_front_img['co_app_bank_img'];
        //         }



        //     }





        // }
    }

    // print_r($decoded_co_bank_List_after_filesave[0][1]);

    // exit;


    // print_r(count($adhar_front_final));
    // exit;
    // print_r($adhar_back_final);





    // print_r($lead_id."_".$co_apll_mob[$i]);
    // $base64Code_ab = extractBase64Codes($co_applicant_aadhar_back)[$i];


    if ($bank_status == "Yes") {
        for ($i = 0; $i < $no_of_bank_accounts; $i++) {
            $images["bank_image_" . ($i + 1)] = json_decode($bank_account_image)[$i];
        }
    }
    // Saving the files and retrieving their paths
    $filesSaved = CommanFunction::base64ToFile($images, $lead_id, $dumdata);

    $data = [
        "lead_id" => $lead_id,
        "name" => $name,
        "emp_id" => $emp_id,
        "sales_pd" => $sales_pd,
        "loan_amount" => $loan_amount,
        "residence_address" => $residence_address,
        "office_address" => $office_address,
        "mobile_no" => $mobile_no,
        "applicant_pan_no" => $applicant_pan_no,

        "co_applicant_status" => $co_applicant_status,
        "co_applicant_no" => $co_applicant_no,
        "co_applicant_permanet_address" => $co_applicant_permanet_address,
        "co_applicant_current_adddress" => $co_applicant_current_adddress,
        "co_applicant_aadhar_front" => $adhar_front_final,
        "co_applicant_aadhar_back" => ($adhar_back_final),
        "co_applicant_is_pan" => $co_applicant_is_pan,
        "co_applicant_pan_no" => $co_applicant_pan_no,
        "co_applicant_pan_image" => ($pan_final),
        "co_applicant_form16" => ($form_16_final),
        "co_applicant_from16_doucment_type" => $co_applicant_from16_doucment_type,
        "co_applicant_from16_doucment" => ($document_final),

        "co_applicant_first_name" => $co_applicant_first_name,
        "co_applicant_last_name" => $co_applicant_last_name,
        "co_applicant_dob" => $co_applicant_dob,
        "co_applicant_gender" => $co_applicant_gender,
        "co_applicant_contact_number" => $co_applicant_contact_number,
        "co_applicant_email" => $co_applicant_email,

        "co_applicant_finanancial" => $co_applicant_finanancial,
        "co_applicant_office_image" => ($office_address_final),
        "co_applicant_office_address" => $co_applicant_office_address,
        "co_applicant_bank_details" => $co_applicant_bank_details,
        "co_applicant_no_of_bank" => $co_applicant_no_of_bank,
        "co_applicant_bank_name" => $co_applicant_bank_name,
        // "co_applicant_bankimage" => extractBase64Codes($co_applicant_bankimage),
        "co_applicant_acount_number" => $co_applicant_acount_number,
        // "co_applicant_document_file" => extractBase64Codes($co_applicant_document_file),

        "no_of_bank_accounts" => $no_of_bank_accounts,
        "bank_name" => $bank_name,
        "bank_account_no" => $bank_account_no,
        "dsa_type" => $dsa_type,
        "dsa_name" => $dsa_name,
        "dsa_id" => $dsa_id,
        "dsa_code" => "",
        "cibil" => $cibil,
        "connector_name" => $connector_name,
        "connector_contact_no" => $connector_contact_no
    ];




    $data2 = array_merge($data, $dumdata);



    if ($payload != null) {
        SalesLoginController($data2);
    } else {
        echo json_encode(apiResponse(400, 'Invalid Credential'));
    }
}
