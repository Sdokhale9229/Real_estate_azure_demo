import * as React from "react";
import {
  Box,
  Button,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Selector from "../../../../PreSales/PresalesComponent/Selector";
import MuiAlert from "@mui/material/Alert";

const managerData = [
  { name: "Vishal Keeni" },
  { name: "Manager 1" },
  { name: "Manager 2" },
  { name: "Manager 3" },
];

const monthData = [
  { name: "January" },
  { name: "February" },
  { name: "March" },
  { name: "April" },
  { name: "May" },
  { name: "June" },
  { name: "July" },
  { name: "August" },
  { name: "September" },
  { name: "October" },
  { name: "November" },
  { name: "December" },
];

const yearData = [
  { name: "2022" },
  { name: "2023" },
  { name: "2024" },
  { name: "2025" },
  { name: "2026" },
  { name: "2027" },
  { name: "2028" },
  { name: "2029" },
];

export default function TeamWiseGoal({ title }) {
  const [selectedManager, setSelectedManager] = React.useState("");
  const [month, setMonth] = React.useState("");
  const [year, setYear] = React.useState("");
  const [totalAmount, setTotalAmount] = React.useState("");
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [snackbarMessage, setSnackbarMessage] = React.useState("");

  const handleSubmit = () => {
    if (!selectedManager || !month || !year || !totalAmount) {
      setSnackbarMessage("All fields are required.");
      setOpenSnackbar(true);
      return;
    }
    console.log({
      selectedManager,
      month,
      year,
      totalAmount,
    });
    setSelectedManager("");
    setMonth("");
    setYear("");
    setTotalAmount("");
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };
  return (
    <>
      <Box
        mt={"0.3rem"}
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        borderRadius={3}
        bgcolor={"#fff"}
        padding={"15px"}
      >
        <Box>
          <Typography fontWeight={"600"} fontSize={"20px"} color={"#000"}>
            {title}
          </Typography>
          <Typography color={"#858585"} fontWeight={"600"} fontSize={"14px"}>
            Set Team Wise Goals
          </Typography>
        </Box>
      </Box>
      <Box
        padding={"15px"}
        display={"flex"}
        // justifyContent={"space-between"}
        flexDirection={"row"}
        flexWrap={"wrap"}
        gap={"1.5rem"}
      >
        <Stack width={"49%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            mb={"0.5rem"}
            mt={"1rem"}
            //   padding={"15px"}
          >
            Manager Name
          </Typography>
          <Selector
            data={managerData}
            selected={selectedManager}
            setSelected={setSelectedManager}
            placeholder={"Select Manager Name"}
          />
        </Stack>
        <Stack width={"49%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            mb={"0.5rem"}
            mt={"1rem"}
            //   padding={"15px"}
          >
            Month
          </Typography>
          <Selector
            data={monthData}
            selected={month}
            setSelected={setMonth}
            placeholder={"Select Month"}
          />
        </Stack>
        <Stack width={"49%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            mb={"0.5rem"}
            mt={"1rem"}
            //   padding={"15px"}
          >
            Year
          </Typography>
          <Selector
            data={yearData}
            selected={year}
            setSelected={setYear}
            placeholder={"Select Year"}
          />
        </Stack>
        <Stack width={"49%"}>
          <Typography fontWeight={"600"} mb={"0.5rem"} mt={"1rem"}>
            Total Amount
          </Typography>
          <TextField
            variant="outlined"
            placeholder="₹"
            required
            value={totalAmount}
            onChange={(e) => {
              const regex = /^[0-9,\.]+$/;
              if (e.target.value === "" || regex.test(e.target.value)) {
                setTotalAmount(e.target.value);
              }
            }}
            // onChange={(e) => setTotalAmount(e.target.value)}
            size="small"
            sx={{
              width: "100%",
              borderRadius: 5,
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "black",
                },
                "&:hover fieldset": {
                  borderColor: "#6E76E5",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#6E76E5",
                },
              },
            }}
          />
        </Stack>
      </Box>
      <Box display={"flex"} justifyContent={"center"}>
        <Button
          onClick={handleSubmit}
          autoFocus
          variant="contained"
          sx={{
            mb: "2rem",
            mt: "2rem",
            borderRadius: "10px",
            fontSize: "1rem",
            paddingX: "1rem",
            bgcolor: "#6E76E5",
            width: "225.79px",
          }}
        >
          Save
        </Button>
      </Box>
      {/* Snackbar for alert message */}
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        open={openSnackbar}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
      >
        <MuiAlert
          onClose={handleCloseSnackbar}
          severity="error"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>
    </>
  );
}
