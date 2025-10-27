import {
  Box,
  Button,
  Divider,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Modal,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import API from "../../../../call_api/BaseURL";
import React, { useState } from "react";
import { theme } from "../../../../common_component/Theme";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { useNavigate } from "react-router-dom";
// import { useEmployeeLeadContext } from "../../../context/EmployeeLeadContext";
import Selector from "../../../PreSales/PresalesComponent/Selector";
import CustomDatePicker from "./CustomDatePicker";
import { useEmployeeLeadCallContext } from "../../../context/EmployeeLeadCallContext";
import { useCallingContext } from "../../../context/CallingContext";

export default function FollowReportHeader({ dashboardData }) {
  const {
    agentList,
    currentSelected,
    setCurrentSelected,
    fetchCallingTableList,
    startDate,
    endDate,
    agent,
    setAgent,
  } = useCallingContext();

  const convertDateToCustomFormat = (dateString) => {
    if (dateString) {
      const dateObject = new Date(dateString);

      // Check if the date is valid
      if (isNaN(dateObject)) {
        throw new Error("Invalid date string");
      }

      const year = dateObject.getFullYear();
      const month = String(dateObject.getMonth() + 1).padStart(2, "0"); // Month is 0-based
      const day = String(dateObject.getDate()).padStart(2, "0");

      return `${year}-${month}-${day}`;
    }
  };

  const handleFilterSubmit = () => {
    const data = {
      agents: agent, // Use the selected agent
      from_date: convertDateToCustomFormat(startDate),
      to_date: convertDateToCustomFormat(endDate),
    };
    fetchCallingTableList(data); // Pass the object here
  };

  const handleChange = (event) => {
    setAgent(event.target.value);
  };

  return (
    <>
      <Box
        bgcolor={"#FFFFFF"}
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        mr={"3px"}
        padding={2}
        borderRadius={"6px"}
        border={"0.1px solid #C8C8C8"}
        mb={"3px"}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexDirection={["column", "row"]}
        >
          <Box>
            <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
              Agent Call Report
            </Typography>
          </Box>
          <Box>
            <Stack
              direction={"row"}
              justifyContent={"end"}
              spacing={1}
              width={"100%"}
            >
              <Box minWidth={"260px"}>
                <FormControl fullWidth>
                  <InputLabel id="select-project-label">
                    Select Agent
                  </InputLabel>
                  <Select
                    id="select-project"
                    value={agent} // Use state for controlled value
                    label="Select Agent"
                    onChange={handleChange} // Function to handle selection change
                  >
                    {agentList.map((option) => (
                      <MenuItem key={option.id} value={option.agent.id}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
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
                }}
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
