import React, { useState } from "react";
import DashboardLayout from "../../../../component/DashboardLayout";
import {
  Avatar,
  Box,
  Button,
  Card,
  Grid,
  IconButton,
  Stack,
  Typography,
  Divider,
} from "@mui/material";
import API from "../../../../call_api/BaseURL";
import Edit from "@mui/icons-material/Edit";

export default function ViewReport() {
  const CallReportTeam = [
    {
      headerTitle: "Name",
      icon: `${API.assetPath}assets/images/person.png`,
      description: "Shubham Yadav",
    },
    {
      headerTitle: "Mobile No.",
      icon: `${API.assetPath}assets/images/mobileno.png`,
      description: "7053377576",
    },
    {
      headerTitle: "Date Of Birth",
      icon: `${API.assetPath}assets/images/dob.png`,
      description: "28-03-1995",
    },
    {
      headerTitle: "Gender",
      icon: `${API.assetPath}assets/images/gender.png`,
      description: "Male",
    },
    {
      headerTitle: "Email Id ",
      icon: `${API.assetPath}assets/images/email.png`,
      description: "shubhamyadav@gmail.com",
    },

    {
      headerTitle: "Income",
      icon: `${API.assetPath}assets/images/income.png`,
      description: "2,00,000",
    },
    {
      headerTitle: "Address",
      icon: `${API.assetPath}assets/images/address.png`,
      description: "k-504 taloja phase 2",
    },
    {
      headerTitle: "City",
      icon: `${API.assetPath}assets/images/state.png`,
      description: "Navi Mumbai",
    },
    {
      headerTitle: "State",
      icon: `${API.assetPath}assets/images/state.png`,
      description: "Maharashtra",
    },
    {
      headerTitle: "Pincode",
      icon: `${API.assetPath}assets/images/address.png`,
      description: "210208",
    },
    {
      headerTitle: "Marital Status",
      icon: `${API.assetPath}assets/images/material-status.png`,
      description: "Single",
    },
  ];

  const OtherInfo = [
    {
      headerTitle: "Product",
      icon: `${API.assetPath}assets/images/products.png`,
      description: "Incurrence",
    },
    {
      headerTitle: "Sub-Product",
      icon: `${API.assetPath}assets/images/sub-product.png`,
      description: "Health Insurance ",
    },
    {
      headerTitle: "Source ",
      icon: `${API.assetPath}assets/images/source.png`,
      description: "Self ",
    },
    {
      headerTitle: "Assign To ",
      icon: `${API.assetPath}assets/images/assignto.png`,
      description: "Manish Pingale ",
    },
    {
      headerTitle: "Meeting Address  ",
      icon: `${API.assetPath}assets/images/address.png`,
      description: "Vashi, navi-mumbai-410209 ",
    },

    {
      headerTitle: "Created Details",
      icon: `${API.assetPath}assets/images/assignto.png`,
      description: "12-07-2024",
    },
    {
      headerTitle: "Disposition",
      icon: `${API.assetPath}assets/images/disposition.png`,
      description: "Call back with Presentation ",
    },
    {
      headerTitle: "Lead Status",
      icon: `${API.assetPath}assets/images/leadstatus.png`,
      description: "Open",
    },
  ];

  const LeadHistory = [
    {
      date: "12-july-2024",
      time: "11:15 am",
      disposition: "Disposition",
      dispositionDesc: "Picked",
      callduration: "Call Duration",
      calldurationDesc: "0.15 sec",
      remarks: "Remarks",
      remarksDesc: "Asked To call back",
    },
    {
      date: "12-july-2024",
      time: "11:15 am",
      disposition: "Disposition",
      dispositionDesc: "Picked",
      callduration: "Call Duration",
      calldurationDesc: "0.15 sec",
      remarks: "Remarks",
      remarksDesc: "Asked To call back",
    },
  ];

  return (
    <DashboardLayout>
      <Box padding={"2px"}>
        <Box
          bgcolor={"#FFFFFF"}
          mr={"3px"}
          padding={2}
          borderRadius={"6px"}
          border={"0.1px solid #C8C8C8"}
          // mb={"3px"}
        >
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            flexDirection={["column", "row"]}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <Box>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Lead Summary
                </Typography>
                <Typography
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Manitor your sales progress to increase your sales
                </Typography>
              </Box>
            </Box>

            <Box>
              <Button style={{ color: "#fff", backgroundColor: "#6E76E5" }}>
                Edit <Edit />
              </Button>
            </Box>
          </Stack>
        </Box>

        {/*  first stack */}

        <Stack
          sx={{ mt: "10px" }}
          direction={["column", "row"]}
          justifyContent={"space-between"}
        >
          <Box
            bgcolor={"#FFFFFF"}
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            padding={2}
            width={"70%"}
            height={"100%"}
            borderRadius={"6px"}
            border={"0.1px solid #C8C8C8"}
            sx={{
              "@media (max-width: 600px)": {
                width: "93%",
              },
              "@media (max-width: 500px)": {
                width: "90%",
              },
            }}
          >
            <Box>
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Client Details{" "}
              </Typography>

              <Typography
                fontSize={"12px"}
                fontWeight={"600"}
                color={"#858585"}
                sx={{
                  "@media (max-width: 600px)": {
                    mb: "20px",
                  },
                }}
              >
                {" "}
                Lead ID - 11236
              </Typography>
            </Box>

            <Divider color={"black"} sx={{ mb: "10px", mt: "5px" }} />
            <Box
              display="grid"
              gridTemplateColumns="repeat(auto-fill, minmax(48%, 1fr))"
              // justifySelf={'center'}
              gap={1}
              width="100%"
              mb="3px"
              sx={{
                "@media (max-width: 500px)": {
                  width: "100%",
                  gridTemplateColumns: "repeat(auto-fill, minmax(100%, 1fr))",
                },
              }}
            >
              {CallReportTeam.map((callReportData, index) => (
                <Box
                  key={index}
                  bgcolor="#FFFFFF"
                  paddingY={0.5}
                  borderRadius="6px"
                  sx={{
                    justifySelf: index % 2 === 0 ? "start" : "end",
                    // marginLeft: index % 2 === 1 ? 'auto' : '0',
                    width: "60%",
                    "@media (max-width: 600px)": {
                      width: "90%",
                      margin: "0 auto",
                    },
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <img src={callReportData.icon} alt="" />
                    <Box>
                      <Typography
                        fontSize="14px"
                        fontWeight="600"
                        color="black"
                        mb="4px"
                      >
                        {callReportData.headerTitle}
                      </Typography>
                      <Typography
                        fontSize="14px"
                        fontWeight="600"
                        color="#858585"
                        mb="4px"
                      >
                        {callReportData.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              ))}
            </Box>
          </Box>

          {/*   */}
          <Box
            bgcolor={"#FFFFFF"}
            padding={2}
            width={"30%"}
            height={"40%"}
            mr={"3px"}
            borderRadius={"6px"}
            border={"0.1px solid #C8C8C8"}
            sx={{
              "@media (max-width: 600px)": {
                width: "93%",
              },

              "@media (max-width: 500px)": {
                width: "90%",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                "@media (max-width: 913px)": {
                  flexDirection: "column",
                  textAlign: "center",
                },
              }}
            >
              <img
                src={`${API.assetPath}assets/images/Ellipse 48.png`}
                alt=""
                width={150}
              />
              <Typography
                fontWeight={"600"}
                mb={"20px"}
                fontSize={"20px"}
                mx={2}
              >
                Shubham Yadav
              </Typography>
            </Box>
            <Divider
              color={"rgba(133, 133, 133, 1)"}
              sx={{ mb: "10px", mt: "8px" }}
            />

            <Box>
              <Typography
                fontWeight={"600"}
                mb={"20px"}
                fontSize={"18px"}
                mx={2}
              >
                Assign To -{" "}
                <span
                  style={{
                    color: "rgba(133, 133, 133, 1)",
                    fontWeight: "normal",
                  }}
                >
                  Manesh Pingale
                </span>
              </Typography>
              <Typography
                fontWeight={"600"}
                mb={"20px"}
                fontSize={"18px"}
                mx={2}
              >
                Latest Update -{" "}
                <span
                  style={{
                    color: "rgba(133, 133, 133, 1)",
                    fontWeight: "normal",
                  }}
                >
                  10 hours ago
                </span>
              </Typography>
              <Typography
                fontWeight={"600"}
                mb={"20px"}
                fontSize={"18px"}
                mx={2}
              >
                Current Status -{" "}
                <span
                  style={{
                    color: "rgba(133, 133, 133, 1)",
                    fontWeight: "normal",
                  }}
                >
                  {" "}
                  Meeting Fixed
                </span>
              </Typography>
            </Box>
          </Box>
        </Stack>

        {/* second  stack */}

        <Stack
          sx={{ mt: "10px" }}
          direction={["column", "row"]}
          justifyContent={"space-between"}
        >
          <Box
            bgcolor={"#FFFFFF"}
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            padding={2}
            width={"70%"}
            height={"100%"}
            borderRadius={"6px"}
            border={"0.1px solid #C8C8C8"}
            sx={{
              "@media (max-width: 600px)": {
                width: "93%",
              },
              "@media (max-width: 500px)": {
                width: "90%",
              },
            }}
          >
            <Typography fontWeight={"600"} fontSize={"20px"}>
              Other Information{" "}
            </Typography>
            <Divider
              color={"rgba(133, 133, 133, 1)"}
              sx={{ mb: "10px", mt: "8px" }}
            />
            <Box
              display="grid"
              gridTemplateColumns="repeat(auto-fill, minmax(48%, 1fr))"
              justifySelf={"center"}
              gap={1}
              width="100%"
              mb="3px"
              sx={{
                "@media (max-width: 500px)": {
                  width: "100%",
                  gridTemplateColumns: "repeat(auto-fill, minmax(100%, 1fr))",
                },
              }}
            >
              {OtherInfo.map((item, index) => (
                <Box
                  key={index}
                  bgcolor="#FFFFFF"
                  paddingY={0.5}
                  borderRadius="6px"
                  sx={{
                    justifySelf: index % 2 === 0 ? "start" : "end",
                    // marginLeft: index % 2 === 1 ? 'auto' : '0',
                    width: "60%",
                    "@media (max-width: 600px)": {
                      width: "90%",
                      margin: "0 auto",
                    },
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <img src={item.icon} alt="" />
                    <Box>
                      <Typography
                        fontSize="14px"
                        fontWeight="600"
                        color="black"
                        mb="4px"
                      >
                        {item.headerTitle}
                      </Typography>
                      <Typography
                        fontSize="14px"
                        fontWeight="600"
                        color="#858585"
                        mb="4px"
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              ))}
            </Box>
          </Box>

          {/*   */}
          <Box
            bgcolor={"#FFFFFF"}
            padding={2}
            width={"30%"}
            height={"40%"}
            mr={"3px"}
            position={"relative"}
            top={"-125px"}
            borderRadius={"6px"}
            border={"0.1px solid #C8C8C8"}
            sx={{
              "@media (max-width: 600px)": {
                width: "93%",
                top: "0px",
              },

              "@media (max-width: 500px)": {
                width: "90%",
                top: "0px",
              },
            }}
          >
            <Typography fontWeight={"600"} my={"10px"} fontSize={"20px"} mx={2}>
              Upcoming Activities
            </Typography>
            <Divider
              color={"rgba(133, 133, 133, 1)"}
              sx={{ mb: "10px", mt: "5px" }}
            />

            <Box>
              <Typography
                fontWeight={"600"}
                mb={"20px"}
                fontSize={"18px"}
                mx={2}
              >
                Assign To -{" "}
                <span
                  style={{
                    color: "rgba(133, 133, 133, 1)",
                    fontWeight: "normal",
                  }}
                >
                  Manesh Pingale
                </span>
              </Typography>
              <Typography
                fontWeight={"600"}
                mb={"20px"}
                fontSize={"18px"}
                mx={2}
              >
                Latest Update -{" "}
                <span
                  style={{
                    color: "rgba(133, 133, 133, 1)",
                    fontWeight: "normal",
                  }}
                >
                  10 hours ago
                </span>
              </Typography>
              <Typography
                fontWeight={"600"}
                mb={"20px"}
                fontSize={"18px"}
                mx={2}
              >
                Current Status -{" "}
                <span
                  style={{
                    color: "rgba(133, 133, 133, 1)",
                    fontWeight: "normal",
                  }}
                >
                  {" "}
                  Meeting Fixed
                </span>
              </Typography>
            </Box>
          </Box>
        </Stack>

        {/* third stack  */}
        <Stack
          sx={{ mt: "10px" }}
          direction={["column", "row"]}
          justifyContent={"space-between"}
        >
          <Box
            bgcolor={"#FFFFFF"}
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            padding={2}
            width={"70%"}
            height={"100%"}
            borderRadius={"6px"}
            border={"0.1px solid #C8C8C8"}
            sx={{
              "@media (max-width: 600px)": {
                width: "93%",
              },
              "@media (max-width: 500px)": {
                width: "90%",
              },
            }}
          >
            <Box>
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Lead History{" "}
              </Typography>

              <Typography
                fontSize={"12px"}
                fontWeight={"600"}
                color={"#858585"}
                sx={{
                  "@media (max-width: 600px)": {
                    mb: "20px",
                  },
                }}
              >
                {" "}
                Dial out-5 , F2F-2
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #000",
                mb: "10px",
                p: 0.5,
              }}
            ></Box>
            <Box
              gap={1}
              width="100%"
              mb="3px"
              sx={{
                "@media (max-width: 500px)": {
                  width: "100%",
                  gridTemplateColumns: "repeat(auto-fill, minmax(100%, 1fr))",
                },
              }}
            >
              {LeadHistory.map((item, index) => (
                <>
                  <Box
                    key={index}
                    bgcolor="#FFFFFF"
                    paddingY={0.5}
                    borderRadius="6px"
                    sx={{
                      "@media (max-width: 600px)": {
                        width: "90%",
                        margin: "0 auto",
                      },
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box width={120}>
                        <Typography
                          fontSize="14px"
                          fontWeight="600"
                          color="black"
                          mb="4px"
                        >
                          {item.date}
                        </Typography>
                        <Typography
                          fontSize="14px"
                          fontWeight="600"
                          color="#858585"
                          mb="4px"
                        >
                          {item.time}
                        </Typography>
                      </Box>

                      <Box
                        display="grid"
                        gridTemplateColumns="repeat(auto-fill, minmax(40%, 1fr))"
                        gap={1}
                        width="100%"
                        mb="3px"
                        sx={{
                          "@media (max-width: 500px)": {
                            width: "100%",
                            gridTemplateColumns:
                              "repeat(auto-fill, minmax(100%, 1fr))",
                          },
                        }}
                      >
                        {/* 1 */}
                        <Box>
                          <Typography
                            fontSize="14px"
                            fontWeight="600"
                            color="black"
                            mb="4px"
                          >
                            {item.disposition}
                          </Typography>
                          <Typography
                            fontSize="14px"
                            fontWeight="600"
                            color="#858585"
                            mb="4px"
                          >
                            {item.dispositionDesc}
                          </Typography>
                        </Box>

                        {/* 2 */}

                        <Box>
                          <Typography
                            fontSize="14px"
                            fontWeight="600"
                            color="black"
                            mb="4px"
                          >
                            {item.callduration}
                          </Typography>
                          <Typography
                            fontSize="14px"
                            fontWeight="600"
                            color="#858585"
                            mb="4px"
                          >
                            {item.calldurationDesc}
                          </Typography>
                        </Box>

                        {/* 3 */}
                        <Box>
                          <Typography
                            fontSize="14px"
                            fontWeight="600"
                            color="black"
                            mb="4px"
                          >
                            {item.remarks}
                          </Typography>
                          <Typography
                            fontSize="14px"
                            fontWeight="600"
                            color="#858585"
                            mb="4px"
                          >
                            {item.remarksDesc}
                          </Typography>
                        </Box>
                      </Box>
                    </Stack>
                  </Box>
                  <Divider color={"black"} sx={{ mb: "10px" }} />
                </>
              ))}
            </Box>
          </Box>

          {/*   */}
          <Box padding={2} width={"30%"} height={"40%"} mr={"3px"}>
            {" "}
          </Box>
        </Stack>
      </Box>
    </DashboardLayout>
  );
}
