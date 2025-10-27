import { createContext, useContext, useEffect, useState } from "react";
import API from "../../../../call_api/BaseURL";
import { userInfo } from "../../../../common_component/CurrentUserDetails";

export const EventContext = createContext(); //creating context

export const useEventContext = () => {
  //hook or consumer
  return useContext(EventContext);
};

export const EventContextProvider = ({ children }) => {
  //provider
  const [eventsData, setEventsData] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);

  const fetchEventsData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        API.fetchCalenderEvents +
          "?" +
          `time_range=year&emp_id=${JSON.parse(userInfo).emp_id}`
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      // console.log("This is my new fresh data : ", data.data);

      const transformedEvents = data.data.map((event) => {
        const start = new Date(event.next_update_time.replace(" ", "T")); // Convert `next_update_time` to a Date object
        const end = new Date(start.getTime() + 30 * 60 * 1000); // Add 30 minutes (30 * 60 * 1000 ms)

        return {
          ...event,
          start,
          end,
        };
      });
      // console.log("This is my new fresh transformed : ", transformedEvents);
      // Update the state with the transformed events
      setEventsData([...transformedEvents]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventsData();
  }, []);

  return (
    <EventContext.Provider
      value={{ eventsData, setEventsData, fetchEventsData }}
    >
      {children}
    </EventContext.Provider>
  );
};
