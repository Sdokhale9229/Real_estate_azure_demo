// src/components/CustomFunctionalButton/CustomFunctionalButton.jsx

import React, { useEffect, useState } from "react";
import { Stack, Box, Tooltip, Typography } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import FilePresentRoundedIcon from "@mui/icons-material/FilePresentRounded";
import DashboardCustomizeRoundedIcon from "@mui/icons-material/DashboardCustomizeRounded";
import NoteAltRoundedIcon from "@mui/icons-material/NoteAltRounded";
import { functionalMenuList } from "../../constants";
import { styled } from "@mui/system";
import { useNavigate } from "react-router-dom"; // For navigation
import API from "../../../../../../call_api/BaseURL";

// Styled Components
const StyledIconWrapper = styled(Box)(({ theme }) => ({
  border: "1px solid #858585",
  borderRadius: "50%",
  padding: "4px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    transform: "scale(1.1)",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
  },
}));

const IconContainer = styled(Box)(({ bgColor }) => ({
  backgroundColor: bgColor || "#1976d2",
  borderRadius: "50%",
  width: "40px",
  height: "40px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "#fff",
}));

const Label = styled(Typography)(({ theme }) => ({
  fontSize: "12px",
  fontWeight: 500,
  textAlign: "center",
  marginTop: theme.spacing(0.5),
  color: "#555",
}));

const CustomFunctionalButton = () => {
  const [functionMenu, setFunctionMenu] = useState([]);
  const navigate = useNavigate(); // For navigation

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        // Uncomment and adjust if fetching from API
        /* const res = await fetch(
          "https://uponly-backend.onrender.com/functionalMenu"
        );
        const data = await res.json();
        if (data.error) {
          throw new Error(data.error);
        }
        setFunctionMenu([...data]); */
        setFunctionMenu([...functionalMenuList]);
      } catch (error) {
        console.error("Error fetching functional menu:", error);
      }
    };
    fetchMenu();
  }, []);

  // Mapping function names to icons for cleaner code
  const iconMap = {
    "Cancel Booking": <CloseRoundedIcon fontSize="small" />,
    "Demand Letter": <NoteAltRoundedIcon fontSize="small" />,
    "Lead Dashboard": <DashboardCustomizeRoundedIcon fontSize="small" />,
    "Reminder Letter": <FilePresentRoundedIcon fontSize="small" />,
    Payment: <PaymentsRoundedIcon fontSize="small" />,
    // Add more mappings as needed
    default: <PaymentsRoundedIcon fontSize="small" />,
  };

  // Handler for button clicks
  const handleClick = (action) => {
    console.log("Button clicked:", action);
    switch (action) {
      case "Cancel Booking":
        // Implement your cancel booking logic here
        console.log("Cancel Booking action triggered");

        navigate(API.routerLink + "/inventory/cancelBooking");
        break;
      case "Demand Letter":
        // Implement your demand letter logic here
        console.log("Demand Letter action triggered");
        navigate(API.routerLink + "/inventory/demandLetter");
        break;
      case "Lead Dashboard":
        // Implement your lead dashboard logic here
        console.log("Lead Dashboard action triggered");
        navigate(API.routerLink + "/postSales");
        break;
      case "Reminder Letter":
        // Implement your reminder letter logic here
        console.log("Reminder Letter action triggered");
        navigate(API.routerLink + "/inventory/reminderLetter");
        break;
      case "Payment Bulk Update":
        // Implement your payment processing logic here
        console.log("Process Payment action triggered");
        navigate(API.routerLink + "/inventory/building/manage-payment");
        break;
      default:
        console.log("Default action triggered");
        // Optionally, handle default action or show an error
        break;
    }
  };

  return (
    <Box
      // border={2}
      borderRadius={2}
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      paddingY={1}
      width={{ xs: "60px", sm: "80px", md: "100px" }} // Responsive width
      gap={2}
      boxShadow="rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px"
      bgcolor="#fff"
      fontFamily="Montserrat, sans-serif"
    >
      {functionMenu.map((item, index) => (
        <Tooltip title={item.function} key={index} arrow placement="right">
          <Stack
            direction="column"
            justifyContent="center"
            alignItems="center"
            sx={{ cursor: "pointer" }}
            onClick={() => handleClick(item.function)}
          >
            <StyledIconWrapper>
              <IconContainer bgColor={item.color}>
                {iconMap[item.function] || iconMap.default}
              </IconContainer>
            </StyledIconWrapper>
            <Label variant="caption">{item.function}</Label>
          </Stack>
        </Tooltip>
      ))}
    </Box>
  );
};

export default CustomFunctionalButton;
