import React, { useEffect } from "react";
import { useFetchCustomerContext } from "./FetchCustomerContext";

const FetchCustomer = () => {
    const { fetchCustomer, setFetchCustomer } = useFetchCustomerContext();


    useEffect(() => {
        // Example: Initialize the context value
        setFetchCustomer("testing .........");
    }, []);

    return (
        <div>
        </div>
    );
};

export default FetchCustomer;
