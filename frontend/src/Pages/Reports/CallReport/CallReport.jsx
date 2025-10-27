import { useEffect, useState } from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import CallReportHeader from "./CallReportComponents/CallReportHeader";
import API from "../../../call_api/BaseURL";
import { post } from "../../../call_api/Services";
import BasicLineChart from "./CallReportComponents/CallReportChart";
import CallReportAchieverComponent from "./CallReportComponents/CallReportAchieverComponent";
import StraightCardComponent from "./CallReportComponents/StraightCardComponent";
import CallVolumeChart from "./CallReportComponents/CallReportChart";
import { Box, Stack } from "@mui/material";

export default function CallReport() {
  const [dashboardData, setDashboardData] = useState("");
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
  return (
    <DashboardLayout>
      <CallReportHeader dashboardData={dashboardData} />
      <Stack direction={'row'} spacing={0.5}>
        <Box width={'100%'}>
          <CallVolumeChart />
          <CallReportAchieverComponent />
        </Box>

        <StraightCardComponent />
      </Stack>
    </DashboardLayout>
  );
}
