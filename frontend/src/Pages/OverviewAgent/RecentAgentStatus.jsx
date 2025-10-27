import React, { useEffect, useState } from "react";
import { Box, Grid } from "@mui/material";
import AgentStatusChart from "./EarningOfTheMonth/MultiAreaChart";
import Goals from "./Goals";
import API from "../../call_api/BaseURL";
import { useFetchAgentContext } from "./FetchAgentContext";

export default function RecentAgentStatus() {
  const { goal, isloading } = useFetchAgentContext();
  // console.log("This is the goal : ", goal);

  return (
    <Box width={"100%"}>
      <Goals
        percentage={goal.achievedPercent}
        incomeFromLastMonth={goal.lastMonth}
        incomeFromThisMonth={goal.thisMonth}
        goal={goal}
      />
    </Box>
  );
}
