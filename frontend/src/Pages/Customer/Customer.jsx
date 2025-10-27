import React from "react";
import CitiesAndPropertyInvestor from "./CitiesAndPropertyInvestor";
import DashboardLayout from "../../component/DashboardLayout";
import Dashboard from "./Dashboard";
import { Box, Grid } from "@mui/material";
import RecentCustomersInvest from "./RecentCustomersInvest";

export default function Customer() {
  return (
    <DashboardLayout>
      <CitiesAndPropertyInvestor />
      <RecentCustomersInvest />
      <Dashboard />
    </DashboardLayout>
  );
}
