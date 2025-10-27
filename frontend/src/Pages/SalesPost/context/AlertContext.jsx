import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useRef,
} from "react";
import API from "../../../call_api/BaseURL";
import { userInfo } from "../../../common_component/CurrentUserDetails";

// Create the Alert Context
export const AlertContext = createContext();

// Custom hook to consume the Alert Context
export const useAlertContext = () => {
  return useContext(AlertContext);
};

// Alert Context Provider Component
export const AlertContextProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([]); // State to store notifications
  const pollingInterval = useRef(null); // Ref to store the interval ID

  // Function to fetch notifications from the API
  const fetchData = async () => {
    try {
      // Parse the user info to get emp_id
      const parsedUserInfo = JSON.parse(userInfo);
      const empId = parsedUserInfo?.emp_id;

      if (!empId) {
        console.warn("Employee ID not found. Skipping fetch.");
        return;
      }

      // Make the API call to fetch notifications
      const response = await fetch(
        `${API.fetchAllNotification}?emp_id=${empId}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Fetched Notifications:", result);

      // Update the alerts state with the fetched notifications
      setAlerts(result.data.notificationList);
    } catch (err) {
      console.error("Failed to fetch notifications:", err.message);
      // Optionally, you can set error state here to display to the user
    }
  };

  useEffect(() => {
    // Initial fetch when the component mounts
    fetchData();

    // Set up polling to fetch data every 30 seconds
    pollingInterval.current = setInterval(fetchData, 300000); // 30000ms = 30 seconds
    // Cleanup function to clear the interval when the component unmounts
    return () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
      }
    };
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <AlertContext.Provider value={{ alerts, setAlerts }}>
      {children}
    </AlertContext.Provider>
  );
};
