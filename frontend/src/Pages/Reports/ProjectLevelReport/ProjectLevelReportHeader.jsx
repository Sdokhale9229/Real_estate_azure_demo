import { Box, Button, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from "@mui/material";
import React, { useState } from "react";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import Selector from "../../../Pages/PreSales/PresalesComponent/Selector";
import CustomDatePicker from "./CustomDatePicker";
import { useProjectLevelContext } from "../../context/ProjectLevelContext";

export default function ProjectLevelReportHeader() {
    const [project, setProject] = useState("");
  const {   
    projectList,
    currentSelected,
    setCurrentSelected,
    fetchProjectTableList,
    startDate,
    endDate,
  } = useProjectLevelContext();

  console.log("This is coming in project list", projectList.Property);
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
      property_id: project,
      from_date: convertDateToCustomFormat(startDate),
      to_date: convertDateToCustomFormat(endDate),
    };
    fetchProjectTableList(data);
  };

  const handleChange = (event) => {
    setProject(event.target.value);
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
          <Box display={"flex"} alignItems={"center"} justifyContent={"center"}>
            <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
              Project Level Report
            </Typography>
          </Box>
          <Box>
            <Stack
              direction={"row"}
              justifyContent={"end"}
              spacing={1}
              width={"100%"}
            >
              <Box minWidth={"205px"}>
              <FormControl fullWidth>
  <InputLabel id="select-project-label">Select Project</InputLabel>
  <Select
    id="select-project"
    value={project} // Use state for controlled value
    label="Select Project"
    onChange={handleChange} // Function to handle selection change
  >
    {projectList.map((option) => (
      <MenuItem key={option.pid} value={option.pid}>
        {option.Property}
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
                  "&.Mui-disabled": {
                    background: "#d3d3d3", // Custom background color for the disabled state
                    color: "#a0a0a0", // Custom text color for the disabled state
                  },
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