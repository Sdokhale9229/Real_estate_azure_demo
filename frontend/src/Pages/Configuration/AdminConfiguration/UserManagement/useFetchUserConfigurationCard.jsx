import { useState, useEffect } from "react";
import { useModalContext } from "./ModalContext";

const useFetchUserConfigurationCard = (apiUrl) => {
    const {data, setTableData} = useModalContext();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTableData = async () => {
            try {
                const response = await fetch(apiUrl, {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }

                const result = await response.json();
                console.log("card response - ", result.data.employees);

                // Assuming `userData` is the field with card data
                if (result.status && result.data.employees) {
                    setTableData(result.data.employees);
                }
            } catch (error) {
                console.log("Error fetching card data:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchTableData();
    }, [apiUrl]);

    return { data, loading, error };
};

export default useFetchUserConfigurationCard;
