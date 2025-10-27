<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

include '../../db_no_redirect.php';
include '../../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $property_id = isset($data["property_id"]) ? intval($data["property_id"]) : null;
    $wing_id = isset($data["wing_id"]) ? intval($data["wing_id"]) : null;

    if (!$property_id) {
        echo json_encode(apiResponse(400, "Property ID is required"));
        exit;
    }

    // -------------------------- TOP CARDS ------------------------------------------
    $query = "SELECT 'Total' AS status, COUNT(*) AS count FROM flat WHERE property_id = $property_id
            UNION ALL 
            SELECT 'Available' AS status, COUNT(*) AS count FROM flat WHERE property_id = $property_id AND status='Available'
            UNION ALL 
            SELECT 'Blocked' AS status, COUNT(*) AS count FROM flat WHERE property_id = $property_id AND status='Blocked'
            UNION ALL 
            SELECT 'Booked' AS status, COUNT(*) AS count FROM flat WHERE property_id = $property_id AND status='Booked'";

    $cards_data = query_call_all_rows($conn, $query);
    
    
    
    // -------------------------- GRID OPTIONS -----------------------------------------
    $query = "SELECT 
            p.name AS propertyName,
            p.id AS propertyID,
            f.flat_no AS flatNumber,
            f.floor AS floorNumber,
            w.id AS wing_id,
            w.name AS wingName,
            f.id As flat_id,
            f.status  
        FROM wing w
        INNER JOIN flat f ON w.id = f.wing_id
        INNER JOIN property p ON w.property_id = p.id
        WHERE p.id = $property_id and w.id=$wing_id";

    $flats = query_call_all_rows($conn, $query);
    $wings = [];

    foreach ($flats as $flat) {
        $wing_id = $flat['wing_id'];
        if (!isset($wings[$wing_id])) {
            $wings[$wing_id] = [
                'wingName' => $flat['wingName'],
                'wingID' => $flat['wing_id'],
                'floors' => []
            ];
        }
        $floorNumber = $flat['floorNumber'];
        if (!isset($wings[$wing_id]['floors'][$floorNumber])) {
            $wings[$wing_id]['floors'][$floorNumber] = [
                'floorNumber' => $floorNumber,
                'flats' => []
            ];
        }
        $wings[$wing_id]['floors'][$floorNumber]['flats'][] = [
            'flatNumber' => $flat['flatNumber'],
            'id' => $flat['flat_id'],
            'status' => $flat['status']
        ];
    }

    // Convert associative array to indexed array
    $gridData = array_values($wings);
    foreach ($gridData as &$wing) {
        $wing['floors'] = array_values($wing['floors']);
    }

    $response = [
        'status' => true,
        'statusCode' => 200,
        'message' => 'Inventory data retrieved successfully',
        'data' => [
            'cardsData' => $cards_data,
            'gridData' => $gridData
        ]
    ];

    echo json_encode($response,JSON_PRETTY_PRINT);
    exit;
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit;
}









// <?php
// header("Access-Control-Allow-Origin: *");
// header("Access-Control-Allow-Headers: Content-Type, Authorization");
// header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
// include '../../db_no_redirect.php';
// include '../../components/utils.php';


// if ($_SERVER['REQUEST_METHOD'] === 'POST') {
//     // $data = json_decode(file_get_contents('php://input'), true);

//     // $property_id = $data["property_id"] ?? null;

//     // if (is_null($property_id)) {
//     //     echo json_encode(apiResponse(400, "Property ID is required"));
//     //     exit;
//     // }

//     // // -------------------------- TOP CARDS ------------------------------------------
//     // $query = "SELECT 
//     //             'Total' as status, 
//     //             count(*) as count 
//     //         from 
//     //             flat
//     //         where 
//     //             status in ('Available', 'Blocked','Booked' ) and property_id = $property_id
//     //         union all
//     //         select 
//     //             status, 
//     //             count(*) as count 
//     //         from 
//     //             flat 
//     //         where 
//     //             status in ('Available', 'Blocked','Booked') and property_id = $property_id
//     //         group by 
//     //             status
//     //         union all
//     //         select 
//     //             'Available' as status,
//     //             0 as count
//     //         where
//     //             not exists (
//     //                 select 1 
//     //                 from flat 
//     //                 where status = 'Available' and property_id = $property_id
//     //             )
//     //         union all
//     //         select 
//     //             'Blocked' as status,
//     //             0 as count
//     //         where
//     //             not exists (
//     //                 select 1 
//     //                 from flat 
//     //                 where status = 'Blocked' and property_id = $property_id
//     //             )
//     //         union all
//     //         select 
//     //             'Booked' as status,
//     //             0 as count
//     //         where
//     //             not exists (
//     //                 select 1 
//     //                 from flat 
//     //                 where status = 'Booked' and property_id = $property_id
//     //             )
//     //         ";


//     // $cards_data = query_call_all_rows($conn, $query);



