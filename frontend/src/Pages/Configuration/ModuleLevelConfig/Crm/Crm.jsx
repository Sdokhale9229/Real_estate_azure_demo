import React from "react";
import {
  Box,
  Button,
  Drawer,
  FormControl,
  FormLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import ControlPointIcon from "@mui/icons-material/ControlPoint";
import { theme } from "../../../../common_component/Theme";
import CreditScoreIcon from "@mui/icons-material/CreditScore";
import GppGoodIcon from "@mui/icons-material/GppGood";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { Link } from "react-router-dom";
import ConfigNav from "../../../../common_component/ConfigNav";
import API from "../../../../call_api/BaseURL";

export default function Crm() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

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
                  <CreditScoreIcon />
                </Box>
                <Box width={"75%"} sx={{ cursor: "pointer" }}>
                  <Link
                    to={API.routerLink + "/leadflow"}
                    style={{ textDecoration: "none" }}
                  >
                    <Typography
                      fontSize={"17PX"}
                      fontWeight={"600"}
                      color={"#6b6b6b"}
                      mb={-0.7}
                    >
                      Loan
                    </Typography>
                    <Typography
                      fontSize={"14px"}
                      fontWeight={"500"}
                      color={"#6b6b6b"}
                    >
                      Loan
                    </Typography>
                  </Link>
                </Box>

                <Box color={theme.background}>
                  <GppGoodIcon />
                </Box>
                <Box width={"75%"}>
                  <Typography
                    fontSize={"20PX"}
                    fontWeight={"600"}
                    color={"#6b6b6b"}
                    mb={-0.7}
                  >
                    Insurance
                  </Typography>

                  <Typography
                    fontSize={"14px"}
                    fontWeight={"500"}
                    color={"#6b6b6b"}
                  >
                    Insurance
                  </Typography>
                </Box>
                <Box color={theme.background}>
                  <AccountBalanceWalletIcon />
                </Box>
                <Box width={"75%"}>
                  <Typography
                    fontSize={"20PX"}
                    fontWeight={"600"}
                    color={"#6b6b6b"}
                    mb={-0.7}
                  >
                    Investment
                  </Typography>

                  <Typography
                    fontSize={"14px"}
                    fontWeight={"500"}
                    color={"#6b6b6b"}
                  >
                    Investment
                  </Typography>
                </Box>
              </Stack>

              <Box onClick={toggleDrawer(true)}>
                <Stack direction={"row"} spacing={1} mt={"20px"}>
                  <Box border={""}>
                    <ControlPointIcon
                      sx={{
                        fontSize: "25px",
                        color: theme.background,
                        cursor: "pointer",
                      }}
                    />
                  </Box>
                  <Typography
                    fontSize={"20px"}
                    fontWeight={"600"}
                    color={"#6b6b6b"}
                    sx={{ cursor: "pointer" }}
                    mb={-0.9}
                  >
                    Add Module
                  </Typography>
                </Stack>
                <Typography
                  fontSize={"14px"}
                  fontWeight={"500"}
                  color={"#6b6b6b"}
                  ml={"34px"}
                >
                  Add new module
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <Box width={"400px"}>
          <Stack direction={"row"} justifyContent={"space-between"} p={1}>
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: "600",
                color: "#6b6b6b",
                mt: "8px",
              }}
            >
              Add Module
            </Typography>
            <Stack direction={"row"} spacing={2}>
              <Button sx={{ bgcolor: theme.background, color: "#fff" }}>
                Save
              </Button>
              <Button
                sx={{
                  bgcolor: "transparent",
                  color: "#000",
                  border: "0.5px solid #000",
                }}
              >
                Discard
              </Button>
            </Stack>
          </Stack>

          <Box border={"0.5px solid #838383"} mt={"10px"} />

          <Box p={2}>
            <Typography
              fontSize={"16px"}
              fontWeight={"600"}
              color={"#6b6b6b"}
              mb={"20px"}
            >
              Basic information
            </Typography>
            <FormControl sx={{ mb: "20px" }}>
              <FormLabel
                sx={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#6b6b6b",
                  mb: "10px",
                }}
              >
                Module Name <span style={{ color: "red" }}>*</span>
              </FormLabel>

              <input
                placeholder="Module  name"
                style={{ width: "300px", height: "30px", paddingLeft: "10px" }}
              />
            </FormControl>

            <FormControl sx={{ mb: "20px" }}>
              <FormLabel
                sx={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#6b6b6b",
                  mb: "10px",
                }}
              >
                Module Code <span style={{ color: "red" }}>*</span>
              </FormLabel>

              <input
                placeholder="Autogenerated"
                style={{
                  width: "300px",
                  height: "30px",
                  paddingLeft: "10px",
                  backgroundColor: "#d0d1df",
                  fontWeight: "500",
                  border: "none",
                }}
                readOnly
              />
            </FormControl>

            <FormControl>
              <FormLabel
                sx={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#6b6b6b",
                  mb: "10px",
                }}
              >
                Description <span style={{ color: "red" }}>*</span>
              </FormLabel>

              <input
                placeholder="Enter the description for module"
                style={{ width: "300px", height: "30px", paddingLeft: "10px" }}
              />
            </FormControl>
          </Box>

          <Box p={2} mt={"20px"}>
            <Typography
              fontSize={"16px"}
              fontWeight={"600"}
              color={"#6b6b6b"}
              mb={0.5}
            >
              Module Template <span style={{ color: "red" }}>*</span>
            </Typography>
            <Typography fontSize={"14px"} fontWeight={"500"} color={"#6b6b6b"}>
              Choose a existing template and modify, configure as you like
            </Typography>

            <Select sx={{ width: "300px", height: "40px", mt: "10px" }}>
              <MenuItem value="lead">Lead</MenuItem>
              <MenuItem value="patner">Patner</MenuItem>
            </Select>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
