import { Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import React from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import { useNavigate } from "react-router-dom";
import API from "../../../call_api/BaseURL";
import FollowupList from "./FollowReportComponents/FollowupList";
import { Box, Stack } from "@mui/system";
import FollowReportHeader from "./FollowReportComponents/FollowReportHeader";
import { CallingContextProvider } from "../../../Pages/context/CallingContext";

const EmployeeWiseCallReport = () => {
  const navigate = useNavigate();
  return (
    <>
      <DashboardLayout>
        <CallingContextProvider>
          <Button
            onClick={() => {
              navigate(API.routerLink + "/reports");
            }}
            startIcon={<ArrowBackIcon />}
            variant="contained"
            sx={{
              mb: "0.5rem",
              fontSize: "16px",
              fontWeight: "bold",
              backgroundColor: "#6E76E5",
              color: "#fff",
              textTransform: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
              "&:hover": {
                backgroundColor: "#5a64d1",
              },
            }}
          >
            Back to Reports
          </Button>

          <FollowReportHeader />
          <Stack direction={"row"} spacing={0.5}>
            <Box width={"100%"}>
              <FollowupList />
            </Box>

            {/* {showcard ? <StraightCard /> : ""} */}
          </Stack>
        </CallingContextProvider>
      </DashboardLayout>
    </>
  );
};

export default EmployeeWiseCallReport;
