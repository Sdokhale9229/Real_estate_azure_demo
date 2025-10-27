import React, { useEffect, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import ChecklistRtlIcon from "@mui/icons-material/ChecklistRtl";
import "../../../common_component/styles.css";
import { theme } from "../../../common_component/Theme";
import { Link } from "react-router-dom";
import ConfigNav from "../../../common_component/ConfigNav";
import API from "../../../call_api/BaseURL";

const GeoConfig = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ConfigNav />

      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "80vh",
          }}
        >
          <div className="u-spinner"></div>
        </Box>
      ) : (
        <Box
          boxShadow={
            "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;"
          }
          mt={"20px"}
          borderRadius={"12px"}
          margin={3}
          p={2}
        >
          <Box mb={"30px"}>
            <Typography
              fontSize={"16px"}
              fontWeight={"600"}
              color={"#000"}
              mb={"20px"}
            >
              Lead Module
            </Typography>
            <Box mb={"30px"}>
              <Typography
                fontSize={"16px"}
                fontWeight={"600"}
                color={"#6b6b6b"}
              >
                Module Config
              </Typography>
              <Typography
                fontSize={"14px"}
                fontWeight={"500"}
                color={"#6b6b6b"}
              >
                Manage and update all the config related to this module
              </Typography>
            </Box>

            <Box bgcolor={"#FFFFFF"} borderRadius={"12px"}>
              <Stack
                direction={"row"}
                spacing={2}
                justifyContent={"space-between"}
              >
                <Box color={theme.background}>
                  <ChecklistRtlIcon />
                </Box>

                <Box width={"100%"}>
                  <Link
                    to={API.routerLink + "/GeoFiledConfig"}
                    style={{ textDecoration: "none" }}
                  >
                    <Typography
                      fontSize={"20PX"}
                      fontWeight={"600"}
                      color={"#6b6b6b"}
                      mb={-0.7}
                    >
                      NearBy Configuration
                    </Typography>

                    <Typography
                      fontSize={"14px"}
                      fontWeight={"500"}
                      color={"#6b6b6b"}
                    >
                      Manage Geo configuration
                    </Typography>
                  </Link>
                </Box>
              </Stack>

              <Stack direction={"row"} spacing={1} mt={"20px"}></Stack>
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};

export default GeoConfig;
