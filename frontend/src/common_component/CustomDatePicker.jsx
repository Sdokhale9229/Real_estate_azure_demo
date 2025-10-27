import React from "react";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { Grid, Box, TextField, InputAdornment } from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";
import { useEmployeeWiseContext } from "../Pages/context/EmployeeWiseContext";

const CustomDatePicker = () => {
  const { startDate, setStartDate, endDate, setEndDate } =
    useEmployeeWiseContext();

  const formatDate = (date) => (date ? format(date, "dd MMM yy") : "");

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Grid container spacing={1}>
        {/* Start Date Picker */}
        <Grid item xs={12} sm={6}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              borderRadius: "4px",
              padding: "4px 8px",
              height: "40px", // Consistent height
              backgroundColor: "transparent",
            }}
          >
            <DatePicker
              label="From:"
              value={startDate}
              onChange={(newValue) => {
                if (newValue <= endDate || !endDate) {
                  setStartDate(newValue);
                } else {
                  alert("Start date cannot be after the end date.");
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="standard"
                  size="small"
                  InputProps={{
                    ...params.InputProps,
                    disableUnderline: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarTodayIcon
                          sx={{ cursor: "pointer", color: "#757575" }}
                        />
                        <Box
                          marginLeft={1}
                          sx={{
                            color: "#757575",
                            fontSize: "14px",
                            cursor: "pointer",
                          }}
                        >
                          From:
                        </Box>
                      </InputAdornment>
                    ),
                    style: {
                      fontWeight: "bold",
                      fontSize: "14px",
                      color: "#333",
                    },
                  }}
                  sx={{
                    "& .MuiInputBase-root": {
                      height: "28px", // Matches the custom input height
                      padding: 0, // Removes extra padding
                    },
                    "& .MuiInputAdornment-root": {
                      height: "28px", // Ensures adornment matches input height
                      alignItems: "center", // Align adornment to the middle
                    },
                  }}
                  value={formatDate(startDate)}
                />
              )}
            />
          </Box>
        </Grid>

        {/* End Date Picker */}
        <Grid item xs={12} sm={6}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              borderRadius: "4px",
              padding: "4px 8px",
              height: "40px", // Consistent height
              backgroundColor: "transparent",
            }}
          >
            <DatePicker
              label="To:"
              value={endDate}
              onChange={(newValue) => {
                if (newValue >= startDate || !startDate) {
                  setEndDate(newValue);
                } else {
                  alert("End date cannot be before the start date.");
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="standard"
                  InputProps={{
                    ...params.InputProps,
                    disableUnderline: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarTodayIcon
                          sx={{ cursor: "pointer", color: "#757575" }}
                        />
                        <Box
                          marginLeft={1}
                          sx={{
                            color: "#757575",
                            fontSize: "14px",
                            cursor: "pointer",
                          }}
                        >
                          To:
                        </Box>
                      </InputAdornment>
                    ),
                    style: {
                      fontWeight: "bold",
                      fontSize: "14px",
                      color: "#333",
                    },
                  }}
                  sx={{
                    height: "100%",
                    "& .MuiInputBase-root": {
                      height: "100%",
                    },
                  }}
                  value={formatDate(endDate)}
                />
              )}
            />
          </Box>
        </Grid>
      </Grid>
    </LocalizationProvider>
  );
};

export default CustomDatePicker;
