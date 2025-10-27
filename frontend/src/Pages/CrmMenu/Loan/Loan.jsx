import React, { useEffect, useLayoutEffect, useState } from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  FormControl,
  FormLabel,
  Modal,
  Input,
  Stack,
  Pagination,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { theme } from "../../../common_component/Theme";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import API from "../../../call_api/BaseURL";
import { exportExcel } from "../../../common_component/ExportExcel";
import FilterData from "../../../common_component/FilterData";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import { Link } from "react-router-dom";
import { get } from "../../../call_api/Services";
import { user } from "../../../common_component/CurrentUserDetails";
export default function Loan() {
  // const user = JSON.parse(Cookies.get("userInfo"));
  const [loading, setLoading] = useState(true); // Loading state
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectToogle = () => {
    setSelectAll(!selectAll);
  };

  const [AddOpen, setAddOpen] = React.useState(false);
  const handleAddOpen = () => setAddOpen(true);
  const handleAddClose = () => setAddOpen(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const [addLeadListDetails, setAddLeadListDetails] = React.useState({});
  const [labelsLeadListDetails, setLabelsLeadListDetails] = React.useState({});
  const [typesLeadListDetails, setTypesLeadListDetails] = React.useState({});
  const [isLoading, setIsLoading] = React.useState(true);

  const [addOtherDetails, setAddOtherDetails] = React.useState({});
  const [labelsOtherDetails, setLabelsOtherDetails] = React.useState({});
  const [typesOtherDetails, setTypesOtherDetails] = React.useState({});

  const addLeadsApiCall = async () => {
    // Simulate an API call with a static response
    const response = {
      status: true,
      statusCode: 200,
      message: "Lead form structure fetched successfully.",
      data: {
        leadlist_details: {
          lead_id: "varchar(128)",
          lead_fname: "varchar(256)",
          lead_lname: "varchar(256)",
          mobile_no: "varchar(256)",
          email_id: "varchar(256)",
          dob: "date",
          assigned_to: "varchar(128)",
          assigned_by: "varchar(128)",
          lead_nodule: "varchar(128)",
          channel: "varchar(128)",
          lead_entry_date: "datetime",
          lead_last_update_date: "datetime",
        },
        other_details: {
          lead_id: "varchar(128)",
          lead_fname: "varchar(256)",
          lead_lname: "varchar(256)",
          mobile_no: "varchar(256)",
          // email_id: "varchar(256)",
          // dob: "date",
          // assigned_to: "varchar(128)",
          // assigned_by: "varchar(128)",
          // lead_nodule: "varchar(128)",
          // channel: "varchar(128)",
          // lead_entry_date: "datetime",
          // lead_last_update_date: "datetime",
        },
      },
    };

    try {
      // const response = await post(API.addLeadsForm, {
      //   action: "fetchFormFields",
      //   module_name: "leads"
      // });

      // Extract data and labels from the response
      const dataLeadListDetails = response.data.leadlist_details;
      const initialFormDataLeadListDetails = {};
      const fieldLabelsLeadListDetails = {};
      const fieldTypesLeadListDetails = {};

      const dataOtherDetails = response.data.other_details;
      const initialFormDataOtherDetails = {};
      const fieldLabelsOtherDetails = {};
      const fieldTypesOtherDetails = {};

      Object.keys(dataLeadListDetails).forEach((key) => {
        initialFormDataLeadListDetails[key] = "";
        fieldLabelsLeadListDetails[key] = key
          .replace(/_/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase());
        fieldTypesLeadListDetails[key] = dataLeadListDetails[key];
      });

      Object.keys(dataOtherDetails).forEach((key) => {
        initialFormDataOtherDetails[key] = "";
        fieldLabelsOtherDetails[key] = key
          .replace(/_/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase());
        fieldTypesOtherDetails[key] = dataOtherDetails[key];
      });

      setAddLeadListDetails(initialFormDataLeadListDetails);
      setLabelsLeadListDetails(fieldLabelsLeadListDetails);
      setTypesLeadListDetails(fieldTypesLeadListDetails);

      setAddOtherDetails(initialFormDataOtherDetails);
      setLabelsOtherDetails(fieldLabelsOtherDetails);
      setTypesOtherDetails(fieldTypesOtherDetails);

      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const [filteredLeads, setFilteredLeads] = useState([]);

  useEffect(() => {
    setFilteredLeads();
    addLeadsApiCall();
  }, []);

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

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 50;

  const [loanData, setLoanData] = useState([]);

  const crmData = async () => {
    setLoading(true);
    const params = {
      user_emp_id: user.emp_id,
      user_emp_code: user.emp_code,
      user_post: user.post,
      user_admin_type: user.admin_type,
    };
    try {
      const response = await get(API.crm_lms_reports_data, params);
      setLoanData(response.loan_data);
      console.log(response.loan_data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useLayoutEffect(() => {
    crmData();
    setCurrentPage(1);
  }, []);

  const handlePageChange = (event, pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const totalPages = Math.ceil(loanData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = loanData?.slice(startIndex, endIndex);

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
            sx={{
              "@media (max-width: 600px)": {
                flexDirection: "column",
              },
            }}
          >
            <Box
              sx={{
                "@media (max-width: 600px)": {
                  mb: 2,
                },
              }}
            >
              <Typography variant="h5" fontWeight={"600"} fontSize={"25px"}>
                Loan
              </Typography>
              <Typography
                fontSize={"12px"}
                color={"#858585"}
                fontWeight={"600"}
              >
                Manage your loan lead details
              </Typography>
            </Box>
            <Box
              gap={"8px"}
              sx={{
                "@media (max-width: 600px)": {
                  display: "flex",
                  justifyContent: "space-between",
                },
              }}
            >
              <Button
                sx={{
                  backgroundColor: "#F3F4FF",
                  color: "#000000",
                  border: "0.2px solid black",
                  marginRight: "18px",
                  "@media (max-width: 600px)": {
                    width: "100%",
                  },
                }}
                onClick={handleAddOpen}
              >
                Add <AddIcon />
              </Button>
              <Button
                sx={{
                  backgroundColor: "#6E76E5",
                  color: "#fff",
                  ":hover": { backgroundColor: "#5862e1" },
                  "@media (max-width: 600px)": {
                    width: "100%",
                  },
                }}
                onClick={() =>
                  exportExcel({ data: loanData, filename: "loan_lead_details" })
                }
              >
                Export{" "}
                <SystemUpdateAltIcon
                  sx={{ marginLeft: "5px", fontSize: "20px" }}
                />
              </Button>
            </Box>
          </Box>
        </Box>

        <Box>
          <Stack
            direction={["column", "row"]}
            justifyContent={"space-between"}
            mb={"3px"}
          >
            <Box
              bgcolor={"#FFFFFF"}
              boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
              mr={"3px"}
              padding={2}
              width={"100%"}
              borderRadius={"6px"}
              border={"0.1px solid #C8C8C8"}
              sx={{
                "@media (max-width: 600px)": {
                  width: "90%",
                },
              }}
            >
              <Typography
                fontSize={"12px"}
                fontWeight={"600"}
                color={"#858585"}
                mb={"8px"}
              >
                Net leads sales
              </Typography>

              <Typography fontSize={"25px"} fontWeight={"700"} mb={"8px"}>
                ₹ 0
              </Typography>
              <Stack direction={"row"} spacing={1}>
                <Box
                  color={"green"}
                  borderRadius={"3px"}
                  p={0.2}
                  height={"16px"}
                >
                  <TrendingUpIcon fontSize="1px" />
                </Box>
                <Typography fontSize={"12px"}>
                  <span style={{ color: "green" }}>0%</span> from last month
                </Typography>
              </Stack>
            </Box>

            <Box
              bgcolor={"#FFFFFF"}
              boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
              mr={"3px"}
              padding={2}
              width={"100%"}
              borderRadius={"6px"}
              border={"0.1px solid #C8C8C8"}
              sx={{
                "@media (max-width: 600px)": {
                  width: "90%",
                },
              }}
            >
              <Typography
                fontSize={"12px"}
                fontWeight={"600"}
                color={"#858585"}
                mb={"8px"}
              >
                Leads per Month
              </Typography>

              <Typography fontSize={"25px"} fontWeight={"700"} mb={"8px"}>
                0
              </Typography>
              <Stack direction={"row"} spacing={1}>
                <Box color={"red"} borderRadius={"3px"} p={0.2} height={"16px"}>
                  <TrendingDownIcon fontSize="1px" />
                </Box>
                <Typography fontSize={"12px"}>
                  <span style={{ color: "red" }}>0%</span> from last month
                </Typography>
              </Stack>
            </Box>

            <Box
              bgcolor={"#FFFFFF"}
              boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
              mr={"3px"}
              padding={2}
              width={"100%"}
              borderRadius={"6px"}
              border={"0.1px solid #C8C8C8"}
              sx={{
                "@media (max-width: 600px)": {
                  width: "90%",
                },
              }}
            >
              <Typography
                fontSize={"12px"}
                fontWeight={"600"}
                color={"#858585"}
                mb={"8px"}
              >
                Average lead Contract
              </Typography>

              <Typography fontSize={"25px"} fontWeight={"700"} mb={"8px"}>
                ₹0
              </Typography>
              <Stack direction={"row"} spacing={1}>
                <Box
                  color={"green"}
                  borderRadius={"3px"}
                  p={0.2}
                  height={"16px"}
                >
                  <TrendingUpIcon fontSize="1px" />
                </Box>
                <Typography fontSize={"12px"}>
                  <span style={{ color: "green" }}>0%</span> from last month
                </Typography>
              </Stack>
            </Box>

            <Box
              bgcolor={"#FFFFFF"}
              boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
              mr={"3px"}
              padding={2}
              width={"100%"}
              borderRadius={"6px"}
              border={"0.1px solid #C8C8C8"}
              sx={{
                "@media (max-width: 600px)": {
                  width: "90%",
                },
              }}
            >
              <Typography
                fontSize={"12px"}
                fontWeight={"600"}
                color={"#858585"}
                mb={"8px"}
              >
                Growth rate{" "}
              </Typography>

              <Typography fontSize={"25px"} fontWeight={"700"} mb={"8px"}>
                {0}%
              </Typography>
              <Stack direction={"row"} spacing={1}>
                <Box color={"red"} borderRadius={"3px"} p={0.2} height={"16px"}>
                  <TrendingDownIcon fontSize="1px" />
                </Box>
                <Typography fontSize={"12px"}>
                  <span style={{ color: "red" }}>-11.3%</span> from last month
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Box>

        <Box
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          borderRadius={"8px"}
          bgcolor={"#fff"}
        >
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            padding={"15px"}
            borderRadius={"8px"}
            marginTop={"2px"}
            sx={{
              "@media (max-width: 600px)": {
                flexDirection: "column",
              },
            }}
          >
            <Box
              sx={{
                "@media (max-width: 600px)": {
                  mb: 2,
                },
              }}
            >
              <Typography fontSize={"25px"} fontWeight={"600"}>
                Loan Lead Details
              </Typography>
              <Typography
                fontSize={"18px"}
                fontWeight={"600"}
                color={"#858585"}
              >
                Total Leads - {loanData?.length || 0}
              </Typography>
            </Box>
            <Box
              sx={{
                "@media (max-width: 600px)": {
                  display: "flex",
                  justifyContent: "space-between",
                },
              }}
            >
              <FormControlLabel
                control={<Checkbox />}
                label="Select All"
                onClick={handleSelectToogle}
              />
              <Button
                sx={{
                  background: "#F3F4FF",
                  color: "#000",
                  border: "0.2px solid #000",
                  marginRight: "15px",
                  "@media (max-width: 600px)": {
                    width: "30%",
                  },
                }}
                onClick={toggleDrawer(true)}
              >
                <FilterAltIcon /> Filter
              </Button>

              <FilterData
                drawerOpen={drawerOpen}
                toggleDrawer={toggleDrawer}
                setFilteredLeads={setFilteredLeads}
                setDrawerOpen={setDrawerOpen}
                leadeHead={loanData}
              />
            </Box>
          </Box>
          {loading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "60vh",
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <>
              {currentData?.length === 0 ? (
                <Typography
                  sx={{
                    textAlign: "center",
                    color: "red",
                    fontSize: "20px",
                    fontWeight: "600",
                  }}
                >
                  No data found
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
                          {currentData && currentData[0] != null
                            ? Object.keys(currentData[0]).map(
                                (header, index) => (
                                  <TableCell
                                    key={index}
                                    sx={{
                                      fontSize: "14px",
                                      fontWeight: "600",
                                      color: "#858585",
                                    }}
                                  >
                                    {header}
                                  </TableCell>
                                )
                              )
                            : null}
                          <TableCell
                            sx={{
                              fontSize: "14px",
                              fontWeight: "600",
                              color: "#858585",
                            }}
                          >
                            Action
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {currentData &&
                          currentData.map((lead, index) => (
                            <TableRow key={index}>
                              {Object.entries(lead).map(([key, value], ind) => (
                                <TableCell
                                  key={ind}
                                  sx={{
                                    width:
                                      key === "Latest Remark"
                                        ? "150px"
                                        : "auto",
                                    flexWrap:
                                      key === "Latest Remark"
                                        ? "wrap"
                                        : "nowrap",
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#000",
                                  }}
                                >
                                  <Box
                                    sx={{
                                      bgcolor:
                                        key === "Approval" && value === "Yes"
                                          ? "#37CD2A"
                                          : key === "Approval" && value === "No"
                                          ? "#FF0000"
                                          : key === "Approval" &&
                                            value === "Pending"
                                          ? "#FFD41D"
                                          : "inherit",
                                      color:
                                        key === "Approval"
                                          ? "white"
                                          : "inherit",
                                      display:
                                        key === "Approval" ? "flex" : "block",
                                      alignItems:
                                        key === "Approval"
                                          ? "center"
                                          : "inherit",
                                      justifyContent:
                                        key === "Approval"
                                          ? "flex-start"
                                          : "inherit",
                                      borderRadius:
                                        key === "Approval" ? "10px" : "inherit",
                                      p: key === "Approval" ? "5px" : "0px",
                                      width: key === "Approval" ? "60px" : "",
                                      whiteSpace:
                                        key === "Latest Remark"
                                          ? "normal"
                                          : "nowrap",
                                    }}
                                  >
                                    {key === "Approval" ? (
                                      <FiberManualRecordIcon
                                        fontSize="8px"
                                        sx={{ mt: "3px", paddingRight: 2 }}
                                      />
                                    ) : null}
                                    {key === "Lead Id" && selectAll ? (
                                      <Checkbox defaultChecked={true} />
                                    ) : null}
                                    {value || "-"}
                                  </Box>
                                </TableCell>
                              ))}

                              <TableCell>
                                <Link
                                  to={
                                    `${API.routerLink}/crmsummary/` +
                                    lead["Lead Id"]
                                  }
                                >
                                  <DriveFileRenameOutlineIcon
                                    sx={{
                                      color: "#fff",
                                      bgcolor: theme.background,
                                      p: 0.5,
                                      borderRadius: "6px",
                                    }}
                                  />
                                </Link>
                              </TableCell>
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
                      {currentPage || 0} Page of {totalPages || 0}{" "}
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
            </>
          )}
        </Box>
      </Box>

      <Modal open={AddOpen}>
        <Box
          // main box wich contains the entire model
          sx={{
            position: "absolute",
            // top: "55%",
            // left: "60%",
            top: {
              xs: "50%", // 0px - 600px
              sm: "50%", // 600px - 960px
              md: "50%", // 960px - 1280px
              lg: "52%", // 1280px - 1920px
              xl: "55%", // 1920px and up
            },
            left: {
              xs: "50%", // 0px - 600px
              sm: "50%", // 600px - 960px
              md: "50%", // 960px - 1280px
              lg: "52%", // 1280px - 1920px
              xl: "60%", // 1920px and up
            },
            transform: "translate(-50%, -50%)",
            width: "70%",
            height: "70%", // Adjust height as needed
            maxHeight: "80%", // Limit maximum height if necessary
            bgcolor: "#FFFFFF",
            border: "1px solid #6E76E5",
            borderTop: "10px solid #6E76E5",
            borderRadius: "15px 15px 5px 5px",
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* add leads form text and close icon */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              bgcolor: "#F3F4FF",
              p: 1,
            }}
          >
            <Typography
              sx={{
                textAlign: "center",
                fontSize: "18px",
                fontWeight: "500",
                color: "#000000",
              }}
            >
              Add Leads Form
            </Typography>
            <Box
              sx={{
                cursor: "pointer",
              }}
              onClick={handleAddClose}
            >
              <HighlightOffIcon />
            </Box>
          </Box>
          {/* form control and accordian */}
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              "&::-webkit-scrollbar": {
                width: "8px",
                // display: 'none'
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#888",
                borderRadius: "8px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "#f1f1f1",
              },
              p: 2,
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: "8px",
              }}
            >
              {Object.keys(addLeadListDetails).map((key_1) => (
                <FormControl
                  key={`lead-${key_1}`}
                  sx={{ display: "flex", flexDirection: "column" }}
                >
                  <FormLabel
                    sx={{
                      color: "black",
                      fontSize: "14px",
                      fontWeight: "600",
                      fontFamily: "Montserrat, sans-serif",
                    }}
                  >
                    {labelsLeadListDetails[key_1]}:
                  </FormLabel>
                  <Input
                    type={getInputType(typesLeadListDetails[key_1])}
                    placeholder={`Enter ${labelsLeadListDetails[key_1]}`}
                    name={key_1}
                    value={addLeadListDetails[key_1]}
                    onChange={handleLeadListDetailChange}
                    sx={{
                      padding: "4px",
                      borderRadius: "4px",
                      border: "0.5px solid #6b6b6b",
                    }}
                  />
                </FormControl>
              ))}
            </Box>

            <Accordion sx={{ mt: 2 }}>
              <AccordionSummary
                sx={{ bgcolor: "#F3F4FF" }}
                expandIcon={<ArrowDropDownIcon />}
                aria-controls="panel2-content"
                id="panel2-header"
              >
                <Typography sx={{ color: "#000000" }}>Other Details</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                      md: "repeat(3, 1fr)",
                    },
                    gap: "8px",
                  }}
                >
                  {Object.keys(addOtherDetails).map((key_2) => (
                    <FormControl
                      key={`other-${key_2}`}
                      sx={{ display: "flex", flexDirection: "column" }}
                    >
                      <FormLabel
                        sx={{
                          color: "black",
                          fontSize: "14px",
                          fontWeight: "600",
                          fontFamily: "Montserrat, sans-serif",
                        }}
                      >
                        {labelsOtherDetails[key_2]}:
                      </FormLabel>
                      <Input
                        type={getInputType(typesOtherDetails[key_2])}
                        placeholder={`Enter ${labelsOtherDetails[key_2]}`}
                        name={key_2}
                        value={addOtherDetails[key_2]}
                        onChange={handleOtherDetailsChange}
                        sx={{
                          padding: "4px",
                          borderRadius: "4px",
                          border: "0.5px solid #6b6b6b",
                        }}
                      />
                    </FormControl>
                  ))}
                </Box>
              </AccordionDetails>
            </Accordion>
          </Box>
          {/* submit button  */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              borderTop: "1px solid #ccc",
              p: 2,
            }}
          >
            <Button
              type="submit"
              sx={{
                bgcolor: "#6E76E5",
                color: "#fff",
                width: "25%",
                "&:hover": {
                  bgcolor: "#5c66c1",
                },
              }}
            >
              Submit
            </Button>
          </Box>
        </Box>
      </Modal>
    </DashboardLayout>
  );
}
