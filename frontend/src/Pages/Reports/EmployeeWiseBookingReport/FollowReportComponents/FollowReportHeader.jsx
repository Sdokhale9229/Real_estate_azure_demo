import {
  Box,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Modal,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { theme } from "../../../../common_component/Theme";
import API from "../../../../call_api/BaseURL";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { useNavigate } from "react-router-dom";
import CustomDatePicker from "../../../../common_component/CustomDatePicker";
import Selector from "../../../PreSales/PresalesComponent/Selector";
import { useEmployeeWiseContext } from "../../../context/EmployeeWiseContext";
// import CustomDatePicker from "../../../../common_component/CustomDatePicker";

export default function FollowReportHeader({ dashboardData }) {
  const {
    employeeWiseList,
    currentSelected,
    setCurrentSelected,
    fetchEmployeeListData,
    startDate,
    endDate,
  } = useEmployeeWiseContext();

  const options = [
    { text: "Overall Team", route: API.routerLink + "/follow-report" },
    { text: "Self", route: API.routerLink + "/follow-report" },
    { text: "Self + Team", route: API.routerLink + "/follow-report" },
    { text: "Team", route: API.routerLink + "/follow-report" },
  ];
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const convertDateToCustomFormat = (dateString) => {
    const dateObject = new Date(dateString);

    // Check if the date is valid
    if (isNaN(dateObject)) {
      throw new Error("Invalid date string");
    }

    const year = dateObject.getFullYear();
    const month = String(dateObject.getMonth() + 1).padStart(2, "0"); // Month is 0-based
    const day = String(dateObject.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const handleFilterSubmit = () => {
    const data = {
      emp_id: currentSelected.id,
      from_date: convertDateToCustomFormat(startDate),
      to_date: convertDateToCustomFormat(endDate),
    };
    fetchEmployeeListData(data);
  };

  return (
    <>
      <Box
        sx={{
          // border:"2px solid red",
          bgcolor: "#FFFFFF",
          boxShadow: "rgba(0, 0, 0, 0.15) 0px 2px 8px",
          mr: "3px",
          padding: 2,
          borderRadius: "6px",
          border: "0.1px solid #C8C8C8",
          mb: "3px",
        }}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexDirection={["column", "row"]}
        >
          <Box display={"flex"} alignItems={"center"} justifyContent={"center"}>
            <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
              Employee Wise Report
            </Typography>
            {/* <Typography
              fontSize={"12px"}
              fontWeight={"600"}
              color={"#858585"}
              sx={{
                "@media (max-width: 600px)": {
                  mb: "20px",
                },
              }}
            >
              Lead Follow-Up
            </Typography> */}
          </Box>
          <Box>
            <Stack
              direction={"row"}
              justifyContent={"end"}
              spacing={1}
              width={"100%"}
            >
              <Box minWidth={"205px"} border={2}>
                <Selector
                  data={employeeWiseList}
                  selected={currentSelected}
                  setSelected={setCurrentSelected}
                  placeholder={"Select Employee"}
                  height={"50px"}
                  borderColor="lightgray"
                  // label={"Select Employee"}
                />
              </Box>
              <Box width={"100%"}>
                <CustomDatePicker />
              </Box>
              <Button
                sx={{
                  background: "#6E76E5",
                  color: "#fff",
                  marginRight: "15px",
                  width: "15%",
                  "&.Mui-disabled": {
                    background: "#d3d3d3", // Custom background color for the disabled state
                    color: "#a0a0a0", // Custom text color for the disabled state
                  },
                }}
                disabled={currentSelected === null}
                onClick={handleFilterSubmit}
              >
                <FilterAltIcon sx={{ flexGrow: 1 }} /> Filter
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Box>
    </>
  );
}
