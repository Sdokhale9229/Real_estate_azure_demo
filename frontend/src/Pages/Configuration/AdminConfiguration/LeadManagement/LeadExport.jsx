import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import API from "../../../../call_api/BaseURL";
import { Snackbar, Alert, Typography, Button } from "@mui/material";
import { Box, Stack } from "@mui/system";
import PreSalesFilter from "../../../PreSales/PresalesComponent/PreSalesFilter";
import LeadPreSalesFilter from "./LeadPreSalesFilter";

const LeadExport = () => {
  const [data, setData] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // 'success' or 'error'

  // useEffect(() => {
  //   const fetchLeads = async () => {
  //     console.log("Running export");

  //     try {
  //       const payload = {
  //         emp_ids: 100001, // emp_ids should be an array
  //         page_size: 10000,
  //       };

  //       const response = await fetch(API.fetchPagination, {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify(payload),
  //       });

  //       if (!response.ok) {
  //         throw new Error("Failed to fetch leads");
  //       }

  //       const result = await response.json();
  //       console.log("API response:", result.data.LeadsData);

  //       // Convert result to Excel and trigger download
  //       const ws = XLSX.utils.json_to_sheet(result.data.LeadsData);
  //       const wb = XLSX.utils.book_new();
  //       XLSX.utils.book_append_sheet(wb, ws, "Leads");
  //       XLSX.writeFile(wb, "leads.xlsx");
  //       setData(result.data.LeadsData);

  //       // Show success snackbar
  //       setSnackbarMessage("Leads exported successfully!");
  //       setSnackbarSeverity("success");
  //       setSnackbarOpen(true);
  //     } catch (error) {
  //       console.error("Error fetching leads:", error);

  //       // Show error snackbar
  //       setSnackbarMessage("Failed to export leads. Please try again.");
  //       setSnackbarSeverity("error");
  //       setSnackbarOpen(true);
  //     }
  //   };

  //   fetchLeads();
  // }, []);

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      {" "}
      {/* <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar> */}
      <Box
        height={"75vh"}
        // border={"1px solid #6E76E5"}
        borderTop={"none"}
        // p={"16px"}
        borderRadius={"8px"}
      >
        <div>
          <Box
            mb={2}
            bgcolor={"#FFFFFF"}
            // mr={"3px"}
            padding={2}
            borderRadius={"10px"}
            boxShadow="rgba(0, 0, 0, 0.4) 0px 2px 4px, hsla(0, 0.00%, 0.00%, 0.30) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset"
            sx={{
              // marginTop: { xs: 0, sm: -1.5 },
              background: "rgba(255, 255, 255, 0.2)", // Semi-transparent background
              backdropFilter: "blur(10px)", // Blur effect
              WebkitBackdropFilter: "blur(10px)", // Safari support
              border: "1px solid rgba(255, 255, 255, 0.3)", // Subtle white border
              borderRadius: "8px", // Rounded corners
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", // Soft shadow for depth
              padding: "20px 20px",
              zIndex: 10,
              borderTop: "8px solid #6E76E5",
            }}
            border={2}
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              // border={2}
              alignContent={"center"}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "16px", sm: "22px" },
                    fontWeight: "600",
                    color: "#000",
                  }}
                >
                  Export Leads
                </Typography>
              </Box>
            </Stack>
            {/* <Stack direction={"row"} gap={2}>
              <Button
                variant="contained"
                // onClick={handleSubmit}
                sx={{
                  // width: "200px",
                  borderRadius: "10px",
                  boxShadow:
                    "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
                  // marginTop: "1rem",
                  padding: "10px 30px",
                  backgroundColor: "black",
                }}
              >
                Reset Filter
              </Button>
              <Button
                variant="contained"
                // onClick={handleSubmit}
                sx={{
                  // width: "200px",
                  borderRadius: "10px",
                  boxShadow:
                    "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
                  // marginTop: "1rem",
                  padding: "10px 30px",
                }}
              >
                Export
              </Button>
            </Stack> */}
          </Box>
          <LeadPreSalesFilter />
        </div>
      </Box>
    </>
  );
};

export default LeadExport;
