<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../../db_no_redirect.php';
include '../../components/utils.php';



if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Handle POST request
    $data = json_decode(file_get_contents('php://input'), true);
    $wingData = $data['wingData'] ?? null;
    $property_id = $data['property_id'] ?? null;

    if (empty($wingData)) {
        exit;
    }
    if (empty($property_id)) {
        echo json_encode(apiResponse(400, "Invalid wing data or property_id.", [], true));
        exit;
    }

    // ----------------- editing existing wings -----------------------
    // if $wing has key "id" with a non null value, then it is an existing wing and store it in $editWings
    error_log("----------------edit mode--------------------");
    error_log(json_encode($wingData));
    $editWings = array_filter($wingData, function($wing) {
        return array_key_exists('id', $wing) && !is_null($wing['id']);
    });

    foreach ($editWings as $wing) {
        $wingID = $wing['id'];
        $wingName = $wing['wingName'] ?? null;
        $total_floors = $wing['floorsCount'] ?? null;

        if (empty($wingName) || empty($total_floors)) {
            echo json_encode(apiResponse(400, "Invalid wing data.", [], true));
            exit;
        }

        $updateQuery = "UPDATE wing SET name = '$wingName', total_floors = $total_floors WHERE id = $wingID";
        $conn->query($updateQuery);
    }





    // ---------------- deleting unmentioned wings --------------------
    $newWingIDs = array_map(function($wing) {
        return $wing['id'];
    }, $editWings);
	error_log("----------------delete mode--------------------");
    $currentWingIDs = array_column(query_call_all_rows( $conn , "SELECT id from wing where property_id = {$property_id}"), 'id');

    $toDelete = array_diff($currentWingIDs, $newWingIDs);

    if (!empty($toDelete)) {
        $deleteQuery = "DELETE FROM wing WHERE id IN (" . implode(',', $toDelete) . ")";
        $conn->query($deleteQuery);
    }









	// ------------------ adding new wings -----------------------------
	$newWings = array_filter($wingData, function($wing) {
	    return array_key_exists('id', $wing) && is_null($wing['id']);
	});
	
	$insertQuery = "INSERT INTO wing (property_id, name, total_floors) VALUES ";
	$insertList = array();

	
	error_log("----------------add mode--------------------");
	error_log("Filtered new wings: " . json_encode($newWings)); // Log filtered wings data

	if (empty($newWings)) {
	    error_log("No new wings to add.");
	}
	
	foreach ($newWings as $wing) {
	    $wingName = $wing['wingName'] ?? null;
	    $floorsCount = $wing['floorsCount'] ?? null;
	
	    error_log("Processing wing: " . json_encode($wing)); // Log current wing being processed
	
	    if (empty($wingName) || empty($floorsCount)) {
	        error_log("Invalid wing information: " . json_encode($wing)); // Log invalid wing data
	        echo json_encode(apiResponse(400, "Invalid wing information.", [], true));
	        exit;
	    }
	
	    if (!preg_match('/^[a-zA-Z0-9\s]+$/', $wingName)) {
	        error_log("Invalid wing name: " . $wingName); // Log invalid wing name
	        echo json_encode(apiResponse(400, "Invalid wing name. It should be alpha numeric characters and spaces only.", [], true));
	        exit;
	    }
	
	    if (!preg_match('/^[0-9]+$/', $floorsCount)) {
	        error_log("Invalid floors count: " . $floorsCount); // Log invalid floors count
	        echo json_encode(apiResponse(400, "Invalid floors count. It should be a number.", [], true));
	        exit;
	    }
	
	    $insertList[] = "($property_id, '$wingName', $floorsCount)";
	}

	if (!empty($insertList)) {
	    $insertQuery .= implode(',', $insertList);
	    error_log("Insert query: " . $insertQuery); // Log the final query before execution
	
	    $result = $conn->query($insertQuery);
	
	    if ($result) {
	        error_log("Insert successful."); // Log success
	    } else {
	        error_log("Insert failed: " . $conn->error); // Log failure and error
	    }
	}



    error_log("result is " .json_encode($result));

    echo json_encode(apiResponse(200, "Wing data added successfully.", [], true));
    exit;
}