import { createContext, useContext, useEffect, useState } from "react";
import API from "../../call_api/BaseURL";

export const EmployeeLeadCallContext = createContext(); //creating context

export const useEmployeeLeadCallContext = () => {
  //hook or consumer
  return useContext(EmployeeLeadCallContext);
};

export const EmployeeLeadCallContextProvider = ({ children }) => {
  //provider
  const [employeeCallList, setemployeeCallList] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const [employeeWiseCallList, setEmployeeTableLeadList] = useState([]);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [noListText, setNoListText] = useState("");

  const fetchEmployeeCall = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.employeeCallStatusReport);
      console.log("This is my Employee Wise lead results", response);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my Employee Wise call report results", data);
      setemployeeCallList([...data.data.dropdownOptions]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployeeCall();
  }, []);

  const fetchEmployeeCallData = async (employeeData) => {
    setLoading(true);
    try {
      const response = await fetch(API.employeeCallStatusReport, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify({
          ...employeeData,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("Ram Ram bhai:", data);
      if (data.statusCode === 404) {
        setNoListText(data.message);
      }
      setEmployeeTableLeadList([...data.data.callReport]);
      //   changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <EmployeeLeadCallContext.Provider
      value={{
        employeeCallList,
        setemployeeCallList,
        fetchEmployeeCall,
        loading,
        setLoading,
        fetchEmployeeCallData,
        employeeWiseCallList,
        setEmployeeTableLeadList,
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
    </EmployeeLeadCallContext.Provider>
  );
};
