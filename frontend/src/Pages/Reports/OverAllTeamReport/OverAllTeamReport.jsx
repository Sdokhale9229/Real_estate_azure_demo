import React, { useState } from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import {
  Box,
  Button,
  Card,
  Avatar,
  IconButton,
  Stack,
  Typography,
  Pagination,
  Divider,
  Grid,
  AvatarGroup,
} from "@mui/material";
import API from "../../../call_api/BaseURL";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
// import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { theme } from "../../../common_component/Theme";
// import CallReportAchieverComponent from "../CallReport/CallReportComponents/CallReportAchieverComponent";
import { useNavigate } from "react-router-dom";

const EmployeeCard = ({ name, team, image }) => (
  <Card
    sx={{
      display: "flex",
      alignItems: "center",
      marginBottom: "15px",
      padding: "5px",
      border: "0.2px solid #000",
      borderRadius: "10px",
      boxShadow: "none",
    }}
  >
    <Avatar
      src={`${API.assetPath}assets/images/demoProfile.png`}
      sx={{ width: 30, height: 30, marginRight: "15px" }}
    />
    <Box>
      <Typography sx={{ fontWeight: "bold", fontSize: "16px" }}>
        {name}
      </Typography>
      <Typography color="text.secondary" fontSize={"12px"}>
        From {team}
      </Typography>
    </Box>
  </Card>
);
export default function OverAllTeamReport() {
  const navigate = useNavigate();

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
  const managers = [
    {
      name: "Rohit Kumar",
      totalEmployee: 30,
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Shambhunath rai",
      totalEmployee: 40,
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
    },
    {
      name: "Someshankar Ghose",
      totalEmployee: 31,
      image: `${API.assetPath}assets/images/Ellipse 48.png`,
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

  const topclientResponsedata = [
    { text: "Follow-up", value: "76.42%", bgcolor: "#6E76E5" },
    { text: "Ready For Meeting", value: "65.42%", bgcolor: "#37CD2A" },
    { text: "Negative Response", value: "55.30%", bgcolor: "#FFD41D" },
  ];
  const otherData = [
    { text: "Not Interested", value: "30%", bgcolor: "#FF0000" },
    { text: "CB With Presentation", value: "76.42%", bgcolor: "#FF932F" },
    // { text: "Not Interested", value: "30%", bgcolor: "#FF0000" },
    // { text: "CB With Presentation", value: "76.42%", bgcolor: "#FF932F" },
  ];

  const handleNavigateToManagersTeam = () => {
    navigate(API.routerLink + "/team-report-employee-list");
  };
  return (
    <DashboardLayout>
      <Box
        bgcolor={"#FFFFFF"}
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        mr={"3px"}
        padding={2}
        borderRadius={"6px"}
        border={"0.1px solid #C8C8C8"}
        mb={"3px"}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexDirection={["column", "row"]}
        >
          <Box>
            <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
              Overall Team Call Report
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
              Monitor your call report progress to increase your sales
            </Typography>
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
        // boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        mr={"3px"}
        padding={2}
        borderRadius={"6px"}
        border={"0.1px solid #C8C8C8"}
        mb={"3px"}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexDirection={["column", "row"]}
        >
          <Box>
            <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
              Team List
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
              Total Team - 20
            </Typography>
          </Box>

          <Box>
            <Stack direction={"row"} spacing={3}>
              {/* <CustomDatePicker /> */}
              <Button
                sx={{
                  background: "#6E76E5",
                  color: "#fff",
                  border: "0.2px solid #000",
                  marginRight: "15px",

                  width: "100%",
                  "&:hover": {
                    bgcolor: "#fff",
                    color: "#6E76E5",
                  },
                }}
                // onClick={handleOpen}
              >
                <FilterAltIcon /> Filter
              </Button>
            </Stack>
          </Box>
        </Stack>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexDirection={["column", "row"]}
          mt={"20px"}
        >
          {managers.map((Orgmanager, index) => {
            return (
              <>
                <Box
                  borderRadius={"6px"}
                  borderTop={"10px solid #6E76E5"}
                  boxShadow={"0px 4px 4px 0px #00000040"}
                  width={"100%"}
                  m={1}
                  key={index}
                >
                  <Card
                    sx={{
                      padding: "5px",
                      backgroundColor: "#F3F4FF",
                      marginBottom: "20px",
                      minWidth: "90%",
                      height: "50px",
                      boxShadow: "none",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "10px",
                      }}
                    >
                      <Avatar
                        src={Orgmanager.image}
                        sx={{ width: 35, height: 35, marginRight: "10px" }}
                      />
                      <Box>
                        <Typography
                          sx={{ fontWeight: "bold", fontSize: "16px" }}
                        >
                          {Orgmanager.name}
                        </Typography>
                        <Typography
                          fontSize={"14px"}
                          color="#858585"
                          fontWeight={"600"}
                        >
                          Total Employee - {Orgmanager.totalEmployee}
                        </Typography>
                      </Box>
                      <IconButton
                        sx={{ marginLeft: "auto" }}
                        onClick={handleNavigateToManagersTeam}
                      >
                        <img
                          src={`${API.assetPath}assets/images/eye-icon.svg`}
                        ></img>
                      </IconButton>
                    </Box>
                  </Card>
                  <Box
                    padding={"5px"}
                    sx={{
                      overflowY: "scroll",
                      height: "35vh",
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
                  >
                    {employees.map((employee, index) => (
                      <EmployeeCard
                        key={index}
                        name={employee.name}
                        team={employee.team}
                        image={employee.image}
                      />
                    ))}
                  </Box>
                </Box>
              </>
            );
          })}
        </Stack>
        <Box display={"flex"} justifyContent={"space-between"} marginTop="20px">
          <Typography color={"#000000"} fontSize={"14px"} fontWeight={"600"}>
            03 Page of 30{" "}
          </Typography>
          <Stack spacing={2}>
            <Pagination
              count={10}
              variant="outlined"
              shape="rounded"
              sx={{
                "& .MuiPaginationItem-root": {
                  color: "#000",
                  borderColor: "none",
                },
                "& .Mui-selected": {
                  backgroundColor: "#6E76E5 !important",
                  color: "#fff",
                  borderColor: "none",
                },
                "& .MuiPaginationItem-page:hover": {
                  backgroundColor: "rgba(110, 118, 229, 0.08)",
                },
              }}
            />
          </Stack>
        </Box>
      </Box>

      <Box
        bgcolor={"#FFFFFF"}
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        mr={"3px"}
        padding={2}
        borderRadius={"6px"}
        mb={"3px"}
      >
        <Stack direction={"row"} justifyContent={"space-evenly"}>
          <Box>
            <Stack direction={"row"}>
              <Box
                display="flex"
                mr={"10px"}
                justifyContent="center"
                alignItems="center"
              >
                <Box
                  border={"0.3px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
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
                      10k
                    </Box>
                  </Box>
                </Box>
              </Box>
              <Typography
                fontSize={"14px"}
                fontWeight={"600"}
                textAlign={"center"}
                flexWrap={"wrap"}
                mt={"20px"}
              >
                Follow-Ups
              </Typography>
            </Stack>
          </Box>

          <Box>
            <Stack direction={"row"}>
              <Box
                display="flex"
                mr={"10px"}
                justifyContent="center"
                alignItems="center"
              >
                <Box
                  border={"0.3px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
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
                      5k
                    </Box>
                  </Box>
                </Box>
              </Box>
              <Typography
                fontSize={"14px"}
                fontWeight={"600"}
                textAlign={"center"}
                flexWrap={"wrap"}
                mt={"20px"}
              >
                Assign F2F
              </Typography>
            </Stack>
          </Box>

          <Box>
            <Stack direction={"row"}>
              <Box
                display="flex"
                mr={"10px"}
                justifyContent="center"
                alignItems="center"
              >
                <Box
                  border={"0.3px solid #858585"}
                  p={0.7}
                  borderRadius={"50%"}
                >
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
                      10k
                    </Box>
                  </Box>
                </Box>
              </Box>
              <Typography
                fontSize={"14px"}
                textAlign={"center"}
                fontWeight={"600"}
                flexWrap={"wrap"}
                mt={"20px"}
              >
                Negative Response
              </Typography>
            </Stack>
          </Box>

          <Box mt={"10px"}>
            <Stack direction={"row"}>
              <AvatarGroup
                renderSurplus={(surplus) => (
                  <span>+{surplus.toString()[0]}k</span>
                )}
                total={51}
                sx={{ mr: "10px" }}
              >
                <Avatar
                  alt="Remy Sharp"
                  src={`${API.assetPath}assets/images/Ellipse 48.png`}
                />
              </AvatarGroup>

              <Typography
                fontSize={"14px"}
                textAlign={"center"}
                fontWeight={"600"}
                flexWrap={"wrap"}
                mt={"10px"}
              >
                Active Agents
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </Box>

      <Stack direction={["column", "row"]} justifyContent={"space-between"}>
        <Box
          bgcolor={"#FFFFFF"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          padding={2}
          width={"55%"}
          height={"100%"}
          borderRadius={"6px"}
          border={"0.1px solid #C8C8C8"}
          sx={{
            "@media (max-width: 600px)": {
              width: "90%",
            },
          }}
        >
          <Stack direction={"row"} spacing={1} justifyContent={"space-between"}>
            <Typography fontWeight={"600"} fontSize={"20px"} mb={"20px"}>
              Call Report
            </Typography>
          </Stack>
          <Box
            display="grid"
            gridTemplateColumns="repeat(auto-fill, minmax(45%, 1fr))"
            gap={2}
            width="100%"
            mb="3px"
            sx={{
              "@media (max-width: 600px)": {
                width: "100%",
                gridTemplateColumns: "repeat(auto-fill, minmax(100%, 1fr))",
              },
            }}
          >
            {CallReportTeam.map((callReportData, index) => (
              <Box
                key={index}
                bgcolor="#FFFFFF"
                boxShadow="rgba(0, 0, 0, 0.15) 0px 2px 8px;"
                padding={2}
                borderRadius="6px"
                sx={{
                  "@media (max-width: 600px)": {
                    width: "90%",
                    margin: "0 auto",
                  },
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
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
                  <Box color="green" borderRadius="3px" p={0.2} height="16px">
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
        </Box>

        <Box
          bgcolor={"#FFFFFF"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          padding={2}
          width={"65%"}
          height={"auto"}
          mr={"3px"}
          borderRadius={"6px"}
          border={"0.1px solid #C8C8C8"}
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
                bgcolor={"#FFFFFF"}
                padding={2}
                height={"auto"}
                borderRadius={"6px"}
                sx={{
                  "@media (max-width: 600px)": {
                    width: "100%",
                  },
                }}
              >
                {topclientResponsedata.map((topclientResponse, index) => (
                  <React.Fragment key={index}>
                    <Grid container spacing={1} marginTop={"2px"}>
                      <Grid item xs={4}>
                        <Typography
                          fontSize={"14px"}
                          fontWeight={"400"}
                          textAlign={"center"}
                        >
                          {topclientResponse.text}
                        </Typography>
                      </Grid>

                      <Grid item xs={8}>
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
                ))}
              </Grid>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Grid
                container
                bgcolor={"#FFFFFF"}
                padding={2}
                height={"auto"}
                width={"100%"}
                borderRadius={"6px"}
                sx={{
                  "@media (max-width: 600px)": {
                    width: "100%",
                  },
                }}
              >
                {otherData.map((data, index) => (
                  <React.Fragment key={index}>
                    <Grid container spacing={1} marginTop={"2px"}>
                      <Grid item xs={4}>
                        <Typography
                          fontSize={"14px"}
                          fontWeight={"400"}
                          textAlign={"center"}
                        >
                          {data.text}
                        </Typography>
                      </Grid>
                      <Grid item xs={8}>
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
      </Stack>
    </DashboardLayout>
  );
}
