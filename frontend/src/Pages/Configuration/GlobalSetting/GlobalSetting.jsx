import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import ShareLocationIcon from "@mui/icons-material/ShareLocation";
import NotificationAddIcon from "@mui/icons-material/NotificationAdd";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import { theme } from "../../../common_component/Theme";
import { Link } from "react-router-dom";
import API from "../../../call_api/BaseURL";

export default function GlobalSetting() {
  return (
    <>
      <Box mb={"30px"}>
        <Typography fontSize={"16px"} fontWeight={"600"} color={"#6b6b6b"}>
          Global Settings
        </Typography>
        <Typography fontSize={"14px"} fontWeight={"500"} color={"#6b6b6b"}>
          You can manage your global config and settings
        </Typography>
      </Box>

      <Box bgcolor={"#FFFFFF"} borderRadius={"12px"}>
        <Stack direction={"row"} spacing={2} justifyContent={"space-between"}>
          <Box color={theme.background}>
            <ShareLocationIcon />
          </Box>
          <Box width={"75%"} sx={{ cursor: "pointer" }}>
            <Link
              to={API.routerLink + "/geoconfig"}
              style={{ textDecoration: "none" }}
            >
              <Typography
                fontSize={"17PX"}
                fontWeight={"600"}
                color={"#6b6b6b"}
                mb={-0.7}
              >
                Geo Location config
              </Typography>
              <Typography
                fontSize={"14px"}
                fontWeight={"500"}
                color={"#6b6b6b"}
              >
                Manage configuration related to geo locations
              </Typography>
            </Link>
          </Box>

          <Box color={theme.background}>
            <NotificationAddIcon />
          </Box>
          <Box width={"75%"}>
            <Typography
              fontSize={"20PX"}
              fontWeight={"600"}
              color={"#6b6b6b"}
              mb={-0.7}
            >
              Notification Configurations
            </Typography>

            <Typography fontSize={"14px"} fontWeight={"500"} color={"#6b6b6b"}>
              Manage notification content and more
            </Typography>
          </Box>
          <Box color={theme.background}>
            <AnnouncementIcon />
          </Box>
          <Box width={"75%"}>
            <Typography
              fontSize={"20PX"}
              fontWeight={"600"}
              color={"#6b6b6b"}
              mb={-0.7}
            >
              Announcement Configurations
            </Typography>

            <Typography fontSize={"14px"} fontWeight={"500"} color={"#6b6b6b"}>
              Manage announcements on the go
            </Typography>
          </Box>
        </Stack>
      </Box>
    </>
  );
}
