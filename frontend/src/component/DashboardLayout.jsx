import React, { useState } from "react";
import { Stack, Box, Button, Typography, IconButton } from "@mui/material";
import SidebarLinks from "./SidebarLinks";
import NavbarLinks from "./NavbarLinks";
import { useCallingConnectedContext } from "../Pages/PreSales/PresalesComponent/preSales_Context/CallingConnectedContext";
import BadgeAvatars from "./BadgeAvatars";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useCallingContext } from "../Pages/PreSales/PresalesComponent/preSales_Context/CallingContext";
import { useCallingModalContext } from "../Pages/PreSales/PresalesComponent/preSales_Context/CallingModalContext";
import { statusArray } from "../constants/statusArray";
import { useWidthContext } from "../context/widthContext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import NewSidebar from "./NewSideBar/NewSidebar";

function DashboardLayout({ children }) {
  const [showDashboard, setShowDashboard] = useState(true);
  const { leg1Status, leg2Status, currentCallStatus, time, callState } =
    useCallingContext();
  const { isCallingModalOpen, handleCallingModalClose } =
    useCallingModalContext();
  const { screenWidth } = useWidthContext();

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };
  // console.log("Time Inside Dashboard Modal : ", time);

  return (
    <>
      {isCallingModalOpen && callState !== "" && callState !== null && (
        <Box
          sx={{
            position: "absolute",
            right: 20,
            bottom: 0,
            zIndex: 999,
            bgcolor: "white",
            boxShadow:
              "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
            borderRadius: "0.7rem 0.7rem 0 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minWidth: `${screenWidth > 480 ? "300px" : "200px"}`,
          }}
          // border={2}
          paddingX={2}
          paddingY={1}
        >
          <Stack direction={"row"} sx={{ alignItems: "center" }} gap={2}>
            <BadgeAvatars />
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: `${screenWidth > 480 ? "1rem" : "0.8rem"}`,
                color: statusArray[currentCallStatus],
              }}
            >
              {statusArray[callState].message}
            </Typography>
          </Stack>
          <Stack direction={"row"} sx={{ alignItems: "center" }} gap={1}>
            {/* {currentCallStatus === "in-progress" && (
              <Typography>{formatTime(time)}</Typography>
            )} */}

            <IconButton onClick={handleCallingModalClose}>
              <KeyboardArrowUpIcon
                sx={{
                  cursor: "pointer",
                  fontSize: `${screenWidth > 480 ? "1.8rem" : "1.3rem"}`,
                }}
              />
            </IconButton>
          </Stack>
        </Box>
      )}
      <Stack
        direction="row"
        sx={{
          "@media (max-width: 600px)": {
            width: "100%",
          },
          bgcolor: "#F3F4FF",
          height: "100vh",
        }}
      >
        {screenWidth > 480 ? (
          <>
            <Box
              sx={{
                "@media (max-width: 600px)": {
                  display: "none",
                },
              }}
            >
              {/* <SidebarLinks /> */}
              <NewSidebar />
            </Box>
            <Box
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                width: "10%",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  "@media (max-width: 600px)": {
                    position: "static",
                  },
                  mb: "12px",
                }}
              >
                <NavbarLinks
                  setShowDashboard={setShowDashboard}
                  showDashboard={showDashboard}
                />
              </Box>

              <Box
                sx={{
                  overflowY: "auto",
                  "@media (max-width: 600px)": {},
                  "&::-webkit-scrollbar": {
                    width: "8px",
                    display: "none",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#888",
                    borderRadius: "8px",
                  },
                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "#f1f1f1",
                  },
                  p: 0.9,
                }}
              >
                {children}
              </Box>
            </Box>
          </>
        ) : (
          <>
            <Box
              sx={{
                overflowY: "auto",
                "@media (max-width: 600px)": {},
                "&::-webkit-scrollbar": {
                  width: "8px",
                  display: "none",
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "#888",
                  borderRadius: "8px",
                },
                "&::-webkit-scrollbar-track": {
                  backgroundColor: "#f1f1f1",
                },
                p: 0.9,
              }}
            >
              {/* <Typography
                sx={{
                  paddingX: "1rem",
                  paddingY: "0.5rem",
                  color: "#6E76E5",
                  fontSize: "0.8rem",
                  display: "flex",
                  alignItems: "center",
                  // justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <ArrowBackIcon sx={{ fontSize: "0.8rem", mr: "5px" }} />
                Back To Home
              </Typography> */}
              {children}
            </Box>
          </>
        )}
      </Stack>
    </>
  );
}

export default React.memo(DashboardLayout);
