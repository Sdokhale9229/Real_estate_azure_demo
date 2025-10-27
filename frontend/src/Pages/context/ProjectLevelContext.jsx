import { createContext, useContext, useEffect, useState } from "react";
import API from "../../call_api/BaseURL";

export const ProjectLevelContext = createContext(); //creating context

export const useProjectLevelContext = () => {
  //hook or consumer
  return useContext(ProjectLevelContext);
};

export const ProjectLevelContextProvider = ({ children }) => {
  //provider
  const [projectList, setProjectList] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [projectTableList, setProjectTableList] = useState([]);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [noListText, setNoListText] = useState("");

  const fetchProjectList = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.projectLevel);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is the project level data", data.data.dropdownOptions);
      setProjectList(data.data.dropdownOptions);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectList();
  }, []);

  const fetchProjectTableList = async (projectLevelData) => {
    setLoading(true);
    try {
      const response = await fetch(API.projectLevel, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify({
          ...projectLevelData,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      console.log("This is my project level filter results", data.data.projectlevel);
      if (data.statusCode === 404) {
        setNoListText(data.message);
      }
      setProjectTableList(data.data.projectlevel);
      //   changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProjectLevelContext.Provider
      value={{
        projectList,
        setProjectList,
        fetchProjectList,
        loading,
        setLoading,
        projectTableList,
        setProjectTableList,
        fetchProjectTableList,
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
    </ProjectLevelContext.Provider>
  );
};
