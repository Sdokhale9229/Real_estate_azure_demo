import { useState } from "react";
import Cookies from "js-cookie";
import API from "../../../../call_api/BaseURL";
import { useFinalDataContext } from "../preSales_Context/FinalDataContext";
import useFetchPreSalesData from "./useFetchPreSalesCard";
import { useSearchContext } from "../preSales_Context/SearchQueryContext";

const useLeadPagination = () => {
  const [loading, setLoading] = useState(false);
  const {
    finalData,
    setFinalData,
    pageCount,
    setPageCount,
    dataCount,
    setDataCount,
    fetchPreSalesCardData,
    leadsFilterData,
    itemText,
    searchQuery,
    setSearchQuery,
  } = useFinalDataContext();

  const changePage = async (page_number) => {
    setLoading(true);
    let postData = {
      emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
      page_number: page_number,
    };
    if (searchQuery !== "") {
      postData.searchQuery = searchQuery;
    }

    if (leadsFilterData !== null) {
      postData.filters = {
        ...leadsFilterData,
        ...(leadsFilterData.source && {
          source: Object.values(leadsFilterData.source),
        }),
      };
    }

    if (itemText !== "") {
      postData.filters = { ...(postData.filters || {}), status: itemText };
    }
    try {
      const response = await fetch(API.fetchPagination, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify(postData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // console.log("Response data:", data.data.LeadsData);
      setFinalData(data.data.LeadsData);
      setPageCount(data.data.PageCount);
      setDataCount(data.data.DataCount);
      fetchPreSalesCardData();
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return { loading, changePage };
};

export default useLeadPagination;
