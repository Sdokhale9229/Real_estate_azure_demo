import React, { useState } from "react";
import { TextField, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useSearchContext } from "../../context/SearchContext";

const SearchComponentInventory = ({ data, onSearchResults }) => {
  const { searchQuery, setSearchQuery } = useSearchContext();

  // Handle input change for search query
  const handleInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    filterData(query); // Filter leads when the input changes
  };

  const filterData = (query) => {
    const filteredResults = data.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
    // console.log('These are filtered results ',filteredResults);
    onSearchResults(filteredResults.length > 0 ? filteredResults : null); // Pass null if no results
  };

  return (
    <Box display="flex" alignItems="center" justifyContent="center" margin={2}>
      <TextField
        label="Search by Property Name"
        variant="outlined"
        value={searchQuery}
        onChange={handleInputChange}
        placeholder="Search.."
        size="small"
        sx={{ width: "400px" }}
      />
      <p>&nbsp; &nbsp;</p>
      <SearchIcon />
    </Box>
  );
};

export default SearchComponentInventory;
