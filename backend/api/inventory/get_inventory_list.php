<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
include '../db_no_redirect.php';
include '../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // send dropdown options for viewing 
    // city
    $cityResult = query_call_all_rows($conn, "select DISTINCT(city) from property limit 500");
    $cityOptions = array_map(function ($row) {
        return $row['city'];
    }, $cityResult);

    // property type
    $propertyTypeResult = query_call_all_rows($conn, "select property_type as type from property_type");
    $propertyTypeOptions = array_map(function ($row) {
        return $row['type'];
    }, $propertyTypeResult);

    // builder
    $builderResult = query_call_all_rows($conn, "select DISTINCT(name) from property limit 500");
    $builderOptions = array_map(function ($row) {
        return $row['name'];
    }, $builderResult);

    // amenities
    $amenitiesResult = query_call_all_rows($conn, "select DISTINCT(amenities) from property_amenities limit 500");
    $amenitiesOptions = array_map(function ($row) {
        return $row['amenities'];
    }, $amenitiesResult);

    // configuration
    $configurationResult = query_call_all_rows($conn, "select DISTINCT(configuration) from flat limit 500");
    $configurationOptions = array_map(function ($row) {
        return $row['configuration'];
    }, $configurationResult);
    // price range
    $minPrice = query_call_single_row($conn, "select MIN(amount) from flat")['MIN(amount)'] ?? 0;
    $maxPrice = query_call_single_row($conn, "select MAX(amount) from flat")['MAX(amount)'] ?? 100000000000;
    $priceRangeOptions = array('min' => $minPrice, 'max' => $maxPrice);


    $output = [
        'cityOptions' => $cityOptions,
        'propertyTypeOptions' => $propertyTypeOptions,
        'builderOptions' => $builderOptions,
        'amenitiesOptions' => $amenitiesOptions,
        'configurationOptions' => $configurationOptions,
        'priceRangeOptions' => $priceRangeOptions
    ];

    echo json_encode(apiResponse(200, 'Data fetched successfully', $output));
    exit;
    // property type
    // builder
    // amenities
    // configuration
    // price - min max
    // sqft - min max

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Decode JSON input
    $data = json_decode(file_get_contents('php://input'), true);


    // filters object
    $filters = $data['filters'] ?? [];


    // Fetch pagination parameters from the request body
    $page_size = $data['page_size'] ?? 20;
    $page_number = $data['page_number'] ?? 1;
    // Calculate the offset for pagination
    $offset = ($page_number - 1) * $page_size;


    // ---------------- base query ---------------------------------
    $query = "SELECT property.id,
                    null as cover,
                    property.name AS title,
                    property.city AS location,
                    type as propertytype,
                    category,
                    property.name as builder,
                    amenities as accessibilityFeatures,
                    (
                        SELECT GROUP_CONCAT(DISTINCT flat.configuration SEPARATOR ', ')
                        FROM flat
                        WHERE flat.property_id = property.id
                    ) as configuration,
                    (
                        SELECT GROUP_CONCAT(DISTINCT flat.amount SEPARATOR ', ')
                        FROM flat
                        WHERE flat.property_id = property.id
                    ) as price,
                    (
                        SELECT GROUP_CONCAT(DISTINCT ROUND(flat.sales_area, 0)SEPARATOR ', ')
                        FROM flat
                        WHERE flat.property_id = property.id
                    ) as sqft,
                    description,
                    CASE 
                        WHEN NOT EXISTS (
                        SELECT 1
                        FROM flat
                        WHERE flat.property_id = property.id
                        ) THEN 'Available'
                        WHEN NOT EXISTS (
                        SELECT 1
                        FROM flat
                        WHERE flat.property_id = property.id AND flat.status = 'Available'
                        ) THEN 'Sold'
                        ELSE 'Available'
                    END as status,
                    areamin,
                    areamax,
                    costmin,
                    costmax,
                    city
                FROM property
                LEFT JOIN flat ON property.id = flat.property_id";

    // ---------------- filters ------------------------------------
    $filters_to_be_applied = [];

    // city filter
    $city = $filters['city'] ?? null;
    if (array_key_exists('city', $filters) && $filters['city'] != null) {
        array_push($filters_to_be_applied, "city = '$city'");
    }

    // property type filter
    $property_type = $filters['propertyType'] ?? null;
    if (array_key_exists('propertyType', $filters) && $filters['propertyType'] != null) {
        array_push($filters_to_be_applied, "type = '$property_type'");
    }

    // category filter
    $category = $filters['category'] ?? null;
    if (array_key_exists('category', $filters) && $filters['category'] != null) {
        array_push($filters_to_be_applied, "category = '$category'");
    }
    // builder filter
    $builder = $filters['builder'] ?? null;
    if (array_key_exists('builder', $filters) && $filters['builder'] != null) {
        array_push($filters_to_be_applied, "name = '$builder'");
    }

    // area filter
    $area_filter = $filters['area'] ?? null;
    if (array_key_exists('area', $filters) && $filters['area'] != null) {
        array_push($filters_to_be_applied, "sales_area >=" . $area_filter['left'] . " AND sales_area <= " . $area_filter['right']);
    }

    // price filter
    $price_filter = $filters['price'] ?? null;
    if (array_key_exists('price', $filters) && $filters['price'] != null) {
        array_push($filters_to_be_applied, "amount >=" . $price_filter['left'] . " AND amount <= " . $price_filter['right']);
    }

    // amenities filter
    $amenities = $filters['amenities'] ?? null;
    if (array_key_exists('amenities', $filters) && $filters['amenities'] != null) {
        $amenities_array = is_array($amenities) ? $amenities : [$amenities];
        if (count($amenities_array) > 1) {
            $amenities_filter = [];
            foreach ($amenities_array as $amenity) {
                $amenities_filter[] = "amenities LIKE '%$amenity%'";
            }
            array_push($filters_to_be_applied, "(" . implode(" OR ", $amenities_filter) . ")");
        } else {
            array_push($filters_to_be_applied, "amenities LIKE '%" . $amenities_array[0] . "%'");
        }
    }

    // config filter
    $config = $filters['config'] ?? null;
    if (array_key_exists('config', $filters) && $filters['config'] != null) {
        $config_array = is_array($config) ? $config : [$config];
        $escaped_config_array = array_map(function ($item) {
            return "'" . addslashes($item) . "'";
        }, $config_array);
        array_push($filters_to_be_applied, "configuration IN (" . implode(", ", $escaped_config_array) . ")");
    }

    // apply filters
    if (count($filters_to_be_applied) > 0) {
        if (count($filters_to_be_applied) == 1) {
            $query .= " WHERE " . $filters_to_be_applied[0];
        } else {
            $query .= " WHERE " . implode(" AND ", $filters_to_be_applied);
        }
    }






    // -------------------------- pagination --------------------------------
    $pagination_filter = "
    GROUP BY property.id
    ORDER BY property.entry_time DESC
    LIMIT $offset, $page_size";

    $query .= $pagination_filter;


    // ------query call and converting to lists and inserting images-------------
    $property_list = query_call_all_rows($conn, $query);

    foreach ($property_list as $key => $property) {
        if($property['sqft'] == null){
            $property_list[$key]["sqft"] = [(float)$property['areamin'],(float)$property['areamax']];
        }
        else{
            $property_list[$key]["sqft"] = array_map(function($item){
                return (float)$item;
            }, explode(",", $property['sqft']));
        }
        $property_list[$key]["price"] = $property['price'] == null ? [(float)$property['costmin'],(float)$property['costmax']] : array_map(function($item){
            return (float)$item;
        }, explode(",", $property['price']));
        $property_list[$key]["accesibilityFeatures"] = explode(",", $property['accessibilityFeatures']);

        $base_path = "../.." . "/images/property/" . str_replace(' ', '_', $property['title']) . "_" . $property['id'];
        $file_url =  "https://www.uponlytech.com/uponly_one_realestate_uat_backend" . "/images/property/" . str_replace(' ', '_', $property['title']) . "_" . $property['id'];
        
        // echo $file_url;
        $extensions = ['jpg', 'jpeg', 'png']; // Add more extensions if needed
        $cover = null;

        foreach ($extensions as $ext) {
            $cover_path = $base_path . "/coverphoto." . $ext;
            $cover_url = $file_url . "/coverphoto." . $ext;
            // echo $cover_path;
            if (file_exists($cover_path)) {
                $cover = $cover_url;
                break;
            }
        }
        $property_list[$key]["cover"] = $cover;
    }




    // ------------------------- data count -----------------------------------
    $data_count_query = "SELECT COUNT(*) as count FROM (
                    SELECT property.id,
                        null as image,
                        property.name AS title,
                        property.city AS location,
                        null as propertytype,
                        property.name as builder,
                        amenities as accessibilityFeatures,
                        (
                        SELECT GROUP_CONCAT(DISTINCT flat.configuration SEPARATOR ', ')
                        FROM flat
                        WHERE flat.property_id = property.id
                        ) as configuration,
                        (
                        SELECT GROUP_CONCAT(DISTINCT flat.amount SEPARATOR ', ')
                        FROM flat
                        WHERE flat.property_id = property.id
                        ) as price,
                        (
                        SELECT GROUP_CONCAT(
                            DISTINCT CONCAT(ROUND(flat.sales_area, 0), 'sqft ') SEPARATOR ', '
                            )
                        FROM flat
                        WHERE flat.property_id = property.id
                        ) as sqft,
                        description,
                        CASE
                        WHEN EXISTS (
                            SELECT 1
                            FROM flat
                            WHERE flat.property_id = property.id
                            AND flat.status = 'Available'
                        ) THEN 'Available'
                        ELSE 'Sold'
                        END as status,
                        null as coordinates
                    FROM property
                        LEFT JOIN flat ON property.id = flat.property_id
                    GROUP BY property.id
                    ORDER BY property.entry_time DESC
                    ) t";

    $data_count = query_call_single_row($conn, $data_count_query)["count"];






    $output = [
        "propertyList" => $property_list,
        'appliedFilters' => $filters_to_be_applied,
        'PageCount' => ceil($data_count / $page_size),
        'PageNumber' => $page_number,
        'DataCount' => $data_count
    ];
    echo json_encode(apiResponse(200, 'Inventory list fetched successfully', $output));


    mysqli_close($conn);
} elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    header("HTTP/1.1 403 Forbidden");
    echo json_encode(apiResponse(403, "CORS Error"));
    exit;
}
