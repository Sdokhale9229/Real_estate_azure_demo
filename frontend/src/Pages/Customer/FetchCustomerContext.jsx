import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../../call_api/BaseURL";

const FetchCustomerContext = createContext();

export const FetchCustomerProvider = ({ children }) => {
  const [cardData, setCardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [invest, setInvest] = useState([]);
  const [investData, setInvestData] = useState(null);
  const [chartData, setChartData] = useState({
    labels: [], // x-axis labels (e.g., months, categories)
    datasets: [], // Array of datasets, initially empty
  });
  const [customerData, setCustomerData] = useState([]);
  const [propertyData, setPropertyData] = useState([]);
  const [customerSourcesData, setCustomerSourcesData] = useState(null);

  useEffect(() => {
    const fetchCustomerDetails = async () => {
      try {
        console.log("callingggg.....");
        const response = await fetch(API.getCustomer);
        console.log("response-", response);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        setLoading(false);
        const result = await response.json();
        // Array of images to map to rows
        const images = [
          `${API.assetPath}assets/images/image1.png`,
          `${API.assetPath}assets/images/image2.png`,
          `${API.assetPath}assets/images/image3.png`,
          `${API.assetPath}assets/images/image4.png`,
          `${API.assetPath}assets/images/image2.png`,
          `${API.assetPath}assets/images/image4.png`,
        ];

        setCardData(
          Object.values(result.data.cardData).map((cityData, index) => ({
            city: cityData.city,
            monthlyIncome: parseFloat(cityData.monthlyIncome),
            todayGrowth: cityData.todayGrowth,
            totalCustomers: cityData.totalCustomers,
            goal: cityData.goal,
            image: images[index % images.length], // Cycle through images
          }))
        );

        setInvest(
          result.data.customerMapData.map((card) => ({
            city: card.city,
            customer: card.customer,
            coordinates: card.coordinates,
          }))
        );

        setInvestData(result.data.customerRecentData.revenueDataAgg);

        const labels = Object.keys(result.data.customerRecentData.revenueData); // Months as labels
        const dataPoints = Object.values(
          result.data.customerRecentData.revenueData
        ).map(
          (value) => parseFloat(value) // Convert string values to numbers
        );

        setChartData({
          labels,
          datasets: [
            {
              label: "Revenue",
              data: dataPoints || [],
              fill: true,
              backgroundColor: "rgba(136, 132, 216, 0.2)",
              borderColor: "#8884d8",
              tension: 0.4,
              pointBackgroundColor: "#8884d8",
              pointBorderWidth: 2,
            },
          ],
        });

        setCustomerData(result.data.topCustomersData);
        setPropertyData(result.data.propertyData);
        setCustomerSourcesData(result.data.customerSourcesData);
      } catch (error) {
        console.error("Error fetching customer details:", error);
      }
    };

    fetchCustomerDetails(); // Call the fetch function inside useEffect
  }, []); // Dependency array ensures fetch is called only once when the component mounts

  return (
    <FetchCustomerContext.Provider
      value={{
        cardData,
        setCardData,
        loading,
        invest,
        setInvest,
        chartData,
        setChartData,
        customerData,
        setCustomerData,
        propertyData,
        setPropertyData,
        customerSourcesData,
        setCustomerSourcesData,
        investData,
        setInvestData,
      }}
    >
      {children}
    </FetchCustomerContext.Provider>
  );
};

export const useFetchCustomerContext = () => {
  return useContext(FetchCustomerContext);
};
