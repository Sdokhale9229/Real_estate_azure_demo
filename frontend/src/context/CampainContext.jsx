import { createContext, useContext, useEffect, useState } from "react";
import API from "../call_api/BaseURL";
import { set } from "date-fns";

export const CampaignContext = createContext(); //creating context

export const useCampaignContext = () => {
  //hook or consumer
  return useContext(CampaignContext);
};

export const CampaignContextProvider = ({ children }) => {
  //provider
  const [campaignList, setCampaignList] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const [templateList, setTemplateList] = useState([]);
  const [currentSelectedCampaign, setCurrentSelectedCampaign] = useState(null);
  const [currentSelectedTemplate, setCurrentSelectedTemplate] = useState(null);
  const [noListText, setNoListText] = useState("");

  const fetchCampaignList = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.campaignReport);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // Restructuring logic
      const campaign = [];
      const template = {};

      const uniqueNames = new Set(); // To track unique campaign names

      data.data.campaignOptions.forEach((option) => {
        // Add to campaign if name is not already processed
        if (!uniqueNames.has(option.name)) {
          campaign.push({ id: option.id, name: option.name });
          uniqueNames.add(option.name);
        }

        // Add to template
        if (!template[option.name]) {
          template[option.name] = [];
        }
        template[option.name].push({ id: option.id, name: option.template });
      });
      setCampaignList([...campaign]);
      setTemplateList({ ...template });
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaignList();
  }, []);

  //   const fetchBrokerListData = async (brokerData) => {
  //     setLoading(true);
  //     try {
  //       const response = await fetch(API.brokerReport, {
  //         method: "POST", // HTTP method
  //         headers: {
  //           "Content-Type": "application/json", // Specify the content type
  //         },
  //         body: JSON.stringify({
  //           ...brokerData,
  //         }),
  //       });
  //       const data = await response.json();
  //       if (!response.ok) {
  //         throw new Error(data.error || "Something went wrong");
  //       }
  //       console.log("This is my Post lead results", data);
  //       if (data.statusCode === 404) {
  //         setNoListText(data.message);
  //       }
  //       setBrokerTableList([...data.data.data]);
  //       //   changePage(1);
  //     } catch (error) {
  //       console.error("There was a problem with the fetch operation:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  const fetchBulkImport = async (excelDataValue) => {
    setLoading(true);
    try {
      const updatedLeads = excelDataValue.map((lead) => ({
        ...lead,
        campaign_id: currentSelectedTemplate.id,
        campaign_name: currentSelectedCampaign.name,
        template: currentSelectedTemplate.name,
      }));
      console.log("Uplod lead data  : ", updatedLeads);
      const response = await fetch(API.campaignReport, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify([...updatedLeads]),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      if (data.data.errors.length > 0) {
        window.alert(data.data.errors[0].error);
      }
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <CampaignContext.Provider
      value={{
        campaignList,
        setCampaignList,
        loading,
        setLoading,
        templateList,
        setTemplateList,
        currentSelectedCampaign,
        setCurrentSelectedCampaign,
        currentSelectedTemplate,
        setCurrentSelectedTemplate,
        noListText,
        setNoListText,
        fetchBulkImport,
      }}
    >
      {children}
    </CampaignContext.Provider>
  );
};
