import { createContext, useContext, useEffect, useState } from "react";
import API from "../call_api/BaseURL";
import { userInfo } from "../common_component/CurrentUserDetails";

export const ConcernContext = createContext(); //creating context

export const useConcernContext = () => {
  //hook or consumer
  return useContext(ConcernContext);
};

export const ConcernContextProvider = ({ children }) => {
  //provider
  const [concernList, setConcernList] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const [concernPersonList, setConcernPersonList] = useState([]);
  const [currentSelectedConcernPerson, setCurrentSelectedConcernPerson] =
    useState(null);
  const [noListText, setNoListText] = useState("");

  const fetchConcernList = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        API.getConcernItems + `?from_employee_id=${JSON.parse(userInfo).emp_id}`
      );
      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        throw new Error(data.error || "Something went wrong");
      }
      if (data.statusCode === 404) {
        setNoListText(data.message);
      }
      setConcernList([...data.data.concerns]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConcernList();
  }, []);

  const fetchToList = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        API.addConcern + `?emp_id=${JSON.parse(userInfo).emp_id}`
      );
      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my Post lead results", data);
      setConcernPersonList([...data.data.ReportingOptions]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  const addConcern = async (concernData) => {
    setLoading(true);
    try {
      const response = await fetch(
        API.addConcern + `?emp_id=${JSON.parse(userInfo).emp_id}`,
        {
          method: "POST", // HTTP method
          headers: {
            "Content-Type": "application/json", // Specify the content type
          },
          body: JSON.stringify({
            ...concernData,
          }),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my Post lead results", data);

      fetchConcernList();
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ConcernContext.Provider
      value={{
        concernList,
        setConcernList,
        loading,
        setLoading,
        concernPersonList,
        setConcernPersonList,
        currentSelectedConcernPerson,
        setCurrentSelectedConcernPerson,
        noListText,
        setNoListText,
        fetchConcernList,
        fetchToList,
        addConcern,
      }}
    >
      {children}
    </ConcernContext.Provider>
  );
};
