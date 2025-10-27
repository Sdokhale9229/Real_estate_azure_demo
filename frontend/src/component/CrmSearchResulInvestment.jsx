import { useLocation, useParams } from "react-router-dom";

import React, { useState } from "react";
import DashboardLayout from "./DashboardLayout";
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  TextField,
  MenuItem,
  Select,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stepper,
  Step,
  StepLabel,
  Stack,
  FormControl,
  FormLabel,
  IconButton,
  Input,
  Snackbar,
  Alert,
} from "@mui/material";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import EditIcon from "@mui/icons-material/Edit";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import DateRangeIcon from "@mui/icons-material/DateRange";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MaleIcon from "@mui/icons-material/Male";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import SaveIcon from "@mui/icons-material/Save";
import LockIcon from "@mui/icons-material/Lock";
import ProductionQuantityLimitsIcon from "@mui/icons-material/ProductionQuantityLimits";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { theme } from "../common_component/Theme";
import CreateSharpIcon from "@mui/icons-material/CreateSharp";
import DownloadForOfflineSharpIcon from "@mui/icons-material/DownloadForOfflineSharp";
import VisibilitySharpIcon from "@mui/icons-material/VisibilitySharp";
import CommonModal from "../common_component/CommonModal";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { styled } from "@mui/material/styles";
import Cookies from "js-cookie";
import { post, put } from "../call_api/Services";
import API from "../call_api/BaseURL";

