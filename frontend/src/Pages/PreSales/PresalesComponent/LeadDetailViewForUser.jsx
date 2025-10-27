// LeadDetailViewForUser.jsx
import React, { useEffect, useState } from "react";
import {
  Button,
  Typography,
  Box,
  Stack,
  Grid,
  Avatar,
  TextField,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BadgeIcon from "@mui/icons-material/Badge";
import CallIcon from "@mui/icons-material/Call";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MaleSharpIcon from "@mui/icons-material/MaleSharp";
import EmailSharpIcon from "@mui/icons-material/EmailSharp";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import LocationSearchingIcon from "@mui/icons-material/LocationSearching";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import NearMeIcon from "@mui/icons-material/NearMe";
import PersonIcon from "@mui/icons-material/Person";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import SourceIcon from "@mui/icons-material/Source";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import CallHistoryTable from "./CallHistoryTable";
import NotVerified from "@mui/icons-material/GppMaybe";
import { useWidthContext } from "../../../context/widthContext";
import combinedData from "../../postSales/PostSales/constant/propertyOverviewData";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { bounce } from "react-animations";
import { StyleSheet, css } from "aphrodite";
import { useEditContext } from "../../postSales/PostSales/context/EditContext";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import API from "../../../call_api/BaseURL";
import DashboardLayout from "../../../component/DashboardLayout";
import toast from "react-hot-toast";
import NoDataAvailable from "./NoDataAvailable";
import moment from "moment/moment";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Tabs, Tab } from "@mui/material";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineOppositeContent, {
  timelineOppositeContentClasses,
} from "@mui/lab/TimelineOppositeContent";
import DoubleArrowIcon from "@mui/icons-material/DoubleArrow";

