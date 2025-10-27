import React, { useEffect, useState } from "react";
import {
  Box,
  Divider,
  Drawer,
  FormControl,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  Stack,
  Button,
  Card,
  CardContent,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { DateRange } from "react-date-range";
import { enUS } from "date-fns/locale";
import { userInfo } from "./CurrentUserDetails";
import API from "../call_api/BaseURL";

export default function FilterData({
  drawerOpen,
  toggleDrawer,
  setFilteredLeads,
  setDrawerOpen,
  setActivityData,
}) {
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [employees, setEmployees] = useState([]);
  const [statusFilters, setStatusFilters] = useState({
    "Follow Up": false,
    "Site Visit Planned": false,
    "Site Visit Done": false,
    Blocked: false,
  });

  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const normalizeDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const applyFilters = () => {
    const url = API.fetchActivityListData;

    const newObject = {};
    let index = 0;

    for (const key in statusFilters) {
      if (statusFilters[key] === true) {
        let label = key;
        newObject[index] = label;
        index++;
      }
    }

    const data = {
      page_size: 10,
      page_number: 1,
      filters: {
        // emp_id: JSON.parse(userInfo).emp_id,
        emp_id: selectedEmployee, // Make sure this is dynamic
        status: {
          ...newObject,
        },
        createdDate: {
          start: normalizeDate(dateRange[0].startDate),
          end: normalizeDate(dateRange[0].endDate),
        },
      },
    };

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };

    fetch(url, options)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        const filteredData = data.data.history;
        setFilteredLeads(filteredData); // Update the state with the filtered data

        console.log("Filtered Data:", filteredData); // Log the filtered data to the console
        setDrawerOpen(false);
      })
      .catch((error) => {
        console.error("Error during the request:", error);
      });
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(API.fetchActivityListData);
        const result = await response.json();
        console.log("Employees Data:", result.data.employees);
        if (result.status && result.data.employees) {
          setEmployees(result.data.employees);
        } else {
          console.error("Error fetching employees:", result.message);
        }
      } catch (error) {
        console.error("API error:", error);
      }
    };
    fetchEmployees();
  }, []);

  const handleDateChange = (ranges) => {
    setDateRange([ranges.selection]);
  };

  const handleStatusFilterChange = (status) => () => {
    setStatusFilters((prevStatusFilters) => ({
      ...prevStatusFilters,
      [status]: !prevStatusFilters[status],
    }));
  };

  const handleFilterReset = () => {
    setSelectedEmployee("");
    setDateRange([
      {
        startDate: new Date(),
        endDate: new Date(),
        key: "selection",
      },
    ]);

    setStatusFilters({
      "Follow Up": false,
      "Site Visit Planned": false,
      "Site Visit Done": false,
      Blocked: false,
    });

    setTimeout(() => {
      setDrawerOpen(false);
    }, 1000);
  };

  return (
    <>
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          sx={{
            width: 450,
            padding: 2,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <FormControl fullWidth sx={{ flex: 1 }}>
            <Typography
              sx={{
                mt: "10px",
                fontSize: "30px",
                fontWeight: "bold",
              }}
              variant="h6"
            >
              Filters
            </Typography>
            <Divider
              sx={{ height: "1px", fontSize: "50px", mb: "20px" }}
              color="#6B6B6B"
            />
            <FormControl margin="normal" fullWidth>
              <InputLabel id="employee-select-label">Employee Name</InputLabel>
              <Select
                labelId="employee-select-label"
                label="Employee Name"
                id="employee-select"
                value={selectedEmployee}
                onChange={(e) => {
                  setSelectedEmployee(e.target.value);
                  console.log("Selected Employee ID:", e.target.value);
                }}
              >
                {employees.map((employee) => (
                  <MenuItem key={employee.emp_id} value={employee.emp_id}>
                    {employee.ename}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Card
              sx={{
                flex: "1 1",
                maxWidth: "400px",
                padding: 1,
                mt: 2,
                borderRadius: 2,
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Typography
                textAlign={"center"}
                fontSize={"16px"}
                fontWeight={"bold"}
                color={"#333"}
              >
                Select Date Range
              </Typography>
              <CardContent>
                <Button
                  variant="contained"
                  onClick={() => setIsCalendarOpen((prev) => !prev)}
                  sx={{
                    backgroundColor: "#6E76E5",
                    color: "#fff",
                    "&:hover": { backgroundColor: "#5a62c7" },
                    width: "100%",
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
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "center",
                      padding: "0",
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

            <Box sx={{ marginTop: "10px" }}>
              <Typography
                sx={{
                  mt: "4rem",
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
                variant="subtitle1"
              >
                Status
              </Typography>
              {Object.keys(statusFilters).map((status) => (
                <FormControlLabel
                  key={status}
                  control={
                    <Checkbox
                      checked={statusFilters[status]}
                      onChange={handleStatusFilterChange(status)}
                    />
                  }
                  label={status}
                />
              ))}
            </Box>
          </FormControl>
          <Stack
            display="flex"
            direction="row"
            spacing={2}
            sx={{ width: "100%", mt: 1 }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={applyFilters}
              sx={{
                backgroundColor: "#6E76E5",
                color: "#fff",
                ":hover": { backgroundColor: "#5862e1" },
                width: "100%",
              }}
            >
              Apply
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleFilterReset}
              sx={{
                backgroundColor: "#6E76E5",
                color: "#fff",
                ":hover": { backgroundColor: "#5862e1" },
                width: "100%",
              }}
            >
              Reset
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </>
  );
}
