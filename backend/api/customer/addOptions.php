<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../db_no_redirect.php';
include '../components/utils.php';


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if ($data["stage"] === 0) {
        $query = "SELECT id, name FROM property";
        $result = query_call_all_rows($conn, $query);
        echo json_encode(apiResponse(200, "Property options retrieved successfully", array_map(function($row) {
            return ["id" => $row['id'], "name" => $row['name']];
        }, $result)));
        exit;
    }

    if ($data["stage"] === 1) {
        $query = "SELECT id, name FROM wing WHERE property_id = ?";
        $stmt = $conn->prepare($query);
        $stmt->bind_param("i", $data["property_id"]);
        $stmt->execute();
        $result = $stmt->get_result();
        echo json_encode(apiResponse(200, "Wing options retrieved successfully", array_map(function($row) {
            return ["id" => $row['id'], "name" => $row['name']];
        }, $result->fetch_all(MYSQLI_ASSOC))));
        exit;
    }

    if ($data["stage"] === 2) {
        $query = "SELECT id, flat_no as name FROM flat WHERE wing_id = ?";
        $stmt = $conn->prepare($query);
        $stmt->bind_param("i", $data["wing_id"]);
        $stmt->execute();
        $result = $stmt->get_result();
        echo json_encode(apiResponse(200, "Flat options retrieved successfully", array_map(function($row) {
            return ["id" => $row['id'], "name" => $row['name']];
        }, $result->fetch_all(MYSQLI_ASSOC))));
        exit;
    }


}

else if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    header("Access-Control-Allow-Origin: *");
    exit;
} else {
    header("HTTP/1.1 405 Method Not Allowed");
    echo json_encode(apiResponse(405, "Method Not Allowed"));
    exit;
}
