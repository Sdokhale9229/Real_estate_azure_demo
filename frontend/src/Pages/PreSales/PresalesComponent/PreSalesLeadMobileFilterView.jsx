import React, { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import "./PreSalesMobileFilter.css";
import {
  Grid,
  Select,
  MenuItem,
  Button,
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  ToggleButtonGroup,
  ToggleButton,
  Checkbox,
  ListItemText,
} from "@mui/material";
import API from "../../../call_api/BaseURL";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css"; // Main style file
import "react-date-range/dist/theme/default.css"; // Theme style file
import { format } from "date-fns";
import enUS from "date-fns/locale/en-US"; // Import locale
import GradeIcon from "@mui/icons-material/Grade";
import CustomizedSteppers from "./CustomizedSteppers";
import { userInfo } from "../../../common_component/CurrentUserDetails";
import Selector from "./Selector";
import useLeadPagination from "./hooks/useLeadPagination";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext";
import toast from "react-hot-toast";
import { usePaginationContext } from "./preSales_Context/PaginationContext";
import Dialog from "@mui/material/Dialog";
import ListItemButton from "@mui/material/ListItemButton";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Slide from "@mui/material/Slide";
import EastIcon from "@mui/icons-material/East";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import RestoreIcon from "@mui/icons-material/Restore";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useTheme } from "@emotion/react";
import { useMediaQuery } from "@mui/system";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const PreSalesMobileFilter = ({
  properties,
  onFilterChange,
  open,
  handleClose,
  setClearFilter,
}) => {
  // Define state variables
  const [cityOptions, setCityOptions] = useState([]);
  const [assignedOptions, setAssignedOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [sourceOptions, setSourceOptions] = useState([]);
  const [assignedTo, setAssignedTo] = useState(null);
  const [city, setCity] = useState(null);
  const [status, setStatus] = useState(null);
  const [selectedSources, setSelectedSources] = useState([]);
  const [property, setProperty] = useState({});
  const [feature, setFeature] = React.useState([]);
  const [propertyMainOptions, setPropertyMainOptions] = React.useState([]);
  const {
    setFinalData,
    pageCount,
    setPageCount,
    dataCount,
    setDataCount,
    changePage,
    currentPage,
    setLeadsFilterData,
    fetchLeadStatusData,
    resetChangePage,
  } = useFinalDataContext();
  const [selectedFilter, setSelectedFilter] = useState("");
  const [dateRange, setDateRange] = useState([
    {
      startDate: undefined,
      endDate: undefined,
      key: "selection",
    },
  ]);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isCallRangeChanged, setIsCallRangeChanged] = useState(false);
  const filters = [
    "Assigned To",
    "City",
    "Status",
    "Property Name",
    "Source",
    "Created Date",
    "Next Call Date",
  ];

  const calendarRef = useRef(null);
  const calendarRef2 = useRef(null);
  const [value, setValue] = React.useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false); // For smooth disappearance
  const [isFadingOut2, setIsFadingOut2] = useState(false);

  const handleToggleCalendar = () => {
    if (isCalendarOpen) {
      setIsFadingOut(true);
      setTimeout(() => {
        setIsCalendarOpen(false);
        setIsFadingOut(false);
      }, 300); // Match transition duration
    } else {
      setIsCalendarOpen(true);
      setTimeout(() => {
        if (calendarRef.current) {
          calendarRef.current.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }, 100);
    }
  };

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

  // Custom styles for react-date-range
  const customDateRangeStyles = {
    day: {
      base: {
        color: theme.palette.primary.main, // Primary text color
        borderRadius: "50%", // Circular days
      },
      hover: {
        backgroundColor: theme.palette.background.paper, // White background on hover
        color: theme.palette.primary.main, // Primary text color
        transition: "background-color 0.2s, color 0.2s",
      },
      selected: {
        backgroundColor: theme.palette.primary.main, // Selected day background
        color: theme.palette.common.white, // Selected day text color
        borderRadius: "50%",
      },
    },
    selectedRange: {
      backgroundColor: theme.palette.primary.light,
      color: theme.palette.common.white,
    },
  };

  const handleCallRange = (ranges) => {
    const { selection2 } = ranges;
    setCallRange([
      {
        startDateCall: selection2.startDate,
        endDateCall: selection2.endDate,
        key: "selection2",
      },
    ]);
    setIsCallRangeChanged(true); // Set the flag to true when user changes the call range
  };

  const renderContent = () => {
    switch (selectedFilter) {
      case "Assigned To":
        return <Typography>Filter by Assigned To</Typography>;
      case "City":
        return <Typography>Filter by City</Typography>;
      case "Status":
        return <Typography>Filter by Status</Typography>;
      case "Property Name":
        return <Typography>Filter by Property Name</Typography>;
      case "Source":
        return <Typography>Filter by Source</Typography>;
      case "Created Date":
        return <Typography>Filter by Created Date</Typography>;
      case "Next Call Date":
        return <Typography>Filter by Next Call Date</Typography>;
      default:
        return <Typography>Select a filter to start</Typography>;
    }
  };

  const handleDateChange = (ranges) => {
    setDateRange([ranges.selection]);
  };

  const handleSourceChange = (event, newSources) => {
    console.log("Selected sources:", newSources);
    setSelectedSources(newSources);
    if (navigator.vibrate) {
      navigator.vibrate(20); // Vibrate for 50 milliseconds
    }
  };

  // Event Handlers
  const handleAssignedToChange = (event) => {
    setAssignedTo(event.target.value);
  };

  const handleCityChange = (event) => {
    setCity(event.target.value);
  };

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
  };

  const handlePropertyChange = (event) => {
    setProperty(event.target.value);
  };

  const handleResetFilter = () => {
    setAssignedTo(null);
    setCity(null);
    setStatus(null);
    setSelectedSources([]);
    setProperty(null);
    onFilterChange(properties);
    setDateRange([{ startDate: null, endDate: null, key: "selection" }]);
    setCallRange([
      { startDateCall: null, endDateCall: null, key: "selection2" },
    ]);
    setLeadsFilterData(null);
    // setShowFilter(false);
    setIsCallRangeChanged(false); // Reset the flag
    resetChangePage(1); // Reset to first page
    handleClose();
    toast.success("Filters reset successfully!");
  };

  // State to hold filtered results for search or filter
  const [filteredProperties, setFilteredProperties] = useState(properties);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const requestData = {
        emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
        filters: {
          ...(assignedTo?.id ? { assignedTo: assignedTo.id } : {}),
          ...(city?.name ? { city: city.name } : {}),
          ...(status?.name ? { status: status.name } : {}),
          ...(property?.name ? { property: property.name } : {}),
          ...(selectedSources.length
            ? {
                source: selectedSources.reduce((acc, value, index) => {
                  acc[(index + 1).toString()] = value;
                  return acc;
                }, {}),
              }
            : {}),
          ...(dateRange[0]?.startDate && dateRange[0]?.endDate
            ? {
                entryDate: {
                  start: format(new Date(dateRange[0].startDate), "yyyy-MM-dd"),
                  end: format(new Date(dateRange[0].endDate), "yyyy-MM-dd"),
                },
              }
            : {}),
          ...(callRange[0]?.startDateCall && callRange[0]?.endDateCall
            ? {
                nextCallDate: {
                  start: format(
                    new Date(callRange[0].startDateCall),
                    "yyyy-MM-dd"
                  ),
                  end: format(new Date(callRange[0].endDateCall), "yyyy-MM-dd"),
                },
              }
            : {}),
        },
      };

      const response = await fetch(API.getLead, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...requestData,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      // Handle the response from PHP backend
      console.log("Received lead data from PHP backend:", result); // Handle the response from PHP backend

      if (result.error) {
        alert("Error: " + result.error);
      } else {
        const leadData = result.data.LeadsData;
        setPageCount(result.data.PageCount);
        setDataCount(result.data.DataCount);
        setFinalData(leadData);
        setLeadsFilterData({ ...result.data.Filters });
        toast.success("Data received successfully!");
        setClearFilter(true);
        handleClose();

        // alert("Data received successfully!");
        // setTimeout(() => {
        //   navigate("/");
        // }, 4000);
      }
    } catch (error) {
      console.error(error);
      alert("Error: " + error.message);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const queryParams = new URLSearchParams({
          emp_id: JSON.parse(userInfo).emp_id, // Add your query parameters here
        });

        const response = await fetch(
          `${API.getLead}?${queryParams.toString()}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        const data = result.data;
        // console.log("This is the filter data from back end : ", data);

       const newAssignedToData =
                 JSON.parse(userInfo).emp_id == 100030
                   ? [
                       {
                         id: 100032,
                         name: "Yusuf Sangotwala",
                       },
                       {
                         id: 100033,
                         name: "Mustafa Suratwala",
                       },
                       {
                         id: 100034,
                         name: "Manan Gandhi",
                       },
                       {
                         id: 100035,
                         name: "Mokshada Pednekar",
                       },
                       {
                         id: 100030,
                         name: "Yatin Mhatre",
                       },
                     ]
                   : data.assignedTo;
               // Update state with fetched data
               setAssignedOptions(newAssignedToData);
        setCityOptions([...data.city]);
        setStatusOptions([...data.status]); // Add this if handling status options
        setSourceOptions([...data.source]); // Add this if handling source options
        setPropertyMainOptions([...data.propertyOptions]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={handleClose}
      TransitionComponent={Transition}
    >
      <AppBar sx={{ position: "relative" }}>
        <Toolbar sx={{ bgcolor: "#6E76E5" }}>
          <IconButton
            edge="start"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
          >
            <CloseIcon />
          </IconButton>
          <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
            APPLY FILTERS
          </Typography>
          {/* <Button autoFocus color="inherit" onClick={handleClose}>
            save
          </Button> */}
        </Toolbar>
      </AppBar>
      <Box
        // border={2}
        padding={1}
        paddingX={2.5}
        paddingBottom={2}
        display={"flex"}
        flexDirection={"column"}
        justifyContent={"space-between"}
        height={"max-content"}
        gap={2}
        overflow={"auto"}
        sx={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Assigned To
          </Typography>
          <Selector
            data={assignedOptions}
            placeholder={"Select Assigned To"}
            selected={assignedTo}
            setSelected={setAssignedTo}
            backgroundColor="white"
            borderRadius="10px"
            width="100%"
          ></Selector>
        </Stack>
        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Status
          </Typography>
          <Selector
            data={statusOptions}
            placeholder={"Select Status"}
            selected={status}
            setSelected={setStatus}
            backgroundColor="white"
            borderRadius="10px"
          ></Selector>
        </Stack>
        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Property Name
          </Typography>
          <Selector
            data={propertyMainOptions}
            placeholder={"Select Property Name"}
            selected={property}
            setSelected={setProperty}
            backgroundColor="white"
            borderRadius="10px"
          ></Selector>
        </Stack>

        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Source
          </Typography>
          <ToggleButtonGroup
            value={selectedSources}
            onChange={handleSourceChange}
            fullWidth
            exclusive={false} // Allows multiple selection
            sx={{ mb: 2 }}
            backgroundColor="white"
            borderRadius="10px"
          >
            <Grid container spacing={2}>
              {sourceOptions.map((value) => (
                <Grid item xs={6} sm={4} key={value.name}>
                  <ToggleButton
                    value={value.name}
                    fullWidth
                    sx={{
                      border: "1px solid #6E76E5",
                      background: "white",
                      borderRadius: "12px",
                      // padding: "12px 10px",
                      fontSize: "14px",
                      fontWeight: "500",
                      textTransform: "none",
                      color: "#000",
                      boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                      transition: "all 0.3s ease",
                      "&.Mui-selected": {
                        background: "linear-gradient(90deg, #6E76E5, #8E99F3)",
                        color: "#fff",
                        boxShadow: "0px 6px 8px rgba(110, 118, 229, 0.5)",
                      },
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  >
                    {value.name}
                  </ToggleButton>
                </Grid>
              ))}
            </Grid>
          </ToggleButtonGroup>
        </Stack>
        {/* 
        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Created Date
          </Typography>
          <Box
            display={"flex"}
            flexDirection={"column"}
            gap={1}
            alignItems={"center"}
            paddingBottom={2}
          >
            <Button
              variant="contained"
              onClick={handleToggleCalendar}
              sx={{
                backgroundColor: isCalendarOpen ? "black" : "#6E76E5",
                color: "#fff",
                // "&:hover": { backgroundColor: "#5a62c7" },
                width: "100%",
              }}
            >
              {isCalendarOpen ? "Close Calendar" : "Select Date Range"}
            </Button>
            {(isCalendarOpen || isFadingOut) && (
              <>
                <Box
                  ref={calendarRef}
                  className={`calendar-container ${
                    isFadingOut ? "fade-out" : "fade-in"
                  }`}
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
                    staticRanges={[]} // Remove predefined ranges for simplicity
                    inputRanges={[]} // Disable input ranges
                  />
                </Box>
              </>
            )}
          </Box>
        </Stack> */}
        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Next Call Date
          </Typography>
          <Box
            display={"flex"}
            flexDirection={"column"}
            gap={1}
            alignItems={"center"}
            paddingBottom={2}
          >
            <Button
              variant="contained"
              onClick={() => setIsCalendarOpen2((prev) => !prev)}
              sx={{
                backgroundColor: "#6E76E5",
                color: "#fff",
                "&:hover": {
                  backgroundColor: theme.palette.primary.dark,
                },
                width: "100%",
                borderRadius: "12px",
                paddingY: 1.5,
                fontWeight: 600,
                textTransform: "none",
                transition: "background-color 0.3s",
                boxShadow: "0px 4px 15px rgba(110, 118, 229, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
              }}
              startIcon={<CalendarTodayIcon />}
            >
              {isCalendarOpen2 ? "Close Calendar" : "Select Date Range"}
            </Button>
            {isCalendarOpen2 && (
              <Box
                sx={{
                  marginTop: 3,
                  borderRadius: 2,
                  overflow: "hidden",
                  boxShadow: 3,
                  transition: "all 0.3s ease-in-out",
                  animation: "fadeIn 0.5s",
                  "@keyframes fadeIn": {
                    from: { opacity: 0, transform: "translateY(-10px)" },
                    to: { opacity: 1, transform: "translateY(0)" },
                  },
                  display: "flex",
                  alignItems: "center",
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
                  rangeColors={[theme.palette.primary.main]}
                  showMonthAndYearPickers={true}
                  locale={enUS}
                  staticRanges={[]} // Disable predefined ranges
                  inputRanges={[]} // Disable input fields for ranges
                  styles={customDateRangeStyles}
                  draggableMonth={!isMobile}
                  months={isMobile ? 1 : 2}
                  direction={isMobile ? "vertical" : "horizontal"}
                />
              </Box>
            )}
          </Box>
        </Stack>

        {/* <Stack
          gap={1}
          width={"91%"}
          // border={2}
          position={"absolute"}
          bottom={0}
          left={0}
          padding={2}
          bgcolor={"white"}
          flexDirection={"row"}
          justifyContent={"end"}
          borderTop={"2px solid #6E76E5"}
          boxShadow="rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset"
        >
          <Button
            variant="contained"
            sx={{
              backgroundColor: "red",
              borderRadius: "15px",
              color: "#fff",
              "&:hover": { background: "#6E76E5" },
            }}
            onClick={handleResetFilter}
          >
            Reset
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#6E76E5",
              borderRadius: "15px",
              color: "#fff",
              "&:hover": { background: "#6E76E5" },
            }}
            type="submit"
          >
            Submit
          </Button>
        </Stack> */}

        {/* <Box
          width={"30%"}
          borderRight={"0.5px solid lightgray"}
          // borderBottom={"0.5px solid lightgray"}
        >
          <List sx={{ m: 0, p: 0 }}>
            {filters.map((filter, index) => (
              <React.Fragment key={filter}>
                <ListItemButton
                  sx={{
                    padding: 1,
                    margin: 0,
                    bgcolor:
                      selectedFilter === filter ? "lightgray" : "inherit",
                  }}
                  onClick={() => setSelectedFilter(filter)}
                >
                  <ListItemText
                    primary={filter}
                    sx={{
                      display: "flex",
                      justifyContent: "start",
                      alignItems: "center",
                    }}
                  />
                </ListItemButton>
                {index < filters.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </Box>
        <Box width={"70%"}>{renderContent()}</Box> */}
      </Box>
      {/* <BottomNavigation
        showLabels
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          padding: 2,
          gap: 2,
          boxShadow:
            "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
        }}
      >
        <Button
          variant="contained"
          sx={{
            backgroundColor: "red",
            borderRadius: "15px",
            color: "#fff",
            "&:hover": { background: "#6E76E5" },
          }}
          onClick={handleResetFilter}
        >
          Reset
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#6E76E5",
            borderRadius: "15px",
            color: "#fff",
            "&:hover": { background: "#6E76E5" },
          }}
          type="submit"
        >
          Submit
        </Button>
      </BottomNavigation> */}
      <Stack
        gap={1}
        width={"91%"}
        // border={2}
        position={"fixed"}
        bottom={0}
        left={0}
        right={0}
        padding={2}
        bgcolor={"white"}
        flexDirection={"row"}
        justifyContent={"end"}
        // borderTop={"2px solid #6E76E5"}
        boxShadow="rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset"
      >
        <Button
          variant="contained"
          sx={{
            backgroundColor: "red",
            borderRadius: "15px",
            color: "#fff",
            // "&:hover": { background: "#6E76E5" },
          }}
          onClick={handleResetFilter}
        >
          Reset
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#6E76E5",
            borderRadius: "15px",
            color: "#fff",
            // "&:hover": { background: "#6E76E5" },
          }}
          type="submit"
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </Stack>
    </Dialog>
  );
};

export default PreSalesMobileFilter;
