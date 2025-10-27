import { createContext, useContext, useEffect, useState } from "react";
import API from "../../call_api/BaseURL";
export const EmployeeWiseContext = createContext(); //creating context

export const useEmployeeWiseContext = () => {
  //hook or consumer
  return useContext(EmployeeWiseContext);
};

export const EmployeeWiseContextProvider = ({ children }) => {
  //provider
  const [employeeWiseList, setEmployeeWiseList] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const [employeeWiseTableList, setEmployeeTableWiseList] = useState([]);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [noListText, setNoListText] = useState("");

  const fetchEmployeeList = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.employeeWiseReport);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my Employee Wise lead results", data);
      setEmployeeWiseList([...data.data.employeeList]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployeeList();
  }, []);

  const fetchEmployeeListData = async (employeeData) => {
    setLoading(true);
    try {
      const response = await fetch(API.employeeWiseReport, {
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
      setEmployeeTableWiseList([...data.data.data]);
      //   changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <EmployeeWiseContext.Provider
      value={{
        employeeWiseList,
        setEmployeeWiseList,
        fetchEmployeeList,
        loading,
        setLoading,
        fetchEmployeeListData,
        employeeWiseTableList,
        setEmployeeTableWiseList,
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
    </EmployeeWiseContext.Provider>
  );
};
