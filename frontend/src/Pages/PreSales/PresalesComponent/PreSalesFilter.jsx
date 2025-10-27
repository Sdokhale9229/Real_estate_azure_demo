import React, {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from "react";
import Cookies from "js-cookie";
import {
  Grid,
  Button,
  Box,
  Typography,
  Stack,
  Card,
  ToggleButtonGroup,
  ToggleButton,
  useMediaQuery,
  IconButton,
  Drawer,
  Fade,
  Collapse,
  Chip,
  Badge,
  Divider,
  Tooltip,
  Paper,
  Slide,
  LinearProgress,
  SwipeableDrawer,
  Backdrop,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  CalendarToday as CalendarTodayIcon,
  Close as CloseIcon,
  ArrowCircleRight as ArrowCircleRightIcon,
  FilterList as FilterListIcon,
  Refresh as RefreshIcon,
  Save as SaveIcon,
  History as HistoryIcon,
  ExpandLess as ExpandLessIcon,
  ExpandMore as ExpandMoreIcon,
  Clear as ClearIcon,
  Check as CheckIcon,
  Tune as TuneIcon,
  DragHandle as DragHandleIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { format } from "date-fns";
import enUS from "date-fns/locale/en-US";
import API from "../../../call_api/BaseURL";
import Selector from "./Selector";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext";
import toast from "react-hot-toast";
import { useTheme } from "@emotion/react";
import { userInfo } from "../../../common_component/CurrentUserDetails";

const PreSalesFilter = ({
  properties,
  onFilterChange,
  showFilter,
  setShowFilter,
}) => {
  // States
  const [cityOptions, setCityOptions] = useState([]);
  const [assignedOptions, setAssignedOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [sourceOptions, setSourceOptions] = useState([]);
  const [assignedTo, setAssignedTo] = useState(null);
  const [city, setCity] = useState(null);
  const [status, setStatus] = useState(null);
  const [selectedSources, setSelectedSources] = useState([]);
  const [property, setProperty] = useState({});
  const [propertyMainOptions, setPropertyMainOptions] = useState([]);
  const [isCallRangeChanged, setIsCallRangeChanged] = useState(false);
  const [loading, setLoading] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    basic: true,
    date: false,
    source: false,
  });
  const [previewCount, setPreviewCount] = useState(0);
  const [savedFilters, setSavedFilters] = useState([]);
  const [filterChanged, setFilterChanged] = useState(false);

  const {
    setFinalData,
    setPageCount,
    setDataCount,
    setLeadsFilterData,
    resetChangePage,
    searchQuery,
    itemText,
    fetchLeadStatusData,
  } = useFinalDataContext();

  const [dateRange, setDateRange] = useState([
    {
      startDate: undefined,
      endDate: undefined,
      key: "selection",
    },
  ]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [isCalendarOpen2, setIsCalendarOpen2] = useState(false);

  const [callRange, setCallRange] = useState([
    {
      startDateCall: new Date(),
      endDateCall: new Date(),
      key: "selection2",
    },
  ]);

  // Load saved filters from localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("leadFilters") || "[]");
      setSavedFilters(saved);
    } catch (error) {
      console.warn("Failed to load saved filters:", error);
    }
  }, []);

  // Smart filter detection
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (assignedTo) count++;
    if (city) count++;
    if (status) count++;
    if (property?.name) count++;
    if (selectedSources.length > 0) count++;
    if (dateRange[0]?.startDate && dateRange[0]?.endDate) count++;
    if (
      isCallRangeChanged &&
      callRange[0]?.startDateCall &&
      callRange[0]?.endDateCall
    )
      count++;
    return count;
  }, [
    assignedTo,
    city,
    status,
    property,
    selectedSources,
    dateRange,
    callRange,
    isCallRangeChanged,
  ]);

  // Toggle section expansion
  const toggleSection = useCallback((section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }, []);

  // Handle source change
  const handleSourceChange = (event, newSources) => {
    setSelectedSources(newSources);
    setFilterChanged(true);
  };

  // Enhanced event handlers
  const handleAssignedToChange = useCallback((value) => {
    setAssignedTo(value);
    setFilterChanged(true);
  }, []);

  const handleCityChange = useCallback((value) => {
    setCity(value);
    setFilterChanged(true);
  }, []);

  const handleStatusChange = useCallback((value) => {
    setStatus(value);
    setFilterChanged(true);
  }, []);

  const handlePropertyChange = useCallback((value) => {
    setProperty(value);
    setFilterChanged(true);
  }, []);

  const handleCallRange = (ranges) => {
    const { selection2 } = ranges;
    setCallRange([
      {
        startDateCall: selection2.startDate,
        endDateCall: selection2.endDate,
        key: "selection2",
      },
    ]);
    setIsCallRangeChanged(true);
    setFilterChanged(true);
  };

  // Save current filter as preset
  const saveFilterPreset = useCallback(() => {
    const filterName = `Filter ${new Date().toLocaleDateString()}`;
    const newFilter = {
      id: Date.now(),
      name: filterName,
      filters: {
        assignedTo,
        city,
        status,
        property,
        selectedSources,
        dateRange,
        callRange: isCallRangeChanged ? callRange : null,
      },
    };

    const updated = [...savedFilters, newFilter];
    setSavedFilters(updated);
    localStorage.setItem("leadFilters", JSON.stringify(updated));
    toast.success("Filter preset saved!");
  }, [
    assignedTo,
    city,
    status,
    property,
    selectedSources,
    dateRange,
    callRange,
    isCallRangeChanged,
    savedFilters,
  ]);

  // Load filter preset
  const loadFilterPreset = useCallback((preset) => {
    const { filters } = preset;
    setAssignedTo(filters.assignedTo || null);
    setCity(filters.city || null);
    setStatus(filters.status || null);
    setProperty(filters.property || {});
    setSelectedSources(filters.selectedSources || []);
    setDateRange(
      filters.dateRange || [
        { startDate: undefined, endDate: undefined, key: "selection" },
      ]
    );

    if (filters.callRange) {
      setCallRange(filters.callRange);
      setIsCallRangeChanged(true);
    }

    setFilterChanged(true);
    toast.success(`Loaded "${preset.name}"`);
  }, []);

  // Smart reset with confirmation
  const handleResetFilter = useCallback(() => {
    setAssignedTo(null);
    setCity(null);
    setStatus(null);
    setSelectedSources([]);
    setProperty({});
    setDateRange([{ startDate: null, endDate: null, key: "selection" }]);
    setCallRange([
      { startDateCall: null, endDateCall: null, key: "selection2" },
    ]);
    setLeadsFilterData(null);
    setIsCallRangeChanged(false);
    setFilterChanged(false);
    resetChangePage(1);
    toast.success("Filters reset successfully!");
  }, [setLeadsFilterData, resetChangePage]);

  // Enhanced submit with loading state
  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const requestData = {
        emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
        filters: {
          ...(assignedTo?.id && { assignedTo: assignedTo.id }),
          ...(city?.name && { city: city.name }),
          ...(status?.name && { status: status.name }),
          ...(property?.name && { property: property.name }),
          ...(selectedSources.length && {
            source: selectedSources.reduce((acc, value, index) => {
              acc[(index + 1).toString()] = value;
              return acc;
            }, {}),
          }),
          ...(dateRange[0]?.startDate &&
            dateRange[0]?.endDate && {
              entryDate: {
                start: format(new Date(dateRange[0].startDate), "yyyy-MM-dd"),
                end: format(new Date(dateRange[0].endDate), "yyyy-MM-dd"),
              },
            }),
          ...(isCallRangeChanged &&
            callRange[0]?.startDateCall &&
            callRange[0]?.endDateCall && {
              nextCallDate: {
                start: format(
                  new Date(callRange[0].startDateCall),
                  "yyyy-MM-dd"
                ),
                end: format(new Date(callRange[0].endDateCall), "yyyy-MM-dd"),
              },
            }),
        },
      };

      if (searchQuery) {
        requestData.searchQuery = searchQuery;
      }

      if (itemText) {
        requestData.filters = {
          ...requestData.filters,
          status: itemText,
        };
      }

      const response = await fetch(API.getLead, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.error) {
        toast.error(`Error: ${result.error}`);
      } else {
        const leadData = result.data.LeadsData;
        setPageCount(result.data.PageCount);
        setDataCount(result.data.DataCount);
        setFinalData(leadData);
        setLeadsFilterData(result.data.Filters);
        setPreviewCount(result.data.DataCount);
        setFilterChanged(false);
        setShowFilter(false);
        toast.success(`Found ${result.data.DataCount} leads!`);
      }
    } catch (error) {
      console.error(error);
      toast.error(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const queryParams = new URLSearchParams({
          emp_id: JSON.parse(userInfo).emp_id,
        });
        const response = await fetch(
          `${API.getLead}?${queryParams.toString()}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        const data = result.data;

        const newAssignedToData =
          JSON.parse(userInfo).emp_id == 100030
            ? [
                { id: 100032, name: "Yusuf Sangotwala" },
                { id: 100033, name: "Mustafa Suratwala" },
                { id: 100034, name: "Manan Gandhi" },
                { id: 100035, name: "Mokshada Pednekar" },
                { id: 100030, name: "Yatin Mhatre" },
              ]
            : data.assignedTo;

        setAssignedOptions(newAssignedToData);
        setCityOptions(data.city);
        setStatusOptions(data.status);
        setSourceOptions(data.source);
        setPropertyMainOptions(data.propertyOptions);

        if (JSON.parse(userInfo).department !== "Admin") {
          const currentAssignedTo = data.assignedTo.find(
            (item) =>
              parseInt(item.id) === parseInt(JSON.parse(userInfo).emp_id)
          );
          setAssignedTo(currentAssignedTo || null);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to fetch filter options.");
      }
    };

    fetchData();
  }, [userInfo]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!showFilter) return;

      if (event.key === "Escape") {
        setShowFilter(false);
      } else if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        handleSubmit(event);
      } else if (event.key === "r" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        handleResetFilter();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [showFilter, handleSubmit, handleResetFilter, setShowFilter]);

  return (
    <>
      {/* Backdrop for better visibility */}
      <Backdrop
        open={showFilter}
        onClick={() => setShowFilter(false)}
        sx={{
          zIndex: (theme) => theme.zIndex.drawer - 1,
          backgroundColor: "rgba(0, 0, 0, 0.3)",
        }}
      />

      <SwipeableDrawer
        anchor="bottom"
        open={showFilter}
        onClose={() => setShowFilter(false)}
        onOpen={() => setShowFilter(true)}
        disableSwipeToOpen
        ModalProps={{
          keepMounted: true,
        }}
        PaperProps={{
          sx: {
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            maxHeight: "85vh",
            backgroundColor: "#ffffff",
            boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.15)",
            border: "1px solid #E5E7EB",
          },
        }}
        SlideProps={{
          direction: "up",
        }}
      >
        {/* Enhanced Drag Handle with Animation */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 2,
            borderBottom: "1px solid #E5E7EB",
            cursor: "pointer",
            position: "relative",
            "&:hover .drag-handle": {
              transform: "scaleX(1.2)",
              backgroundColor: "#6B7280",
            },
          }}
          onClick={() => setShowFilter(false)}
        >
          <Box
            className="drag-handle"
            sx={{
              width: 36,
              height: 4,
              backgroundColor: "#D1D5DB",
              borderRadius: 2,
              transition: "all 0.3s ease",
              mb: 1,
            }}
          />
          <KeyboardArrowUpIcon
            sx={{
              color: "#9CA3AF",
              fontSize: 20,
              animation: showFilter ? "bounce 2s infinite" : "none",
              "@keyframes bounce": {
                "0%, 20%, 50%, 80%, 100%": {
                  transform: "translateY(0)",
                },
                "40%": {
                  transform: "translateY(-3px)",
                },
                "60%": {
                  transform: "translateY(-1px)",
                },
              },
            }}
          />
          <Typography
            variant="caption"
            sx={{
              color: "#6B7280",
              fontSize: "11px",
              textAlign: "center",
              opacity: showFilter ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          >
            Tap to close or swipe down
          </Typography>
        </Box>

        {/* Clean Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 3,
            py: 2.5,
            backgroundColor: "#F8FAFC",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: "10px",
                backgroundColor: "#6E76E5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FilterListIcon sx={{ color: "white", fontSize: 20 }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, color: "#1F2937", fontSize: "18px" }}
              >
                Filter Leads
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#6B7280", fontSize: "13px" }}
              >
                {activeFiltersCount > 0
                  ? `${activeFiltersCount} active filter${
                      activeFiltersCount > 1 ? "s" : ""
                    }`
                  : "No filters applied"}
              </Typography>
            </Box>
          </Box>

          <Stack direction="row" spacing={1}>
            <Tooltip title="Save current filters">
              <IconButton
                size="small"
                onClick={saveFilterPreset}
                disabled={activeFiltersCount === 0}
                sx={{
                  color: activeFiltersCount > 0 ? "#6E76E5" : "#9CA3AF",
                  backgroundColor:
                    activeFiltersCount > 0
                      ? "rgba(110, 118, 229, 0.1)"
                      : "transparent",
                  "&:hover": {
                    backgroundColor:
                      activeFiltersCount > 0
                        ? "rgba(110, 118, 229, 0.15)"
                        : "rgba(156, 163, 175, 0.1)",
                  },
                }}
              >
                <SaveIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Reset all filters">
              <IconButton
                size="small"
                onClick={handleResetFilter}
                disabled={activeFiltersCount === 0}
                sx={{
                  color: activeFiltersCount > 0 ? "#EF4444" : "#9CA3AF",
                  backgroundColor:
                    activeFiltersCount > 0
                      ? "rgba(239, 68, 68, 0.1)"
                      : "transparent",
                  "&:hover": {
                    backgroundColor:
                      activeFiltersCount > 0
                        ? "rgba(239, 68, 68, 0.15)"
                        : "rgba(156, 163, 175, 0.1)",
                  },
                }}
              >
                <RefreshIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title="Close">
              <IconButton
                size="small"
                onClick={() => setShowFilter(false)}
                sx={{
                  color: "#6B7280",
                  "&:hover": { backgroundColor: "rgba(107, 114, 128, 0.1)" },
                }}
              >
                <CloseIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>

        {/* Loading Progress */}
        {loading && (
          <LinearProgress
            sx={{
              height: 3,
              backgroundColor: "#E5E7EB",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "#6E76E5",
              },
            }}
          />
        )}

        {/* Content */}
        <Box
          sx={{
            maxHeight: "calc(85vh - 140px)",
            overflowY: "auto",
            p: 3,
          }}
        >
          <form onSubmit={handleSubmit}>
            {/* Quick Filter Presets */}
            {savedFilters.length > 0 && (
              <Alert
                severity="info"
                sx={{
                  mb: 3,
                  backgroundColor: "#EFF6FF",
                  border: "1px solid #DBEAFE",
                  "& .MuiAlert-icon": {
                    color: "#3B82F6",
                  },
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 1, fontWeight: 600, color: "#1E40AF" }}
                >
                  Quick Filters
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                  {savedFilters.slice(-3).map((filter) => (
                    <Chip
                      key={filter.id}
                      label={filter.name}
                      size="small"
                      onClick={() => loadFilterPreset(filter)}
                      icon={<HistoryIcon />}
                      sx={{
                        backgroundColor: "#3B82F6",
                        color: "white",
                        "&:hover": {
                          backgroundColor: "#2563EB",
                        },
                      }}
                    />
                  ))}
                </Stack>
              </Alert>
            )}

            {/* Basic Filters Section */}
            <Card
              sx={{
                mb: 3,
                borderRadius: "12px",
                backgroundColor: "#ffffff",
                border: "1px solid #E5E7EB",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Box
                onClick={() => toggleSection("basic")}
                sx={{
                  p: 2.5,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: expandedSections.basic
                    ? "1px solid #E5E7EB"
                    : "none",
                  "&:hover": { backgroundColor: "#F9FAFB" },
                  transition: "background-color 0.2s ease",
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <SearchIcon sx={{ color: "#6E76E5", fontSize: 20 }} />
                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, color: "#374151" }}
                    >
                      Basic Filters
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "#6B7280", fontSize: "12px" }}
                    >
                      Primary filter options
                    </Typography>
                  </Box>
                  {[assignedTo, city, status, property?.name].filter(Boolean)
                    .length > 0 && (
                    <Badge
                      badgeContent={
                        [assignedTo, city, status, property?.name].filter(
                          Boolean
                        ).length
                      }
                      color="primary"
                      sx={{
                        "& .MuiBadge-badge": {
                          backgroundColor: "#6E76E5",
                        },
                      }}
                    />
                  )}
                </Stack>
                {expandedSections.basic ? (
                  <ExpandLessIcon />
                ) : (
                  <ExpandMoreIcon />
                )}
              </Box>

              <Collapse in={expandedSections.basic}>
                <Box sx={{ p: 2.5, pt: 2 }}>
                  <Grid container spacing={3}>
                    {[
                      {
                        label: "Assigned To",
                        value: assignedTo,
                        onChange: handleAssignedToChange,
                        options: assignedOptions,
                        placeholder: "Select team member",
                        disabled:
                          JSON.parse(userInfo).department !== "Admin" &&
                          JSON.parse(userInfo).emp_id != 100030,
                      },
                      {
                        label: "City",
                        value: city,
                        onChange: handleCityChange,
                        options: cityOptions,
                        placeholder: "Select city",
                      },
                      {
                        label: "Status",
                        value: status,
                        onChange: handleStatusChange,
                        options: statusOptions,
                        placeholder: "Select status",
                      },
                      {
                        label: "Property",
                        value: property,
                        onChange: handlePropertyChange,
                        options: propertyMainOptions,
                        placeholder: "Select property",
                      },
                    ].map((filter, index) => (
                      <Grid item xs={12} sm={6} key={index}>
                        <Stack spacing={1}>
                          <Typography
                            variant="subtitle2"
                            sx={{
                              fontWeight: 600,
                              color: "#374151",
                              fontSize: "13px",
                            }}
                          >
                            {filter.label}
                          </Typography>
                          <Selector
                            data={filter.options}
                            placeholder={filter.placeholder}
                            selected={filter.value}
                            setSelected={filter.onChange}
                            disabled={filter.disabled || false}
                          />
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Collapse>
            </Card>

            {/* Source Filters */}
            <Card
              sx={{
                mb: 3,
                borderRadius: "12px",
                backgroundColor: "#ffffff",
                border: "1px solid #E5E7EB",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Box
                onClick={() => toggleSection("source")}
                sx={{
                  p: 2.5,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: expandedSections.source
                    ? "1px solid #E5E7EB"
                    : "none",
                  "&:hover": { backgroundColor: "#F9FAFB" },
                  transition: "background-color 0.2s ease",
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <TuneIcon sx={{ color: "#6E76E5", fontSize: 20 }} />
                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, color: "#374151" }}
                    >
                      Source Filters
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "#6B7280", fontSize: "12px" }}
                    >
                      Filter by lead source
                    </Typography>
                  </Box>
                  {selectedSources.length > 0 && (
                    <Badge
                      badgeContent={selectedSources.length}
                      color="primary"
                      sx={{
                        "& .MuiBadge-badge": {
                          backgroundColor: "#6E76E5",
                        },
                      }}
                    />
                  )}
                </Stack>
                {expandedSections.source ? (
                  <ExpandLessIcon />
                ) : (
                  <ExpandMoreIcon />
                )}
              </Box>

              <Collapse in={expandedSections.source}>
                <Box sx={{ p: 2.5, pt: 2 }}>
                  <ToggleButtonGroup
                    value={selectedSources}
                    onChange={handleSourceChange}
                    exclusive={false}
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 1,
                      justifyContent: "flex-start",
                      "& .MuiToggleButton-root": {
                        border: "1px solid #D1D5DB",
                        borderRadius: "8px",
                        px: 2,
                        py: 1,
                        fontSize: "13px",
                        fontWeight: 500,
                        textTransform: "none",
                        color: "#374151",
                        backgroundColor: "#ffffff",
                        "&.Mui-selected": {
                          backgroundColor: "#6E76E5",
                          color: "white",
                          borderColor: "#6E76E5",
                          "&:hover": {
                            backgroundColor: "#5A63D1",
                          },
                        },
                        "&:hover": {
                          backgroundColor: "#F3F4F6",
                          borderColor: "#9CA3AF",
                        },
                      },
                    }}
                  >
                    {sourceOptions.map((source) => (
                      <ToggleButton key={source.id} value={source.name}>
                        {source.name}
                      </ToggleButton>
                    ))}
                  </ToggleButtonGroup>
                </Box>
              </Collapse>
            </Card>

            {/* Date Range Filter */}
            <Card
              sx={{
                mb: 4,
                borderRadius: "12px",
                backgroundColor: "#ffffff",
                border: "1px solid #E5E7EB",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Box
                onClick={() => toggleSection("date")}
                sx={{
                  p: 2.5,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: expandedSections.date
                    ? "1px solid #E5E7EB"
                    : "none",
                  "&:hover": { backgroundColor: "#F9FAFB" },
                  transition: "background-color 0.2s ease",
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <CalendarTodayIcon sx={{ color: "#6E76E5", fontSize: 20 }} />
                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, color: "#374151" }}
                    >
                      Date Filters
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "#6B7280", fontSize: "12px" }}
                    >
                      Filter by date ranges
                    </Typography>
                  </Box>
                  {isCallRangeChanged && (
                    <Badge
                      badgeContent={1}
                      color="primary"
                      sx={{
                        "& .MuiBadge-badge": {
                          backgroundColor: "#6E76E5",
                        },
                      }}
                    />
                  )}
                </Stack>
                {expandedSections.date ? (
                  <ExpandLessIcon />
                ) : (
                  <ExpandMoreIcon />
                )}
              </Box>

              <Collapse in={expandedSections.date}>
                <Box sx={{ p: 2.5, pt: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={() => setIsCalendarOpen2(!isCalendarOpen2)}
                    startIcon={<CalendarTodayIcon />}
                    fullWidth
                    sx={{
                      borderColor: "#D1D5DB",
                      color: "#374151",
                      borderRadius: "8px",
                      py: 1.5,
                      fontWeight: 500,
                      textTransform: "none",
                      mb: 2,
                      "&:hover": {
                        borderColor: "#6E76E5",
                        color: "#6E76E5",
                        backgroundColor: "rgba(110, 118, 229, 0.05)",
                      },
                    }}
                  >
                    {isCalendarOpen2
                      ? "Hide Calendar"
                      : "Select Next Call Date Range"}
                  </Button>

                  <Collapse in={isCalendarOpen2}>
                    <Paper
                      elevation={0}
                      sx={{
                        borderRadius: "12px",
                        overflow: "hidden",
                        backgroundColor: "#ffffff",
                        border: "1px solid #E5E7EB",
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <DateRange
                        editableDateInputs={true}
                        onChange={handleCallRange}
                        moveRangeOnFirstSelection={false}
                        ranges={[
                          {
                            startDate: callRange[0].startDateCall || new Date(),
                            endDate: callRange[0].endDateCall || new Date(),
                            key: "selection2",
                          },
                        ]}
                        rangeColors={["#6E76E5"]}
                        showMonthAndYearPickers={true}
                        locale={enUS}
                        staticRanges={[]}
                        inputRanges={[]}
                        months={isMobile ? 1 : 2}
                        direction={isMobile ? "vertical" : "horizontal"}
                      />
                    </Paper>
                  </Collapse>
                </Box>
              </Collapse>
            </Card>

            {/* Action Buttons */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                pt: 3,
                borderTop: "1px solid #E5E7EB",
                backgroundColor: "#ffffff",
                position: "sticky",
                bottom: 0,
                mx: -3,
                px: 3,
                pb: 3,
              }}
            >
              <Button
                variant="outlined"
                onClick={handleResetFilter}
                disabled={activeFiltersCount === 0 || loading}
                startIcon={<ClearIcon />}
                sx={{
                  flex: 1,
                  borderColor: "#D1D5DB",
                  color: "#6B7280",
                  borderRadius: "10px",
                  py: 1.5,
                  fontWeight: 500,
                  textTransform: "none",
                  "&:hover": {
                    borderColor: "#EF4444",
                    color: "#EF4444",
                    backgroundColor: "rgba(239, 68, 68, 0.05)",
                  },
                  "&:disabled": {
                    borderColor: "#E5E7EB",
                    color: "#9CA3AF",
                  },
                }}
              >
                Reset
              </Button>

              <Button
                variant="contained"
                type="submit"
                disabled={loading || activeFiltersCount === 0}
                startIcon={
                  loading ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <SearchIcon />
                  )
                }
                sx={{
                  flex: 2,
                  backgroundColor: "#6E76E5",
                  borderRadius: "10px",
                  py: 1.5,
                  fontWeight: 600,
                  textTransform: "none",
                  boxShadow: "0 2px 4px rgba(110, 118, 229, 0.3)",
                  "&:hover": {
                    backgroundColor: "#5A63D1",
                    boxShadow: "0 4px 8px rgba(110, 118, 229, 0.4)",
                  },
                  "&:disabled": {
                    backgroundColor: "#D1D5DB",
                    color: "#9CA3AF",
                    boxShadow: "none",
                  },
                }}
              >
                {loading
                  ? "Searching..."
                  : `Apply Filters ${
                      activeFiltersCount > 0 ? `(${activeFiltersCount})` : ""
                    }`}
              </Button>
            </Box>

            {/* Keyboard shortcuts hint */}
            <Box sx={{ textAlign: "center", mt: 2, opacity: 0.7 }}>
              <Typography
                variant="caption"
                sx={{ fontSize: "11px", color: "#9CA3AF" }}
              >
                Press Ctrl+Enter to apply • Ctrl+R to reset • Esc to close
              </Typography>
            </Box>
          </form>
        </Box>
      </SwipeableDrawer>
    </>
  );
};

export default PreSalesFilter;
