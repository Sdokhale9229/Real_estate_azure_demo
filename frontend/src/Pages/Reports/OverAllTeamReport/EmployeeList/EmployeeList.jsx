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
import React, { useState } from "react";
import DashboardLayout from "../../../../component/DashboardLayout";
import CustomDatePicker from "../../../../common_component/CustomDatePicker";
import CloseIcon from "@mui/icons-material/Close";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { theme } from "../../../../common_component/Theme";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CallReportChart from "../../CallReport/CallReportComponents/CallReportChart";

const EmployeeCard = ({ name, team, image }) => (
  <Card
    // onClick={handleClickNavigateToSingleEmployeeReport}
    sx={{
      display: "flex",
      alignItems: "center",
      marginBottom: "15px",
      padding: "5px",
      border: "none",
      borderRadius: "8px",
      bgcolor: "#F3F4FF",
      boxShadow: "none",
      width: "350px",
      transition: "background-color 0.3s, color 0.3s", // Smooth transition for hover effects
      "&:hover": {
        backgroundColor: "#6E76E5",
        color: "#fff",
      },
      cursor: "pointer",
    }}
  >
    <Avatar src={image} sx={{ width: 30, height: 30, marginRight: "15px" }} />
    <Box>
      <Typography sx={{ fontWeight: "bold", fontSize: "16px" }}>
        {name}
      </Typography>
      <Typography fontSize={"12px"}>From {team}</Typography>
    </Box>
  </Card>
);

