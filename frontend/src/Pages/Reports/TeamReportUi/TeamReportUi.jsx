import { useEffect, useState } from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import TeamReportHeader from "./TeamReportComp/TeamReportHeader";
import API from "../../../call_api/BaseURL";
import { post } from "../../../call_api/Services";
import { Box, Stack } from "@mui/material";
import TeamReportChart from "./TeamReportComp/TeamReportChart";

export default function TeamReportUi() {
  const [dashboardData, setDashboardData] = useState("");
  const [topLeads, setTopLeads] = useState("");
  const [salesActivity, setSalesActivity] = useState([]);

  const dashBoardApicCall = async () => {
    const response = await post(API.dashboardContentAPIData, {
      emp_id: "su",
      modules: ["leads"],
    });
    setDashboardData(response.data);
    setTopLeads(response.data.Topleads);
    setSalesActivity(response.data.activities);
  };
  useEffect(() => {
    dashBoardApicCall();
  }, []);

  // console.log('dashboardData', dashboardData);

  return (
    <DashboardLayout>
      <TeamReportHeader dashboardData={dashboardData} />
      <Stack direction={"row"} spacing={0.5}>
        <Box width={"100%"}>
          <TeamReportChart topLeads={topLeads} salesActivity={salesActivity} />
        </Box>
      </Stack>
    </DashboardLayout>
  );
}
