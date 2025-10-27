<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST");


$AdminNonEditableFields = [
        'id', 'lead_id', 'name', 'contact', 'email', 'country', 'state', 'city', 
        'property', 'pid', 'status', 'assigned_to_id', 'configuration', 'lead_entry_time', 
        'source', 'Description', 'NextCallDate', 'requested_config', 'property_type', 
        'property_category', 'location', 'facing', 'budget'
        , 'furnished'
    ];


$sqlToJsTypes = [
    'int' => 'number',
    'varchar' => 'string',
    'text' => 'string',
    'datetime' => 'string',
    'date' => 'string',
    'time' => 'string',
];


$jsToSqlTypes = [
    'number' => 'int',
    'string' => 'varchar(255)',
];

require_once("../db_no_redirect.php");
require_once("../components/utils.php");  // Use require_once to avoid multiple inclusions


if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    $fields = query_call_all_rows($conn, "desc leads");

    foreach ($fields as &$field) {

        //---------------------------- field -----------------------------------
        $field['field'] = $field['Field'];
        unset($field['Field']);

        // -------------------------------- type -------------------------------
        // type from sql to js
        $type = $field['Type'];
        foreach ($sqlToJsTypes as $sqlType => $jsType) {
            if (strpos($type, $sqlType) === 0) {
                $field['type'] = $jsType;
                break;
            }
        }
        unset($field['Type']);

        // -------------------------------- mandatory --------------------------
        $field['mandatory'] = $field['Null'] == 'NO' ? true : false;
        unset($field['Null']);

        // -------------------------------- adminEditable-----------------------
        $fieldName = $field['field'];
        $field['adminEditable'] = !in_array($fieldName, $AdminNonEditableFields);
        
        // -------------------------------- default ----------------------------
        $field['default'] = $field['Default'] ?? null;
        unset($field['Default']);

        // removing useless information
        unset($field['Key'], $field['Extra']);
    }
    unset($field); // Unset reference to avoid accidental modification


    $typeOptions = array_unique(array_values($sqlToJsTypes));



    echo json_encode(apiResponse(200, "Lead form configuration fetched successfully",
                    ["fields" => $fields,
                    "typeOptions" => $typeOptions    
                ]));

}


else if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $data = json_decode(file_get_contents('php://input'), true);

    $newFields = $data['newFields'] ?? [];
    $deleteFields = $data['deleteFields'] ?? [];

    // Check for duplicate field names in newFields and deleteFields
    $newFieldNames = array_column($newFields, 'field');
    $duplicateFields = array_intersect($newFieldNames, $deleteFields);
    
    if (!empty($duplicateFields)) {
        echo json_encode(apiResponse(400, "Duplicate field names in newFields and deleteFields: " . implode(', ', $duplicateFields)));
        exit;
    }


    // Checking if the fields already exist or not
    $fields = array_column(query_call_all_rows($conn, "desc leads"), 'Field');

    $newFieldNames = array_column($newFields, 'field');
    $duplicateListedFields = array_intersect($fields, $newFieldNames);

    if (!empty($duplicateListedFields)) {
        header("HTTP/1.1 400 Bad Request");
        echo json_encode(apiResponse(200, "Field already exists : " . implode(', ', $duplicateListedFields)));
        exit;
    }


    // Alter table
    foreach ($newFields as $field) {
        $field_name = $field['field'];
        $field_type = $jsToSqlTypes[$field['type']];
        error_log("type selected as " . $field_type);
        $query = "ALTER TABLE leads ADD $field_name $field_type";
        // error_log("Query for adding new field is : " . $query . "<br>");
        mysqli_query($conn, $query);
    }

    foreach ($deleteFields as $field_name) {
        $query = "ALTER TABLE leads DROP $field_name";
        // echo $query . "<br>";
        mysqli_query($conn, $query);
    }

    // example of a field object 
    // {
    //     "field": "lead_id",
    //     "type": "string",
    //     "mandatory": false,
    //     "adminEditable": false,
    //     "default": null
    //   },


    // echo json_encode(apiResponse(200, "Lead form configuration updated successfully"));
    echo json_encode(apiResponse(200, "Lead form configuration debug" , [$newFields , $deleteFields]));




}


else if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
}
