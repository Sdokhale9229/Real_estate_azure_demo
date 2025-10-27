import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import DashboardLayout from "../../../component/DashboardLayout";
import { useNavigate } from "react-router-dom";
import LeadManagement from "./LeadManagement/LeadManagement";
import PropertyManagement from "./PropertyManagement/PropertyManagement";
import Import from "./Import/Import";
import DomainAddIcon from "@mui/icons-material/DomainAdd";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import EditNotificationsIcon from "@mui/icons-material/EditNotifications";
import Notification from "./Notification/Notification";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import BusinessIcon from "@mui/icons-material/Business";
import Goals from "./Goals/Goals";
import { Badge, Button } from "@mui/material";
import UserManagement from "./UserManagement/UserManagement";
import ReleaseButton from "./LeadManagement/ReleaseButton";
import CompanyDetails from "./CompanyDetails/CompanyDetails";
// Import your CompanyDetails component
// import CompanyDetails from "./CompanyDetails/CompanyDetails";

const Configuration = () => {
  const navigate = useNavigate();
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleButtonClick = () => {
    // Increment the badge count on button click
    //   setCount((prevCount) => prevCount + 1);
    alert("Validating throught OTP");
    sessionStorage.clear();
    window.location.reload();
  };

  return (
    <>
      <DashboardLayout>
        {/* <h2
          onClick={() => navigate(-1)}
          style={{ cursor: "pointer", textDecoration: "underline" }}
        >
          Dashboard {">"} Configuration
        </h2> */}
        <ReleaseButton />
        <Box
          // border={2}
          sx={{
            boxShadow: "rgba(0, 0, 0, 0.15) 0px 2px 8px;",
            // borderRadius: "2",
            padding: "15px",
            bgcolor: "background.paper", // Background color
            mx: "auto", // Center horizontally
            justifyContent: "center",
            // marginTop: "20px",
            // border: '1px solid black',
            // boxShadow: "5px 8px 10px rgba(0, 0, 0, 0.1)",
          }}
          borderRadius={"10px 10px 0px 0px"}
          borderTop={"8px solid #6E76E5"}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable" // Enables scrolling for small screens
            scrollButtons="auto" // Automatically shows scroll buttons when needed
            aria-label="scrollable auto tabs example"
            sx={{
              "& .MuiTabs-scroller": {
                overflowX: { xs: "scroll", md: "hidden" }, // Allow horizontal scrolling on small screens
              },
              maxWidth: { xs: "100%", md: "100%" }, // Take full width on larger screens
              "& .MuiTab-root": {
                fontSize: "18px", // Font size for tab labels
                fontWeight: "500", // Bold text
                color: "text.primary", // Primary text color
                textTransform: "none", // Remove uppercase transformation
                "&.Mui-selected": {
                  color: "black", // Change color when selected
                  fontWeight: "bold",
                  // borderBottom: "2px solid black", // Add underline for the active tab
                  // borderColor: "black",
                },
                "&:hover": {
                  color: "primary.dark", // Darker color on hover
                },
              },
              // border: "2px solid red",
            }}
          >
            <Tab
              label={
                <Button
                  sx={{
                    bgcolor: value === 0 ? "#6E76E5" : "#F3F4FF",
                    color: value === 0 ? "#fff" : "#6E76E5",
                    height: "40px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    width: "auto",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      bgcolor: "#6E76E5",
                      color: "#fff",
                    },
                  }}
                >
                  Lead Management Settings
                  <Box fontSize={"0.2rem"} pl={"8px"}>
                    <GroupAddIcon />
                  </Box>
                </Button>
              }
            />
            <Tab
              label={
                <Button
                  sx={{
                    bgcolor: value === 1 ? "#6E76E5" : "#F3F4FF",
                    color: value === 1 ? "#fff" : "#6E76E5",
                    height: "40px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    width: "auto",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      bgcolor: "#6E76E5",
                      color: "#fff",
                    },
                  }}
                >
                  Project Management Settings
                  <Box fontSize={"0.2rem"} pl={"8px"}>
                    <DomainAddIcon />
                  </Box>
                </Button>
              }
            />
            <Tab
              label={
                <Button
                  sx={{
                    bgcolor: value === 2 ? "#6E76E5" : "#F3F4FF",
                    color: value === 2 ? "#fff" : "#6E76E5",
                    height: "40px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    width: "auto",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      bgcolor: "#6E76E5",
                      color: "#fff",
                    },
                  }}
                >
                  Import Settings
                  <Box fontSize={"0.2rem"} pl={"8px"}>
                    <AddCircleOutlineIcon />
                  </Box>
                </Button>
              }
            />
            <Tab
              label={
                <Button
                  sx={{
                    bgcolor: value === 3 ? "#6E76E5" : "#F3F4FF",
                    color: value === 3 ? "#fff" : "#6E76E5",
                    height: "40px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    width: "auto",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      bgcolor: "#6E76E5",
                      color: "#fff",
                    },
                  }}
                >
                  Notification Settings
                  <Box fontSize={"0.2rem"} pl={"8px"}>
                    <EditNotificationsIcon />
                  </Box>
                </Button>
              }
            />
            <Tab
              label={
                <Button
                  sx={{
                    bgcolor: value === 4 ? "#6E76E5" : "#F3F4FF",
                    color: value === 4 ? "#fff" : "#6E76E5",
                    height: "40px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    width: "auto",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      bgcolor: "#6E76E5",
                      color: "#fff",
                    },
                  }}
                >
                  Goals Settings
                  <Box fontSize={"0.2rem"} pl={"8px"}>
                    <TrendingUpIcon />
                  </Box>
                </Button>
              }
            />
            <Tab
              label={
                <Button
                  sx={{
                    bgcolor: value === 5 ? "#6E76E5" : "#F3F4FF",
                    color: value === 5 ? "#fff" : "#6E76E5",
                    height: "40px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    width: "auto",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      bgcolor: "#6E76E5",
                      color: "#fff",
                    },
                  }}
                >
                  User Management Settings
                  <Box fontSize={"0.2rem"} pl={"8px"}>
                    <ManageAccountsIcon />
                  </Box>
                </Button>
              }
            />
            <Tab
              label={
                <Button
                  sx={{
                    bgcolor: value === 6 ? "#6E76E5" : "#F3F4FF",
                    color: value === 6 ? "#fff" : "#6E76E5",
                    height: "40px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    width: "auto",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      bgcolor: "#6E76E5",
                      color: "#fff",
                    },
                  }}
                >
                  Company Details
                  <Box fontSize={"0.2rem"} pl={"8px"}>
                    <BusinessIcon />
                  </Box>
                </Button>
              }
            />
          </Tabs>

          {value === 0 && <LeadManagement />}
          {value === 1 && <PropertyManagement />}
          {value === 2 && <Import />}
          {value === 3 && <Notification />}
          {value === 4 && <Goals />}
          {value === 5 && <UserManagement />}
          {value === 6 && <CompanyDetails />}
        </Box>
      </DashboardLayout>
    </>
  );
};

export default Configuration;