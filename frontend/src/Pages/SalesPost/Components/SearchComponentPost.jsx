import React, { useState, useEffect } from "react";
import {
  TextField,
  Box,
  InputAdornment,
  Typography,
  CircularProgress,
  Paper,
  Fade,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useSearchContext } from "../context/SearchQueryContext";

const SearchComponentPost = ({ data, onSearchResults }) => {
  const { searchQuery, setSearchQuery } = useSearchContext();
  const [isSearching, setIsSearching] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);
  const [isFocused, setIsFocused] = useState(false);

  // Handle input change for search query
  const handleInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setIsSearching(true);
  };

  // Clear search query
  const handleClearSearch = () => {
    setSearchQuery("");
    onSearchResults(data);
  };

  // Debounce search to improve performance
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Filter data when debounced query changes
  useEffect(() => {
    filterData(debouncedQuery);
    setIsSearching(false);
  }, [debouncedQuery, data]);

  const filterData = (query) => {
    if (!query || query.trim() === "") {
      onSearchResults(data);
      return;
    }

    const queryLower = query.toLowerCase().trim();

    const filteredResults = data.filter(
      (item) =>
        (item.clientName &&
          item.clientName.toLowerCase().includes(queryLower)) ||
        (item.regId && item.regId.toString().includes(queryLower))
    );

    onSearchResults(filteredResults.length > 0 ? filteredResults : []);
  };

  const getResultCount = () => {
    if (!debouncedQuery) return 0;
    return data.filter(
      (item) =>
        (item.clientName &&
          item.clientName
            .toLowerCase()
            .includes(debouncedQuery.toLowerCase())) ||
        (item.regId && item.regId.toString().includes(debouncedQuery))
    ).length;
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      width="34%"
      maxWidth="500px"
      mx="auto"
      my={1}
    >
      <Paper
        elevation={isFocused ? 6 : 2}
        sx={{
          width: "100%",
          borderRadius: 8,
          overflow: "hidden",
          transition: "all 0.2s ease",
          transform: isFocused ? "scale(1.01)" : "scale(1)",
          border: isFocused ? "2px solid #2196f3" : "1px solid #e0e0e0",
          boxShadow: isFocused
            ? "0 4px 12px rgba(33, 150, 243, 0.15)"
            : "0 2px 6px rgba(0,0,0,0.08)",
        }}
      >
        <TextField
          variant="outlined"
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search ID or Client Name..."
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon
                  sx={{
                    color: isFocused ? "#2196f3" : "#9e9e9e",
                    fontSize: 22,
                    transition: "all 0.2s ease",
                  }}
                />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                {isSearching ? (
                  <CircularProgress size={18} thickness={5} color="primary" />
                ) : searchQuery ? (
                  <ClearIcon
                    sx={{
                      cursor: "pointer",
                      color: "#9e9e9e",
                      fontSize: 18,
                      "&:hover": { color: "#f44336" },
                    }}
                    onClick={handleClearSearch}
                  />
                ) : null}
              </InputAdornment>
            ),
            sx: {
              py: 1,
              px: 1.5,
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              fontSize: "0.95rem",
            },
          }}
          size="small"
        />
      </Paper>

      {debouncedQuery && (
        <Fade in={!!debouncedQuery}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              mt: 1,
              px: 1,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontWeight: 500,
                fontSize: "0.75rem",
              }}
            >
              Results for "
              {debouncedQuery.length > 15
                ? debouncedQuery.substring(0, 15) + "..."
                : debouncedQuery}
              "
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: "primary.main",
                color: "white",
                borderRadius: 8,
                px: 1.5,
                py: 0.5,
                minWidth: "40px",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: "bold",
                boxShadow: "0 2px 5px rgba(33, 150, 243, 0.3)",
              }}
            >
              {getResultCount()}
            </Box>
          </Box>
        </Fade>
      )}
    </Box>
  );
};

export default SearchComponentPost;
