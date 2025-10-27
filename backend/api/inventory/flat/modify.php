<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $required_fields = ["property_id", "wing_id", "flat_no" , "changeStatus"];
    $non_sent_fields = [];
    foreach ($required_fields as $field) {
        if (is_null($data[$field])) {
            $non_sent_fields[] = $field;
        }
    } 
    if (count($non_sent_fields) > 0) {
        echo json_encode(apiResponse(400, "The following fields are required: " . implode(", ", $non_sent_fields)));
        exit;
    }


    // ----------------Fetch flat details ---------------------------------
    $flat_details_query = "SELECT * from flat where wing_id = {$data['wing_id']} and property_id = {$data['property_id']} and flat_no = {$data['flat_no']}";

    $flat_details = query_call_single_row($conn , $flat_details_query);




    // -------------- flat state handling -----------------------------------
    if ($flat_details["status"] === $data["changeStatus"]) {
        echo json_encode(apiResponse(400, "The status of the flat is already {$flat_details["status"]}"));
        exit;
    }
    elseif ($data["changeStatus"] == "Available") {
        // convert customer status to Refund
        echo "flat changed to " . $data["changeStatus"];
        exit;




        // change flat status to available 




        // message and exit 
    }
    elseif ($data["changeStatus"] == "Blocked") {
        // convert customer status to Blocked
        echo "flat changed to " . $data["changeStatus"];
        exit;
    }






    echo json_encode($flat_details);
    exit;







}
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}
