import React, { useEffect } from "react";
import {
  Modal,
  Box,
  Button,
  Typography,
  Stack,
  IconButton,
} from "@mui/material";
import API from "../../../call_api/BaseURL";
import { useCookies } from "react-cookie";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useCallingContext } from "./preSales_Context/CallingContext";
import { statusArray } from "../../../constants/statusArray";
import CloseIcon from "@mui/icons-material/Close";
import { useTimerContext } from "./preSales_Context/TimerContext";
import { useWidthContext } from "../../../context/widthContext";
import CallIcon from "@mui/icons-material/Call";
import { useCallStatusWebSocket } from "./preSales_Context/CallStatusWebSocket";

const maskPhoneNumber = (number) => {
  if (number.length < 5) return number; // handle short phone numbers
  return number.slice(0, -5) + number.slice(5).replace(/\d/g, "*");
};

const CallModal = ({
  leadName,
  leadImage,
  isOpen,
  handleClose,
  leadMobileNumber,
}) => {
  const [cookies] = useCookies(["user_data"]);
  const cookieData = cookies.user_data;
  const {
    leg1Status,
    leg2Status,
    currentCallStatus,
    startTimer,
    callState,
    setCallState,
    agentNumber,
    setAgentNumber,
  } = useCallingContext();
  const { time, setTime } = useTimerContext();
  const { screenWidth } = useWidthContext();
  const { isPolling, setIsPolling } = useCallStatusWebSocket();

  const YouImage =
    "https://img.freepik.com/premium-photo/elevate-your-brand-with-friendly-avatar-that-reflects-professionalism-ideal-sales-managers_1283595-18531.jpg";

  useEffect(() => {
    let interval = null;
    if (startTimer) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else if (!startTimer && time !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [startTimer, time]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const handleEndCall = async () => {
    try {
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          agentNumber: agentNumber || JSON.parse(userInfo).mno,
        }),
      };
      const response = await fetch(API.callClose, options); // Update the URL to your PHP script
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const body = await response.json();
      if (body.statusCode === 200) {
        setCallState("Disconnected");
        setAgentNumber(null);
        setIsPolling(false);
      }
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    }
  };

  return (
    <Modal open={isOpen} onClose={handleClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: `${screenWidth > 480 ? "400px" : "280px"}`,
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 1,
          borderRadius: "1rem",
          textAlign: "center",
          borderTop: "0.5rem solid #6E76E5",
        }}
      >
        <Box
          display={"flex"}
          flexDirection={"row"}
          justifyContent={"space-between"}
          sx={{ backgroundColor: "#F3F4FF" }}
          paddingX={2}
          // paddingY={1}
          alignItems={"center"}
        >
          <Typography
            variant="h6"
            component="h2"
            sx={{
              fontWeight: "600",
              color: statusArray[callState].color,
            }}
            fontSize={`${screenWidth > 480 ? "1.2rem" : "1rem"}`}
          >
            {statusArray[callState].message}
          </Typography>
          <Button onClick={handleClose} sx={{ color: "black" }}>
            {callState === "" || callState === null ? (
              <CloseIcon
                sx={{ fontSize: `${screenWidth > 480 ? "2rem" : "1rem"}` }}
              />
            ) : (
              <KeyboardArrowDownIcon
                sx={{ fontSize: `${screenWidth > 480 ? "2rem" : "1.6rem"}` }}
              />
            )}
          </Button>
        </Box>
        <Box paddingX={2} paddingBottom={2}>
          <Typography
            textAlign={"left"}
            sx={{ mt: 2 }}
            fontSize={`${screenWidth > 480 ? "1rem" : "0.8rem"}`}
          >
            Lead Name: <span style={{ fontWeight: "600" }}>{leadName}</span>
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              mt: 2,
            }}
          >
            <Stack
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
            >
              <img
                src={YouImage}
                alt="You"
                style={{
                  borderRadius: "50%",
                  width: `${screenWidth > 480 ? "100px" : "80px"}`,
                  height: `${screenWidth > 480 ? "100px" : "80px"}`,
                }}
              />
              <Typography
                sx={{
                  fontWeight: "600",
                  fontSize: `${screenWidth > 480 ? "1rem" : "0.8rem"}`,
                }}
              >
                {cookieData.ename}
              </Typography>
              <Typography
                sx={{ fontSize: `${screenWidth > 480 ? "1rem" : "0.8rem"}` }}
              >
                ({cookieData.mno})
              </Typography>
            </Stack>
            <Stack>
              <img
                src={
                  callState === "Answered"
                    ? `${API.assetPath}assets/gif/durability.gif`
                    : callState === "Ringing"
                    ? `${API.assetPath}assets/gif/durability.gif`
                    : callState === "no-answer"
                    ? `${API.assetPath}assets/gif/call.png`
                    : callState === "Disconnected"
                    ? `${API.assetPath}assets/gif/fail.gif`
                    : callState === ""
                    ? `${API.assetPath}assets/gif/call.gif`
                    : `${API.assetPath}assets/gif/fast-forward.gif`
                }
                width={`${screenWidth > 480 ? "50" : "30"}`}
                height={`${screenWidth > 480 ? "50" : "30"}`}
                style={{ marginTop: "-3rem" }}
              />
            </Stack>
            <Stack>
              <img
                src={YouImage} // Display lead's image
                alt={leadName}
                style={{
                  borderRadius: "50%",
                  width: `${screenWidth > 480 ? "100px" : "80px"}`,
                  height: `${screenWidth > 480 ? "100px" : "80px"}`,
                }}
              />
              <Typography
                sx={{
                  fontWeight: "600",
                  fontSize: `${screenWidth > 480 ? "1rem" : "0.8rem"}`,
                }}
              >
                {leadName}
              </Typography>
              <Typography
                sx={{ fontSize: `${screenWidth > 480 ? "1rem" : "0.8rem"}` }}
              >
                ({maskPhoneNumber(leadMobileNumber)})
              </Typography>
            </Stack>
          </Box>

          {callState === "Answered" ? (
            <Box
              marginY={1}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexDirection: "column",
              }}
            >
              {/* <img
                src={callingGif}
                alt="phone"
                width={`${screenWidth > 480 ? "50" : "25"}`}
                height={`${screenWidth > 480 ? "50" : "25"}`}
                style={{
                  borderRadius: "50%",
                  padding: "10px",
                  boxShadow:
                    "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
                  marginBottom: "1rem",
                }}
              /> */}
              {callState === "Answered" && (
                <Typography>({formatTime(time)})</Typography>
              )}
              <IconButton
                aria-label="delete"
                size="large"
                sx={{
                  mt: 2,
                  bgcolor: "red",
                  "&:hover": {
                    bgcolor: "darkred", // Change the background color on hover
                    // transform: "scale(1.1)", // Example of adding a scaling effect
                  },
                }}
                onClick={handleEndCall}
              >
                <CallIcon fontSize="inherit" sx={{ color: "white" }} />
              </IconButton>
            </Box>
          ) : (
            <></>
          )}
        </Box>
      </Box>
    </Modal>
  );
};

export default CallModal;
