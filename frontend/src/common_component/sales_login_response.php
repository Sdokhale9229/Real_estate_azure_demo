<?php
$dbInfo = include('./../database_connection/db_connection.php');

include('./../component/function.php');

$conn = $dbInfo['connection'];

function handleSalesLogin($data2)
{
    global $conn;

    $query = UpdateSalesLogin($data2);
    $result = executeQuery($conn, $query);



    $updatedispoquery = updateLeadsDisposition($data2);
    $resultdis = executeQuery($conn, $updatedispoquery);


    $updateleadHistoryquery = addLeadsHistory($data2);
    $resulthis = executeQuery($conn, $updateleadHistoryquery);

    echo $result;
    exit;

    if ($result) {

        $lastInsertId = $conn->insert_id;

        if ($lastInsertId != 0) {
            if ($data2['no_of_bank_accounts'] != 0) {
                $query2 = AddBankDetails($data2, $lastInsertId); // Pass the last inserted ID to AddBankDetails               
                $result2 = executeQuery($conn, $query2);
            }

           
            if ($data2['co_applicant_status'] == 0) {
                
                $query1 = addCoapplicant($data2, $lastInsertId); // Pass the last inserted ID to AddBankDetails               
                $result2 = executeQuery($conn, $query1);
            }

            // // if ($data2['co_applicant_status'] == 1) {
            // //     $query1 = addCoapplicantBankDetails($data2, $lastInsertId); // Pass the last inserted ID to AddBankDetails               
            // //     $result2 = executeQuery($conn, $query1);
            // // }

            if ($data2['co_applicant_status'] == 0) {

                $numOfCoApplicants = json_decode($data2['co_applicant_no']);
        
                for ($i = 0; $i < $numOfCoApplicants; $i++) {
        
                    $at = json_decode($data2['co_applicant_finanancial']); // No need to json_decode since it is already an array
        
                    if ($at[$i] == 'Yes') {
                        $numbanks = json_decode($data2['co_applicant_no_of_bank']); // No need to json_decode
                        $bank_name = json_decode($data2['co_applicant_bank_name']); // No need to json_decode
                        $bank_account_no = json_decode($data2['co_applicant_acount_number']); // No need to json_decode
                        $bank_img=json_decode($data2['co_applicant_bankimage']);
        
        
                        for ($j = 0; $j < $numbanks[$i]; $j++) {
                            $query1 = addCoapplicantBankDetails($data2['lead_id'],$lastInsertId,$bank_name[$i][$j],$bank_account_no[$i][$j],$bank_img[$i][$j]); // Pass the last inserted ID to AddBankDetails               
                            $result2 = executeQuery($conn, $query1);
                           
                        }
                    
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




            if ($data2['sales_pd'] == 0) {

                $queryaddActivity = addActivity($data2); // Pass the last inserted ID to AddBankDetails

                $resultAddActivity = executeQuery($conn, $queryaddActivity);

                $addActivityInsertId = $conn->insert_id;
            }



             $data = ["id" => $addActivityInsertId ?? 0];

            if ($result) {
                echo json_encode(apiResponse(200, "Data Updated Successfully.", $data));
            } else {
                echo json_encode(apiResponse(404, "Failed to Update Bank Details."));
            }
        } else {
            echo json_encode(apiResponse(404, "Failed to Retrieve Last Inserted ID."));
        }
    } else {
        echo json_encode(apiResponse(404, "Failed to Update Sales Login Data."));
    }
}
