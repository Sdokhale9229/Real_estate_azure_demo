import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import {
  Button,
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  ToggleButtonGroup,
  ToggleButton,
  Grid,
  Paper,
  CircularProgress,
} from "@mui/material";
import API from "../../../../call_api/BaseURL";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css"; // Main style file
import "react-date-range/dist/theme/default.css"; // Theme style file
import { format } from "date-fns";
import enUS from "date-fns/locale/en-US"; // Import locale
import { userInfo as currentUserInfo } from "../../../../common_component/CurrentUserDetails";
import MyMultiselect from "../../../../common_component/MultiSelectElement/MyMultiselect";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import toast from "react-hot-toast";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const LeadPreSalesFilter = () => {
  // Define state variables
  const [cityOptions, setCityOptions] = useState([]);
  const [assignedOptions, setAssignedOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [sourceOptions, setSourceOptions] = useState([]);
  const [propertyMainOptions, setPropertyMainOptions] = useState([]);

  const [selectedAssignedTo, setSelectedAssignedTo] = useState([]);
  const [selectedSources, setSelectedSources] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);
  const [selectedProperties, setSelectedProperties] = useState([]);
  const [selectedStatusValues, setSelectedStatusValues] = useState([]);
  const [finalData, setFinalData] = useState([]);
  const [leadsFilterData, setLeadsFilterData] = useState([]);
  const [dateRange, setDateRange] = useState([
    {
      startDate: null,
      endDate: null,
      key: "selection",
    },
  ]);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const [callRange, setCallRange] = useState([
    {
      startDateCall: null,
      endDateCall: null,
      key: "selection2",
    },
  ]);
  const [isCalendarOpen2, setIsCalendarOpen2] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  // Parse user information safely
  let user = null;
  try {
    user = JSON.parse(currentUserInfo);
  } catch (error) {
    console.error("Error parsing user info:", error);
    toast.error("Failed to retrieve user information.");
  }

  console.log("finalData", finalData);
  // Event Handlers

  const handleDateChange = (ranges) => {
    setDateRange([ranges.selection]);
  };

  const handleCallRangeChange = (ranges) => {
    const newCallRange = [
      {
        startDateCall: ranges.selection2.startDate,
        endDateCall: ranges.selection2.endDate,
        key: "selection2",
      },
    ];
    setCallRange(newCallRange);
  };

  const handleSourceChange = (event, newSources) => {
    setSelectedSources(newSources);
  };

  const handleStatusChange = (event, newStatus) => {
    setSelectedStatusValues(newStatus);
  };

  console.log("Lead Filter Data:", leadsFilterData);
  const fetchData = async () => {
    try {
      const emp_id = user.emp_id;
      const queryParams = new URLSearchParams({ emp_id });

      const response = await fetch(`${API.getLead}?${queryParams.toString()}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      const data = result.data;

      // Update state
      setAssignedOptions(data.assignedTo || []);
      setCityOptions(data.city || []);
      setStatusOptions(data.status || []);
      setSourceOptions(data.source || []);
      setPropertyMainOptions(data.propertyOptions || []);

      // If user is not Admin, set the assignedTo based on user emp_id
      if (user.department !== "Admin") {
        const currentAssignedTo = data.assignedTo.filter(
          (item) => parseInt(item.id) === parseInt(user.emp_id)
        );
        setSelectedAssignedTo(currentAssignedTo);
      }
    } catch (error) {
      console.error("Error fetching filter data:", error);
      toast.error("Failed to fetch filter data.");
    }
  };

  useEffect(() => {
    if (!user) return; // Exit if user info is not available

    fetchData();
  }, []);
  const handleResetFilter = () => {
    setIsResetting(true);
    // Reset all filter states
    setSelectedAssignedTo([]);
    setSelectedCities([]);
    setSelectedProperties([]);
    setSelectedSources([]);
    setSelectedStatusValues([]);
    setDateRange([{ startDate: null, endDate: null, key: "selection" }]);
    setCallRange([
      { startDateCall: null, endDateCall: null, key: "selection2" },
    ]);
    fetchData();
    setFinalData([]);
    setIsResetting(false);
    toast.success("Filters have been reset.");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const userData = Cookies.get("user_data");
      if (!userData) throw new Error("User data not found in cookies.");

      const parsedUserData = JSON.parse(userData);
      const emp_id = parsedUserData.emp_id;

      const filters = {};

      if (selectedAssignedTo.length > 0) {
        // If you allow multiple selections, consider keeping it as an array
        filters.assignedTo = selectedAssignedTo[0].id;
      }

      if (selectedCities.length > 0) {
        filters.city = selectedCities[0].name;
      }

      if (selectedStatusValues.length > 0) {
        filters.status = selectedStatusValues[0];
      }

      if (selectedProperties.length > 0) {
        filters.property = selectedProperties[0].name;
      }

      if (selectedSources.length > 0) {
        // Modify this part to map source names directly
        filters.source = selectedSources.reduce((acc, value, index) => {
          acc[(index + 1).toString()] = value.name; // Assign only the name
          return acc;
        }, {});
      }

      if (dateRange[0].startDate && dateRange[0].endDate) {
        filters.entryDate = {
          start: format(new Date(dateRange[0].startDate), "yyyy-MM-dd"),
          end: format(new Date(dateRange[0].endDate), "yyyy-MM-dd"),
        };
      }

      if (callRange[0].startDateCall && callRange[0].endDateCall) {
        filters.nextCallDate = {
          start: format(new Date(callRange[0].startDateCall), "yyyy-MM-dd"),
          end: format(new Date(callRange[0].endDateCall), "yyyy-MM-dd"),
        };
      }

      const requestData = {
        emp_ids: emp_id,
        filters,
        page_size: 2000, // Adjust as needed
        page_number: 1, // Starting page
        searchQuery: "", // Empty search query
      };

      console.log("Submitting filter data:", requestData); // For debugging

      const response = await fetch(API.getLead, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.error) {
        toast.error(`Error: ${result.error}`);
      } else {
        // if (setPageCount) setPageCount(result.data.PageCount);
        // if (setDataCount) setDataCount(result.data.DataCount);
        if (setFinalData) setFinalData([...result.data.LeadsData]);
        setLeadsFilterData({ ...result.data.Filters });
        toast.success("Data received successfully!");
        // Optionally, close the filter panel after submission
        // setShowFilter(false);
      }
    } catch (error) {
      console.error("Error submitting filter:", error);
      toast.error(`Error: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Export to Excel Function
  const exportToExcel = () => {
    if (finalData.length === 0) {
      toast.error("No data available to export.");
      return;
    }

    // Convert the data to a worksheet
    const worksheet = XLSX.utils.json_to_sheet(finalData);

    // Create a new workbook and append the worksheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");

    // Generate a buffer
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    // Create a blob from the buffer
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });

    // Use FileSaver to save the file
    saveAs(data, "LeadsData.xlsx");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Box padding={2}>
        <Paper
          elevation={8}
          sx={{
            padding: 4,
            borderRadius: 3,
            background:
              "linear-gradient(135deg,rgb(255, 254, 254),rgb(255, 245, 245))",
          }}
        >
          <Typography
            variant="h5"
            align="center"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#333" }}
          >
            <ArrowCircleRightIcon sx={{ verticalAlign: "middle", mr: 1 }} />
            Lead Pre-Sales Filter
          </Typography>
          <Grid container spacing={3}>
            {/* Assigned To */}
            <Grid item xs={12} sm={6} md={3}>
              <Stack spacing={1}>
                <Typography
                  variant="subtitle1"
                  sx={{ display: "flex", alignItems: "center", color: "#555" }}
                >
                  <ArrowCircleRightIcon sx={{ mr: 1 }} />
                  Assign To
                </Typography>
                <MyMultiselect
                  options={assignedOptions}
                  values={selectedAssignedTo}
                  setValues={setSelectedAssignedTo}
                  placeholder="Select Assigned To"
                />
              </Stack>
            </Grid>

            {/* Source */}
            <Grid item xs={12} sm={6} md={3}>
              <Stack spacing={1}>
                <Typography
                  variant="subtitle1"
                  sx={{ display: "flex", alignItems: "center", color: "#555" }}
                >
                  <ArrowCircleRightIcon sx={{ mr: 1 }} />
                  Source
                </Typography>
                <MyMultiselect
                  options={sourceOptions}
                  values={selectedSources}
                  setValues={setSelectedSources}
                  placeholder="Select Sources"
                />
              </Stack>
            </Grid>

            {/* Cities */}
            <Grid item xs={12} sm={6} md={3}>
              <Stack spacing={1}>
                <Typography
                  variant="subtitle1"
                  sx={{ display: "flex", alignItems: "center", color: "#555" }}
                >
                  <ArrowCircleRightIcon sx={{ mr: 1 }} />
                  Cities
                </Typography>
                <MyMultiselect
                  options={cityOptions}
                  values={selectedCities}
                  setValues={setSelectedCities}
                  placeholder="Select Cities"
                />
              </Stack>
            </Grid>

            {/* Properties */}
            <Grid item xs={12} sm={6} md={3}>
              <Stack spacing={1}>
                <Typography
                  variant="subtitle1"
                  sx={{ display: "flex", alignItems: "center", color: "#555" }}
                >
                  <ArrowCircleRightIcon sx={{ mr: 1 }} />
                  Properties
                </Typography>
                <MyMultiselect
                  options={propertyMainOptions}
                  values={selectedProperties}
                  setValues={setSelectedProperties}
                  placeholder="Select Properties"
                />
              </Stack>
            </Grid>

            {/* Status */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={2}
                sx={{
                  padding: 2,
                  borderRadius: 2,
                  backgroundColor: "#fff",
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.05)",
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: "#555",
                    mb: 1,
                  }}
                >
                  <ArrowCircleRightIcon sx={{ mr: 1 }} />
                  Select Status
                </Typography>
                <ToggleButtonGroup
                  value={selectedStatusValues}
                  onChange={handleStatusChange}
                  fullWidth
                  exclusive={false}
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  {statusOptions.map((status) => (
                    <ToggleButton
                      key={status.id}
                      value={status.name}
                      sx={{
                        border: "1px solid #6E76E5",
                        background: "#f5f5f5",
                        borderRadius: "10px",
                        padding: "8px 16px",
                        fontSize: "14px",
                        fontWeight: "500",
                        textTransform: "none",
                        color: "#333",
                        transition: "all 0.3s ease",
                        "&.Mui-selected": {
                          background:
                            "linear-gradient(45deg, #6E76E5, #8E99F3)",
                          color: "#fff",
                          boxShadow: "0px 4px 8px rgba(110, 118, 229, 0.3)",
                        },
                        "&:hover": {
                          background: "rgba(110, 118, 229, 0.1)",
                          transform: "scale(1.05)",
                        },
                      }}
                    >
                      {status.name}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
              </Paper>
            </Grid>

            {/* Next Call Date */}
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  padding: 2,
                  borderRadius: 2,
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.05)",
                  backgroundColor: "#fff",
                }}
              >
                <Typography
                  variant="subtitle1"
                  align="center"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                    color: "#555",
                  }}
                >
                  <CalendarTodayIcon sx={{ mr: 1 }} />
                  Next Call Date
                </Typography>
                <CardContent>
                  <Button
                    variant="contained"
                    onClick={() => setIsCalendarOpen2((prev) => !prev)}
                    startIcon={<CalendarTodayIcon />}
                    sx={{
                      background: "linear-gradient(45deg, #6E76E5, #8E99F3)",
                      color: "#fff",
                      "&:hover": {
                        background: "linear-gradient(45deg, #5a62c7, #7079d1)",
                      },
                      width: "100%",
                      borderRadius: "8px",
                      padding: "10px",
                      textTransform: "none",
                      fontWeight: "bold",
                    }}
                  >
                    {isCalendarOpen2 ? "Close Calendar" : "Select Date Range"}
                  </Button>
                  {isCalendarOpen2 && (
                    <Box
                      sx={{
                        marginTop: 2,
                        borderRadius: 2,
                        overflow: "hidden",
                        boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <DateRange
                        editableDateInputs={true}
                        onChange={handleCallRangeChange}
                        moveRangeOnFirstSelection={false}
                        ranges={[
                          {
                            startDate: callRange[0].startDateCall,
                            endDate: callRange[0].endDateCall,
                            key: "selection2",
                          },
                        ]}
                        rangeColors={["#6E76E5"]}
                        showMonthAndYearPickers={true}
                        locale={enUS}
                        staticRanges={[]}
                        inputRanges={[]}
                      />
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Entry Date (Optional) */}
            {/* Uncomment the following Grid item if you wish to include Entry Date */}

            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  padding: 2,
                  borderRadius: 2,
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.05)",
                  backgroundColor: "#fff",
                }}
              >
                <Typography
                  variant="subtitle1"
                  align="center"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                    color: "#555",
                  }}
                >
                  <CalendarTodayIcon sx={{ mr: 1 }} />
                  Entry Date
                </Typography>
                <CardContent>
                  <Button
                    variant="contained"
                    onClick={() => setIsCalendarOpen((prev) => !prev)}
                    startIcon={<CalendarTodayIcon />}
                    sx={{
                      background: "linear-gradient(45deg, #6E76E5, #8E99F3)",
                      color: "#fff",
                      "&:hover": {
                        background: "linear-gradient(45deg, #5a62c7, #7079d1)",
                      },
                      width: "100%",
                      borderRadius: "8px",
                      padding: "10px",
                      textTransform: "none",
                      fontWeight: "bold",
                    }}
                  >
                    {isCalendarOpen ? "Close Calendar" : "Select Date Range"}
                  </Button>
                  {isCalendarOpen && (
                    <Box
                      sx={{
                        marginTop: 2,
                        borderRadius: 2,
                        overflow: "hidden",
                        boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <DateRange
                        editableDateInputs={true}
                        onChange={handleDateChange}
                        moveRangeOnFirstSelection={false}
                        ranges={dateRange}
                        rangeColors={["#6E76E5"]}
                        showMonthAndYearPickers={true}
                        locale={enUS}
                        staticRanges={[]}
                        inputRanges={[]}
                      />
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Reset and Submit Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
              marginTop: 4,
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="outlined"
              onClick={handleResetFilter}
              sx={{
                borderColor: "#6E76E5",
                color: "#6E76E5",
                "&:hover": {
                  backgroundColor: "#6E76E5",
                  color: "#fff",
                  borderColor: "#6E76E5",
                },
                paddingX: 4,
                paddingY: 1.5,
                borderRadius: "8px",
                fontWeight: "bold",
              }}
              disabled={isResetting}
            >
              {isResetting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Reset Filter"
              )}
            </Button>
            <Button
              variant="contained"
              type="submit"
              sx={{
                background: "linear-gradient(45deg, #6E76E5, #8E99F3)",
                color: "#fff",
                "&:hover": {
                  background: "linear-gradient(45deg, #5a62c7, #7079d1)",
                },
                paddingX: 4,
                paddingY: 1.5,
                borderRadius: "8px",
                fontWeight: "bold",
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Submit"
              )}
            </Button>
            {/* Export to Excel Button */}
            <Button
              variant="outlined"
              onClick={exportToExcel}
              sx={{
                borderColor: "#4CAF50",
                color: "#4CAF50",
                "&:hover": {
                  backgroundColor: "#4CAF50",
                  color: "#fff",
                  borderColor: "#4CAF50",
                },
                paddingX: 4,
                paddingY: 1.5,
                borderRadius: "8px",
                fontWeight: "bold",
              }}
              disabled={finalData.length === 0}
            >
              Export to Excel
            </Button>
          </Box>
        </Paper>
      </Box>
    </form>
  );
};

export default LeadPreSalesFilter;
