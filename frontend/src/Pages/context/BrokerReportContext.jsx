import { createContext, useContext, useEffect, useState } from "react";
import API from "../../call_api/BaseURL";

export const BrokerReportContext = createContext(); //creating context

export const useBrokerReportContext = () => {
  //hook or consumer
  return useContext(BrokerReportContext);
};

export const BrokerReportContextProvider = ({ children }) => {
  //provider
  const [brokerList, setBrokerList] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const [brokerTableList, setBrokerTableList] = useState([]);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [noListText, setNoListText] = useState("");

  const fetchBrokerList = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.brokerReport);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my Employee Wise lead results", data);
      setBrokerList([...data.data.brokerList]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrokerList();
  }, []);

  const fetchBrokerListData = async (brokerData) => {
    setLoading(true);
    try {
      const response = await fetch(API.brokerReport, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify({
          filters: { ...brokerData },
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
      setBrokerTableList([...data.data]);
      //   changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <BrokerReportContext.Provider
      value={{
        brokerList,
        setBrokerList,
        fetchBrokerList,
        loading,
        setLoading,
        fetchBrokerListData,
        brokerTableList,
        setBrokerTableList,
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
    </BrokerReportContext.Provider>
  );
};
