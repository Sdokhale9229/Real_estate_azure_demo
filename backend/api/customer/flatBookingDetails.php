<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
include '../db_no_redirect.php';
include '../components/utils.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Read JSON input
    $data = json_decode(file_get_contents('php://input'), true);

    $property_id = isset($data['property_id']) ? intval($data['property_id']) : 0;
    $wing_id = isset($data['wing_id']) ? intval($data['wing_id']) : 0;
    $flat_id = isset($data['flat_id']) ? intval($data['flat_id']) : 0;

    // Validate inputs
    if (!$property_id || !$wing_id || !$flat_id) {
        echo json_encode(apiResponse(400, 'Property ID, Wing ID, and Flat ID are required'));
        exit;
    }

    // Fetch Flat Details
    $query_flat = "SELECT * FROM flat WHERE id = {$flat_id} LIMIT 1";
    $flat_details = query_call_single_row($conn, $query_flat);

    if (!$flat_details) {
        echo json_encode(apiResponse(404, 'Flat not found'));
        exit;
    }

    // Fetch Customer Details
    $query_customer = "SELECT * FROM customer WHERE property_id = {$property_id} AND wing_id = {$wing_id} AND flat = {$flat_id}";
    $customer_details = query_call_all_rows($conn, $query_customer);

    // Fetch Flat Cost Details
    $query_flat_cost = "SELECT * FROM flat_cost WHERE property_id = {$property_id} AND wing_id = {$wing_id} AND flat_id = {$flat_id}";
    $flat_cost_details = query_call_all_rows($conn, $query_flat_cost);

    // Initialize variables for co-purchasers, brokers, and booking plans
    $all_co_purchaser_ids = [];
    $all_broker_ids = [];
    $customer_ids = [];

    // Check if there are any customers
    if (!empty($customer_details)) {
        foreach ($customer_details as $customer) {
            $customer_ids[] = intval($customer['id']); // Collect customer IDs

            // Collect co_purchaser IDs
            if (!empty($customer['co_purchasers'])) {
                $co_purchaser_ids = array_filter(array_map('intval', explode(',', $customer['co_purchasers'])));
                $all_co_purchaser_ids = array_merge($all_co_purchaser_ids, $co_purchaser_ids);
            }

            // Collect broker IDs
            if (!empty($customer['brokers'])) {
                $broker_ids = array_filter(array_map('intval', explode(',', $customer['brokers'])));
                $all_broker_ids = array_merge($all_broker_ids, $broker_ids);
            }
        }

        // Remove duplicate IDs
        $all_co_purchaser_ids = array_unique($all_co_purchaser_ids);
        $all_broker_ids = array_unique($all_broker_ids);
        $customer_ids = array_unique($customer_ids);

        // Fetch co_purchaser details in bulk including new columns implicitly via SELECT *
        $co_purchasers_details = [];
        if (!empty($all_co_purchaser_ids)) {
            $co_purchaser_ids_str = implode(',', $all_co_purchaser_ids);
            $query_co_purchasers = "SELECT * FROM co_purchasers WHERE id IN ({$co_purchaser_ids_str})";
            $co_purchasers_details_raw = query_call_all_rows($conn, $query_co_purchasers);
            
            // Index co_purchasers by their ID for easy access
            foreach ($co_purchasers_details_raw as $cp) {
                // Optionally cast tinyint columns to boolean for JSON clarity:
                $cp['is_kyc_done'] = boolval($cp['is_kyc_done']);
                $cp['is_shared_holder'] = boolval($cp['is_shared_holder']);
                $cp['shared_ownership'] = isset($cp['shared_ownership']) ? floatval($cp['shared_ownership']) : null;

                $co_purchasers_details[$cp['id']] = $cp;
            }
        }

        // Fetch broker details in bulk
        $brokers_details = [];
        if (!empty($all_broker_ids)) {
            $broker_ids_str = implode(',', $all_broker_ids);
            $query_brokers = "SELECT * FROM brokers WHERE id IN ({$broker_ids_str})";
            $brokers_details_raw = query_call_all_rows($conn, $query_brokers);
            
            // Index brokers by their ID for easy access
            foreach ($brokers_details_raw as $br) {
                $brokers_details[$br['id']] = $br;
            }
        }

        // Fetch booking plans in bulk
        $booking_plans_details = [];
        if (!empty($customer_ids)) {
            $customer_ids_str = implode(',', $customer_ids);
            $query_booking_plans = "SELECT * FROM customer_booking_payment_plans WHERE customer_id IN ({$customer_ids_str})";
            $booking_plans_raw = query_call_all_rows($conn, $query_booking_plans);

            // Organize booking plans by customer_id
            foreach ($booking_plans_raw as $bp) {
                $cust_id = intval($bp['customer_id']);
                if (!isset($booking_plans_details[$cust_id])) {
                    $booking_plans_details[$cust_id] = [];
                }
                $booking_plans_details[$cust_id][] = $bp;
            }
        }

        // Attach co_purchasers, brokers, booking plans to each customer
        foreach ($customer_details as &$customer) {
            $cust_id = intval($customer['id']);

            // Attach Co-Purchasers Details
            if (!empty($customer['co_purchasers'])) {
                $co_purchaser_ids = array_filter(array_map('intval', explode(',', $customer['co_purchasers'])));
                $customer['co_purchasers_details'] = [];
                foreach ($co_purchaser_ids as $cp_id) {
                    if (isset($co_purchasers_details[$cp_id])) {
                        $customer['co_purchasers_details'][] = $co_purchasers_details[$cp_id];
                    }
                }
            } else {
                $customer['co_purchasers_details'] = [];
            }

            // Attach Brokers Details
            if (!empty($customer['brokers'])) {
                $broker_ids = array_filter(array_map('intval', explode(',', $customer['brokers'])));
                $customer['brokers_details'] = [];
                foreach ($broker_ids as $br_id) {
                    if (isset($brokers_details[$br_id])) {
                        $customer['brokers_details'][] = $brokers_details[$br_id];
                    }
                }
            } else {
                $customer['brokers_details'] = [];
            }

            // Attach Booking Plans Details
            if (isset($booking_plans_details[$cust_id])) {
                $customer['booking_plans_details'] = $booking_plans_details[$cust_id];
            } else {
                $customer['booking_plans_details'] = [];
            }
        }
        unset($customer); // Break reference
    }

    // Prepare response
    $response = [
        "status" => 200,
        "message" => "Flat details retrieved successfully",
        "data" => [
            "flat_details" => $flat_details,
            "customer_details" => $customer_details,
            "flat_cost_details" => $flat_cost_details
        ]
    ];

    echo json_encode($response);
    mysqli_close($conn);
}

// Handle OPTIONS requests
elseif ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header("HTTP/1.1 204 No Content");
    exit;
} else {
    echo json_encode(apiResponse(405, "Only POST method is allowed"));
    exit;
}
?>
