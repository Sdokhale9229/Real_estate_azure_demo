import { Box, Button, Stack, Typography } from "@mui/material";
import React, { useState } from "react";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import Selector from "../../../PreSales/PresalesComponent/Selector";

import CustomDatePicker from "./CustomDatePicker";
import { usePropertyWiseReportContext } from "../../../context/PropertyWiseReport";

export default function PropertyReportHeader({ dashboardData }) {
  const {
    propertyWiseList,
    currentSelected,
    setCurrentSelected,
    fetchEmployeeLeadTableData,
    startDate,
    endDate,
  } = usePropertyWiseReportContext();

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
      property_id: currentSelected.id,
      from_date: convertDateToCustomFormat(startDate),
      to_date: convertDateToCustomFormat(endDate),
    };
    fetchEmployeeLeadTableData(data);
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
        // border={2}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexDirection={["column", "row"]}
        >
          <Box
            // border={2}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
          >
            <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
              Property Lead Status Report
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
                <Selector
                  data={propertyWiseList}
                  selected={currentSelected}
                  setSelected={setCurrentSelected}
                  placeholder={"Select Property"}
                  height={"50px"}
                  borderColor="lightgray"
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
