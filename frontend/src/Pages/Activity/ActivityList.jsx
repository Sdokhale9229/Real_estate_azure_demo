import React, { useEffect, useState } from "react";
import DashboardLayout from "../../component/DashboardLayout";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Pagination,
  Stack,
} from "@mui/material";

import { theme } from "../../common_component/Theme";
import FilterAltIcon from "@mui/icons-material/FilterAlt";

import FilterData from "../../common_component/FilterData";
import API from "../../call_api/BaseURL";

export default function ActivityList() {
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activityData, setActivityData] = useState([]);
  const [totalPages, setTotalPages] = useState(0); // Added state to manage total pages
  const [dataCount, setDataCount] = useState(0);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  // Function to fetch data using POST method with fetch
  const activitiAPIData = async (pageNumber = 1) => {
    try {
      const response = await fetch(API.fetchActivityListData, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          page_number: pageNumber,
        }),
      });

      const data = await response.json();

      if (data.status === true) {
        console.log("Fetched activity data:", data.data.history);
        setActivityData(data.data.history);
        setTotalPages(data.data.PageCount); // Set total pages from response
        setDataCount(data.data.DataCount);
      } else {
        console.error("Failed to fetch data");
      }
    } catch (error) {
      console.error("Error fetching activity data:", error);
    }
  };

  useEffect(() => {
    activitiAPIData();
  }, []);

  const handlePageChange = (event, pageNumber) => {
    setCurrentPage(pageNumber); // Update current page on pagination change
    activitiAPIData(pageNumber); // Fetch the selected page's data
  };

  const handleFilteredResults = (results) => {
    setFilteredLeads(results); // Update the parent state with the filtered results
    setCurrentPage(1);
    console.log("Filtered Results ", results);
  };

  const displayData = filteredLeads.length > 0 ? filteredLeads : activityData;

  return (
    <DashboardLayout>
      <Box>
        <Box
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          borderRadius={"8px"}
          bgcolor={"#fff"}
        >
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            padding={"15px"}
            margin={"5px"}
          >
            <Box>
              <Typography variant="h5" fontWeight={"600"} fontSize={"25px"}>
                Activity
              </Typography>
              <Typography
                fontSize={"12px"}
                color={"#858585"}
                fontWeight={"600"}
              >
                Manage your Activity details
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          borderRadius={"8px"}
          marginTop={"10px"}
          bgcolor={"#fff"}
        >
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            padding={"15px"}
            borderRadius={"8px"}
            marginTop={"10px"}
          >
            <Box fontFamily={"sans-serif"}>
              <Typography fontSize={"20px"} fontWeight={"600"}>
                List of Activity
              </Typography>
              <Typography
                fontSize={"16px"}
                fontWeight={"600"}
                color={"#858585"}
              >
                Total Activities - {dataCount || 0}
              </Typography>
            </Box>
            <Box>
              <Button
                sx={{
                  background: "#F3F4FF",
                  color: "#000",
                  border: "0.2px solid #000",
                  marginRight: "15px",
                }}
                onClick={toggleDrawer(true)}
              >
                <FilterAltIcon /> Filter
              </Button>

              <FilterData
                drawerOpen={drawerOpen}
                toggleDrawer={toggleDrawer}
                setFilteredLeads={handleFilteredResults}
                setDrawerOpen={setDrawerOpen}
                setActivityData={setActivityData}
              />
            </Box>
          </Box>

          {/* Conditional rendering for empty filtered data */}
          {filteredLeads.length === 0 && activityData.length === 0 ? (
            <Typography
              sx={{
                textAlign: "center",
                color: "red",
                fontSize: "20px",
                fontWeight: "600",
              }}
            >
              No Data Found
            </Typography>
          ) : (
            <>
              <TableContainer
                sx={{
                  overflowX: "auto",
                  overflowY: "auto",
                  height: "60vh",
                  "&::-webkit-scrollbar": {
                    width: "8px",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: theme.background,
                    borderRadius: "8px",
                  },
                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "#f1f1f1",
                  },
                }}
              >
                <Table>
                  <TableHead sx={{ whiteSpace: "nowrap" }}>
                    <TableRow>
                      {displayData[0] != null
                        ? Object.keys(displayData[0]).map((header, index) => (
                            <TableCell
                              key={index}
                              sx={{
                                fontSize: "14px",
                                fontWeight: "600",
                                color: "#000000",
                              }}
                            >
                              {header}
                            </TableCell>
                          ))
                        : null}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {displayData &&
                      displayData.map((lead, index) => (
                        <TableRow key={index}>
                          {Object.entries(lead).map(([key, value], ind) => (
                            <TableCell
                              key={ind}
                              sx={{
                                width: key === "Remark" ? "150px" : "auto",
                                flexWrap: key === "Remark" ? "wrap" : "nowrap",
                                fontSize: "14px",
                                fontWeight: "300",
                                color: "#000000",
                              }}
                            >
                              {value || "-"}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box
                display={"flex"}
                justifyContent={"space-between"}
                marginTop="20px"
                p={1}
              >
                <Typography
                  color={"#000000"}
                  fontSize={"14px"}
                  fontWeight={"600"}
                >
                  Page {currentPage || 0} of {totalPages || 0}
                </Typography>
                <Stack spacing={2}>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={handlePageChange}
                    variant="outlined"
                    shape="rounded"
                    sx={{
                      "& .MuiPaginationItem-root": {
                        color: "#000",
                        borderColor: "none",
                      },
                      "& .Mui-selected": {
                        backgroundColor: "#6E76E5 !important",
                        color: "#fff",
                        borderColor: "none",
                      },
                      "& .MuiPaginationItem-page:hover": {
                        backgroundColor: "rgba(110, 118, 229, 0.08)",
                      },
                    }}
                  />
                </Stack>
              </Box>
            </>
          )}
        </Box>
      </Box>
    </DashboardLayout>
  );
}
