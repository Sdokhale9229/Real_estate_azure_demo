import { createContext, useContext, useEffect, useState } from "react";
import API from "../../call_api/BaseURL";

export const PropertyWiseReportContext = createContext(); //creating context

export const usePropertyWiseReportContext = () => {
  //hook or consumer
  return useContext(PropertyWiseReportContext);
};

export const PropertyWiseReportContextProvider = ({ children }) => {
  //provider
  const [propertyWiseList, setPropertyWiseList] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const [propertyWiseTableList, setPropertyWiseTableList] = useState([]);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [noListText, setNoListText] = useState("");

  const fetchPropertyList = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.propertyLeadStatusReport);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my Employee Wise lead results:", data);
      setPropertyWiseList([...data.data.propertyList]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPropertyList();
  }, []);

  const fetchEmployeeLeadTableData = async (propertyData) => {
    setLoading(true);
    try {
      const response = await fetch(API.propertyLeadStatusReport, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify({
          ...propertyData,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my Post lead results", data);
      if (data.statusCode === 404) {
        setNoListText(data.message);
      }
      setPropertyWiseTableList([...data.data.data]);
      //   changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PropertyWiseReportContext.Provider
      value={{
        propertyWiseList,
        setPropertyWiseList,
        fetchPropertyList,
        loading,
        setLoading,
        fetchEmployeeLeadTableData,
        propertyWiseTableList,
        setPropertyWiseTableList,
        currentSelected,
        setCurrentSelected,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        noListText,
        setNoListText,
      }}
    >
      {children}
    </PropertyWiseReportContext.Provider>
  );
};
