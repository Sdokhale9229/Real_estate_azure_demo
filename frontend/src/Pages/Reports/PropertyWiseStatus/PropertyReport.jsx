import { useEffect, useState } from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import API from "../../../call_api/BaseURL";
import { post } from "../../../call_api/Services";
// import CallVolumeChart from "./CallReportComponents/CallReportChart";
import { Box, Button, Stack } from "@mui/material";
import PropertyReportHeader from "./PropertyReportComponents/PropertyReportHeader";
import PropertyList from "./PropertyReportComponents/PropertyList";
import { PropertyWiseReportContextProvider } from "../../context/PropertyWiseReport";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function PropertyReport() {
  const [showcard, setShowcard] = useState(false);
  const [dashboardData, setDashboardData] = useState("");
  const navigate = useNavigate();

  const dashBoardApicCall = async () => {
    const response = await post(API.dashboardContentAPIData, {
      emp_id: "su",
      modules: ["leads"],
    });
    setDashboardData(response.data);
    // setTopLeads(response.data.Topleads);
    // setSalesActivity(response.data.activities);
  };
  useEffect(() => {
    dashBoardApicCall();
  }, []);

  const showStraightCard = (data) => {
    setShowcard(data);
  };

  return (
    <DashboardLayout>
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
      <PropertyWiseReportContextProvider>
        <PropertyReportHeader dashboardData={dashboardData} />
        <Stack direction={"row"} spacing={0.5}>
          <Box width={"100%"}>
            <PropertyList showStraightCard={showStraightCard} />
          </Box>
        </Stack>
      </PropertyWiseReportContextProvider>
    </DashboardLayout>
  );
}
