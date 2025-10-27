import { createContext, useContext, useEffect, useState } from "react";
import API from "../../call_api/BaseURL";

const Bearer_Token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI1NDk0NDEiLCJpc3MiOiJodHRwczovL2Nsb3VkcGhvbmUudGF0YXRlbGVzZXJ2aWNlcy5jb20vdG9rZW4vZ2VuZXJhdGUiLCJpYXQiOjE3MzM5MDU2NzIsImV4cCI6MjAzMzkwNTY3MiwibmJmIjoxNzMzOTA1NjcyLCJqdGkiOiJySXhaYzRmT2EzSEg3Q2NFIn0.JS9Ug984mmhO4Lorg8XS-JU4_qfafbJDz4WOWlYAgG4"


export const CallingContext = createContext(); //creating context
console.log(Bearer_Token);
export const useCallingContext = () => {    //made custom hook of context
  //hook or consumer
  return useContext(CallingContext);
};

export const CallingContextProvider = ({ children }) => {
  //provider
  const [agentList, setAgentList] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [callingTableList, setCallingTableList] = useState([]);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [noListText, setNoListText] = useState("");
  const [agent, setAgent] = useState("");

  const fetchAgentList = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.agentList, {
        method: "GET", // or "POST" if needed
        headers: {
          "Content-Type": "application/json", // Specify JSON data
          Authorization: `Bearer ${Bearer_Token}`, // Replace `yourToken` with your actual token
        },
      });
  
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is the agent data", data.data);
      setAgentList(data.data);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    fetchAgentList();
  }, []);

  const fetchCallingTableList = async ({ agents, from_date, to_date }) => {
    setLoading(true);
    try {
      // Prepare the data to send in the request body
      const requestBody = {
        agents: agents,        // List of agents
        from_date: from_date,  // From date
        to_date: to_date,      // To date
      };
  
      // Make the POST request with the request body and Bearer token in headers
      const response = await fetch(API.callingReport, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",  // Ensure the request body is JSON
        },
        body: JSON.stringify(requestBody),  // Send the request body as a JSON string
      });
  
      // Parse the response data
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
  
      console.log("This is my calling filter results", data.results);
      if (data.statusCode === 404) {
        setNoListText(data.message);
      }
  
      setCallingTableList(data);  // Update state with the results
      // changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };
  
  

  return (
    <CallingContext.Provider
      value={{
        agentList,
    setAgentList,
        fetchAgentList,
        loading,
        setLoading,
        callingTableList,
        setCallingTableList,
        fetchCallingTableList,
        currentSelected,
        setCurrentSelected,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        noListText,
        setNoListText,
        agent,
        setAgent
      }}
    >
      {children}
    </CallingContext.Provider>
  );
};
