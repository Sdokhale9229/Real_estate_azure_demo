import React, { useState } from "react";
import { TextField, Box, IconButton, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useSearchContext } from "./preSales_Context/SearchQueryContext";
import API from "../../../call_api/BaseURL";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext";
import Cookies from "js-cookie";
import { usePaginationContext } from "./preSales_Context/PaginationContext";

const SearchMobileComponent = ({ leads, onSearchResults }) => {
  const [loading, setLoading] = useState(false);

  const {
    finalData,
    setFinalData,
    pageCount,
    setPageCount,
    dataCount,
    setDataCount,
    setCurrentPage,
    setLeadsFilterData,
    leadsFilterData,
    itemText,
    searchQuery,
    setSearchQuery,
  } = useFinalDataContext();

  // Handle input change for search query
  const handleInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const postData = {
        emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
        page_number: 1,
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
      setDataCount(data.data.DataCount);
      setPageCount(data.data.PageCount);
      setCurrentPage(data.data.CurrentPage);
      onSearchResults(data.data.LeadsData);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSubmit(); // Call the handleSubmit function when Enter is pressed
    }
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center">
      <TextField
        label="Search by Lead Name, Phone Number"
        variant="outlined"
        value={searchQuery}
        onChange={handleInputChange}
        placeholder="Search.."
        size="small"
        onKeyDown={handleKeyDown}
        sx={{
          width: "170px",
          backgroundColor: "#f9f9f9",
          "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            "& fieldset": {
              borderColor: "gray",
            },
            "&:hover fieldset": {
              borderColor: "blue",
            },
            "&.Mui-focused fieldset": {
              borderColor: "green",
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
      {/* <p>&nbsp; &nbsp;</p> */}
      {/* <IconButton onClick={handleSubmit}>
        <SearchIcon />
      </IconButton> */}
    </Box>
  );
};

export default SearchMobileComponent;
