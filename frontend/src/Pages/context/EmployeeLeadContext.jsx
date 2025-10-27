import { createContext, useContext, useEffect, useState } from "react";
import API from "../../call_api/BaseURL";

export const EmployeeLeadContext = createContext(); //creating context

export const useEmployeeLeadContext = () => {
  //hook or consumer
  return useContext(EmployeeLeadContext);
};

export const EmployeeLeadContextProvider = ({ children }) => {
  //provider
  const [employeeLeadList, setEmployeeLeadList] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const [employeeWiseLeadList, setEmployeeTableLeadList] = useState([]);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [noListText, setNoListText] = useState("");

  const fetchEmployeeLead = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.employeeLeadStatusReport);
      console.log("This is my Employee Wise lead results", response);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my Employee Wise lead results", data);
      setEmployeeLeadList([...data.data.employeeList]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployeeLead();
  }, []);

  const fetchEmployeeLeadData = async (employeeData) => {
    setLoading(true);
    try {
      const response = await fetch(API.employeeLeadStatusReport, {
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
      console.log("This is my Post lead results", data);
      if (data.statusCode === 404) {
        setNoListText(data.message);
      }
      setEmployeeTableLeadList([...data.data]);
      //   changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <EmployeeLeadContext.Provider
      value={{
        employeeLeadList,
        setEmployeeLeadList,
        fetchEmployeeLead,
        loading,
        setLoading,
        fetchEmployeeLeadData,
        employeeWiseLeadList,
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
    </EmployeeLeadContext.Provider>
  );
};
