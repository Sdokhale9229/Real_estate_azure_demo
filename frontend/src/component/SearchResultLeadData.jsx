import React, { useState } from "react";
import DashboardLayout from "../component/DashboardLayout";
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  Stack,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import DateRangeIcon from "@mui/icons-material/DateRange";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MaleIcon from "@mui/icons-material/Male";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import LockIcon from "@mui/icons-material/Lock";
import ProductionQuantityLimitsIcon from "@mui/icons-material/ProductionQuantityLimits";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import EventRepeatOutlinedIcon from "@mui/icons-material/EventRepeatOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import InsertCommentIcon from "@mui/icons-material/InsertComment";
import API from "../call_api/BaseURL";
import RadarIcon from "@mui/icons-material/Radar";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useLocation } from "react-router-dom";
import { ConvertDate } from "../common_component/ConvertDate";
import { post } from "../call_api/Services";
import { isManager, user } from "../common_component/CurrentUserDetails";

export default function SearchResultLeadData() {
  const location = useLocation();
  const { item } = location.state || {};

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for the Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for the Snackbar severity

  const [isEditing, setIsEditing] = useState(false);
  const [editedFields, setEditedFields] = useState({ ...item });

  const fieldMapping = {
    Name: "fname",
    "Mobile No.": "mno",
    "Date Of Birth": "dob",
    Gender: "gender",
    "Email Id": "emailid",
    Income: "income",
    Address: "address",
    City: "city",
    State: "states",
    "Pin Code": "pincode",
    "Marital Status": "marital_status",
    Product: "service_name",
    "Sub-Product": "subservice_name",
    Source: "source_1",
    "Assign To": "emp_id ",
    "Meeting Address": "meeting_address",
    "Created Details": "lead_entry_date",
    Disposition: "disposition",
    "Lead Status": "status",
  };

  const iconMap = {
    Name: <AssignmentIndOutlinedIcon />,
    "Mobile No.": <CallIcon />,
    "Date Of Birth": <DateRangeIcon />,
    Gender: <MaleIcon />,
    "Email Id": <EmailIcon />,
    Income: <MonetizationOnIcon />,
    Address: <LocationOnIcon />,
    City: <LocationOnIcon />,
    State: <LocationOnIcon />,
    "Pin Code": <LockIcon />,
    "Marital Status": <LockIcon />,
    Product: <ProductionQuantityLimitsIcon />,
    "Sub-Product": <CategoryOutlinedIcon />,
    Source: <EventRepeatOutlinedIcon />,
    "Assign To": <AssignmentIndOutlinedIcon />,
    "Meeting Address": <LocationOnIcon />,
    "Created Details": <CalendarTodayOutlinedIcon />,
    Disposition: <InsertCommentIcon />,
    "Lead Status": <RadarIcon />,
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = async () => {
    // console.log(editedFields);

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
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
          bgcolor={"#fff"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          mb={"5px"}
        >
          <Box p={1.5}>
            <Typography fontWeight={"600"} fontSize={"20px"}>
              Lead Summary
            </Typography>
            <Typography color={"#858585"} fontSize={"14px"}>
              Monitor your sales for rapid growth
            </Typography>
          </Box>
          <Box>
            {isManager || user?.admin_type === "1" ? (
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
                ":hover": {
                  bgcolor: "#fff",
                  color: "#000",
                  border: "0.1px solid #6E76E5",
                },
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

        <Stack direction={"row"} spacing={0.5}>
          <Box>
            <Paper elevation={30} sx={{ p: 2, mb: 0.5 }}>
              <Box mb={2}>
                <Typography fontWeight={"600"} fontSize={"20px"}>
                  Client Profile
                </Typography>
                <Typography
                  color={"#858585"}
                  fontSize={"14px"}
                  fontWeight={"600"}
                >
                  Lead ID-{item?.lead_id}
                </Typography>
                <Box
                  width={"100%"}
                  height={"2px"}
                  borderBottom={"1px solid #000"}
                  mb={2}
                ></Box>
              </Box>
              <Grid container spacing={2}>
                {Object.keys(fieldMapping).map((header, index) => (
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
                ))}
              </Grid>
            </Paper>
            <Paper elevation={30} sx={{ p: 3, mb: 0.5 }}>
              <Box mb={0}>
                <Typography fontWeight={"600"} fontSize={"20px"}>
                  Lead History
                </Typography>
                <Typography color={"#858585"} fontSize={"14px"}>
                  Dial out - {0 || 0}, F2F - {0 || 0}
                </Typography>
              </Box>
              <Box borderBottom={"1px solid #000"}></Box>
              <Box display={"flex"}>
                <Box m={2}>
                  <Typography fontWeight={600} fontSize={16}>
                    Lead Date
                  </Typography>
                  <Typography color={"#858585"}>
                    {ConvertDate(item?.leaddate) || "No Data Available"}
                  </Typography>
                </Box>
                <Box borderRight={"2px solid #858585"} m={2}></Box>
                <Box>
                  <Box m={2}>
                    <Typography fontWeight={600} fontSize={16}>
                      Disposition
                    </Typography>
                    <Typography color={"#858585"}>
                      {item?.disposition || "NA"}
                    </Typography>
                  </Box>
                  <Box m={2}>
                    <Typography fontWeight={600} fontSize={16}>
                      Remarks
                    </Typography>
                    <Typography color={"#858585"}>
                      {item?.remark || "NA"}
                    </Typography>
                  </Box>
                </Box>
                <Box m={2}>
                  <Typography fontWeight={600} fontSize={16}>
                    Call Duration
                  </Typography>
                  <Typography color={"#858585"}>{"" || "NA"}</Typography>
                </Box>
              </Box>
              {/* <Box display={"flex"}>
                <Box m={2}>
                  <Typography fontWeight={600} fontSize={16}>
                    {item?.leaddate}
                  </Typography>
                  <Typography color={"#858585"}>{"" || "NA"}</Typography>
                </Box>
                <Box borderRight={"2px solid #858585"} m={2}></Box>
                <Box>
                  <Box m={2}>
                    <Typography fontWeight={600} fontSize={16}>
                      Disposition
                    </Typography>
                    <Typography color={"#858585"}>{"" || "NA"}</Typography>
                  </Box>
                  <Box m={2}>
                    <Typography fontWeight={600} fontSize={16}>
                      Remarks
                    </Typography>
                    <Typography color={"#858585"}>{"" || "NA"}</Typography>
                  </Box>
                </Box>
                <Box m={2}>
                  <Typography fontWeight={600} fontSize={16}>
                    Call Duration
                  </Typography>
                  <Typography color={"#858585"}>{"" || "NA"}</Typography>
                </Box>
              </Box> */}
            </Paper>
          </Box>

          <Box>
            <Paper elevation={3} sx={{ mb: "4px" }}>
              <Box p={3}>
                <Box
                  display={"flex"}
                  justifyContent={"center"}
                  alignItems={"center"}
                  width={"auto"}
                  mx={"auto"}
                  p={2}
                >
                  <img
                    src={`${API.assetPath}assets/images/demoProfile.png`}
                    style={{ width: "80px", height: "80px" }}
                  />
                  <Typography
                    fontWeight={600}
                    fontSize={20}
                    flexWrap={"wrap"}
                    ml={2}
                  >
                    {item?.fname || "NA"}
                  </Typography>
                </Box>
                <Box
                  width={"100%"}
                  height={1}
                  borderBottom={"1px solid #000"}
                ></Box>

                <Box display="flex" justifyContent="space-evenly" mt={2}>
                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-start"
                  >
                    <Typography fontWeight={600} m={"12px"}>
                      Assign To
                    </Typography>
                    <Typography fontWeight={600} m={"12px"}>
                      Latest Update
                    </Typography>
                    <Typography fontWeight={600} m={"12px"}>
                      Current Status
                    </Typography>
                  </Box>
                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-start"
                  >
                    <Typography fontWeight={600} m={"12px"}>
                      -
                    </Typography>
                    <Typography fontWeight={600} m={"12px"}>
                      -
                    </Typography>
                    <Typography fontWeight={600} m={"12px"}>
                      -
                    </Typography>
                  </Box>

                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-start"
                    ml={4}
                  >
                    <Typography color={"#858585"} m={"12px"}>
                      {item?.emp_id || "NA"}
                    </Typography>
                    <Typography color={"#858585"} m={"12px"}>
                      {item?.final_decision || "NA"}
                    </Typography>
                    <Typography color={"#858585"} m={"12px"}>
                      {item?.main_disposition || "NA"}
                    </Typography>
                  </Box>
                </Box>
                <Box
                  width={"100%"}
                  height={1}
                  borderBottom={"1px solid #000"}
                  p={"2px"}
                ></Box>
              </Box>
            </Paper>

            <Paper elevation={3}>
              <Box p={3}>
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
                    width={"270px"}
                  >
                    Upcoming Activities
                  </Typography>
                </Box>
                <Box
                  width={"100%"}
                  height={1}
                  borderBottom={"1px solid #000"}
                ></Box>

                <Box display="flex" justifyContent="space-evenly" mt={2}>
                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-start"
                  >
                    <Typography fontWeight={600} m={"12px"}>
                      Assign To{" "}
                    </Typography>
                    <Typography fontWeight={600} m={"12px"}>
                      Latest Update
                    </Typography>
                    <Typography fontWeight={600} m={"12px"}>
                      Current Status
                    </Typography>
                  </Box>
                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-start"
                  >
                    <Typography fontWeight={600} m={"12px"}>
                      -
                    </Typography>
                    <Typography fontWeight={600} m={"12px"}>
                      -
                    </Typography>
                    <Typography fontWeight={600} m={"12px"}>
                      -
                    </Typography>
                  </Box>

                  <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-start"
                    ml={4}
                  >
                    <Typography color={"#858585"} m={"12px"}>
                      {item?.emp_id || "NA"}
                    </Typography>
                    <Typography color={"#858585"} m={"12px"}>
                      {"" || "NA"}
                    </Typography>
                    <Typography color={"#858585"} m={"12px"}>
                      {"" || "NA"}
                    </Typography>
                  </Box>
                </Box>
                <Box
                  width={"100%"}
                  height={1}
                  borderBottom={"1px solid #000"}
                  p={"2px"}
                ></Box>
              </Box>
            </Paper>
          </Box>
        </Stack>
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
