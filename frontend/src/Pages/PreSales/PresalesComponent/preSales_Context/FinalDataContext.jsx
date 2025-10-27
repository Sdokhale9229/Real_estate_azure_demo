import React, { createContext, useContext, useEffect, useState } from "react";
import API from "../../../../call_api/BaseURL";
import Cookies from "js-cookie";
import { userInfo } from "../../../../common_component/CurrentUserDetails";

export const FinalDataContext = createContext();
export const useFinalDataContext = () => useContext(FinalDataContext);

// Utility hook for sessionStorage state
const useSessionStorageState = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    try {
      const stored = sessionStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch (err) {
      console.error(`Error parsing sessionStorage "${key}":`, err);
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(`Error saving to sessionStorage "${key}":`, err);
    }
  }, [key, value]);

  return [value, setValue];
};

export const FinalDataContextProvider = ({ children }) => {
  const [finalData, setFinalData] = useSessionStorageState("finalData", []);
  const [pageCount, setPageCount] = useSessionStorageState("pageCount", 0);
  const [dataCount, setDataCount] = useSessionStorageState("dataCount", 0);
  const [currentPage, setCurrentPage] = useSessionStorageState(
    "currentPage",
    1
  );
  const [cardSalesData, setCardSalesData] = useSessionStorageState(
    "cardSalesData",
    {
      "Follow Up": [],
      Backlog: [],
      "Hot Lead": [],
      "New Lead": [],
      "Booked Lead": [],
      "Inactive Lead": [],
    }
  );
  const [itemText, setItemText] = useSessionStorageState("itemText", "");
  const [salesData, setSalesData] = useSessionStorageState("salesData", []);
  const [currentPageNumber, setCurrentPageNumber] = useSessionStorageState(
    "currentPageNumber",
    1
  );
  const [leadsFilterData, setLeadsFilterData] = useSessionStorageState(
    "leadsFilterData",
    null
  );
  const [searchQuery, setSearchQuery] = useSessionStorageState(
    "searchQuery",
    ""
  );
  const [selected, setSelected] = useSessionStorageState("selected", false);
  const [activeIndex, setActiveIndex] = useSessionStorageState(
    "activeIndex",
    null
  );
  const [selectedLeadId, setSelectedLeadId] = useSessionStorageState(
    "selectedLeadId",
    null
  );
  const [selectedStatus, setSelectedStatus] = useSessionStorageState(
    "selectedStatus",
    ""
  );

  const [loading, setLoading] = useState(false);
  const [leadStatusList, setLeadStatusList] = useState([]);

  const clearSessionStorage = () => sessionStorage.clear();

  const fetchLeadStatusData = async () => {
    try {
      console.log("Fetch leads started !!!");
      const response = await fetch(API.get_previous_leads_status);
      const data = await response.json();
      console.log("Fetch leads completed !!!");
      if (!response.ok) throw new Error(data.error || "Failed to fetch status");
      return data.data;
    } catch (err) {
      console.error("Fetch lead status failed:", err);
    }
  };

  const fetchPreSalesCardData = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        API.preSalesDataCardAPI + `?emp_id=${JSON.parse(userInfo).emp_id}`
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch card data");
      setSalesData([...data.data.salesData]);
      setCardSalesData({ ...data.data.cardSalesData });
    } catch (err) {
      console.error("PreSales card fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeadsData = async () => {
    const postData = {
      emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
      page_number: currentPage,
      ...(searchQuery && { searchQuery }),
      ...(leadsFilterData && {
        filters: {
          ...leadsFilterData,
          ...(leadsFilterData.source && {
            source: Object.values(leadsFilterData.source),
          }),
        },
      }),
      ...(itemText && {
        filters: { ...(leadsFilterData?.filters || {}), status: itemText },
      }),
    };

    try {
      const res = await fetch(API.fetchPagination, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Fetch failed");

      setFinalData(data.data.LeadsData);
      setPageCount(data.data.PageCount);
      setDataCount(data.data.DataCount);
    } catch (err) {
      console.error("Fetch leads error:", err);
    }
  };

  const changePage = async (page_number) => {
    setLoading(true);
    try {
      const postData = {
        emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
        page_number,
        ...(searchQuery && { searchQuery }),
        ...(leadsFilterData && {
          filters: {
            ...leadsFilterData,
            ...(leadsFilterData.source && {
              source: Object.values(leadsFilterData.source),
            }),
          },
        }),
        ...(itemText && {
          filters: { ...(leadsFilterData?.filters || {}), status: itemText },
        }),
      };

      const res = await fetch(API.preSalesLeadTableApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Fetch failed");
      setFinalData(data.data.LeadsData);
      setPageCount(data.data.PageCount);
      setDataCount(data.data.DataCount);
      setCurrentPage(page_number);
      fetchPreSalesCardData();
    } catch (err) {
      console.error("Page change fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const resetChangePage = changePage; // Alias if needed

  return (
    <FinalDataContext.Provider
      value={{
        finalData,
        setFinalData,
        pageCount,
        setPageCount,
        dataCount,
        setDataCount,
        currentPage,
        setCurrentPage,
        cardSalesData,
        setCardSalesData,
        itemText,
        setItemText,
        salesData,
        setSalesData,
        currentPageNumber,
        setCurrentPageNumber,
        leadsFilterData,
        setLeadsFilterData,
        searchQuery,
        setSearchQuery,
        selected,
        setSelected,
        activeIndex,
        setActiveIndex,
        selectedLeadId,
        setSelectedLeadId,
        selectedStatus,
        setSelectedStatus,
        loading,
        setLoading,
        clearSessionStorage,
        fetchLeadsData,
        fetchPreSalesCardData,
        changePage,
        resetChangePage,
        fetchLeadStatusData,
      }}
    >
      {children}
    </FinalDataContext.Provider>
  );
};
