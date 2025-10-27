import React, { createContext, useContext, useState, useEffect } from "react";
import TodayIcon from "@mui/icons-material/Today";
import DateRangeIcon from "@mui/icons-material/DateRange";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CalendarViewMonthIcon from "@mui/icons-material/CalendarViewMonth";
const FetchAgentContext = createContext();
import API from "../../call_api/BaseURL";

export const FetchAgentProvider = ({ children }) => {
  const [isloading, setisloading] = useState();
  const [overviewcards, setOverviewCards] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [yearlyData, setYearlyData] = useState([]);
  const [revenue, setRevenue] = useState({
    totalRevenue: 0,
    gained: 0,
    sources: [],
  });
  const [multiAreaChart, setMultiAreaChart] = useState({
    labels: [],
    datasets: [],
  });
  const [goal, setGoal] = useState([]);
  const [agent, setAgent] = useState([]);
  const [rent, setRent] = useState([]);
  const [totalRent, setTotalRent] = useState(0);
  const [collected, setCollected] = useState(0);
  const [map, setMap] = useState([]);
  const [performance, setPerformance] = useState(null);

  useEffect(() => {
    const fetchAgentDetails = async () => {
      try {
        setisloading(true);
        const response = await fetch(API.getAgentOverview);
        const data = await response.json(); // Await the parsed JSON
        // console.log("see response-", data);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        // Map for icons
        const logoMap = {
          "Today's Sales": (
            <TodayIcon style={{ fontSize: 40, color: "#6E76E5" }} />
          ),
          "This Week Sales": (
            <DateRangeIcon style={{ fontSize: 40, color: "#6E76E5" }} />
          ),
          "This Month Sales": (
            <CalendarMonthIcon style={{ fontSize: 40, color: "#6E76E5" }} />
          ),
          "This Year Sales": (
            <CalendarViewMonthIcon style={{ fontSize: 40, color: "#6E76E5" }} />
          ),
        };
        const transformedCards = data.data.agentOverwiewCards.map((card) => ({
          ...card,
          logo: logoMap[card.text],
        }));

        setOverviewCards(transformedCards);

        const fetchedMonthlyData = {
          referral: data.data.monthlyData.referral,
          socialMedia: data.data.monthlyData.advertisement,
          websiteEnquiry: data.data.monthlyData.direct,
          direct: data.data.monthlyData.other,
          chartData: [
            data.data.monthlyData.referral,
            data.data.monthlyData.advertisement,
            data.data.monthlyData.direct,
            data.data.monthlyData.other,
          ],
        };

        const fetchedYearlyData = {
          referral: data.data.yearlyData.referral,
          socialMedia: data.data.yearlyData.advertisement,
          websiteEnquiry: data.data.yearlyData.direct,
          direct: data.data.yearlyData.other,
          chartData: [
            data.data.yearlyData.referral,
            data.data.yearlyData.advertisement,
            data.data.yearlyData.direct,
            data.data.yearlyData.other,
          ],
        };
        setPerformance(data.data.performanceData[0]);
        setMonthlyData(fetchedMonthlyData);
        setYearlyData(fetchedYearlyData);
        // console.log("what is this--",data.data.revenueData);
        const fetchedGeneratedData = {
          totalRevenue: data.data.revenueData.totalRevenue || 0,
          gained: data.data.revenueData.gained || 0,
          sources: data.data.revenueData.sources
            ? data.data.revenueData.sources.map((source) => ({
                name: source.name,
                amount: parseFloat(source.amount) || 0,
                color: source.color || "#000000",
                progress: parseFloat(source.progress) || 0,
              }))
            : [],
        };
        setRevenue(fetchedGeneratedData);

        setMultiAreaChart({
          labels: data.data.activeAgentsData.labels || [], // Default to empty array if no labels are available
          datasets: (data.data.activeAgentsData.datasets || []).map(
            (dataset) => ({
              label: dataset.label,
              data: dataset.data,
              fill: dataset.fill,
              backgroundColor: dataset.backgroundColor,
              borderColor: dataset.borderColor,
              pointBackgroundColor: dataset.pointBackgroundColor,
              tension: dataset.tension,
              pointRadius: dataset.pointRadius,
              pointBorderWidth: dataset.pointBorderWidth,
            })
          ),
        });

        setGoal(data.data.goalsData);

        const recentAgents = data.data.recentAgents.map((agent, index) => ({
          name: agent.name,
          email: agent.email,
          date: agent.date,
          imgSrc: agent.img,
        }));

        setAgent(recentAgents);
        setRent(data.data.rentCollectionData);
        const formattedData = Object.entries(data.data.sessionsByState).map(
          ([city, details]) => ({
            city,
            coordinates: details.coordinates,
            visitors: details.visitors,
          })
        );

        setMap(formattedData);
      } catch (error) {
        console.error("Error fetching customer details:", error);
      }
      finally {
        setisloading(false);
      }
    };

    fetchAgentDetails(); // Call the fetch function inside useEffect
  }, []); // Dependency array ensures fetch is called only once when the component mounts

  return (
    <FetchAgentContext.Provider
      value={{
        isloading,
        overviewcards,
        monthlyData,
        yearlyData,
        revenue,
        multiAreaChart,
        goal,
        agent,
        rent,
        totalRent,
        collected,
        map,
        performance,
        setPerformance,
      }}
    >
      {children}
    </FetchAgentContext.Provider>
  );
};

export const useFetchAgentContext = () => {
  return useContext(FetchAgentContext);
};
