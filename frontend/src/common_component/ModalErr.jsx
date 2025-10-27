import React from "react";
import API from "../call_api/BaseURL";
import { Box, IconButton, Modal, Typography } from "@mui/material";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";

import { useAlertContext } from "../Pages/SalesPost/context/AlertContext";

export default function ModalErr({ isopen, closeModal, type }) {
  const { alerts, setAlerts } = useAlertContext();
  // console.log('length-', alerts.length);
  function timeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now - past) / 1000);

    if (diffInSeconds < 60) {
      return "just now";
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
      return `${diffInMinutes} minute${diffInMinutes > 1 ? "s" : ""} ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
    }

    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks < 4) {
      return `${diffInWeeks} week${diffInWeeks > 1 ? "s" : ""} ago`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
      return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""} ago`;
    }

    const diffInYears = Math.floor(diffInDays / 365);
    return `${diffInYears} year${diffInYears > 1 ? "s" : ""} ago`;
  }

  // Example usage
  // console.log(timeAgo("2025-01-10 18:05:23"));

  return (
    <>
      <Box>
        <Modal open={isopen}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "30%",
              bgcolor: "background.paper",
              borderRadius: "12px",
              p: 2,
              borderTop: "12px solid #6C76C5",
            }}
          >
            <Box display={"flex"} justifyContent={"end"} onClick={closeModal}>
              <IconButton>
                <HighlightOffIcon color="black" />
              </IconButton>
            </Box>

            {type == "Mail" ? (
              <>
                <Box display={"flex"} justifyContent={"center"}>
                  <img
                    src={`${API.assetPath}assets/images/gmail.png`}
                    alt="mail"
                    style={{
                      mixBlendMode: "darken",
                      width: "80px",
                      marginBottom: "20px",
                    }}
                  />
                </Box>
                <Typography
                  textAlign={"center"}
                  fontSize={"20px"}
                  fontWeight={"600"}
                  color={"#000"}
                >
                  No mails yet
                </Typography>
                <Typography
                  textAlign={"center"}
                  fontSize={"14px"}
                  fontWeight={"400"}
                  color={"#6b6b6b"}
                >
                  We'll let you know when updates arrive !
                </Typography>
              </>
            ) : type == "Notification" ? (
              <Box
                sx={{
                  maxHeight: "50vh",
                  overflowY: "scroll",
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
                }}
              >
                {" "}
                {alerts.length === 0 ? (
                  <Box>
                    <Box display={"flex"} justifyContent={"center"}>
                      <img
                        src={`${API.assetPath}assets/images/notification.png`}
                        alt="notification"
                        style={{
                          mixBlendMode: "darken",
                          width: "80px",
                          marginBottom: "20px",
                        }}
                      />
                    </Box>
                    <Typography
                      textAlign={"center"}
                      fontSize={"20px"}
                      fontWeight={"600"}
                      color={"#000"}
                    >
                      No notifications yet
                    </Typography>
                    <Typography
                      textAlign={"center"}
                      fontSize={"14px"}
                      fontWeight={"400"}
                      color={"#6b6b6b"}
                    >
                      We'll let you know when updates arrive !
                    </Typography>
                  </Box>
                ) : (
                  <Box marginTop={"10px"}>
                    <ul style={{ padding: 0, listStyle: "none" }}>
                      {alerts.map((alert, index) => (
                        <li key={index}>
                          <Box
                            display="flex"
                            flexDirection="column"
                            sx={{
                              backgroundColor: "background.paper",
                              borderRadius: 2,
                              padding: 2, // Reduced padding
                              marginBottom: 2, // Reduced margin between items
                              boxShadow: 3,
                              transition:
                                "transform 0.3s ease, box-shadow 0.3s ease, opacity 0.5s ease",
                              animation: "fadeIn 0.5s ease-out",
                              opacity: 1,
                              "&:hover": {
                                transform: "scale(1.01)",
                                boxShadow: 5,
                              },
                              "@keyframes fadeIn": {
                                from: {
                                  opacity: 0,
                                  transform: "translateY(8px)",
                                },
                                to: { opacity: 1, transform: "translateY(0)" },
                              },
                            }}
                          >
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              alignItems="center"
                              marginBottom={1}
                            >
                              <Box display="flex" alignItems="center">
                                <Box
                                  sx={{
                                    width: "10px", // Slightly reduced size
                                    height: "10px",
                                    borderRadius: "50%",
                                    backgroundColor: "error.main",
                                    marginRight: 1.5, // Adjusted spacing
                                  }}
                                />
                                <Typography
                                  variant="subtitle2" // Slightly smaller text
                                  sx={{
                                    color: "text.primary",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {alert.title || "Notification"}
                                </Typography>
                              </Box>
                              <Typography
                                variant="caption"
                                sx={{
                                  color: "text.secondary",
                                  fontSize: "0.75rem", // Reduced font size for time
                                }}
                              >
                                {timeAgo(alert.entry_time) || "Now"}
                              </Typography>
                            </Box>
                            <Typography
                              variant="body2"
                              sx={{
                                color: "text.secondary",
                                lineHeight: 1.4, // Reduced line height
                              }}
                            >
                              {alert.description || "No description"}
                            </Typography>
                          </Box>
                        </li>
                      ))}
                    </ul>
                  </Box>
                )}
              </Box>
            ) : (
              <>
                <Box display={"flex"} justifyContent={"center"}>
                  <img
                    src={`${API.assetPath}assets/images/empty.png`}
                    alt="notification"
                    style={{
                      mixBlendMode: "darken",
                      width: "80px",
                      marginBottom: "20px",
                    }}
                  />
                </Box>
                <Typography
                  textAlign={"center"}
                  fontSize={"20px"}
                  fontWeight={"600"}
                  color={"red"}
                >
                  No data found
                </Typography>
              </>
            )}
          </Box>
        </Modal>
      </Box>
    </>
  );
}
