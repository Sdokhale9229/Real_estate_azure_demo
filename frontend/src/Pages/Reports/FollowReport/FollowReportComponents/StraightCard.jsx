import { Box, Stack, Typography, Avatar, AvatarGroup } from "@mui/material";
import API from "../../../../call_api/BaseURL";
import CallIcon from "@mui/icons-material/Call";
import { Email, Person, Update, WhatsApp } from "@mui/icons-material";
import TouchAppIcon from "@mui/icons-material/TouchApp";
import { Link } from "react-router-dom";

export default function StraightCard() {
  return (
    <>
      <Box
        bgcolor={"#FFFFFF"}
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        mr={"3px"}
        padding={2}
        borderRadius={"6px"}
        mb={"3px"}
        width={"8%"}
      >
        <Stack
          direction={"column"}
          alignItems={"center"}
          height={"100vh"}
          justifyContent={"space-between"}
          mt={"20%"}
        >
          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#37CD2A"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <CallIcon />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              fontWeight={"600"}
              textAlign={"center"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              Call
            </Typography>
          </Box>

          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#FFD41D"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <TouchAppIcon />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              fontWeight={"600"}
              textAlign={"center"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              Disposition
            </Typography>
          </Box>

          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#FF0000"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Email />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              textAlign={"center"}
              fontWeight={"600"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              Email
            </Typography>
          </Box>

          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#6E76E5"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Person />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              textAlign={"center"}
              fontWeight={"600"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              CRM
            </Typography>
          </Box>

          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#37CD2A"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <WhatsApp />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              textAlign={"center"}
              fontWeight={"600"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              What's App
            </Typography>
          </Box>

          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#FFD41D"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <TouchAppIcon />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              fontWeight={"600"}
              textAlign={"center"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              F2F
            </Typography>
          </Box>

          <Box>
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#FF0000"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <Update />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              textAlign={"center"}
              fontWeight={"600"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              Update
            </Typography>
          </Box>

          <Link
            to={API.routerLink + "/view-report"}
            style={{ textDecoration: "none", color: "black" }}
          >
            <Box display="flex" justifyContent="center" alignItems="center">
              <Box border={"0.3px solid #858585"} p={0.7} borderRadius={"50%"}>
                <Box
                  border={"0.5px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
                  <Box
                    bgcolor="#6E76E5"
                    borderRadius="50%"
                    height="40px"
                    width="40px"
                    color="#fff"
                    fontWeight="600"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <img
                      src={`${API.assetPath}assets/images/eye-icon.svg`}
                      alt="vieweye"
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Typography
              fontSize={"14px"}
              textAlign={"center"}
              fontWeight={"600"}
              flexWrap={"wrap"}
              mt={"15px"}
            >
              View
            </Typography>
          </Link>
        </Stack>
      </Box>
    </>
  );
}
