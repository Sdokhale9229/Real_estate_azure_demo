import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import GroupsIcon from "@mui/icons-material/Groups";
import { Link } from "react-router-dom";
import { theme } from "../../../../../../../../common_component/Theme";
import API from "../../../../../../../../call_api/BaseURL";
import ConfigNav from "../../../../../../../../common_component/ConfigNav";

export default function LeadFlow() {

  
  return (
    <>
      <ConfigNav />

      <Box
        p={2}
        sx={{
          overflowY: "auto",
          height: "80vh",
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
        <Typography
          fontSize={"22px"}
          fontWeight={"600"}
          color={"#000"}
          mb={-0.7}
        >
          Welcome Uponly Super Admin
        </Typography>
        <Typography fontSize={"14px"} fontWeight={"500"} color={"#000"}>
          This dashboard you used to manage and customized uponly app
        </Typography>

        <Box
          boxShadow={
            "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;"
          }
          p={2}
          mt={"20px"}
          borderRadius={"12px"}
        >
          <Box mb={"30px"}>
            <Typography
              fontSize={"16px"}
              fontWeight={"600"}
              color={"#000"}
              mb={"20px"}
            >
              Menu
            </Typography>
            <Box mb={"30px"}>
              <Typography
                fontSize={"16px"}
                fontWeight={"600"}
                color={"#6b6b6b"}
              >
                Module Level Config
              </Typography>
              <Typography
                fontSize={"14px"}
                fontWeight={"500"}
                color={"#6b6b6b"}
              >
                Manage your module config and settings
              </Typography>
            </Box>

            <Box bgcolor={"#FFFFFF"} borderRadius={"12px"}>
              <Stack
                direction={"row"}
                spacing={2}
                justifyContent={"space-between"}
              >
                <Box color={theme.background}>
                  <LeaderboardIcon />
                </Box>
                <Box
                >
                  <Typography
                    fontSize={"17PX"}
                    fontWeight={"600"}
                    color={"#6b6b6b"}
                    mb={-0.7}
                  >
                    Leadfield
                  </Typography>
                  <Typography
                    fontSize={"14px"}
                    fontWeight={"500"}
                    color={"#6b6b6b"}
                  >
                    Customize the Lead Fields here
                  </Typography>
                </Box>

                <Box color={theme.background}>
                  <GroupsIcon />
                </Box>
                <Box width={"75%"}
                  sx={{ cursor: "pointer" }}>

                  <Link to={API.routerLink + "/leadflowpermissions"} style={{ textDecoration: 'none' }}>
                    <Typography
                      fontSize={"20PX"}
                      fontWeight={"600"}
                      color={"#6b6b6b"}
                      mb={-0.7}
                    >
                      Permissions
                    </Typography>

                    <Typography
                      fontSize={"14px"}
                      fontWeight={"500"}
                      color={"#6b6b6b"}
                    >
                      Manage Module Permissions here
                    </Typography>
                  </Link>
                </Box>
              </Stack>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