const styles = StyleSheet.create({
  bounce: {
    animationName: bounce,
    animationDuration: "1s",
  },
});

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#6E76E5",
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const LeadDetailViewForUser = () => {
  const { leadId } = useParams(); // Retrieve the leadId from the URL
  const { setEdit } = useEditContext();
  const navigate = useNavigate();
  // Find the specific lead using the selectedLeadId
  const [lead, setLead] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    console.log(newValue);
    setValue(newValue);
  };
  useEffect(() => {
    const fetchData = async () => {
      // console.log("This is the selected lead id-", leadId);
      try {
        const requestBody = {
          lead_id: leadId,
        };

        const response = await fetch(API.leadView, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody), // Convert the body to a JSON string
        });

        if (!response.ok) {
          throw new Error(`HTTP error status - ${response.status}`);
        }

        const result = await response.json();
        // console.log("This the result", result);
        setLead(result.data);
      } catch (error) {
        // console.log("Error occurred -", error);
      } finally {
        // console.log("Completed fetch operation.");
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    // console.log("isEditing",isEditing);
  }, [isEditing]);

  const [editData, setEditData] = useState({
    name: "",
    mobile: "",
    email: "",
    state: "",
    city: "",
    country: "",
  });
  const { screenWidth } = useWidthContext();
  const [propertySuggestion, setPropertySuggestion] = useState([]);

  const handleInputChange = (field, value) => {
    setEditData((prevData) => ({ ...prevData, [field]: value }));
  };

  useEffect(() => {
    // Update editData when lead is fetched
    if (lead) {
      setEditData({
        name: lead.name || "",
        mobile: lead.mobile || "",
        email: lead.email || "",
        state: lead.state || "",
        city: lead.city || "",
        country: lead.country || "",
      });
    }
  }, [lead]);

  function maskEmail(email) {
    if (typeof email !== "string" || !email.includes("@")) {
      console.error("Invalid email:", email);
      return ""; // Return an empty string or a fallback value
    }

    // Split the email into the part before and after the @
    const [localPart, domain] = email.split("@");

    // Mask the local part, keeping only the first and last character visible
    const maskedLocalPart =
      localPart.length > 2
        ? localPart[0] +
          "*".repeat(localPart.length - 2) +
          localPart[localPart.length - 1]
        : "*".repeat(localPart.length); // If too short, fully mask

    // Reassemble the email
    return `${maskedLocalPart}@${domain}`;
  }

  function maskPhoneNumber(phone) {
    if (typeof phone === "undefined" || phone === null) {
      console.error("Invalid phone number:", phone);
      return ""; // Return an empty string or a fallback value
    }

    // Convert phone to string in a safe way
    const phoneString = phone.toString();

    // Ensure the phone string has at least 5 characters
    if (phoneString.length < 5) {
      console.error("Phone number is too short:", phoneString);
      return phoneString; // Return the original number if too short
    }

    // Show the first 5 characters and mask the rest
    const maskedPhone =
      phoneString.slice(0, 5) + // First 5 characters
      "*".repeat(phoneString.length - 5); // Mask the rest

    return maskedPhone;
  }

  const handleSave = async () => {
    // Log the data being edited
    // console.log(editData);

    // Check if all required fields are provided
    if (
      !editData.name ||
      !editData.mobile ||
      !editData.email ||
      !editData.city ||
      !editData.state ||
      !editData.country
    ) {
      alert("Enter all the fields");
    } else if (!/^\d{10}$/.test(editData.mobile)) {
      alert("Mobile number should be exactly 10 digits");
    } else if (
      !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(editData.email)
    ) {
      alert("Enter a valid email address");
    } else {
      // Proceed with the form submission or further logic

      // Prepare the request body
      const requestBody = {
        lead_id: leadId,
        update_details: {
          name: editData.name,
          contact: editData.mobile,
          email: editData.email,
          state: editData.state,
          city: editData.city,
          country: editData.country,
        },
      };

      try {
        // Call the API
        const response = await fetch(API.editLead, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        });

        // Handle the response
        if (!response.ok) {
          throw new Error(`HTTP error status - ${response.status}`);
        }

        const result = await response.json();
        toast.success("Data Updated Successfully");
      } catch (error) {
        console.error("Error occurred:", error);
        toast.error("Failed to update details. Please try again.");
      }
    }
  };

  if (!lead) {
    return <Box>No lead found!</Box>; // Fallback in case lead is not found
  }

  const isMobileVerified = (verified) => {
    if (verified == "true") return true;
    else return false;
  };

  const isEmailVerified = (verified) => {
    if (verified == "true") return true;
    else return false;
  };

  const handleViewClick = (item) => {
    // console.log("view clicked");
    setEdit({ ...item });
    navigate(API.routerLink + "/inventory/propertyOverview");
    // console.log("view clicked with property - ", item);
  };

  const handleEditClick = () => {
    setIsEditing(!isEditing);
  };

  const handleBackClick = () => {
    navigate(API.routerLink + "/preSales"); // Go back to the previous page
  };

  return (
    <DashboardLayout>
      <Grid container spacing={2} sx={{ padding: "16px" }}>
        {/* Left Section */}
        <Grid item xs={12} md={8}>
          {/* Main Box 1 */}
          <Box
            sx={{
              backgroundColor: "white",
              padding: "16px",
              borderRadius: "8px",
            }}
          >
            <Stack spacing={1}>
              <Typography sx={{ fontSize: "25px", fontWeight: "bold" }}>
                Client Profile
              </Typography>
              <Box
                display={"flex"}
                flexDirection={"row"}
                justifyContent={"space-between"}
              >
                <Typography fontSize={"20px"}>
                  {" "}
                  Lead ID: {lead.leadId}
                </Typography>
                <Typography fontSize={"20px"}>
                  {" "}
                  Created Date: {lead.createdDetails}
                </Typography>
              </Box>
              <hr />
            </Stack>
            <br />
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <Stack spacing={1}>
                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <BadgeIcon
                    sx={{
                      color: "#6E76E5",
                      fontSize: "30px",
                      marginTop: "5px",
                    }}
                  />{" "}
                  Name
                </Typography>

                {isEditing ? (
                  <TextField
                    value={editData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                ) : (
                  <Typography fontSize={"20px"}>{lead.name}</Typography>
                )}

                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <EmailSharpIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Email Id
                  {isEmailVerified(lead.isEmailVerified) ? (
                    <VerifiedUserIcon
                      sx={{ color: "green", marginLeft: "5px" }}
                    /> // Show verified icon if true
                  ) : (
                    <NotVerified sx={{ color: "red", marginLeft: "5px" }} />
                  )}
                </Typography>
                {isEditing ? (
                  <TextField
                    value={editData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                ) : (
                  <Typography fontSize={"20px"}>
                    {maskEmail(lead.email)}
                  </Typography>
                )}

                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <LocationOnIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Country
                </Typography>
                {isEditing ? (
                  <TextField
                    value={editData.country}
                    onChange={(e) =>
                      handleInputChange("country", e.target.value)
                    }
                  />
                ) : (
                  <Typography fontSize={"20px"}>{lead.country}</Typography>
                )}
              </Stack>

              <Stack spacing={1}>
                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <CallIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Mobile Number
                  {isMobileVerified(lead.isMobileVerified) ? (
                    <VerifiedUserIcon
                      sx={{ color: "green", marginLeft: "5px" }}
                    /> // Show verified icon if true
                  ) : (
                    <NotVerified sx={{ color: "red", marginLeft: "5px" }} />
                  )}
                </Typography>
                {isEditing ? (
                  <TextField
                    value={editData.mobile}
                    onChange={(e) =>
                      handleInputChange("mobile", e.target.value)
                    }
                  />
                ) : (
                  <Typography fontSize={"20px"}>
                    {/* {maskPhoneNumber(lead.mobile)} */}
                    {lead.mobile || "-"}
                  </Typography>
                )}

                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <LocationOnIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  City
                </Typography>
                {isEditing ? (
                  <TextField
                    value={editData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                  />
                ) : (
                  <Typography fontSize={"20px"}>{lead.city}</Typography>
                )}

                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <LocationOnIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  State
                </Typography>
                {isEditing ? (
                  <TextField
                    value={editData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                  />
                ) : (
                  <Typography fontSize={"20px"}>{lead.state}</Typography>
                )}
              </Stack>
            </Box>
          </Box>

          {/* Save Button */}
          {isEditing && (
            <Box mt={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSave}
                sx={{ backgroundColor: "#6E76E5" }}
              >
                Save
              </Button>
            </Box>
          )}

          {/* Main Box 2 */}
          <Box
            sx={{
              backgroundColor: "white",
              padding: "16px",
              borderRadius: "8px",
              height: "350px",
              marginTop: "16px",
            }}
          >
            <Typography
              sx={{
                fontSize: "30px",
                fontWeight: "bold",
                justifyContent: "center",
              }}
            >
              Other Information
            </Typography>
            <hr></hr>

            <Box
              sx={{
                display: "flex", // Flexbox layout
                flexDirection: "row", // Arrange items in a row
                justifyContent: "space-between", // Optional: space between items
                width: "100%", // Full width
                marginTop: "10px",
              }}
            >
              <Stack>
                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <Inventory2Icon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Product{" "}
                </Typography>
                <Typography></Typography>
                <Typography>{lead.product || ""}</Typography>
              </Stack>
              <Stack>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    marginRight: "60px",
                    fontSize: "20px",
                  }}
                >
                  <Inventory2Icon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Sub-Product
                </Typography>
                <Typography></Typography>
                <Typography>{lead.subProduct || ""}</Typography>
              </Stack>
            </Box>

            <Box
              sx={{
                display: "flex", // Flexbox layout
                flexDirection: "row", // Arrange items in a row
                justifyContent: "space-between", // Optional: space between items
                width: "100%", // Full width
                marginTop: "10px",
              }}
            >
              <Stack>
                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <SourceIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Source
                </Typography>
                <Typography>{lead.source}</Typography>
              </Stack>
              <Stack>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    marginRight: "86px",
                    fontSize: "20px",
                  }}
                >
                  <AssignmentTurnedInIcon
                    sx={{ color: "#6E76E5", fontSize: "30px" }}
                  />{" "}
                  Assign To
                </Typography>
                <Typography>{lead.assignTo}</Typography>
              </Stack>
            </Box>

            <Box
              sx={{
                display: "flex", // Flexbox layout
                flexDirection: "row", // Arrange items in a row
                justifyContent: "space-between", // Optional: space between items
                width: "100%", // Full width
                marginTop: "10px",
              }}
            >
              <Stack>
                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <LocationOnIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Meeting Address
                </Typography>
                <Typography></Typography>
              </Stack>
              <Stack>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    marginRight: "35px",
                    fontSize: "20px",
                  }}
                >
                  <CalendarMonthIcon
                    sx={{ color: "#6E76E5", fontSize: "30px" }}
                  />{" "}
                  Created Details
                </Typography>
                <Typography>{lead.createdDetails}</Typography>
              </Stack>
            </Box>

            <Box
              sx={{
                display: "flex", // Flexbox layout
                flexDirection: "row", // Arrange items in a row
                justifyContent: "space-between", // Optional: space between items
                width: "100%", // Full width
                marginTop: "10px",
              }}
            >
              <Stack>
                <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>
                  <LocationOnIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Disposition
                </Typography>
                <Typography>{lead.status}</Typography>
              </Stack>
              <Stack>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    marginRight: "70px",
                    fontSize: "20px",
                  }}
                >
                  <NearMeIcon sx={{ color: "#6E76E5", fontSize: "30px" }} />{" "}
                  Lead Status
                </Typography>
                <Typography> {lead.status}</Typography>
              </Stack>
            </Box>
          </Box>

          {/* Main Box 3 */}
          {/* <Box
              sx={{
                backgroundColor: "white",
                padding: "16px",
                borderRadius: "8px",
                height: "auto",
                marginTop: "16px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "30px",
                  fontWeight: "bold",
                  justifyContent: "center",
                }}
              >
                Lead History
              </Typography>
              <br></br>
              <hr></hr>
              <CallHistoryTable />
            </Box> */}
        </Grid>

        {/* Right Section */}
        <Grid item xs={12} md={4}>
          {/* Right Top Box */}
          <Box
            sx={{
              backgroundColor: "white",
              padding: "16px",
              borderRadius: "8px",
              height: "auto",
            }}
          >
            <Stack>
              <Box
                display={"flex"}
                flexDirection={"row"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <Avatar
                  alt={lead.name}
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsvlZwNYheldpgbYr4eBHXwX-uvSHfAyPgXw&s"
                  sx={{ width: "120px", height: "120px" }}
                />
                <Typography
                  sx={{
                    fontSize: "40px",
                    fontWeight: "bold",
                    alignContent: "center",
                  }}
                >
                  {lead.name}
                </Typography>
              </Box>
              <hr></hr>

              <Box
                display={"flex"}
                flexDirection={"row"}
                justifyContent={"space-between"}
              >
                <Box
                  display={"flex"}
                  justifyContent={"flex-start"}
                  flexDirection={"column"}
                >
                  <Typography
                    sx={{ fontSize: "20px", fontWeight: "bold" }}
                    marginTop={"10px"}
                  >
                    Assign To
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      marginTop: "5px",
                    }}
                  >
                    Latest Update{" "}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      marginTop: "5px",
                    }}
                  >
                    Current Status{" "}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "20px",
                      fontWeight: "bold",
                      marginTop: "5px",
                    }}
                  >
                    Latest Remark{" "}
                  </Typography>
                </Box>

                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  justifyContent={"center"}
                >
                  <Typography fontSize={"25px"}>-</Typography>
                  <Typography fontSize={"25px"}>-</Typography>
                  <Typography fontSize={"25px"}>-</Typography>
                  <Typography fontSize={"25px"}>-</Typography>
                </Box>

                <Box
                  display={"flex"}
                  justifyContent={"space-around"}
                  flexDirection={"column"}
                >
                  <Typography sx={{ marginTop: "10px" }}>
                    {lead.assignTo}
                  </Typography>
                  <Typography>{lead.update}</Typography>
                  <Typography>{lead.status}</Typography>
                  <Typography>{lead.latestRemark}</Typography>
                </Box>
              </Box>
            </Stack>
          </Box>

          {/* Right Bottom Box */}
          {/* <Box
              sx={{
                backgroundColor: "white ",
                padding: "16px",
                borderRadius: "8px",
                height: "auto",
                marginTop: "16px",
                overflow: "auto",
              }}
            >
              <Stack>
                <Typography
                  sx={{
                    fontSize: "30px",
                    fontWeight: "bold",
                    justifyContent: "center",
                  }}
                >
                  Upcoming Activities
                </Typography>
                <br></br>
                <hr></hr>
                <Box
                  display={"flex"}
                  flexDirection={"row"}
                  justifyContent={"space-around"}
                >
                  <Box
                    display={"flex"}
                    justifyContent={"flex-start"}
                    flexDirection={"column"}
                  >
                    <Typography
                      sx={{ fontSize: "20px", fontWeight: "bold" }}
                      marginTop={"10px"}
                    >
                      Follow Up
                    </Typography>
                    <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
                      F2F Meeting{" "}
                    </Typography>
                    <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
                      Latest Remark{" "}
                    </Typography>
                  </Box>

                  <Box
                    display={"flex"}
                    flexDirection={"column"}
                    justifyContent={"center"}
                  >
                    <Typography fontSize={"25px"}>-</Typography>
                    <Typography fontSize={"25px"}>-</Typography>
                    <Typography fontSize={"25px"}>-</Typography>
                  </Box>

                  <Box
                    display={"flex"}
                    justifyContent={"space-around"}
                    flexDirection={"column"}
                    marginLeft={"15px"}
                  >
                    <Typography sx={{ marginTop: "10px" }}>
                      {lead.followUp}
                    </Typography>
                    <Typography>{lead.meeting}</Typography>
                    <Typography>{lead.latestRemark}</Typography>
                  </Box>
                </Box>
              </Stack>
            </Box> */}
          <Box
            sx={{
              backgroundColor: "white ",
              padding: "16px",
              borderRadius: "8px",
              height: "auto",
              marginTop: "16px",
              overflow: "auto",
            }}
          >
            <Stack>
              <Typography
                sx={{
                  fontSize: "30px",
                  fontWeight: "bold",
                  justifyContent: "center",
                }}
              >
                Suggestions
              </Typography>
              <br></br>
              <hr></hr>
              <Box
                display={"flex"}
                flexDirection={"column"}
                justifyContent={"space-around"}
                mt={2}
                gap={2}
                // border={2}
                maxHeight={"440px"}
                overflow={"scroll"}
                sx={{ scrollbarWidth: "none" }}
                alignItems={"center"}
                paddingY={1}
              >
                {propertySuggestion.length > 0 ? (
                  combinedData.map((property) => (
                    <Box
                      padding={2}
                      paddingX={4}
                      key={property.id}
                      onClick={() => handleViewClick(property)}
                      sx={{
                        width: "80%",
                        borderRadius: "10px",
                        boxShadow:
                          "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        "&:hover": {
                          backgroundColor: "#f5f5f5",
                          border: "2px solid #6E76E5",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: "75%",
                          display: "flex",
                          alignItems: "start",
                          justifyContent: "center",
                          flexDirection: "column",
                        }}
                        // border={2}
                      >
                        <Typography fontWeight={"bold"} fontSize={"20px"}>
                          {property.title}
                        </Typography>
                        <Typography
                          display={"flex"}
                          alignItems={"center"}
                          // border={2}
                          gap={1}
                          color="grey"
                        >
                          <ConfirmationNumberIcon fontSize="small" mr={1} />
                          {property.bhk} BHK
                        </Typography>
                        <Typography
                          display={"flex"}
                          alignItems={"center"}
                          // border={2}
                          gap={1}
                          color="grey"
                        >
                          <LocationOnIcon fontSize="small" mr={1} />
                          {property.location}
                        </Typography>
                        <Typography
                          display={"flex"}
                          alignItems={"center"}
                          gap={1}
                          color="grey"
                          sx={{ color: "green" }}
                          fontSize={"15px"}
                        >
                          <span style={{ fontWeight: "bold" }}>Amount : </span>
                          <span>₹ {property.price}</span>
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          background: `url(${property.image})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          width: "60px",
                          height: "60px",
                          borderRadius: "50%",
                          // border: "0.2px solid black",
                          boxShadow:
                            "rgba(6, 24, 44, 0.4) 0px 0px 0px 2px, rgba(6, 24, 44, 0.65) 0px 4px 6px -1px, rgba(255, 255, 255, 0.08) 0px 1px 0px inset",
                        }}
                      ></Box>
                    </Box>
                  ))
                ) : (
                  <Box>
                    <NoDataAvailable
                      width={"100px"}
                      height={"100px"}
                      text={"No Suggestion Available"}
                    />
                  </Box>
                )}
                {/* <Box
                    display={"flex"}
                    justifyContent={"flex-start"}
                    flexDirection={"column"}
                  >
                    <Typography
                      sx={{ fontSize: "20px", fontWeight: "bold" }}
                      marginTop={"10px"}
                    >
                      Follow Up
                    </Typography>
                    <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
                      F2F Meeting{" "}
                    </Typography>
                    <Typography sx={{ fontSize: "20px", fontWeight: "bold" }}>
                      Latest Remark{" "}
                    </Typography>
                  </Box>

                  <Box
                    display={"flex"}
                    flexDirection={"column"}
                    justifyContent={"center"}
                  >
                    <Typography fontSize={"25px"}>-</Typography>
                    <Typography fontSize={"25px"}>-</Typography>
                    <Typography fontSize={"25px"}>-</Typography>
                  </Box>

                  <Box
                    display={"flex"}
                    justifyContent={"space-around"}
                    flexDirection={"column"}
                    marginLeft={"15px"}
                  >
                    <Typography sx={{ marginTop: "10px" }}>
                      {lead.followUp}
                    </Typography>
                    <Typography>{lead.meeting}</Typography>
                    <Typography>{lead.latestRemark}</Typography>
                  </Box> */}
              </Box>
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
};

export default LeadDetailViewForUser;