export default function EmployeeList() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index);
  };
  const overAllTeamReport = [
    {
      text: "FTD",
    },
    {
      text: "MTD",
    },
    {
      text: "YTD ",
    },
  ];

  const employees = [
    {
      name: "Karan Solanki",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Shubham Yadav",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Manesh Pingale",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },

    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Vinay Sahani",
      team: "Team Rohit",
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
  ];

  const CallReportTeam = [
    {
      headerTitle: "Dial Out",
      icon: `${API.assetPath}assets/images/call-report-calling-image.svg`,
      numberData: "2,01,546",
      updownPercentage: "70.5% from last week",
    },
    {
      headerTitle: "Connected Calls",
      icon: `${API.assetPath}assets/images/call-report-calling-image.svg`,
      numberData: "2,01,546",
      updownPercentage: "45% from last week",
    },
    {
      headerTitle: "Average Call Time",
      icon: `${API.assetPath}assets/images/call-report-calling-image.svg`,
      numberData: "2,01,546",
      updownPercentage: "70.5% from last week",
    },
    {
      headerTitle: "Connected Call Time",
      icon: `${API.assetPath}assets/images/call-report-calling-image.svg`,
      numberData: "2,01,546",
      updownPercentage: "70.5% from last week",
    },
  ];

  const otherData = [
    { text: "Not Interested", value: "30%", bgcolor: "#FF0000" },
    { text: "CB With Presentation", value: "76.42%", bgcolor: "#FF932F" },
  ];
  const topclientResponsedata = [
    { text: "Follow-Up", value: "76.42%", bgcolor: "#7A81FF" },
    { text: "Ready For Meeting", value: "65.42%", bgcolor: "#38E84D" },
    { text: "Negative Response", value: "65.42%", bgcolor: "#FFDD55" },
    // { text: "Not Interested", value: "65.42%", bgcolor: "#FF2222" },
    // { text: "CB With Presentation", value: "65.42%", bgcolor: "#FFA547" },
  ];

  return (
    <>
      <DashboardLayout>
        <Box
          bgcolor={"#FFFFFF"}
          mr={"3px"}
          padding={2}
          borderRadius={"6px"}
          border={"0.1px solid #C8C8C8"}
          mb={"3px"}
          height={"50px"}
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
              <Avatar
                src={`${API.assetPath}assets/images/Ellipse 48.png`}
                sx={{ width: 35, height: 35, marginRight: "10px" }}
              />
              <Box>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Rohit Kumar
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
                  Total Employees - 20
                </Typography>
              </Box>
            </Box>

            <Box>
              <Stack direction={"row"} spacing={3}>
                {overAllTeamReport.map((dateTypes, index) => {
                  return (
                    <>
                      <Button
                        key={index}
                        sx={{
                          color: activeIndex === index ? "#fff" : "#000",
                          bgcolor:
                            activeIndex === index ? "#6E76E5" : "transparent",
                          border:
                            activeIndex === index
                              ? "0.2px solid #fff"
                              : "0.2px solid #6E76E5",
                          marginRight:
                            index !== dateTypes.length - 1 ? "15px" : "0",
                          width: "100px",
                          cursor: "pointer",
                          "&:hover": {
                            bgcolor: "#6E76E5",
                            color: "#fff",
                          },
                        }}
                        onClick={() => handleClick(index)}
                      >
                        {dateTypes.text}
                      </Button>
                    </>
                  );
                })}
              </Stack>
            </Box>
          </Stack>
        </Box>

        <Box
          bgcolor={"#FFFFFF"}
          mr={"3px"}
          padding={2}
          borderRadius={"6px"}
          border={"0.1px solid #C8C8C8"}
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
                  Employee List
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
                  Product Name
                </Typography>
              </Box>
            </Box>

            <Box>
              <Stack direction={"row"} spacing={3}>
                {/* <CustomDatePicker /> */}
                <Button
                  sx={{
                    background: "#6E76E5",
                    color: "#fff",
                    border: "0.2px solid #000",
                    // marginLeft: "15px",
                    height: "10%",
                    "&:hover": {
                      backgroundColor: "#fff",
                      color: "#6E76E5",
                      border: "1px solid #6E76E5",
                    },
                  }}
                >
                  <FilterAltIcon /> Filter
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Box>
        {/* 
        <Box width={"100%"}>
          <Grid container spacing={2} bgcolor="#fff">
            <Grid item xs={5}>
              <Box
                sx={{
                  height: "100%",
                  overflowY: "scroll",
                  "&::-webkit-scrollbar": {
                    width: "0.2px",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: theme.background,
                    borderRadius: "8px",
                  },
                  "&::-webkit-scrollbar-track": {
                    backgroundColor: "#f1f1f1",
                  },
                }}
                padding={"5px"}
              >
                {employees.map((employeeDetails, index) => (
                  <EmployeeCard
                    key={index}
                    name={employeeDetails.name}
                    team={employeeDetails.team}
                    image={employeeDetails.image}
                  />
                ))}
              </Box>
            </Grid>
            <Grid item xs={7} borderLeft={"1px solid #000"}>
              <Box
                padding={2}
                width={"100%"}
                height={"100%"}
                borderRadius={"6px"}
                sx={{
                  "@media (max-width: 600px)": {
                    width: "90%",
                  },
                }}
              >
                <Stack
                  direction={"row"}
                  spacing={1}
                  justifyContent={"space-between"}
                >
                  <Typography fontWeight={"600"} fontSize={"20px"}>
                    Shubham Yadav
                  </Typography>
                </Stack>
                <Box
                  display="grid"
                  gridTemplateColumns="repeat(auto-fill, minmax(45%, 1fr))"
                  gap={1}
                  width="100%"
                  sx={{
                    "@media (max-width: 600px)": {
                      width: "100%",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(100%, 1fr))",
                    },
                  }}
                >
                  {CallReportTeam.map((callReportData, index) => (
                    <Box
                      key={index}
                      bgcolor="#FFFFFF"
                      boxShadow="rgba(0, 0, 0, 0.15) 0px 2px 8px;"
                      padding={2}
                      width={"80%"}
                      borderRadius="6px"
                      sx={{
                        "@media (max-width: 600px)": {
                          width: "90%",
                          margin: "0 auto",
                        },
                      }}
                      mt={"15px"}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <Typography
                          fontSize="14px"
                          fontWeight="600"
                          color="#858585"
                          mb="8px"
                        >
                          {callReportData.headerTitle}
                        </Typography>
                        <img src={callReportData.icon} alt="" />
                      </Box>
                      <Divider />
                      <Typography
                        fontSize="25px"
                        fontWeight="700"
                        mb="8px"
                        textAlign="center"
                      >
                        {callReportData.numberData}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box
                          color="green"
                          borderRadius="3px"
                          p={0.2}
                          height="16px"
                        >
                          <TrendingUpIcon fontSize="small" />
                        </Box>
                        <Typography fontSize="12px">
                          <span style={{ color: "green" }}>
                            {callReportData.updownPercentage}
                          </span>
                        </Typography>
                      </Stack>
                    </Box>
                  ))}
                </Box>
                <Box
                  // bgcolor={"#FFFFFF"}
                  // boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                  padding={2}
                  width={"65%"}
                  height={"auto"}
                  mr={"3px"}
                  borderRadius={"6px"}
                  // border={"0.1px solid #C8C8C8"}
                  sx={{
                    "@media (max-width: 600px)": {
                      width: "100%",
                    },
                  }}
                >
                  <Typography fontWeight={"600"} mb={"20px"} fontSize={"20px"}>
                    Top Client Response
                  </Typography>
                  <Grid container>
                    <Grid item xs={12} sm={6}>
                      <Grid
                        container
                        padding={2}
                        height={"auto"}
                        borderRadius={"6px"}
                        width={"100%"}
                        sx={{
                          "@media (max-width: 600px)": {
                            width: "100%",
                          },
                        }}
                      >
                        {topclientResponsedata.map(
                          (topclientResponse, index) => (
                            <React.Fragment key={index}>
                              <Grid container spacing={1} marginTop={"2px"}>
                                <Grid item xs={6}>
                                  <Typography
                                    fontSize={"14px"}
                                    fontWeight={"400"}
                                    textAlign={"center"}
                                  >
                                    {topclientResponse.text}
                                  </Typography>
                                </Grid>

                                <Grid item xs={6}>
                                  <Box
                                    width="100%"
                                    height="20px"
                                    borderRadius="5px"
                                    overflow="hidden"
                                    position="relative"
                                    mt={1}
                                    marginRight={"20px"}
                                  >
                                    <Box
                                      height="100%"
                                      width={topclientResponse.value}
                                      bgcolor={topclientResponse.bgcolor}
                                      borderRadius="5px"
                                      position="absolute"
                                    />
                                  </Box>
                                  <Typography
                                    color={"#858585"}
                                    fontSize={"14px"}
                                    marginBottom={"10px"}
                                    marginTop={"5px"}
                                  >
                                    {topclientResponse.value}
                                  </Typography>
                                </Grid>
                              </Grid>
                            </React.Fragment>
                          )
                        )}
                      </Grid>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Grid
                        container
                        padding={2}
                        height={"auto"}
                        width={"100%"}
                        sx={{
                          "@media (max-width: 600px)": {
                            width: "100%",
                          },
                        }}
                      >
                        {otherData.map((data, index) => (
                          <React.Fragment key={index}>
                            <Grid container spacing={1} marginTop={"2px"}>
                              <Grid item xs={6} width={"100%"}>
                                <Typography
                                  fontSize={"14px"}
                                  fontWeight={"400"}
                                  textAlign={"center"}
                                >
                                  {data.text}
                                </Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Box
                                  width="100%"
                                  height="20px"
                                  borderRadius="5px"
                                  overflow="hidden"
                                  position="relative"
                                  mt={1}
                                >
                                  <Box
                                    height="100%"
                                    width={data.value}
                                    bgcolor={data.bgcolor}
                                    borderRadius="5px"
                                    position="absolute"
                                    marginRight={"10px"}
                                  />
                                </Box>
                                <Typography
                                  color={"#858585"}
                                  fontSize={"14px"}
                                  marginBottom={"10px"}
                                  marginTop={"5px"}
                                >
                                  {data.value}
                                </Typography>
                              </Grid>
                            </Grid>
                            <Divider />
                          </React.Fragment>
                        ))}
                      </Grid>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box> */}
        <Box mt={"5px"}>
          <CallReportChart />
        </Box>
      </DashboardLayout>
    </>
  );
}
