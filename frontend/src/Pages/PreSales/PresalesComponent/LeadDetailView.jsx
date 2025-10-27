import React, { useEffect, useState } from "react";
import {
  Button,
  Typography,
  Box,
  Stack,
  Grid,
  Avatar,
  TextField,
  Skeleton,
  CircularProgress,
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
import {
  useLocation,
  useNavigate,
  useNavigation,
  useParams,
} from "react-router-dom";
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
import AssignmentIcon from "@mui/icons-material/Assignment";
import { userInfo } from "../../../common_component/CurrentUserDetails";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext";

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

const LeadDetailView = () => {
  const { leadId } = useParams(); // Retrieve the leadId from the URL
  const { setEdit } = useEditContext();
  const navigate = useNavigate();
  // Find the specific lead using the selectedLeadId
  const [lead, setLead] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = React.useState(0);
  const [displayCallCount, setDisplayCallCount] = useState(10);
  const [displayActivityCount, setDisplayActivityCount] = useState(10);
  const [displayfollowUpCount, setDisplayfollowUpCount] = useState(10);
  const [displaySiteVisitCount, setDisplaySiteVisitCount] = useState(10);
  const [displayCommentCount, setDisplayCommentCount] = useState(10);
  //  const { screenWidth, setScreenWidth } = useWidthContext();
  const { selectedLeadId, setSelectedLeadId } = useFinalDataContext();

  const handleCallShowMore = () => {
    setDisplayCallCount((prev) => prev + 10); // Show 10 more items
  };
  const handleActivityShowMore = () => {
    setDisplayActivityCount((prev) => prev + 10); // Show 10 more items
  };

  const handleFollowUpShowMore = () => {
    setDisplayfollowUpCount((prev) => prev + 10); // Show 10 more items
  };
  const handleSiteVisitShowMore = () => {
    setDisplaySiteVisitCount((prev) => prev + 10); // Show 10 more items
  };
  const handleCommentShowMore = () => {
    setDisplayCommentCount((prev) => prev + 10); // Show 10 more items
  };

  const getStatusColor = (status) => {
    if (!status) return "#000000"; // Default Black for undefined or null statuses

    const normalizedStatus = status.trim().toLowerCase();

    switch (normalizedStatus) {
      case "follow up":
        return "#329522"; // Green
      case "new lead":
        return "#37C61F"; // Light Green
      case "decline":
        return "#FF5722"; // Orange-Red
      case "site visit":
        return "#1F2CC6"; // Blue
      case "booked":
        return "#FFA500"; // Orange
      case "missed":
        return "#9E9E9E"; // Grey
      case "meet":
        return "#FF9800"; // Amber
      case "negotiation":
        return "#3F51B5"; // Indigo
      case "revisit":
        return "#4CAF50"; // Medium Green
      default:
        return "#000000"; // Default Black
    }
  };

  const handleChange = (event, newValue) => {
    console.log(newValue);
    setValue(newValue);
  };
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
  useEffect(() => {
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
      !editData.mobile
      // !editData.email ||
      // !editData.city ||
      // !editData.state ||
      // !editData.country
    ) {
      alert("Enter all the fields");
    } else if (!/^\d{10}$/.test(editData.mobile)) {
      alert("Mobile number should be exactly 10 digits");
      // } else if (
      //   !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(editData.email)
      // ) {
      //   alert("Enter a valid email address");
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
        setIsEditing(false);
        fetchData();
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
    setSelectedLeadId(null);
  };

  return (
    <DashboardLayout>
      <Box padding={0} margin={0}>
        <Box
          bgcolor={"#FFFFFF"}
          // mr={"3px"}
          padding={2}
          borderRadius={"10px"}
          position={"sticky"} // Make the box fixed
          left={0}
          right={0}
          top={-10} // 0; /* Stick to the top of the container */
          z-index={10} /* Ensure it stays above other content */
          boxShadow="rgba(0, 0, 0, 0.4) 0px 2px 4px, hsla(0, 0.00%, 0.00%, 0.30) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset"
          sx={{
            marginTop: { xs: 0, sm: -1.5 },
            background: "rgba(250, 250, 250, 0.2)", // Semi-transparent background
            backdropFilter: "blur(10px)", // Blur effect
            WebkitBackdropFilter: "blur(10px)", // Safari support
            border: "1px solid rgba(255, 255, 255, 0.3)", // Subtle white border
            borderRadius: "12px", // Rounded corners
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", // Soft shadow for depth
            padding: "10px 20px",
            zIndex: 10,
          }}
          border={2}
          borderTop={screenWidth > 480 ? "none" : "4px solid #6E76E5"}
        >
          <Button
            onClick={handleBackClick}
            sx={{
              textDecoration: "underline",
              mt: -1,
              fontSize: "14px",
              color: "#6E76E5",
              // border: "1px solid #6E76E5",
              // position: "fixed",
              display: {
                xs: "none", // Hide on small screens (mobile)
                sm: "flex", // Show on larger screens
              },
            }}
          >
            <ArrowBackIcon />
            Back to Table View
          </Button>
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            // border={2}
            alignContent={"center"}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: { xs: "16px", sm: "19px" },
                  fontWeight: "600",
                  color: "#000",
                }}
              >
                Lead Summary
              </Typography>
              <Typography
                fontSize={"14px"}
                sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                fontWeight={"600"}
                color={"#858585"}
              >
                Monitor your sales progress to increase your sales
              </Typography>
            </Box>

            {screenWidth > 480 && (
              <Box>
                <Stack
                  direction={"row"}
                  spacing={2}
                  width={"100%"}
                  alignItems={"center"}
                  // border={2}
                >
                  {isEditing && (
                    <Button
                      sx={{
                        bgcolor: "red",
                        color: "white", // Text color
                        fontSize: "16px", // Font size
                        fontWeight: "bold", // Font weight
                        boxShadow:
                          "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset", // Shadow effect
                        "&:hover": {
                          bgcolor: "black", // Darker background on hover
                        },
                        "&:active": {
                          bgcolor: "red", // Even darker background when clicked
                        },
                      }}
                      variant="contained"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Button>
                  )}
                  {isEditing ? (
                    <Button
                      sx={{
                        bgcolor: "#6E76E5",
                        color: "white", // Text color
                        fontSize: "16px", // Font size
                        fontWeight: "bold", // Font weight
                        boxShadow:
                          "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset", // Shadow effect
                        "&:hover": {
                          bgcolor: "#4752C4", // Darker background on hover
                        },
                        "&:active": {
                          bgcolor: "#6E76E5", // Even darker background when clicked
                        },
                      }}
                      variant="contained"
                      onClick={handleSave}
                    >
                      Save
                    </Button>
                  ) : (
                    <Button
                      sx={{
                        bgcolor: "#6E76E5",
                        color: "white", // Text color
                        fontSize: "16px", // Font size
                        fontWeight: "bold", // Font weight
                        boxShadow:
                          "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset", // Shadow effect
                        "&:hover": {
                          bgcolor: "#4752C4", // Darker background on hover
                        },
                        "&:active": {
                          bgcolor: "#6E76E5", // Even darker background when clicked
                        },
                      }}
                      variant="contained"
                      onClick={() => handleEditClick(leadId)}
                    >
                      Edit Lead
                    </Button>
                  )}
                  {/* {JSON.parse(userInfo).department === "Admin" && (
                  <>
                   
                  </>
                )} */}
                </Stack>
              </Box>
            )}
          </Stack>
        </Box>
        <Box>
          <Box
            // border={2}
            marginTop={2}
            sx={{
              marginTop: { xs: 1, sm: 2 },
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              paddingX: { xs: 0.3, sm: 2 },
              flexDirection: { xs: "column", sm: "row" },
            }}
          >
            <Box
              sx={{
                width: { xs: "100%", sm: "44%" },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: { xs: "10px", sm: "0px" },
                borderTop: { xs: "5px solid #6E76E5", sm: 0 },
                flexDirection: "column",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  // border: "2px solid blue",
                  flexDirection: "column",
                  borderRadius: "10px",
                  bgcolor: "white",
                }}
              >
                <Box
                  sx={{ paddingY: 2 }}
                  border={"0.5px solid lightgrey"}
                  width={"100%"}
                  display={"flex"}
                  flexDirection={"row"}
                  alignItems={"center"}
                  justifyContent={"space-between"}
                  borderRadius={"10px 10px 0 0"}
                  // paddingX={1}
                >
                  <Box
                    ml={2}
                    width={"48%"}
                    // border={2}
                    display={"flex"}
                    gap={2}
                    alignItems={"center"}
                  >
                    <Avatar
                      alt={lead.name}
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsvlZwNYheldpgbYr4eBHXwX-uvSHfAyPgXw&s"
                      sx={{
                        width: { xs: "50px", sm: "60px" },
                        height: { xs: "50px", sm: "60px" },
                        border: "1px solid black",
                      }}
                    />
                    <Stack>
                      <Typography
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                        color="textSecondary"
                      >
                        # {leadId}
                      </Typography>
                      {/* {isEditing ? (
                        <TextField
                          value={editData.country}
                          size="small"
                          onChange={(e) =>
                            handleInputChange("country", e.target.value)
                          }
                        />
                      ) : (
                        <Typography
                          variant="body1"
                          sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                        >
                          {lead.country || "-"}
                        </Typography>
                      )} */}
                      {isEditing ? (
                        <TextField
                          value={editData.name}
                          size="small"
                          onChange={(e) =>
                            handleInputChange("name", e.target.value)
                          }
                        />
                      ) : (
                        <Typography
                          sx={{
                            fontSize: { xs: "14px", sm: "18px" },
                            fontWeight: "600",
                            textTransform: "capitalize",
                          }}
                          color="textPrimary"
                        >
                          {lead.name}
                        </Typography>
                      )}
                    </Stack>
                  </Box>
                  <Box
                    mr={2}
                    width={"48%"}
                    // border={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"end"}
                    sx={{ gap: { xs: 1, sm: 2 } }}
                  >
                    <img
                      src="https://flagsapi.com/IN/flat/64.png"
                      style={{ width: "30px", height: "30px" }}
                    />
                    <Typography>India</Typography>
                  </Box>
                </Box>
                <Box border={"0.5px solid lightgrey"} width={"100%"}>
                  <Box
                    padding={1}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"end"}
                    sx={{ gap: { xs: 1, sm: 2 } }}
                  >
                    <Box
                      sx={{
                        fontWeight: "550",
                        bgcolor: `${getStatusColor(lead.status)}`,
                        color: "white",
                        padding: "5px 10px",
                        borderRadius: { xs: "8px", sm: "5px" },
                        fontSize: { xs: "12px", sm: "14px" },
                      }}
                    >
                      {lead.status}
                    </Box>
                    <Box
                      sx={{
                        fontWeight: "550",
                        bgcolor: "black",
                        color: "white",
                        padding: "5px 10px",
                        borderRadius: { xs: "8px", sm: "5px" },
                        fontSize: { xs: "12px", sm: "14px" },
                      }}
                    >
                      {lead.source}
                    </Box>
                  </Box>
                  <Box
                    // border={2}
                    width={"100%"}
                    sx={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      // justifyContent: "space-around",
                      flexWrap: "wrap",
                      paddingX: { xs: 1.5, sm: "20px" },
                      paddingY: "10px",
                      paddingBottom: "20px",
                      gap: 2,
                    }}
                  >
                    <Stack width={"93%"} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        LAST NOTE
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: "bold",
                          fontSize: { xs: "12px", sm: "14px" },
                        }}
                      >
                        {lead.latestRemark || "-"}
                      </Typography>
                    </Stack>
                    <Stack width={"93%"} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        LEAD EMAIL ID
                      </Typography>
                      {isEditing ? (
                        <TextField
                          value={editData.email}
                          size="small"
                          onChange={(e) =>
                            handleInputChange("email", e.target.value)
                          }
                        />
                      ) : (
                        <Typography
                          variant="body1"
                          sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                        >
                          {maskEmail(lead.email) || "-"}
                        </Typography>
                      )}
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        ASSIGNED TO
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: "bold",
                          fontSize: { xs: "12px", sm: "14px" },
                        }}
                      >
                        {lead.assignTo || "-"}
                      </Typography>
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        RECEIVED ON
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        {lead.createdDetails || "-"}
                      </Typography>
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        LEAD AGE
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        {lead.createdDetails
                          ? Math.floor(
                              (new Date().getTime() - lead.createdTime) /
                                (1000 * 60 * 60)
                            ) + " Hrs"
                          : "-"}
                      </Typography>
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        LEAD MOBILE NUMBER
                      </Typography>
                      {isEditing ? (
                        <TextField
                          value={editData.mobile}
                          size="small"
                          onChange={(e) =>
                            handleInputChange("mobile", e.target.value)
                          }
                        />
                      ) : (
                        <Typography
                          variant="body1"
                          sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                        >
                          {/* {maskPhoneNumber(lead.mobile) || "-"} */}
                          {lead.mobile || "-"}
                        </Typography>
                      )}
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        MOBILE VERIFIED
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        {lead.mobileVerified || "-"}
                      </Typography>
                    </Stack>

                    {/*  */}
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        EMAIL VERIFIED
                      </Typography>
                      <Typography
                        variant="body1"
                        textAlign={"left"}
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        {lead.emailVerified || "-"}
                      </Typography>
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        LAST UPDATED ON
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        {lead.update || "-"}
                      </Typography>
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        COUNTRY
                      </Typography>
                      {isEditing ? (
                        <TextField
                          value={editData.country}
                          size="small"
                          onChange={(e) =>
                            handleInputChange("country", e.target.value)
                          }
                        />
                      ) : (
                        <Typography
                          variant="body1"
                          sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                        >
                          {lead.country || "-"}
                        </Typography>
                      )}
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        STATE
                      </Typography>
                      {isEditing ? (
                        <TextField
                          value={editData.state}
                          size="small"
                          sx={{ width: "88%" }}
                          onChange={(e) =>
                            handleInputChange("state", e.target.value)
                          }
                        />
                      ) : (
                        <Typography
                          variant="body1"
                          sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                        >
                          {lead.state || "-"}
                        </Typography>
                      )}
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        CITY
                      </Typography>
                      {isEditing ? (
                        <TextField
                          value={editData.city}
                          size="small"
                          onChange={(e) =>
                            handleInputChange("city", e.target.value)
                          }
                        />
                      ) : (
                        <Typography
                          variant="body1"
                          sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                        >
                          {lead.city || "-"}
                        </Typography>
                      )}
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        SOURCE
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        {lead.source || "-"}
                      </Typography>
                    </Stack>
                    <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                      <Typography
                        variant="subtitle2"
                        color="textSecondary"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        BROKER NAME
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      >
                        {lead.source_name || "-"}
                      </Typography>
                    </Stack>
                  </Box>
                </Box>
                {/*  */}
                <Box
                  sx={{ paddingY: 1.5 }}
                  border={"0.5px solid lightgrey"}
                  width={"100%"}
                  display={"flex"}
                  flexDirection={"row"}
                  alignItems={"center"}
                  justifyContent={"space-between"}

                  // borderRadius={"10px 10px 0 0"}
                  // paddingX={1}
                  // my={}
                >
                  <Box
                    ml={2}
                    width={"48%"}
                    // border={2}
                    display={"flex"}
                    gap={2}
                    alignItems={"center"}
                  >
                    <Typography
                      fontSize={"18px"}
                      fontWeight={"bold"}
                      sx={{ fontSize: { xs: "14px", sm: "16px" } }}
                    >
                      Requirement
                    </Typography>
                  </Box>
                  {/* <Box
                    mr={2}
                    width={"48%"}
                    // border={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"end"}
                    gap={2}
                  >
                    <img
                      src="https://flagsapi.com/IN/flat/64.png"
                      style={{ width: "40px", height: "40px" }}
                    />
                    <Typography>India</Typography>
                  </Box> */}
                </Box>
                <Box
                  // border={2}
                  // width={"100%"}
                  sx={{
                    // width: "100%",
                    display: "flex",
                    alignItems: "center",
                    // justifyContent: "space-around",
                    flexWrap: "wrap",
                    paddingX: "20px",
                    paddingY: "10px",
                    gap: 2,
                    paddingBottom: "20px",
                    // paddingTop: 1,
                  }}
                  border={"0.5px solid lightgrey"}
                  paddingTop={1}
                  borderRadius={"0 0 10px 10px"}
                >
                  <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      CONFIGURATION
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        fontWeight: "bold",
                        fontSize: { xs: "12px", sm: "14px" },
                      }}
                    >
                      {lead.configuration || "-"}
                    </Typography>
                  </Stack>
                  <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      PROPERTY TYPE
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      {lead.propertyType || "-"}
                    </Typography>
                  </Stack>
                  <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      BUDGET
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      {lead.budget || "-"}
                    </Typography>
                  </Stack>
                  <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      LOCATION
                    </Typography>
                    <Typography
                      variant="body1"
                      style={{ textTransform: "capitalize" }}
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      {lead.country || "-"}
                    </Typography>
                  </Stack>
                  <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      PROPERTY CATEGORY
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      {lead.propertyCategory || "-"}
                    </Typography>
                  </Stack>

                  {/*  */}
                  <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      FURNISHED
                    </Typography>
                    <Typography
                      variant="body1"
                      textAlign={"left"}
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      {lead.isFurnished || "-"}
                    </Typography>
                  </Stack>
                  <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      FACING
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      {lead.facing || "-"}
                    </Typography>
                  </Stack>
                  <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      BEDROOMS
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                    >
                      {lead.bedrooms || "-"}
                    </Typography>
                  </Stack>
                </Box>
                {/*  */}
              </Box>
              <Box
                sx={{ paddingY: 1.5, mt: { xs: 1, sm: 2 } }}
                border={"0.5px solid lightgrey"}
                width={"100%"}
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
                justifyContent={"space-between"}
                bgcolor={"white"}
                borderRadius={"10px 10px 0 0"}

                // borderRadius={"10px 10px 0 0"}
                // paddingX={1}
                // my={}
              >
                <Box
                  ml={2}
                  width={"48%"}
                  // border={2}
                  display={"flex"}
                  gap={2}
                  alignItems={"center"}
                >
                  <Typography
                    fontSize={"18px"}
                    fontWeight={"bold"}
                    sx={{ fontSize: { xs: "14px", sm: "16px" } }}
                  >
                    Interested Projects
                  </Typography>
                </Box>
                {/* <Box
                    mr={2}
                    width={"48%"}
                    // border={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"end"}
                    gap={2}
                  >
                    <img
                      src="https://flagsapi.com/IN/flat/64.png"
                      style={{ width: "40px", height: "40px" }}
                    />
                    <Typography>India</Typography>
                  </Box> */}
              </Box>
              <Box
                // border={2}
                // width={"100%"}
                sx={{
                  // width: "100%",
                  display: "flex",
                  alignItems: "center",
                  // justifyContent: "space-around",
                  flexWrap: "wrap",
                  paddingX: "20px",
                  paddingY: "10px",
                  gap: 2,
                  paddingBottom: "20px",
                  bgcolor: "white",
                  // paddingTop: 1,
                }}
                border={"0.5px solid lightgrey"}
                paddingTop={1}
                borderRadius={"0 0 10px 10px"}
              >
                <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    PROJECT
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "12px", sm: "14px" },
                    }}
                  >
                    {lead.project || "-"}
                  </Typography>
                </Stack>
                <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    BROCHURE
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    {lead.brochure || "-"}
                  </Typography>
                </Stack>
                <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    PRICE QUOTE
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    {lead.priceQuote || "-"}
                  </Typography>
                </Stack>
                <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    DEAL STATE
                  </Typography>
                  <Typography
                    variant="body1"
                    style={{ textTransform: "capitalize" }}
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    {lead.dealState || "-"}
                  </Typography>
                </Stack>
                <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    EXPECTED CLOSE DATE
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    {lead.expectedCloseDate || "-"}
                  </Typography>
                </Stack>

                {/*  */}
                <Stack sx={{ width: { xs: "44%", sm: "31%" } }} gap={0.5}>
                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    INTEREST SHOWN ON
                  </Typography>
                  <Typography
                    variant="body1"
                    textAlign={"left"}
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  >
                    {lead.interestShownOn || "-"}
                  </Typography>
                </Stack>
              </Box>
              <Box
                sx={{ paddingY: 1.5, mt: { xs: 1, sm: 2 } }}
                border={"0.5px solid lightgrey"}
                width={"100%"}
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
                justifyContent={"space-between"}
                bgcolor={"white"}
                borderRadius={"10px 10px 0 0"}

                // borderRadius={"10px 10px 0 0"}
                // paddingX={1}
                // my={}
              >
                <Box
                  ml={2}
                  width={"48%"}
                  // border={2}
                  display={"flex"}
                  gap={2}
                  alignItems={"center"}
                >
                  <Typography
                    fontSize={"18px"}
                    fontWeight={"bold"}
                    sx={{ fontSize: { xs: "14px", sm: "16px" } }}
                  >
                    Properties Suggessions
                  </Typography>
                </Box>
                {/* <Box
                    mr={2}
                    width={"48%"}
                    // border={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"end"}
                    gap={2}
                  >
                    <img
                      src="https://flagsapi.com/IN/flat/64.png"
                      style={{ width: "40px", height: "40px" }}
                    />
                    <Typography>India</Typography>
                  </Box> */}
              </Box>
              <Box
                // border={2}
                width={"89.5%"}
                sx={{
                  // width: "100%",
                  display: "flex",
                  alignItems: "center",
                  // justifyContent: "space-around",
                  flexWrap: "wrap",
                  paddingX: "20px",
                  paddingY: "10px",
                  gap: 2,
                  paddingBottom: "20px",
                  bgcolor: "white",
                  width: { xs: "89.5%", sm: "93.5%" },
                  mb: { xs: 1, sm: 0 },
                }}
                border={"0.5px solid lightgrey"}
                paddingTop={1}
                borderRadius={"0 0 10px 10px"}
              >
                {propertySuggestion.length > 0 ? (
                  combinedData.map((property) => (
                    <Box
                      padding={2}
                      paddingX={4}
                      key={property.id}
                      onClick={() => handleViewClick(property)}
                      sx={{
                        width: "100%",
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
                  <Box width={"90%"}>
                    <NoDataAvailable
                      width={"100px"}
                      height={"100px"}
                      text={"No Suggestion Available"}
                    />
                  </Box>
                )}
              </Box>
            </Box>
            <Box
              sx={{
                width: { xs: "100%", sm: "55%" },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                // border: "2px solid blue",
                flexDirection: "column",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  // border: "2px solid blue",
                  flexDirection: "column",
                  borderRadius: "10px",
                  bgcolor: "white",
                }}
              >
                <Box
                  sx={{ paddingY: 1.5 }}
                  border={"0.5px solid lightgrey"}
                  width={"100%"}
                  display={"flex"}
                  flexDirection={"row"}
                  alignItems={"center"}
                  justifyContent={"space-between"}
                  bgcolor={"white"}
                  borderRadius={"10px 10px 0 0"}

                  // borderRadius={"10px 10px 0 0"}
                  // paddingX={1}
                  // my={}
                >
                  <Box
                    ml={2}
                    width={"48%"}
                    // border={2}
                    display={"flex"}
                    gap={2}
                    alignItems={"center"}
                  >
                    <Typography
                      fontSize={"18px"}
                      fontWeight={"bold"}
                      sx={{ fontSize: { xs: "14px", sm: "16px" } }}
                    >
                      Lead Activities Overview
                    </Typography>
                  </Box>
                </Box>
                {lead.leadActivitiesOverview ? (
                  <Box
                    sx={{ width: { xs: "96%", sm: "97%" } }}
                    width={"97%"}
                    paddingY={2}
                    paddingX={0.9}
                    border={"0.5px solid lightgrey"}
                  >
                    <TableContainer component={Paper}>
                      {lead.leadActivitiesOverview && (
                        <Table
                          sx={{ minWidth: "100%" }}
                          aria-label="customized table"
                        >
                          <TableHead>
                            <TableRow>
                              {lead.leadActivitiesOverview.map(
                                (item, index) => (
                                  <StyledTableCell
                                    align="center"
                                    sx={{
                                      fontSize: { xs: "10px", sm: "14px" },
                                    }}
                                  >
                                    {item.name}
                                  </StyledTableCell>
                                )
                              )}
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            <StyledTableRow>
                              {lead.leadActivitiesOverview.map(
                                (item, index) => (
                                  <StyledTableCell align="center">
                                    {item.value}
                                  </StyledTableCell>
                                )
                              )}
                            </StyledTableRow>
                          </TableBody>
                        </Table>
                      )}
                    </TableContainer>
                  </Box>
                ) : (
                  <Box
                    width={"100%"}
                    height={"500px"}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                  >
                    <CircularProgress color="secondary" />
                  </Box>
                )}
              </Box>
              <Box
                bgcolor={"white"}
                border={"0.5px solid lightgrey"}
                width={"100%"}
              >
                {lead.leadHistory && (
                  <Tabs
                    value={value}
                    onChange={handleChange}
                    indicatorColor="secondary"
                    textColor="inherit"
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{ width: "95%", mt: 1 }}
                  >
                    {Object.entries(lead.leadHistory).map(([key, value]) => (
                      <Tab
                        label={key}
                        sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                      />
                    ))}
                    {/* <Tab label="" />
                  <Tab label="Feed" />
                  <Tab label="Followups" />
                  <Tab label="Emails" />
                  <Tab label="Whatsapp" />
                  <Tab label="More" /> */}
                  </Tabs>
                )}

                {lead.leadHistory && value === 0 && (
                  <Box
                    sx={{ width: { xs: "98%", sm: "100%" }, marginTop: "10px" }}
                  >
                    {lead.leadHistory.ACTIVITY.length > 0 ? (
                      <Timeline
                        sx={{
                          [`& .${timelineOppositeContentClasses.root}`]: {
                            flex: 0,
                          },
                          // Border around the timeline
                          borderRadius: "8px",
                        }}
                      >
                        {lead.leadHistory.ACTIVITY.slice(
                          0,
                          displayActivityCount
                        ).map((activity, index) => (
                          <TimelineItem>
                            <TimelineOppositeContent
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                justifyContent: "start",
                                color: "#888",
                                fontSize: { xs: "12px", sm: "14px" },
                                lineHeight: "1.2",
                              }}
                            >
                              {/* Time */}
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: "bold",
                                  color: "#4caf50",
                                  fontSize: { xs: "12px", sm: "14px" },
                                }}
                              >
                                {activity.time}
                              </Typography>
                            </TimelineOppositeContent>
                            <TimelineSeparator>
                              <TimelineDot
                                sx={{
                                  backgroundColor: "#6E76E5",
                                  transition: "transform 0.3s",
                                  "&:hover": {
                                    transform: "scale(1.2)",
                                  },
                                }}
                              />
                              {/* Custom dot color */}
                              <TimelineConnector
                                sx={{ backgroundColor: "#6E76E5" }}
                              />{" "}
                              {/* Custom connector color */}
                            </TimelineSeparator>
                            <TimelineContent>
                              <Box
                                sx={{
                                  border: "1px solid #ddd",
                                  borderRadius: "8px",
                                  padding: "12px 16px",
                                  boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
                                  backgroundColor: "#f3f4ff",
                                  position: "relative",
                                  mb: "1rem",
                                }}
                              >
                                {activity.task_assignee && (
                                  <Typography
                                    variant="h6"
                                    display={"flex"}
                                    // fontSize={"16px"}
                                    alignItems={"center"}
                                    gap={0.5}
                                    mb={1}
                                    sx={{
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    <AssignmentIcon />
                                    Comment
                                  </Typography>
                                )}
                                {activity.status && (
                                  <Box
                                    sx={{
                                      fontWeight: "550",
                                      bgcolor: `${getStatusColor(
                                        activity.status
                                      )}`,
                                      color: "white",
                                      padding: "5px 10px",
                                      borderRadius: "5px",
                                      width: "fit-content",
                                      fontSize: { xs: "10px", sm: "12px" },
                                      ml: "15px",
                                      mb: "0.5rem",
                                    }}
                                  >
                                    {activity.status}
                                  </Box>
                                )}
                                {/* Main Content */}
                                <Typography
                                  variant="body1"
                                  sx={{
                                    color: "#555",
                                    lineHeight: "1.6",
                                    marginLeft: "16px",
                                    fontSize: { xs: "12px", sm: "14px" },
                                  }}
                                >
                                  <span
                                    style={{
                                      color: "#aaa",
                                    }}
                                  >
                                    &#8220;
                                  </span>
                                  &nbsp;{activity.comment || "No comment"}
                                  <span
                                    style={{
                                      color: "#aaa",
                                    }}
                                  >
                                    &#8220;
                                  </span>
                                </Typography>

                                {activity["next_call_date"] && (
                                  <Typography
                                    variant="body1"
                                    sx={{
                                      color: "#555",
                                      lineHeight: "1.6",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    <b>Next Call Date :</b>{" "}
                                    {activity["next_call_date"]}
                                  </Typography>
                                )}

                                <Box
                                  display={"flex"}
                                  alignItems={"center"}
                                  justifyContent={"space-between"}
                                >
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      color: "#aaa",
                                      marginTop: "10px",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    {activity.date}
                                  </Typography>
                                  <Typography
                                    textAlign={"right"}
                                    sx={{
                                      color: "#555",
                                      lineHeight: "1.6",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    ~{" "}
                                    {activity.assignee ||
                                      activity["task_assignee"] ||
                                      "N/A"}
                                  </Typography>
                                </Box>
                              </Box>
                            </TimelineContent>
                          </TimelineItem>
                        ))}

                        <TimelineItem>
                          <TimelineOppositeContent
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "start",
                              color: "white",
                              fontSize: "14px",
                              lineHeight: "1.2",
                            }}
                          >
                            {/* Time */}
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: "bold", color: "white" }}
                            >
                              09:30 AM
                            </Typography>
                          </TimelineOppositeContent>
                          <TimelineSeparator>
                            <TimelineDot
                              sx={{
                                backgroundColor: "#6E76E5",
                                transition: "transform 0.3s",
                                "&:hover": {
                                  transform: "scale(1.2)",
                                },
                              }}
                            />
                            {/* Custom dot color */}

                            {/* Custom connector color */}
                          </TimelineSeparator>
                          <TimelineContent>
                            <Button
                              sx={{
                                bgcolor: "#6E76E5",
                                color: "white", // Text color
                                fontSize: "12px", // Font size
                                fontWeight: "bold", // Font weight
                                boxShadow:
                                  "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset", // Shadow effect
                                "&:hover": {
                                  bgcolor: "#4752C4", // Darker background on hover
                                },
                                "&:active": {
                                  bgcolor: "#6E76E5", // Even darker background when clicked
                                },
                              }}
                              variant="contained"
                              disabled={
                                displayCallCount >=
                                lead.leadHistory.ACTIVITY.length
                              }
                              onClick={handleActivityShowMore}
                            >
                              Show More
                              {/* <ModeEditOutlineIcon
                      sx={{ marginLeft: "0.5rem", fontSize: "1.3rem" }}
                    /> */}
                            </Button>
                          </TimelineContent>
                        </TimelineItem>
                      </Timeline>
                    ) : (
                      <Box
                        width={"100%"}
                        display={"flex"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        minHeight={"300px"}
                      >
                        <NoDataAvailable
                          width={"100px"}
                          height={"100px"}
                          text={"No Record Found"}
                        />
                      </Box>
                    )}
                  </Box>
                )}

                {lead.leadHistory && value === 1 && (
                  <Box sx={{ width: "100%", marginTop: "10px" }}>
                    {lead.leadHistory["CALLS"].length > 0 ? (
                      <Timeline
                        sx={{
                          [`& .${timelineOppositeContentClasses.root}`]: {
                            flex: 0,
                          },
                          // Border around the timeline
                          borderRadius: "8px",
                        }}
                      >
                        {lead.leadHistory.CALLS.slice(0, displayCallCount).map(
                          (call, index) => (
                            <TimelineItem>
                              <TimelineOppositeContent
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "flex-start",
                                  justifyContent: "start",
                                  color: "#888",
                                  fontSize: { xs: "12px", sm: "14px" },
                                  lineHeight: "1.2",
                                }}
                              >
                                {/* Time */}
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4caf50",
                                    fontSize: { xs: "12px", sm: "14px" },
                                  }}
                                >
                                  {call.time || "N/A"}
                                </Typography>
                              </TimelineOppositeContent>
                              <TimelineSeparator>
                                <TimelineDot
                                  sx={{
                                    backgroundColor: "#6E76E5",
                                    transition: "transform 0.3s",
                                    "&:hover": {
                                      transform: "scale(1.2)",
                                    },
                                  }}
                                />
                                {/* Custom dot color */}
                                <TimelineConnector
                                  sx={{ backgroundColor: "#6E76E5" }}
                                />
                                {/* Custom connector color */}
                              </TimelineSeparator>
                              <TimelineContent>
                                <Box
                                  sx={{
                                    border: "1px solid #ddd",
                                    borderRadius: "8px",
                                    padding: "12px 16px",
                                    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
                                    backgroundColor: "#f3f4ff",
                                    position: "relative",
                                    mb: "1rem",
                                  }}
                                >
                                  {/* Main Content */}
                                  <Box
                                    display={"flex"}
                                    alignItems={"center"}
                                    justifyContent={"space-between"}
                                  >
                                    <Typography
                                      variant="body1"
                                      sx={{
                                        lineHeight: "1.6",
                                        marginLeft: "16px",
                                        color: "#4caf50",
                                        textTransform: "capitalize",
                                        fontSize: { xs: "12px", sm: "14px" },
                                      }}
                                    >
                                      {call.direction} Call
                                    </Typography>
                                    <Box
                                      sx={{
                                        fontWeight: "550",
                                        bgcolor: `${getStatusColor(
                                          call.status
                                        )}`,
                                        color: "white",
                                        padding: "5px 10px",
                                        borderRadius: "5px",
                                        width: "fit-content",
                                        ml: "15px",
                                        mb: "0.5rem",
                                        textTransform: "capitalize",
                                        fontSize: { xs: "10px", sm: "12px" },
                                      }}
                                    >
                                      {call.status}
                                    </Box>
                                  </Box>
                                  <Typography
                                    variant="body1"
                                    sx={{
                                      color: "#555",
                                      lineHeight: "1.6",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    <b>Description :</b> {call.description}
                                  </Typography>
                                  {call.recording_url && (
                                    <Box
                                      display={"flex"}
                                      gap={2}
                                      alignItems={{ xs: "start", sm: "center" }}
                                      mt={1}
                                      flexDirection={{
                                        xs: "column",
                                        sm: "row",
                                      }}
                                    >
                                      <Typography
                                        variant="body1"
                                        sx={{
                                          color: "#555",
                                          lineHeight: "1.6",
                                          marginLeft: "16px",
                                          display: "flex",
                                          alignItems: "center",
                                          fontSize: { xs: "12px", sm: "14px" },
                                        }}
                                      >
                                        Recording Url{" "}
                                        <DoubleArrowIcon
                                          sx={{
                                            marginLeft: "10px",
                                            fontSize: {
                                              xs: "12px",
                                              sm: "14px",
                                            },
                                          }}
                                        />
                                      </Typography>
                                      <audio
                                        controls
                                        src={call.recording_url}
                                        style={{
                                          width: "100%",
                                          backgroundColor: "#f0f0f0",
                                          borderRadius: "20px",
                                          padding: "0px", // Optional for spacing
                                        }}
                                      ></audio>
                                    </Box>
                                  )}

                                  <Box
                                    display={"flex"}
                                    alignItems={"center"}
                                    justifyContent={"space-between"}
                                  >
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        color: "#aaa",
                                        marginTop: "10px",
                                        marginLeft: "16px",
                                      }}
                                    >
                                      {call.date || "N/A"}
                                    </Typography>
                                    <Typography
                                      textAlign={"right"}
                                      sx={{
                                        color: "#555",
                                        lineHeight: "1.6",
                                        marginLeft: "16px",
                                      }}
                                    >
                                      ~{" "}
                                      {call.agent_name ||
                                        lead.assignTo ||
                                        "N/A"}
                                    </Typography>
                                  </Box>
                                </Box>
                              </TimelineContent>
                            </TimelineItem>
                          )
                        )}
                        <TimelineItem>
                          <TimelineOppositeContent
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "start",
                              color: "white",
                              fontSize: "14px",
                              lineHeight: "1.2",
                            }}
                          >
                            {/* Time */}
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: "bold", color: "white" }}
                            >
                              09:30 AM
                            </Typography>
                          </TimelineOppositeContent>
                          <TimelineSeparator>
                            <TimelineDot
                              sx={{
                                backgroundColor: "#6E76E5",
                                transition: "transform 0.3s",
                                "&:hover": {
                                  transform: "scale(1.2)",
                                },
                              }}
                            />
                            {/* Custom dot color */}

                            {/* Custom connector color */}
                          </TimelineSeparator>
                          <TimelineContent>
                            <Button
                              sx={{
                                bgcolor:
                                  displayCallCount >=
                                  lead.leadHistory.CALLS.length
                                    ? "#ccc"
                                    : "#6E76E5",
                                color:
                                  displayCallCount >=
                                  lead.leadHistory.CALLS.length
                                    ? "#666"
                                    : "white", // Text color
                                cursor:
                                  displayCallCount >=
                                  lead.leadHistory.CALLS.length
                                    ? "not-allowed"
                                    : "pointer",
                                opacity:
                                  displayCallCount >=
                                  lead.leadHistory.CALLS.length
                                    ? 0.7
                                    : 1,
                                fontSize: "12px", // Font size
                                fontWeight: "bold", // Font weight
                                boxShadow:
                                  "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset", // Shadow effect
                                "&:hover": {
                                  bgcolor: "#4752C4", // Darker background on hover
                                },
                                "&:active": {
                                  bgcolor: "#6E76E5", // Even darker background when clicked
                                },
                              }}
                              variant="contained"
                              disabled={
                                displayCallCount >=
                                lead.leadHistory.CALLS.length
                              }
                              onClick={handleCallShowMore}
                            >
                              Show More
                            </Button>
                          </TimelineContent>
                        </TimelineItem>
                      </Timeline>
                    ) : (
                      <Box
                        width={"100%"}
                        display={"flex"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        minHeight={"300px"}
                      >
                        <NoDataAvailable
                          width={"100px"}
                          height={"100px"}
                          text={"No Record Found"}
                        />
                      </Box>
                    )}
                  </Box>
                )}
                {lead.leadHistory && value === 2 && (
                  <Box sx={{ width: "100%", marginTop: "10px" }}>
                    {lead.leadHistory["FOLLOW UP"].length > 0 ? (
                      <Timeline
                        sx={{
                          [`& .${timelineOppositeContentClasses.root}`]: {
                            flex: 0,
                          },
                          // Border around the timeline
                          borderRadius: "8px",
                        }}
                      >
                        {lead.leadHistory["FOLLOW UP"]
                          .slice(0, displayfollowUpCount)
                          .map((item, index) => (
                            <TimelineItem>
                              <TimelineOppositeContent
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "flex-start",
                                  justifyContent: "start",
                                  color: "#888",
                                  fontSize: "14px",
                                  lineHeight: "1.2",
                                }}
                              >
                                {/* Time */}
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4caf50",
                                    fontSize: { xs: "12px", sm: "14px" },
                                  }}
                                >
                                  {item.time || "N/A"}
                                </Typography>
                              </TimelineOppositeContent>
                              <TimelineSeparator>
                                <TimelineDot
                                  sx={{
                                    backgroundColor: "#6E76E5",
                                    transition: "transform 0.3s",
                                    "&:hover": {
                                      transform: "scale(1.2)",
                                    },
                                  }}
                                />
                                {/* Custom dot color */}
                                <TimelineConnector
                                  sx={{ backgroundColor: "#6E76E5" }}
                                />{" "}
                                {/* Custom connector color */}
                              </TimelineSeparator>
                              <TimelineContent>
                                <Box
                                  sx={{
                                    border: "1px solid #ddd",
                                    borderRadius: "8px",
                                    padding: "12px 16px",
                                    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
                                    backgroundColor: "#f3f4ff",
                                    position: "relative",
                                    mb: "1rem",
                                  }}
                                >
                                  {/* Main Content */}
                                  <Box
                                    sx={{
                                      fontWeight: "550",
                                      bgcolor: "green",
                                      color: "white",
                                      padding: "5px 10px",
                                      borderRadius: "5px",
                                      width: "fit-content",
                                      ml: "15px",
                                      mb: "0.5rem",
                                      fontSize: { xs: "10px", sm: "12px" },
                                    }}
                                  >
                                    {"Follow Up"}
                                  </Box>

                                  <Typography
                                    variant="body1"
                                    sx={{
                                      color: "#555",
                                      lineHeight: "1.6",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    {item.comment || "N/A"}
                                  </Typography>
                                  <Typography
                                    variant="body1"
                                    sx={{
                                      color: "#555",
                                      lineHeight: "1.6",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    <b>Next Call Date :</b>{" "}
                                    {item.next_call_date || "N/A"}
                                  </Typography>

                                  <Box
                                    display={"flex"}
                                    alignItems={"center"}
                                    justifyContent={"space-between"}
                                  >
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        color: "#aaa",
                                        marginTop: "10px",
                                        marginLeft: "16px",
                                        fontSize: { xs: "12px", sm: "14px" },
                                      }}
                                    >
                                      {item.date || "N/A"}
                                    </Typography>
                                    <Typography
                                      textAlign={"right"}
                                      sx={{
                                        color: "#555",
                                        lineHeight: "1.6",
                                        marginLeft: "16px",
                                        fontSize: { xs: "12px", sm: "14px" },
                                      }}
                                    >
                                      ~{" "}
                                      {item.agent_name ||
                                        lead.assignTo ||
                                        "N/A"}
                                    </Typography>
                                  </Box>
                                </Box>
                              </TimelineContent>
                            </TimelineItem>
                          ))}

                        <TimelineItem>
                          <TimelineOppositeContent
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "start",
                              color: "white",
                              fontSize: "14px",
                              lineHeight: "1.2",
                            }}
                          >
                            {/* Time */}
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: "bold", color: "white" }}
                            >
                              09:30 AM
                            </Typography>
                          </TimelineOppositeContent>

                          <TimelineSeparator>
                            <TimelineDot
                              sx={{
                                backgroundColor: "#6E76E5",
                                transition: "transform 0.3s",
                                "&:hover": {
                                  transform: "scale(1.2)",
                                },
                              }}
                            />
                            {/* Custom dot color */}

                            {/* Custom connector color */}
                          </TimelineSeparator>
                          <TimelineContent>
                            <Button
                              sx={{
                                bgcolor: "#6E76E5",
                                color: "white", // Text color
                                fontSize: { xs: "12px", sm: "14px" }, // Font size
                                fontWeight: "bold", // Font weight
                                boxShadow:
                                  "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset", // Shadow effect
                                "&:hover": {
                                  bgcolor: "#4752C4", // Darker background on hover
                                },
                                "&:active": {
                                  bgcolor: "#6E76E5", // Even darker background when clicked
                                },
                              }}
                              variant="contained"
                              disabled={
                                displayCallCount >=
                                lead.leadHistory["FOLLOW UP"].length
                              }
                              onClick={handleFollowUpShowMore}
                            >
                              Show More
                              {/* <ModeEditOutlineIcon
                      sx={{ marginLeft: "0.5rem", fontSize: "1.3rem" }}
                    /> */}
                            </Button>
                          </TimelineContent>
                        </TimelineItem>
                      </Timeline>
                    ) : (
                      <Box
                        width={"100%"}
                        display={"flex"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        minHeight={"300px"}
                      >
                        <NoDataAvailable
                          width={"100px"}
                          height={"100px"}
                          text={"No Record Found"}
                        />
                      </Box>
                    )}
                  </Box>
                )}
                {lead.leadHistory && value === 3 && (
                  <Box sx={{ width: "100%", marginTop: "10px" }}>
                    {lead.leadHistory["SITE VISIT"].length > 0 ? (
                      <Timeline
                        sx={{
                          [`& .${timelineOppositeContentClasses.root}`]: {
                            flex: 0,
                          },
                          // Border around the timeline
                          borderRadius: "8px",
                        }}
                      >
                        {lead.leadHistory["SITE VISIT"]
                          .slice(0, displaySiteVisitCount)
                          .map((item, index) => (
                            <TimelineItem>
                              <TimelineOppositeContent
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "flex-start",
                                  justifyContent: "start",
                                  color: "#888",
                                  fontSize: "14px",
                                  lineHeight: "1.2",
                                }}
                              >
                                {/* Time */}
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontWeight: "bold",
                                    color: "#4caf50",
                                    fontSize: { xs: "12px", sm: "14px" },
                                  }}
                                >
                                  {item.time || "N/A"}
                                </Typography>
                              </TimelineOppositeContent>
                              <TimelineSeparator>
                                <TimelineDot
                                  sx={{
                                    backgroundColor: "#6E76E5",
                                    transition: "transform 0.3s",
                                    "&:hover": {
                                      transform: "scale(1.2)",
                                    },
                                  }}
                                />
                                {/* Custom dot color */}
                                <TimelineConnector
                                  sx={{ backgroundColor: "#6E76E5" }}
                                />{" "}
                                {/* Custom connector color */}
                              </TimelineSeparator>
                              <TimelineContent>
                                <Box
                                  sx={{
                                    border: "1px solid #ddd",
                                    borderRadius: "8px",
                                    padding: "12px 16px",
                                    boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
                                    backgroundColor: "#f3f4ff",
                                    position: "relative",
                                    mb: "1rem",
                                  }}
                                >
                                  {/* Main Content */}
                                  <Box
                                    sx={{
                                      fontWeight: "550",
                                      bgcolor: `${getStatusColor(item.status)}`,
                                      color: "white",
                                      padding: "5px 10px",
                                      borderRadius: "5px",
                                      width: "fit-content",
                                      ml: "15px",
                                      mb: "0.5rem",
                                      fontSize: { xs: "10px", sm: "12px" },
                                    }}
                                  >
                                    {item.status || "N/A"}
                                  </Box>

                                  <Typography
                                    variant="h5"
                                    component="span"
                                    sx={{
                                      color: "#aaa",
                                      fontSize: "32px",
                                      position: "absolute",
                                      top: "45px",
                                      left: "12px",
                                    }}
                                  >
                                    &#8220;
                                  </Typography>

                                  <Typography
                                    variant="body1"
                                    sx={{
                                      color: "#555",
                                      lineHeight: "1.6",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    {item.comment || "N/A"}
                                  </Typography>
                                  <Typography
                                    variant="body1"
                                    sx={{
                                      color: "#555",
                                      lineHeight: "1.6",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    <b>Next Call Date :</b>{" "}
                                    {item.next_call_date || "N/A"}
                                  </Typography>

                                  <Box
                                    display={"flex"}
                                    alignItems={"center"}
                                    justifyContent={"space-between"}
                                  >
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        color: "#aaa",
                                        marginTop: "10px",
                                        marginLeft: "16px",
                                        fontSize: { xs: "12px", sm: "14px" },
                                      }}
                                    >
                                      {item.date || "N/A"}
                                    </Typography>
                                    <Typography
                                      textAlign={"right"}
                                      sx={{
                                        color: "#555",
                                        lineHeight: "1.6",
                                        marginLeft: "16px",
                                        fontSize: { xs: "12px", sm: "14px" },
                                      }}
                                    >
                                      ~{" "}
                                      {item.assignee || lead.assignTo || "N/A"}
                                    </Typography>
                                  </Box>
                                </Box>
                              </TimelineContent>
                            </TimelineItem>
                          ))}

                        <TimelineItem>
                          <TimelineOppositeContent
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "start",
                              color: "white",
                              fontSize: "14px",
                              lineHeight: "1.2",
                            }}
                          >
                            {/* Time */}
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: "bold", color: "white" }}
                            >
                              09:30 AM
                            </Typography>
                          </TimelineOppositeContent>
                          <TimelineSeparator>
                            <TimelineDot
                              sx={{
                                backgroundColor: "#6E76E5",
                                transition: "transform 0.3s",
                                "&:hover": {
                                  transform: "scale(1.2)",
                                },
                              }}
                            />
                            {/* Custom dot color */}

                            {/* Custom connector color */}
                          </TimelineSeparator>
                          <TimelineContent>
                            <Button
                              sx={{
                                bgcolor: "#6E76E5",
                                color: "white", // Text color
                                fontSize: { xs: "12px", sm: "14px" }, // Font size
                                fontWeight: "bold", // Font weight
                                boxShadow:
                                  "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset", // Shadow effect
                                "&:hover": {
                                  bgcolor: "#4752C4", // Darker background on hover
                                },
                                "&:active": {
                                  bgcolor: "#6E76E5", // Even darker background when clicked
                                },
                              }}
                              variant="contained"
                              disabled={
                                displayCallCount >=
                                lead.leadHistory["SITE VISIT"].length
                              }
                              onClick={handleSiteVisitShowMore}
                            >
                              Show More
                              {/* <ModeEditOutlineIcon
                      sx={{ marginLeft: "0.5rem", fontSize: "1.3rem" }}
                    /> */}
                            </Button>
                          </TimelineContent>
                        </TimelineItem>
                      </Timeline>
                    ) : (
                      <Box
                        width={"100%"}
                        display={"flex"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        minHeight={"300px"}
                      >
                        <NoDataAvailable
                          width={"100px"}
                          height={"100px"}
                          text={"No Record Found"}
                        />
                      </Box>
                    )}
                  </Box>
                )}
                {lead.leadHistory && value === 4 && (
                  <Box sx={{ width: "100%", marginTop: "10px" }}>
                    {lead.leadHistory["COMMENTS"] &&
                    lead.leadHistory["COMMENTS"].length > 0 ? (
                      <Timeline
                        sx={{
                          [`& .${timelineOppositeContentClasses.root}`]: {
                            flex: 0,
                          },
                          // Border around the timeline
                          borderRadius: "8px",
                        }}
                      >
                        {lead.leadHistory.COMMENTS.slice(
                          0,
                          displayCommentCount
                        ).map((comment, index) => (
                          <TimelineItem>
                            <TimelineOppositeContent
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                justifyContent: "start",
                                color: "#888",
                                fontSize: "14px",
                                lineHeight: "1.2",
                              }}
                            >
                              {/* Time */}
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: "bold",
                                  color: "#4caf50",
                                  fontSize: { xs: "12px", sm: "14px" },
                                }}
                              >
                                {comment.time || "N/A"}
                              </Typography>
                            </TimelineOppositeContent>
                            <TimelineSeparator>
                              <TimelineDot
                                sx={{
                                  backgroundColor: "#6E76E5",
                                  transition: "transform 0.3s",
                                  "&:hover": {
                                    transform: "scale(1.2)",
                                  },
                                }}
                              />
                              {/* Custom dot color */}
                              <TimelineConnector
                                sx={{ backgroundColor: "#6E76E5" }}
                              />{" "}
                              {/* Custom connector color */}
                            </TimelineSeparator>
                            <TimelineContent>
                              <Box
                                sx={{
                                  border: "1px solid #ddd",
                                  borderRadius: "8px",
                                  padding: "12px 16px",
                                  boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
                                  backgroundColor: "#f3f4ff",
                                  position: "relative",
                                  mb: "1rem",
                                }}
                              >
                                {/* Main Content */}
                                <Typography
                                  variant="body1"
                                  sx={{
                                    color: "#555",
                                    lineHeight: "1.6",
                                    marginLeft: "16px",
                                    fontSize: { xs: "12px", sm: "14px" },
                                  }}
                                >
                                  <span
                                    style={{
                                      color: "#aaa",
                                    }}
                                  >
                                    &#8220;
                                  </span>
                                  &nbsp;{comment.comment || "N/A"}
                                  <span
                                    style={{
                                      color: "#aaa",
                                    }}
                                  >
                                    &#8220;
                                  </span>
                                </Typography>

                                <Box
                                  display={"flex"}
                                  alignItems={"center"}
                                  justifyContent={"space-between"}
                                >
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      color: "#aaa",
                                      marginTop: "10px",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    {comment.date || "N/A"}
                                  </Typography>
                                  <Typography
                                    textAlign={"right"}
                                    sx={{
                                      color: "#555",
                                      lineHeight: "1.6",
                                      marginLeft: "16px",
                                      fontSize: { xs: "12px", sm: "14px" },
                                    }}
                                  >
                                    ~ {comment.task_assignee || "N/A"}
                                  </Typography>
                                </Box>
                              </Box>
                            </TimelineContent>
                          </TimelineItem>
                        ))}

                        <TimelineItem>
                          <TimelineOppositeContent
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              justifyContent: "start",
                              color: "white",
                              fontSize: "14px",
                              lineHeight: "1.2",
                            }}
                          >
                            {/* Time */}
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: "bold", color: "white" }}
                            >
                              09:30 AM
                            </Typography>
                          </TimelineOppositeContent>
                          <TimelineSeparator>
                            <TimelineDot
                              sx={{
                                backgroundColor: "#6E76E5",
                                transition: "transform 0.3s",
                                "&:hover": {
                                  transform: "scale(1.2)",
                                },
                              }}
                            />
                            {/* Custom dot color */}

                            {/* Custom connector color */}
                          </TimelineSeparator>
                          <TimelineContent>
                            <Button
                              sx={{
                                bgcolor: "#6E76E5",
                                color: "white", // Text color
                                fontSize: { xs: "12px", sm: "14px" }, // Font size
                                fontWeight: "bold", // Font weight
                                boxShadow:
                                  "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset", // Shadow effect
                                "&:hover": {
                                  bgcolor: "#4752C4", // Darker background on hover
                                },
                                "&:active": {
                                  bgcolor: "#6E76E5", // Even darker background when clicked
                                },
                              }}
                              variant="contained"
                              disabled={
                                displayCallCount >=
                                lead.leadHistory.COMMENTS.length
                              }
                              onClick={handleCommentShowMore}
                            >
                              Show More
                              {/* <ModeEditOutlineIcon
                      sx={{ marginLeft: "0.5rem", fontSize: "1.3rem" }}
                    /> */}
                            </Button>
                          </TimelineContent>
                        </TimelineItem>
                      </Timeline>
                    ) : (
                      <Box
                        width={"100%"}
                        display={"flex"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        minHeight={"300px"}
                      >
                        <NoDataAvailable
                          width={"100px"}
                          height={"100px"}
                          text={"No Record Found"}
                        />
                      </Box>
                    )}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </DashboardLayout>
  );
};

export default LeadDetailView;