//     // // -------------------------- GRID OPTIONS ----------------------------------------
//     // $query = "SELECT 
//     //         p.name as propertyName,
//     //         p.id as propertyID,
//     //         f.flat_no as flatNo,
//     //         f.floor as floor,
//     //         w.id as wing_id,
//     //         w.name as wingName,
//     //         f.status  
//     //     from wing w
//     //     inner join flat f on w.id = f.wing_id
//     //     inner join property p on w.property_id = p.id
//     //     where p.id = $property_id";



//     // $flats = query_call_all_rows($conn, $query);
//     // $wings = [];

//     // foreach ($flats as $flat) {
//     //     $wing_id = $flat['wing_id'];
//     //     if (!isset($wings[$wing_id])) {
//     //         $wings[$wing_id] = [
//     //             'wingName' => $flat['wingName'],
//     //             'wingID' => $flat['wing_id'],
//     //             'floors' => []
//     //         ];
//     //     }
//     //     $floor = $flat['floor'];
//     //     if (!isset($wings[$wing_id]['floors'][$floor])) {
//     //         $wings[$wing_id]['floors'][$floor] = [
//     //             'flats' => []
//     //         ];
//     //     }
//     //     $wings[$wing_id]['floors'][$floor]['flats'][] = [
//     //         'flatNo' => $flat['flatNo'],
//     //         'status' => $flat['status']
//     //     ];
//     // }

//     // $grid_data = array_values($wings);


//     // $result = [
//     //     "cardsData" => $cards_data,
//     //     "gridData" => $grid_data
//     // ];


//     // echo json_encode(apiResponse(200, "Inventory data retrieved successfully", $result));
    
// $response = [
//     'status' => true,
//     'statusCode' => 200,
//     'message' => 'Inventory data retrieved successfully',
//     'data' => [
//         'cardsData' => [
//             [
//                 'status' => 'Total',
//                 'count' => 5,
//             ],
//             [
//                 'status' => 'Available',
//                 'count' => 2,
//             ],
//             [
//                 'status' => 'Booked',
//                 'count' => 1,
//             ],
//             [
//                 'status' => 'Blocked',
//                 'count' => 2,
//             ],
//         ],
//         'gridData' => [
//       [
//     'wingName' => 'Wing A',
//     'wingID' => 13,
//     'floors' => [
//         [
//             'floorNumber' => 1,
//             'flats' => [
//                 ['flatNumber' => 101, 'status' => 'Booked'],
//                 ['flatNumber' => 102, 'status' => 'Booked'],
//                 ['flatNumber' => 103, 'status' => 'Available'],
//                 ['flatNumber' => 104, 'status' => 'Booked'],
//                 ['flatNumber' => 105, 'status' => 'Available'],
//                 ['flatNumber' => 106, 'status' => 'Booked'],
//                 ['flatNumber' => 107, 'status' => 'Blocked'],
//                 ['flatNumber' => 108, 'status' => 'Available'],
//                 // ['flatNumber' => 109, 'status' => 'Available'],
//                 // ['flatNumber' => 110, 'status' => 'Blocked'],
//             ],
//         ],
//         [
//             'floorNumber' => 2,
//             'flats' => [
//                 ['flatNumber' => 201, 'status' => 'Blocked'],
//                 ['flatNumber' => 202, 'status' => 'Available'],
//                 ['flatNumber' => 203, 'status' => 'Available'],
//                 ['flatNumber' => 204, 'status' => 'Booked'],
//                 ['flatNumber' => 205, 'status' => 'Blocked'],
//                 ['flatNumber' => 206, 'status' => 'Booked'],
//                 ['flatNumber' => 207, 'status' => 'Booked'],
//                 ['flatNumber' => 208, 'status' => 'Blocked'],
//                 ['flatNumber' => 209, 'status' => 'Available'],
//                 ['flatNumber' => 210, 'status' => 'Available'],
//                 ['flatNumber' => 211, 'status' => 'Booked'],
//                 ['flatNumber' => 212, 'status' => 'Blocked'],
//                 ['flatNumber' => 213, 'status' => 'Booked'],
//                 ['flatNumber' => 214, 'status' => 'Booked'],
//                 // ['flatNumber' => 215, 'status' => 'Booked'],
//                 // ['flatNumber' => 216, 'status' => 'Blocked'],
//                 // ['flatNumber' => 217, 'status' => 'Booked'],
//                 // ['flatNumber' => 218, 'status' => 'Booked'],
//             ],
//         ],
//         [
//             'floorNumber' => 3,
//             'flats' => [
//                 ['flatNumber' => 301, 'status' => 'Available'],
//                 ['flatNumber' => 302, 'status' => 'Booked'],
//                 ['flatNumber' => 303, 'status' => 'Blocked'],
//                 ['flatNumber' => 304, 'status' => 'Booked'],
//                 ['flatNumber' => 305, 'status' => 'Booked'],
//             ],
//         ],
       
//     ],
// ],
         
//         ],
//     ],
// ];

// echo json_encode($response);
    
    
    
    
    
    
    
//     exit;







// }
// elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
//     header("HTTP/1.1 204 No Content");
//     header("Access-Control-Allow-Origin: *");
//     exit;
// } else {
//     header("HTTP/1.1 405 Method Not Allowed");
//     echo json_encode(apiResponse(405, "Method Not Allowed"));
//     exit;
// }







