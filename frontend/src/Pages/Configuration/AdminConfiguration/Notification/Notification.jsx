import React from "react";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";

import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import EditNotificationsIcon from "@mui/icons-material/EditNotifications";

export default function Notification() {
  return (
    <>
      <Box
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        borderRadius={2}
        bgcolor={"#fff"}
        mt={"10px"}
        padding={"2rem"}
      >
        <Stack
          sx={{
            display: "flex",
            justifyContent: "start",
            flexDirection: "row",
            flexWrap: "wrap",
            width: "100%",
            // margin: "20px",
            gap: "3.5rem",
          }}
        >
          {/* Notification Timer Card code starts here */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              // maxWidth: 300,
              width: "300px",
              //
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,

              pointerEvents: "none", // Disable pointer events
              opacity: 0.7, // Make it semi-transparent
            }}
          >
            <CardActionArea disabled>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <NotificationsActiveIcon
                  sx={{ fontSize: 40, color: "#6e76e5" }}
                />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Notification Timer
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Customize notificatin type according to your convience
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Notification Timer Card code ends here */}
          {/* Notification Type Card code starts here */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              // maxWidth: 300,
              width: "300px",

              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              pointerEvents: "none", // Disable pointer events
              opacity: 0.7, // Make it semi-transparent
            }}
          >
            <CardActionArea disabled>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <EditNotificationsIcon
                  sx={{ fontSize: 40, color: "#6e76e5" }}
                />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Notification Type
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Customize your notification type
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Notification Type Card code ends here */}
        </Stack>
      </Box>
    </>
  );
}
