import React from "react";
import { Box, Typography } from "@mui/material";
import ConfigNav from "../../common_component/ConfigNav";
import ModulelevelConfig from "./ModuleLevelConfig/ModulelevelConfig";
import GlobalSetting from "./GlobalSetting/GlobalSetting";
import UserManagement from "./UserManagement/UserManagement";

export default function Setting() {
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
        <Box
          boxShadow={
            "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;"
          }
          p={2}
          borderRadius={"12px"}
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
        </Box>

        <Box
          boxShadow={
            "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;"
          }
          p={2}
          borderRadius={"12px"}
        >
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            color={"#000"}
            mb={"20px"}
          >
            Menu
          </Typography>

          <Box mb={"30px"}>
            <ModulelevelConfig />
          </Box>

          <Box border={"0.1px solid #858585"} mb={"30px"} />

          <Box mb={"30px"}>
            <GlobalSetting />
          </Box>

          <Box border={"0.1px solid #858585"} mb={"30px"} />

          <Box mb={"30px"}>
            <UserManagement />
          </Box>
        </Box>
      </Box>
    </>
  );
}
