import { createContext, useContext, useEffect, useState } from "react";
import API from "../../call_api/BaseURL";

export const AnalyticsContext = createContext(); //creating context

export const useAnalyticsContext = () => {
  //hook or consumer
  return useContext(AnalyticsContext);
};

export const AnalyticsContextProvider = ({ children }) => {
  //provider
  const [salesData, setSalesData] = useState([]); // Store selected lead IDs
  const [cardSalesData, setCardSalesData] = useState({
    "No. Of Properties": [], // Daily data for No. of Properties
    "Properties Sold": [], // Daily data for Properties Sold
    "Properties On Rent": [], // Daily data for Properties On Rent
    "Total Revenue": [], // Daily data for Total Revenue
  });
  const [loading, setLoading] = useState(false);
  const [salesSummery, setSalesSummery] = useState([]);
  const [mapSalesData, setMapSalesData] = useState([]);
  const [salesStatistics, setSalesStatistics] = useState({
    labels: [],
    datasets: [],
  });
  const [rentStatistics, setRentStatistics] = useState({
    labels: [],
    datasets: [],
  });
  const [analyticsTransaction, setAnalyticsTransaction] = useState([]);

  const fetchAnalyticsData = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.fetchAnalyticsPageData);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      console.log("This is my analytics results", data);
      setSalesData([...data.data.PropertyOverwiewCards]);
      setCardSalesData({ ...data.data.PropertyWeeklydetails });
      setSalesSummery([...data.data.SaleSummary]);
      setMapSalesData([...data.data.salesData]);
      setRentStatistics({ ...data.data.rentDate });
      setSalesStatistics({ ...data.data.soldData });
      setAnalyticsTransaction([...data.data.transactions]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  return (
    <AnalyticsContext.Provider
      value={{
        salesData,
        setSalesData,
        cardSalesData,
        setCardSalesData,
        salesSummery,
        setSalesSummery,
        mapSalesData,
        setMapSalesData,
        salesStatistics,
        setSalesStatistics,
        rentStatistics,
        setRentStatistics,
        analyticsTransaction,
        setAnalyticsTransaction,
        loading
      }}
    >
      {children}
    </AnalyticsContext.Provider>
  );
};
