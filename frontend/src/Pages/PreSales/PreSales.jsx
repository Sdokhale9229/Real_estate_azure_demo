import React, { useEffect } from "react";
import DashboardLayout from "../../component/DashboardLayout";
import TopBar from "./PresalesComponent/TopBar";
import DataCard from "./PresalesComponent/DataCard";
import LeadsData from "./PresalesComponent/LeadsData";
import { CallStatusWebSocketProvider } from "./PresalesComponent/preSales_Context/CallStatusWebSocket";
import { SelectedRowContextProvider } from "./PresalesComponent/preSales_Context/SelectedRowContext";
import { ImportContextProvider } from "./PresalesComponent/preSales_Context/ImportContext";
import { StatusContextProvider } from "./PresalesComponent/preSales_Context/StatusContext";
import { SearchQueryContextProvider } from "./PresalesComponent/preSales_Context/SearchQueryContext";
import { LeadIDContextProvider } from "./PresalesComponent/preSales_Context/LeadIdContext";
import {
  FinalDataContextProvider,
  useFinalDataContext,
} from "./PresalesComponent/preSales_Context/FinalDataContext";
import { useWidthContext } from "../../context/widthContext";
import { Box } from "@mui/material";
import { useEmpCodeContext } from "../context/EmpCode";
import { useLocation } from "react-router-dom";
import useFetchPreSalesData from "./PresalesComponent/hooks/useFetchPreSalesCard";
import { useDataCardContext } from "./PresalesComponent/preSales_Context/DataCardContext";
import { ReassignContextProvider } from "./PresalesComponent/preSales_Context/ReassignContext";

//leads data
const leadData = [];

function PreSales() {
  const { screenWidth, setScreenWidth } = useWidthContext();
  const { fetchLeadsData, finalData, fetchPreSalesCardData } =
    useFinalDataContext();

  useEffect(() => {
    fetchLeadsData();
  }, []);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  useEffect(() => {
    fetchPreSalesCardData();
  }, []);

  return (
    <DashboardLayout>
      <Box>
        <StatusContextProvider>
          <LeadIDContextProvider>
            <CallStatusWebSocketProvider>
              <SearchQueryContextProvider>
                <SelectedRowContextProvider>
                  <ImportContextProvider>
                    <ReassignContextProvider>
                      <TopBar leadData={leadData} />
                      <DataCard />
                      <LeadsData />
                    </ReassignContextProvider>
                  </ImportContextProvider>
                </SelectedRowContextProvider>
              </SearchQueryContextProvider>
            </CallStatusWebSocketProvider>
          </LeadIDContextProvider>
        </StatusContextProvider>
      </Box>
    </DashboardLayout>
  );
}

export default PreSales;
