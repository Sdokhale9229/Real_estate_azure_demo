import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import {
  TextField,
  Box,
  IconButton,
  InputAdornment,
  CircularProgress,
  Paper,
  Typography,
  Chip,
  Fade,
  Tooltip,
  Autocomplete,
  Stack,
  Divider,
} from "@mui/material";
import {
  Search as SearchIcon,
  Clear as ClearIcon,
  History as HistoryIcon,
  TrendingUp as TrendingUpIcon,
  Phone as PhoneIcon,
  Person as PersonIcon,
  FilterList as FilterIcon,
} from "@mui/icons-material";
import { useSearchContext } from "./preSales_Context/SearchQueryContext";
import API from "../../../call_api/BaseURL";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext";
import Cookies from "js-cookie";
import { usePaginationContext } from "./preSales_Context/PaginationContext";

const SmartSearchComponent = ({ leads, onSearchResults }) => {
  // States
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("leadSearchHistory") || "[]");
    } catch {
      return [];
    }
  });

  // Refs
  const searchInputRef = useRef(null);
  const debounceTimeoutRef = useRef(null);
  const suggestionBoxRef = useRef(null);

  // Context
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
    currentPage,
    searchQuery,
    setSearchQuery,
  } = useFinalDataContext();

  // Smart suggestions based on existing leads
  const smartSuggestions = useMemo(() => {
    if (!leads || !searchQuery || searchQuery.length < 2) return [];

    const query = searchQuery.toLowerCase();
    const suggestions = new Set();

    leads.forEach((lead) => {
      // Name suggestions
      if (lead.name && lead.name.toLowerCase().includes(query)) {
        suggestions.add({
          type: "name",
          value: lead.name,
          icon: <PersonIcon sx={{ fontSize: 16 }} />,
          label: lead.name,
          category: "Names",
        });
      }

      // Phone suggestions
      if (lead.phone && lead.phone.includes(query.replace(/\D/g, ""))) {
        suggestions.add({
          type: "phone",
          value: lead.phone,
          icon: <PhoneIcon sx={{ fontSize: 16 }} />,
          label: lead.phone,
          category: "Phone Numbers",
        });
      }

      // Email suggestions
      if (lead.email && lead.email.toLowerCase().includes(query)) {
        suggestions.add({
          type: "email",
          value: lead.email,
          icon: <PersonIcon sx={{ fontSize: 16 }} />,
          label: lead.email,
          category: "Emails",
        });
      }
    });

    return Array.from(suggestions).slice(0, 8);
  }, [leads, searchQuery]);

  // Recent searches with smart categorization
  const categorizedRecentSearches = useMemo(() => {
    return searchHistory.slice(0, 5).map((search) => ({
      type: "recent",
      value: search,
      icon: <HistoryIcon sx={{ fontSize: 16 }} />,
      label: search,
      category: "Recent Searches",
    }));
  }, [searchHistory]);

  // Debounced search function
  const debouncedSearch = useCallback((query) => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(() => {
      if (query.length >= 2) {
        handleSearch(query);
      } else if (query.length === 0) {
        handleClearSearch();
      }
    }, 300);
  }, []);

  // Enhanced search function
  const handleSearch = async (query = searchQuery) => {
    if (!query.trim()) return;

    setLoading(true);

    try {
      // Save to search history
      const newHistory = [
        query,
        ...searchHistory.filter((h) => h !== query),
      ].slice(0, 10);
      localStorage.setItem("leadSearchHistory", JSON.stringify(newHistory));

      const postData = {
        emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
        page_number: 1,
        searchQuery: query,
      };

      if (leadsFilterData) {
        postData.filters = {
          ...leadsFilterData,
          ...(leadsFilterData.source && {
            source: Object.values(leadsFilterData.source),
          }),
        };
      }

      if (itemText) {
        postData.filters = { ...(postData.filters || {}), status: itemText };
      }

      const response = await fetch(API.fetchPagination, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Search failed");
      }

      setDataCount(data.data.DataCount);
      setPageCount(data.data.PageCount);
      setCurrentPage(data.data.CurrentPage);
      onSearchResults(data.data.LeadsData);
    } catch (error) {
      console.error("Search error:", error);
      // You could add a toast notification here
    } finally {
      setLoading(false);
      setShowSuggestions(false);
    }
  };

  // Handle input change with debouncing
  const handleInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length >= 1) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }

    debouncedSearch(query);
  };

  // Clear search
  const handleClearSearch = async () => {
    setSearchQuery("");
    setShowSuggestions(false);

    // Reset to show all leads
    try {
      const postData = {
        emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
        page_number: 1,
      };

      if (leadsFilterData) {
        postData.filters = {
          ...leadsFilterData,
          ...(leadsFilterData.source && {
            source: Object.values(leadsFilterData.source),
          }),
        };
      }

      if (itemText) {
        postData.filters = { ...(postData.filters || {}), status: itemText };
      }

      const response = await fetch(API.fetchPagination, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      const data = await response.json();
      if (response.ok) {
        setDataCount(data.data.DataCount);
        setPageCount(data.data.PageCount);
        setCurrentPage(data.data.CurrentPage);
        onSearchResults(data.data.LeadsData);
      }
    } catch (error) {
      console.error("Clear search error:", error);
    }
  };

  // Handle suggestion selection
  const handleSuggestionSelect = (suggestion) => {
    setSearchQuery(suggestion.value);
    setShowSuggestions(false);
    handleSearch(suggestion.value);
  };

  // Handle keyboard shortcuts
  const handleKeyDown = (event) => {
    switch (event.key) {
      case "Enter":
        event.preventDefault();
        handleSearch();
        setShowSuggestions(false);
        break;
      case "Escape":
        setShowSuggestions(false);
        searchInputRef.current?.blur();
        break;
    }
  };

  // Handle focus
  const handleFocus = () => {
    setFocused(true);
    if (searchQuery.length >= 1 || categorizedRecentSearches.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleBlur = () => {
    setFocused(false);
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => setShowSuggestions(false), 200);
  };

  // Focus search with shortcut
  const focusSearch = useCallback(() => {
    searchInputRef.current?.focus();
    setShowSuggestions(true);
    // Add a subtle animation to indicate the shortcut worked
    if (searchInputRef.current) {
      searchInputRef.current.style.transform = "scale(1.02)";
      setTimeout(() => {
        if (searchInputRef.current) {
          searchInputRef.current.style.transform = "scale(1)";
        }
      }, 150);
    }
  }, []);

  // Keyboard shortcut effect
  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      // Check for Ctrl+K or Ctrl+/ (both common search shortcuts)
      const isSearchShortcut =
        (event.ctrlKey || event.metaKey) &&
        (event.key === "k" || event.key === "K" || event.key === "/");

      if (isSearchShortcut) {
        // Prevent if user is typing in another input
        const activeElement = document.activeElement;
        const isInputActive =
          activeElement &&
          (activeElement.tagName === "INPUT" ||
            activeElement.tagName === "TEXTAREA" ||
            activeElement.contentEditable === "true");

        if (!isInputActive) {
          event.preventDefault();
          event.stopPropagation();
          focusSearch();
        }
      }
    };

    document.addEventListener("keydown", handleGlobalKeyDown, true);
    return () =>
      document.removeEventListener("keydown", handleGlobalKeyDown, true);
  }, [focusSearch]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  return (
    <Box sx={{ position: "relative", width: "100%", maxWidth: 400 }}>
      <TextField
        ref={searchInputRef}
        placeholder="Search leads... (Ctrl+K)"
        variant="outlined"
        value={searchQuery}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        size="small"
        fullWidth
        sx={{
          "& .MuiOutlinedInput-root": {
            background: "rgba(255, 255, 255, 0.9)",
            borderRadius: "10px",
            border: "1px solid rgba(110, 118, 229, 0.1)",
            height: "40px",
            fontSize: "13px",
            fontWeight: 500,
            transition: "all 0.2s ease, transform 0.15s ease",

            "&:hover": {
              border: "1px solid rgba(110, 118, 229, 0.2)",
              boxShadow: "0 2px 8px rgba(110, 118, 229, 0.1)",
            },

            "&.Mui-focused": {
              border: "1px solid #6E76E5",
              boxShadow: "0 2px 12px rgba(110, 118, 229, 0.2)",
            },
          },

          "& .MuiInputBase-input": {
            fontSize: "13px",
            fontWeight: 500,
            "&::placeholder": {
              color: "#9CA3AF",
              opacity: 1,
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon
                sx={{
                  fontSize: 18,
                  color: loading ? "#6E76E5" : "#9CA3AF",
                  animation: loading ? "pulse 1.5s infinite" : "none",
                  "@keyframes pulse": {
                    "0%": { opacity: 1 },
                    "50%": { opacity: 0.5 },
                    "100%": { opacity: 1 },
                  },
                }}
              />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <Stack direction="row" spacing={0.5} alignItems="center">
                {loading && (
                  <CircularProgress size={16} sx={{ color: "#6E76E5" }} />
                )}
                {searchQuery && (
                  <Tooltip title="Clear search (Esc)">
                    <IconButton
                      size="small"
                      onClick={handleClearSearch}
                      sx={{
                        width: 20,
                        height: 20,
                        color: "#9CA3AF",
                        "&:hover": {
                          color: "#EF4444",
                          background: "rgba(239, 68, 68, 0.1)",
                        },
                      }}
                    >
                      <ClearIcon sx={{ fontSize: 14 }} />
                    </IconButton>
                  </Tooltip>
                )}
                {/* Keyboard shortcut indicator - Shows Ctrl+K (more universal than Ctrl+/) */}
                <Box
                  sx={{
                    px: 0.8,
                    py: 0.2,
                    background: "rgba(156, 163, 175, 0.1)",
                    borderRadius: "4px",
                    border: "1px solid rgba(156, 163, 175, 0.2)",
                    display: { xs: "none", sm: "block" },
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "9px",
                      fontWeight: 600,
                      color: "#6B7280",
                      lineHeight: 1,
                    }}
                  >
                    Ctrl+K
                  </Typography>
                </Box>
              </Stack>
            </InputAdornment>
          ),
        }}
      />

      {/* Smart Suggestions Dropdown */}
      <Fade
        in={
          showSuggestions &&
          (smartSuggestions.length > 0 || categorizedRecentSearches.length > 0)
        }
      >
        <Paper
          ref={suggestionBoxRef}
          sx={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            right: 0,
            zIndex: 1300,
            maxHeight: 300,
            overflowY: "auto",
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(110, 118, 229, 0.1)",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
            py: 1,
          }}
        >
          {/* Recent Searches */}
          {searchQuery.length === 0 && categorizedRecentSearches.length > 0 && (
            <Box>
              <Typography
                sx={{
                  px: 2,
                  py: 1,
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#6B7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Recent Searches
              </Typography>
              {categorizedRecentSearches.map((item, index) => (
                <Box
                  key={`recent-${index}`}
                  onClick={() => handleSuggestionSelect(item)}
                  sx={{
                    px: 2,
                    py: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      background: "rgba(110, 118, 229, 0.08)",
                      transform: "translateX(4px)",
                    },
                  }}
                >
                  <Box sx={{ color: "#9CA3AF" }}>{item.icon}</Box>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#374151",
                      flex: 1,
                    }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "10px",
                      fontWeight: 500,
                      color: "#9CA3AF",
                      opacity: 0.7,
                    }}
                  >
                    Recent
                  </Typography>
                </Box>
              ))}
            </Box>
          )}

          {/* Smart Suggestions */}
          {smartSuggestions.length > 0 && (
            <Box>
              {searchQuery.length === 0 &&
                categorizedRecentSearches.length > 0 && (
                  <Divider sx={{ my: 1 }} />
                )}

              <Typography
                sx={{
                  px: 2,
                  py: 1,
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#6B7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Suggestions
              </Typography>

              {smartSuggestions.map((suggestion, index) => (
                <Box
                  key={`suggestion-${index}`}
                  onClick={() => handleSuggestionSelect(suggestion)}
                  sx={{
                    px: 2,
                    py: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      background: "rgba(110, 118, 229, 0.08)",
                      transform: "translateX(4px)",
                    },
                  }}
                >
                  <Box sx={{ color: "#6E76E5" }}>{suggestion.icon}</Box>
                  <Box flex={1}>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#374151",
                      }}
                    >
                      {suggestion.label}
                    </Typography>
                  </Box>
                  <Chip
                    label={suggestion.type}
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: "9px",
                      fontWeight: 600,
                      background: "rgba(110, 118, 229, 0.1)",
                      color: "#6E76E5",
                      border: "none",
                    }}
                  />
                </Box>
              ))}
            </Box>
          )}

          {/* No results */}
          {searchQuery.length >= 2 && smartSuggestions.length === 0 && (
            <Box
              sx={{
                px: 2,
                py: 3,
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  color: "#9CA3AF",
                  fontWeight: 500,
                }}
              >
                No suggestions found for "{searchQuery}"
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  color: "#D1D5DB",
                  mt: 0.5,
                }}
              >
                Press Enter to search anyway
              </Typography>
            </Box>
          )}
        </Paper>
      </Fade>
    </Box>
  );
};

export default SmartSearchComponent;
