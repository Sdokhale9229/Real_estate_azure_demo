import React, { createContext, useState, useContext, useEffect } from "react";
import API from "../../../../call_api/BaseURL";
import { useParams } from "react-router-dom";
export const BookingDetailsContext = createContext();

export const useBookingDetailsContext = () => useContext(BookingDetailsContext);

export const BookingDetailsProvider = ({ children }) => {
    const [customerDetails, setCustomerDetails] = useState(null);
    const [flatDetails, setFlatDetails] = useState(null);
    const [data,setData] = useState([]);
    const params = useParams();
    const { customerId } = params;
    
    useEffect(() => {   
        const fetchCustomerDetails = async () => {
            try {
                const response = await fetch(API.getCustomerDetails, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ customer_id: customerId }),
                });

                const data = await response.json();

                if (response.ok) {
                    setData(data.data)
                    setCustomerDetails(data.data.customer_details);
                    setFlatDetails(data.data.flatDetails);
                } else {
                    throw new Error(data.message || "Something went wrong");
                }
            } catch (error) {
                console.error(error);
            }
        };

        fetchCustomerDetails();
    }, []);

    return (
        <BookingDetailsContext.Provider value={{ customerDetails, setCustomerDetails, flatDetails, setFlatDetails, data, setData}}>
            {children}
        </BookingDetailsContext.Provider>
    );
};