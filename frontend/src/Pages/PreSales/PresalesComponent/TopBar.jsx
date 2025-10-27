import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DateRangeIcon from "@mui/icons-material/DateRange";
import API from "../../../call_api/BaseURL";
import { useNavigate } from "react-router-dom";
import { exportExcel } from "../../../common_component/ExportExcel";
import { useSelectedRowContext } from "./preSales_Context/SelectedRowContext";
import ImportCSVModal from "./ImportCSVModal";
import { useLeadIDContext } from "./preSales_Context/LeadIdContext";
import AddNewLeadModal from "./AddNewLeadModal";
import { userInfo } from "../../../common_component/CurrentUserDetails";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext";
import { useWidthContext } from "../../../context/widthContext";
import LeadManagementHeader from "./LeadManagementHeader";

function TopBar() {
  const navigate = useNavigate();
  const { finalData, selectedLeadId } = useFinalDataContext();
  const handleCalendarClick = () => {
    navigate(API.routerLink + "/preSales/calendarView");
  };
  const { screenWidth } = useWidthContext();
  const [AddOpen, setAddOpen] = React.useState(false);
  const handleAddOpen = () => setAddOpen(true);
  const handleAddClose = () => setAddOpen(false);
  const [addLeadListDetails, setAddLeadListDetails] = React.useState({});
  const [addOtherDetails, setAddOtherDetails] = React.useState({});
  const [labelsLeadListDetails, setLabelsLeadListDetails] = React.useState({});
  const [typesLeadListDetails, setTypesLeadListDetails] = React.useState({});
  const [labelsOtherDetails, setLabelsOtherDetails] = React.useState({});
  const [typesOtherDetails, setTypesOtherDetails] = React.useState({});
  const { selectedRows, setSelectedRows } = useSelectedRowContext(); //context provier
  // console.log(selectedRows);

  const handleLeadListDetailChange = (e) => {
    const { name, value } = e.target;
    setAddLeadListDetails((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleOtherDetailsChange = (e) => {
    const { name, value } = e.target;
    setAddOtherDetails((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // useEffect(() => {
  //   addLeadsApiCall();
  // }, []);

  const getInputType = (sqlType) => {
    if (!sqlType) {
      return "text";
    }
    if (sqlType.startsWith("varchar")) {
      return "text";
    } else if (sqlType === "date") {
      return "date";
    } else if (sqlType === "datetime") {
      return "datetime-local";
    } else if (sqlType === "int(11)") {
      return "number";
    }
    return "text";
  };

  const handleExport = () => {
    console.log("this is coming in export excel", selectedRows);
    // Directly filter leadData based on selectedRows IDs
    const selectedLeads = finalData.filter((lead) => {
      // Check if the leadID matches any ID in selectedRows
      return selectedRows.some((selectedID) => selectedID === lead.LeadID);
    });

    const onlySelected = selectedLeads.length > 0 ? selectedLeads : finalData;

    exportExcel({ data: onlySelected, filename: "leads Data" });
  };

  return (
    <>
      {!selectedLeadId && (
        <>
          {screenWidth <= 480 ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                bgcolor={"#FFFFFF"}
                boxShadow="rgba(100, 100, 111, 0.2) 0px 7px 29px 0px"
                paddingX={2}
                paddingY={1}
                borderRadius={"10px"}
                // border={"0.1px solid #C8C8C8"}
                mb={"0.5rem"}
                width={"100vw"}
                borderTop={"5px solid #6E76E5"}
              >
                <Stack
                  direction={"row"}
                  justifyContent={"space-between"}
                  flexDirection={"row"}
                  alignItems={"center"}
                >
                  <Box
                    width={"95%"}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "start",
                      justifyContent: "center",
                    }}
                  >
                    <Typography
                      fontSize={"16px"}
                      fontWeight={"600"}
                      color={"#000"}
                    >
                      Lead Management
                    </Typography>
                    <Typography
                      fontSize={"12px"}
                      fontWeight={"600"}
                      color={"#858585"}
                      sx={{
                        "@media (max-width: 600px)": {},
                      }}
                    >
                      Monitor your sales progress to increase your
                      salesvhgcsghgg
                    </Typography>
                  </Box>

                  {/* <Box>
                           <Stack direction={"row"} width={"100%"}>
                             <IconButton
                               sx={{
                                 color: "#6E76E5",
                                 fontWeight: "600",
                               }}
                               onClick={handleCalendarClick}
                             >
                               <DateRangeIcon sx={{ fontSize: "1.5rem" }} />
                             </IconButton>
                           </Stack>
                         </Box> */}
                </Stack>
              </Box>
            </Box>
          ) : (
            <LeadManagementHeader
              onAddLead={handleAddOpen}
              onCalendarView={handleCalendarClick}
              onExport={handleExport}
            />
          )}
        </>
      )}
    </>
  );
}

export default TopBar;