export default function CrmSearchResulInvestment() {
  const location = useLocation();
  const { item } = location.state || {};
  const userInfo = Cookies.get("userInfo");
  const user = userInfo ? JSON.parse(userInfo) : null;
  const [isEditing, setIsEditing] = useState(false);
  const [editedFields, setEditedFields] = useState({ ...item });
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for the Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for the Snackbar severity

  const fieldMapping = {
    Name: "pname",
    Nominee: "nominee",
    "Nominee Relation": "nominee_relation",
    Roi: "roi",
    Tenure: "tenure",
    Income: "income",
    "Email Verify": "emailverify",
    Approval: "approval",
    "Approval Date": "approval_date",
    Amount: "amount",
    "Bank Name": "bank_name",
    Product: "service_name",
    "Sub-Product": "subservice_name",
  };

  const iconMap = {
    Name: (
      <AssignmentIndOutlinedIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Nominee: (
      <CallIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Nominee Relation": (
      <DateRangeIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Roi: (
      <MaleIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Tenure: (
      <EmailIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Income: (
      <MonetizationOnIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Email Verify": (
      <LocationOnIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Approval: (
      <LocationOnIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Approval Date": (
      <LocationOnIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Amount: (
      <LockIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Bank Name": (
      <LockIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Product: (
      <ProductionQuantityLimitsIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Sub-Product": (
      <CategoryOutlinedIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    // "Closer Date": (
    //   <CalendarTodayOutlinedIcon
    //     sx={{
    //       fontSize: {
    //         sm: "14px",
    //         md: "18px",
    //         lg: "20px",
    //         xl: "25px",
    //       },
    //     }}
    //   />
    // ),
    // Source: (
    //   <EventRepeatOutlinedIcon
    //     sx={{
    //       fontSize: {
    //         sm: "14px",
    //         md: "18px",
    //         lg: "20px",
    //         xl: "25px",
    //       },
    //     }}
    //   />
    // ),
    // Remark: (
    //   <InsertCommentIcon
    //     sx={{
    //       fontSize: {
    //         sm: "14px",
    //         md: "18px",
    //         lg: "20px",
    //         xl: "25px",
    //       },
    //     }}
    //   />
    // ),
  };

  const documentCard = [
    {
      id: "1",
      documentHeading: "Addhar Front",
      alternateNameforImg: "Addhar Front",
      editIcon: (
        <CreateSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      downloadIcon: (
        <DownloadForOfflineSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      img: `${API.profileImgPath2}${item.aadhar}`,
      viewIcon: (
        <VisibilitySharpIcon
          sx={{
            fontSize: {
              xl: "20px",
              lg: "20px",
              md: "18px",
              sm: "16px",
              xs: "14px",
            },
            ml: "4px",
          }}
        />
      ),
    },
    {
      id: "2",
      documentHeading: "Addhar Back",
      alternateNameforImg: "Addhar Back",
      editIcon: (
        <CreateSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      downloadIcon: (
        <DownloadForOfflineSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      img: `${API.profileImgPath2}${item.aadharb}`,
      viewIcon: (
        <VisibilitySharpIcon
          sx={{
            fontSize: {
              xl: "20px",
              lg: "20px",
              md: "18px",
              sm: "16px",
              xs: "14px",
            },
            ml: "4px",
          }}
        />
      ),
    },
    {
      id: "3",
      documentHeading: "Pan card",
      alternateNameforImg: "Pan card",
      editIcon: (
        <CreateSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      downloadIcon: (
        <DownloadForOfflineSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      img: `${API.profileImgPath2}${item.pan}`,
      viewIcon: (
        <VisibilitySharpIcon
          sx={{
            fontSize: {
              xl: "20px",
              lg: "20px",
              md: "18px",
              sm: "16px",
              xs: "14px",
            },
            ml: "4px",
          }}
        />
      ),
    },
    {
      id: "4",
      documentHeading: "Cancel cheque",
      alternateNameforImg: "Cancel cheque",
      editIcon: (
        <CreateSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      downloadIcon: (
        <DownloadForOfflineSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      img: `${API.profileImgPath2}${item.cheque}`,
      viewIcon: (
        <VisibilitySharpIcon
          sx={{
            fontSize: {
              xl: "20px",
              lg: "20px",
              md: "18px",
              sm: "16px",
              xs: "14px",
            },
            ml: "4px",
          }}
        />
      ),
    },
    {
      id: "5",
      documentHeading: "Ecs Document",
      alternateNameforImg: "Ecs Document",
      editIcon: (
        <CreateSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      downloadIcon: (
        <DownloadForOfflineSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      img: `${API.profileImgPath2}${item.ecsdoc}`,
      viewIcon: (
        <VisibilitySharpIcon
          sx={{
            fontSize: {
              xl: "20px",
              lg: "20px",
              md: "18px",
              sm: "16px",
              xs: "14px",
            },
            ml: "4px",
          }}
        />
      ),
    },
    {
      id: "6",
      documentHeading: "Income document",
      alternateNameforImg: "Income document",
      editIcon: (
        <CreateSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      downloadIcon: (
        <DownloadForOfflineSharpIcon
          sx={{
            fontSize: {
              xl: "25px",
              lg: "24px",
              md: "22px",
              sm: "20px",
              xs: "21px",
            },
          }}
        />
      ),
      img: `${API.profileImgPath2}${item.incomedoc}`,
      viewIcon: (
        <VisibilitySharpIcon
          sx={{
            fontSize: {
              xl: "20px",
              lg: "20px",
              md: "18px",
              sm: "16px",
              xs: "14px",
            },
            ml: "4px",
          }}
        />
      ),
    },
  ];

  const handleUploadDocument = async () => {
    const params = {
      document_Upload: "Testing doc upload",
    };

    try {
      const response = await put(API.SearchHandler, params);
      // console.log(response);
    } catch (error) {
      console.log(error);
    }
  };
  const [openModal, setOpenModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [viewCurrentImage, setViewCurrentImage] = useState(null);

  const viewModalOpen = (value) => {
    setViewCurrentImage(value);
    setOpenModal(true);
  };

  const viewModalClose = () => {
    setViewCurrentImage(null);
    setOpenModal(false);
  };

  const editModalOpen = (image) => {
    setViewCurrentImage(image);
    setOpenEditModal(true);
  };
  const editModalClose = () => {
    setOpenEditModal(false);
  };

  const VisuallyHiddenInput = styled("input")({
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    height: 1,
    overflow: "hidden",
    position: "absolute",
    bottom: 0,
    left: 0,
    whiteSpace: "nowrap",
    width: 1,
  });

  const [detailsType, setDetailsType] = useState(true);
  const handleChange = () => {
    setDetailsType(!detailsType);
  };

  const steps = [
    {
      label: "RTS",
      description: `Pending`,
    },
    {
      label: "QC",
      description: "Reason for rejection by admin.",
    },
    {
      label: "RTS Post Login",
      description: `Pending.`,
    },
    {
      label: "Issued",
      description: `Pending.`,
    },
    {
      label: "FLS",
      description: `Pending.`,
    },
  ];

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = async () => {
    setIsEditing(false);
    try {
      const response = await post(API.SearchHandler, editedFields);
      if (response.message == "Record updated successfully.") {
        setSnackbarMessage(response.message);
        setSnackbarSeverity("success");
      } else {
        setSnackbarMessage("Record Not Updated.");
        setSnackbarSeverity("error");
      }
      setSnackbarOpen(true);
    } catch (error) {
      console.log(error);
      setSnackbarMessage("An error occurred, please try again later.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleFieldChange = (field, value) => {
    setEditedFields((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <DashboardLayout>
      <Box>
        <Box mr={0.5}>
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
            padding={"5px"}
            bgcolor={"#fff"}
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            mb={"5px"}
          >
            <Box>
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Investment Closure Detail Summary
              </Typography>
              <Typography color={"#858585"} fontSize={"14px"}>
                Monitor your sales for rapid growth
              </Typography>
            </Box>
            <Box>
              {user?.admin_type === "1" ? (
                <Button
                  sx={{
                    bgcolor: "#F3F4FF",
                    color: "#000",
                    m: "8px",
                    border: "0.2px solid #000",
                    textAlign: "center",
                  }}
                >
                  Re-Assign
                  <AssignmentIndOutlinedIcon
                    sx={{ fontSize: "18px", ml: "4px" }}
                  />
                </Button>
              ) : null}

              <Button
                sx={{
                  bgcolor: "#6E76E5",
                  color: "#fff",
                  m: "8px",
                  border: "0.2px solid #fff",
                  alignItems: "center",
                }}
                onClick={handleEditClick}
              >
                Edit <EditIcon sx={{ fontSize: "18px" }} />
              </Button>
              {isEditing && (
                <Button
                  sx={{
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    m: "8px",
                    border: "0.2px solid #fff",
                    alignItems: "center",
                  }}
                  onClick={handleSaveClick}
                >
                  Save <SaveIcon sx={{ fontSize: "18px" }} />
                </Button>
              )}
            </Box>
          </Box>

          <Box
            sx={{
              display: {
                lg: "flex",
                md: "",
              },
            }}
            justifyContent={"space-between"}
            width={"100%"}
          >
            <Box
              display={"flex"}
              flexDirection={"column"}
              sx={{
                width: {
                  lg: "70%",
                  xl: "90%",
                },
              }}
            >
              <Paper elevation={30} sx={{ p: 3, mb: 0.5 }}>
                <Box mb={2}>
                  <Typography fontWeight={"600"} fontSize={"20px"}>
                    Client Profile
                  </Typography>
                  <Typography color={"#858585"} fontSize={"14px"}>
                    Lead Id : {item?.lead_id}
                  </Typography>
                  <Box
                    width={"100%"}
                    height={"2px"}
                    borderBottom={"1px solid #000"}
                    mb={2}
                  ></Box>
                </Box>
                <Grid container spacing={2}>
                  {Object.keys(fieldMapping).map((header, index) => {
                    return (
                      <Grid item xs={6} key={index}>
                        <Box display={"flex"} alignItems={"center"} mb={2}>
                          <Box
                            mr={2}
                            bgcolor={"#6E76E5"}
                            color={"#fff"}
                            borderRadius={"50%"}
                            display={"flex"}
                            p={1}
                            className={isEditing ? "blinking" : ""}
                          >
                            {iconMap[header]}
                          </Box>
                          <Box>
                            <Typography fontSize={16} fontWeight={600}>
                              {header}
                            </Typography>
                            {(header === "Mobile No." &&
                              item?.mobile_otp_verified !== "") ||
                            (header === "Email Id" &&
                              item?.email_otp_verified !== "") ? (
                              <Box display={"flex"} ml={11} mt={"-24px"}>
                                <CheckCircleIcon
                                  sx={{
                                    color: "#0FBB00",
                                    fontSize: "20px",
                                    mr: "5px",
                                  }}
                                />
                                <Typography
                                  fontSize={12}
                                  color={"#858585"}
                                  mt={"2px"}
                                >
                                  Verified
                                </Typography>
                              </Box>
                            ) : null}

                            {isEditing ? (
                              <TextField
                                value={editedFields[fieldMapping[header]] || ""}
                                onChange={(e) =>
                                  handleFieldChange(
                                    fieldMapping[header],
                                    e.target.value
                                  )
                                }
                                variant="outlined"
                                size="small"
                                fullWidth
                              />
                            ) : (
                              <Typography fontSize={14} color="#858585">
                                {editedFields[fieldMapping[header]] ||
                                  "No data available"}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </Paper>

              <Paper elevation={3} sx={{ p: 3, mb: 0.5 }}>
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                >
                  <Box display={"flex"} alignItems={"center"}>
                    <Typography
                      fontWeight={"600"}
                      sx={{
                        cursor: "pointer",
                        color: detailsType ? "#000" : "#858585",
                        fontSize: {
                          xs: "10px",
                          sm: "13px",
                          md: "15px",
                          lg: "18px",
                          xl: "20px",
                        },
                      }}
                      onClick={() => {
                        setDetailsType(true);
                      }}
                    >
                      Other Details
                    </Typography>
                    <Box
                      borderRight={"0.5px solid #858585"}
                      width={2}
                      height={42}
                      mx={1}
                    ></Box>
                    <Typography
                      fontSize={"20px"}
                      fontWeight={"600"}
                      sx={{
                        cursor: "pointer",
                        color: detailsType ? "#858585" : "#000",
                        fontSize: {
                          xs: "10px",
                          sm: "13px",
                          md: "15px",
                          lg: "18px",
                          xl: "20px",
                        },
                      }}
                      onClick={() => {
                        setDetailsType(false);
                      }}
                    >
                      Documents
                    </Typography>
                  </Box>
                  <Box>
                    <Button sx={{ bgcolor: "#6E76E5", color: "#fff" }}>
                      Edit <EditIcon fontSize="5px" />
                    </Button>
                  </Box>
                </Box>
                <Box borderBottom={"0.2px solid #858585"} mt={1}></Box>
                <Box maxWidth="xl" style={{ marginTop: "20px" }}>
                  {detailsType === true && (
                    <form
                      noValidate
                      autoComplete="off"
                      style={{ marginTop: "20px" }}
                    >
                      <TextField
                        fullWidth
                        label="Company Name"
                        variant="outlined"
                        defaultValue={item?.cname || item?.company_name}
                      />
                      <Box display="flex" justifyContent="space-between">
                        <TextField
                          label="Nominee Name"
                          variant="outlined"
                          margin="normal"
                          defaultValue={item.pname}
                          style={{ flex: 1, marginRight: "10px" }}
                        />
                        <TextField
                          label="Nominee Relation"
                          variant="outlined"
                          margin="normal"
                          defaultValue={item?.nominee_relation}
                          style={{ flex: 1 }}
                        />
                      </Box>
                      <Box display="flex" justifyContent="space-between">
                        <TextField
                          select
                          label="Mode Of Interest"
                          variant="outlined"
                          margin="normal"
                          defaultValue="Monthly"
                          style={{ flex: 1, marginRight: "10px" }}
                        >
                          <MenuItem value="Monthly">Monthly</MenuItem>
                          <MenuItem value="Quarterly">Quarterly</MenuItem>
                          <MenuItem value="Yearly">Yearly</MenuItem>
                        </TextField>
                        <TextField
                          label="ROI"
                          variant="outlined"
                          margin="normal"
                          defaultValue="08"
                          style={{ flex: 1 }}
                        />
                      </Box>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        margin="normal"
                        mt={"50px"}
                      >
                        <Select
                          variant="outlined"
                          defaultValue="QC Check"
                          style={{
                            flex: 1,
                            marginRight: "10px",
                            backgroundColor: "#6E76E5",
                            color: "#fff",
                            height: "40px",
                          }}
                        >
                          <MenuItem value="QC Check">QC Check</MenuItem>
                          <MenuItem value="Option 1">Option 1</MenuItem>
                          <MenuItem value="Option 2">Option 2</MenuItem>
                        </Select>
                        <Select
                          variant="outlined"
                          defaultValue="RTS Post login"
                          style={{
                            flex: 1,
                            marginRight: "10px",
                            backgroundColor: "#6E76E5",
                            color: "#fff",
                            height: "40px",
                          }}
                        >
                          <MenuItem value="RTS Post login">
                            RTS Post login
                          </MenuItem>
                          <MenuItem value="Option 1">Option 1</MenuItem>
                          <MenuItem value="Option 2">Option 2</MenuItem>
                        </Select>
                        <Select
                          variant="outlined"
                          defaultValue="Issued"
                          style={{
                            flex: 1,
                            marginRight: "10px",
                            backgroundColor: "#6E76E5",
                            color: "#fff",
                            height: "40px",
                          }}
                        >
                          <MenuItem value="Issued">Issued</MenuItem>
                          <MenuItem value="Option 1">Option 1</MenuItem>
                          <MenuItem value="Option 2">Option 2</MenuItem>
                        </Select>
                        <Select
                          variant="outlined"
                          defaultValue="FLS"
                          style={{
                            flex: 1,
                            backgroundColor: "#6E76E5",
                            color: "#fff",
                            height: "40px",
                          }}
                        >
                          <MenuItem value="FLS">FLS</MenuItem>
                          <MenuItem value="Option 1">Option 1</MenuItem>
                          <MenuItem value="Option 2">Option 2</MenuItem>
                        </Select>
                      </Box>
                      <textarea
                        label="Remark"
                        variant="outlined"
                        margin="normal"
                        placeholder="Remark"
                        style={{
                          width: "97.5%",
                          marginTop: "12px",
                          padding: "10px",
                          borderRadius: "6px",
                          fontSize: "14px",
                          fontFamily: "sans-serif",
                          height: "72px",
                        }}
                      />
                      <Button
                        sx={{
                          marginTop: "20px",
                          backgroundColor: "#6E76E5",
                          color: "#fff",
                          width: "20%",
                          display: "flex",
                          marginRight: "auto",
                          marginLeft: "auto",
                          ":hover": {
                            backgroundColor: "#6e46e5",
                          },
                        }}
                      >
                        Submit
                      </Button>
                    </form>
                  )}
                  {detailsType === false && (
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <Box>
                        <Stack
                          direction={"row"}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            flexWrap: "wrap",
                            mb: "10px",
                            gap: "10px",
                          }}
                        >
                          {documentCard.map((value, index) => (
                            <FormControl key={index}>
                              <FormLabel
                                sx={{
                                  fontSize: "16px",
                                  fontWeight: "600",
                                  color: "#000",
                                }}
                              >
                                {value.documentHeading}
                              </FormLabel>

                              <Box
                                bgcolor={"#F3F4FF"}
                                p={1.5}
                                sx={{
                                  borderRadius: "12px",
                                  width: "250px",
                                  mb: "8px",
                                }}
                              >
                                <Box
                                  bgcolor={"#fff"}
                                  sx={{
                                    border: `1px dashed ${theme.background}`,
                                    p: "5px",
                                    borderRadius: "12px",
                                    height: "210px",
                                  }}
                                >
                                  <Box
                                    // direction={"row"}
                                    display={"flex"}
                                    justifyContent={"space-between"}
                                    sx={{ p: "2px", mb: "4px" }}
                                  >
                                    <Box>
                                      <Box
                                        sx={{
                                          color: theme.background,
                                          ":hover": {
                                            cursor: "pointer",
                                          },
                                        }}
                                        onClick={() => {
                                          editModalOpen(value.img);
                                        }}
                                      >
                                        {value.editIcon}
                                      </Box>
                                    </Box>
                                    <Box>
                                      <Box sx={{ color: theme.background }}>
                                        <a
                                          href={value.img}
                                          download
                                          style={{ color: theme.background }}
                                        >
                                          {value.downloadIcon}
                                        </a>
                                      </Box>
                                    </Box>
                                  </Box>

                                  <Box
                                    display={"flex"}
                                    justifyContent={"center"}
                                    sx={{ height: "120px" }}
                                  >
                                    <img
                                      src={value.img}
                                      alt={value.alternateNameforImg}
                                      style={{ width: "70%" }}
                                    />
                                  </Box>

                                  <Box
                                    display={"flex"}
                                    justifyContent={"center"}
                                    sx={{
                                      mt: "10px",
                                      alignItems: "center",
                                    }}
                                  >
                                    <Button
                                      key={value.id}
                                      sx={{
                                        bgcolor: theme.background,
                                        color: "#fff",
                                        width: "50%",
                                        ":hover": {
                                          bgcolor: theme.background,
                                        },
                                      }}
                                      onClick={() => viewModalOpen(value.img)}
                                    >
                                      View {value.viewIcon}
                                    </Button>
                                  </Box>
                                  <CommonModal
                                    onOpen={openModal}
                                    onClose={viewModalClose}
                                  >
                                    <Box
                                      sx={{
                                        width: "100%",
                                        height: "100%",
                                        border: `1px dashed ${theme.background}`,
                                        ml: "auto",
                                        mr: "auto",
                                        //   mt: "2px",
                                        borderRadius: "8px",
                                        bgcolor: "#fff",
                                        //   p:"12px"
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          display: "flex",
                                          justifyContent: "space-between",
                                          p: {
                                            xl: "10px",
                                            lg: "8px",
                                            md: "6px",
                                            sm: "4px",
                                            xs: "2px",
                                          },
                                          alignItems: "center",
                                        }}
                                      >
                                        <Typography
                                          sx={{
                                            textAlign: "center",
                                            fontSize: {
                                              xl: "24px",
                                              lg: "20px",
                                              md: "16px",
                                              sm: "10px",
                                              xs: "5px",
                                            },
                                          }}
                                        >
                                          View Document
                                        </Typography>
                                        <Box
                                          sx={{
                                            cursor: "pointer",
                                            fontSize: {
                                              xl: "24px",
                                              lg: "20px",
                                              md: "16px",
                                              sm: "10px",
                                              xs: "5px",
                                            },
                                          }}
                                          onClick={viewModalClose}
                                        >
                                          <HighlightOffIcon />
                                        </Box>
                                      </Box>
                                      <Box
                                        borderBottom={"0.2px solid #000"}
                                        ml={"2px"}
                                        mr={"2px"}
                                      ></Box>
                                      {viewCurrentImage && (
                                        <img
                                          src={viewCurrentImage}
                                          alt="Document"
                                          style={{
                                            objectFit: "contain",
                                            width: "85%",
                                            height: "85%",
                                            marginLeft: "8%",
                                          }}
                                        />
                                      )}
                                    </Box>
                                  </CommonModal>

                                  <CommonModal
                                    onOpen={openEditModal}
                                    onClose={editModalClose}
                                  >
                                    <Box
                                      sx={{
                                        width: "100%",
                                        height: "auto",
                                        border: `1px dashed ${theme.background}`,
                                        ml: "auto",
                                        mr: "auto",
                                        borderRadius: "8px",
                                        // bgcolor: "red",
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          display: "flex",
                                          justifyContent: "space-between",
                                          p: {
                                            xl: "8px",
                                            lg: "8px",
                                            md: "6px",
                                            sm: "4px",
                                            xs: "2px",
                                          },
                                          alignItems: "center",
                                        }}
                                      >
                                        <Typography
                                          sx={{
                                            textAlign: "center",
                                            fontSize: {
                                              xl: "24px",
                                              lg: "20px",
                                              md: "14px",
                                              sm: "10px",
                                              xs: "5px",
                                            },
                                          }}
                                        >
                                          Edit Document
                                        </Typography>
                                        <Box>
                                          <Button
                                            component="label"
                                            variant="contained"
                                            tabIndex={-1}
                                            endIcon={
                                              <CloudUploadIcon
                                                sx={{
                                                  fontSize: "2px",
                                                }}
                                              />
                                            }
                                            sx={{
                                              width: {
                                                xl: "150px",
                                                lg: "130px",
                                                md: "110px",
                                                sm: "90px",
                                                xs: "20px",
                                              },
                                              fontSize: {
                                                xl: "16px",
                                                lg: "12px",
                                                md: "10px",
                                                sm: "8px",
                                                xs: "5px",
                                              },
                                              textWrap: "nowrap",
                                            }}
                                          >
                                            Upload file
                                            <VisuallyHiddenInput type="file" />
                                          </Button>
                                        </Box>
                                      </Box>
                                      <Box
                                        borderBottom={"0.2px solid #000"}
                                        ml={"2px"}
                                        mr={"2px"}
                                        mb={"8px"}
                                      ></Box>
                                      {viewCurrentImage && (
                                        <Box
                                          sx={{
                                            display: "flex",
                                            justifyContent: "center",
                                            flexDirection: "column",
                                          }}
                                        >
                                          <Box>
                                            <img
                                              src={viewCurrentImage}
                                              alt="Document"
                                              style={{
                                                objectFit: "contain",
                                                width: "85%",
                                                height: "85%",
                                                marginLeft: "8%",
                                              }}
                                            />
                                          </Box>
                                          <Box
                                            sx={{
                                              display: "flex",
                                              justifyContent: "center",
                                            }}
                                          >
                                            {" "}
                                            <Button
                                              sx={{
                                                bgcolor: theme.background,
                                                color: "#fff",
                                                fontSize: {
                                                  xl: "16px",
                                                  lg: "12px",
                                                  md: "10px",
                                                  sm: "8px",
                                                  xs: "5px",
                                                },
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                width: {
                                                  xl: "150px",
                                                  lg: "130px",
                                                  md: "130px",
                                                  sm: "px",
                                                  xs: "0px",
                                                },
                                                p: {
                                                  xl: "10px",
                                                  lg: "10px",
                                                  md: "8px",
                                                  sm: "px",
                                                  xs: "5px",
                                                },
                                                m: {
                                                  xl: "10px",
                                                  lg: "10px",
                                                  md: "8px",
                                                  sm: "3px",
                                                  xs: "3px",
                                                },
                                              }}
                                              onClick={handleUploadDocument}
                                            >
                                              Update
                                            </Button>
                                          </Box>
                                        </Box>
                                      )}
                                    </Box>
                                  </CommonModal>
                                </Box>
                              </Box>
                            </FormControl>
                          ))}
                        </Stack>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Paper>
            </Box>

            <Box
              ml={"5px"}
              sx={{
                width: {
                  lg: "40%",
                  xl: "32%",
                },
                display: "flex",
                flexDirection: {
                  lg: "column",
                },
              }}
            >
              <Paper elevation={3} sx={{ mb: "4px" }}>
                <Box m={3}>
                  <Box
                    display={"flex"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    width={"auto"}
                    mx={"auto"}
                    p={2}
                  >
                    <Typography
                      fontWeight={"600"}
                      fontSize={"20px"}
                      flexWrap={"wrap"}
                      ml={2}
                    >
                      Lead Status
                    </Typography>
                  </Box>
                  <Box
                    width={"100%"}
                    height={1}
                    borderBottom={"1px solid #000"}
                  ></Box>

                  <Stepper orientation="vertical">
                    {steps.map((step, index) => (
                      <Step key={step.label}>
                        <Stack direction={"row"}>
                          <Box>
                            <StepLabel
                              optional={
                                index >= 0 ? (
                                  <Typography
                                    sx={{
                                      color: "#858585",
                                      fontSize: "12px",
                                      fontWeight: "500",
                                    }}
                                  >
                                    {step.description}
                                  </Typography>
                                ) : null
                              }
                              sx={{ fontSize: "10px" }}
                            >
                              {step.label}
                            </StepLabel>
                          </Box>
                        </Stack>
                      </Step>
                    ))}
                  </Stepper>
                </Box>
              </Paper>

              <Paper elevation={3}>
                <Box m={3}>
                  <Box
                    ml={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                    p={2}
                  >
                    <Typography
                      fontWeight={600}
                      // letterSpacing={2}
                      whiteSpace={"nowrap"}
                      fontSize={20}
                      textAlign={"center"}
                      variant="h3"
                    >
                      Stage Wise Status
                    </Typography>
                  </Box>
                  <Box
                    width={"100%"}
                    height={1}
                    borderBottom={"1px solid #000"}
                    mb={"16px"}
                  ></Box>

                  <Accordion
                    sx={{
                      bgcolor: theme.background,
                      color: "#fff",
                      borderRadius: "10px",
                      mb: "12px",
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#fff" }} />}
                    >
                      <Typography sx={{ fontSize: "14px", fontWeight: "600" }}>
                        RTS
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography sx={{ fontSize: "12px", fontWeight: "600" }}>
                        FLS
                      </Typography>
                    </AccordionDetails>
                  </Accordion>

                  <Accordion
                    sx={{
                      bgcolor: theme.background,
                      color: "#fff",
                      borderRadius: "10px",
                      mb: "12px",
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#fff" }} />}
                    >
                      <Typography sx={{ fontSize: "14px", fontWeight: "600" }}>
                        RTS Post Login
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography sx={{ fontSize: "12px", fontWeight: "600" }}>
                        RTS Post Login
                      </Typography>
                    </AccordionDetails>
                  </Accordion>

                  <Accordion
                    sx={{
                      bgcolor: theme.background,
                      color: "#fff",
                      borderRadius: "10px",
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#fff" }} />}
                    >
                      <Typography sx={{ fontSize: "14px", fontWeight: "600" }}>
                        Issued
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography sx={{ fontSize: "12px", fontWeight: "600" }}>
                        FLS
                      </Typography>
                    </AccordionDetails>
                  </Accordion>

                  <Box
                    marginTop={"12px"}
                    width={"100%"}
                    height={1}
                    borderBottom={"1px solid #000"}
                    p={"2px"}
                  ></Box>
                </Box>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={1000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}
