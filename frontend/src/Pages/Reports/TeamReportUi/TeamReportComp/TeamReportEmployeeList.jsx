import React, { useState, useEffect } from "react";
import { PieChart } from "@mui/x-charts";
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
import API from "../../../../call_api/BaseURL";
import DashboardLayout from "../../../../component/DashboardLayout";
import TeamReportHeader from "../TeamReportComp/TeamReportHeader";
import { theme } from "../../../../common_component/Theme";
import { useNavigate } from "react-router-dom";

const EmployeeCard = ({
  name,
  team,
  // image,
  // handleClickNavigateToSingleEmployeeReport,
}) => (
  <Card
    // onClick={handleClickNavigateToSingleEmployeeReport}
    sx={{
      display: "flex",
      alignItems: "center",
      marginBottom: "10px",
      padding: "5px",
      border: "0.2px solid #000",
      borderRadius: "10px",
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
    <Avatar
      src={`${API.assetPath}assets/images/demoProfile.png`}
      sx={{ width: 30, height: 30, marginRight: "15px" }}
    />
    <Box>
      <Typography sx={{ fontWeight: "bold", fontSize: "16px" }}>
        {name}
      </Typography>
      <Typography fontSize={"12px"}>From {team}</Typography>
    </Box>
  </Card>
);
export default function TeamReportEmployeeList() {
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(null);
  const [dashboardData, setDashboardData] = useState("");
  const [topLeads, setTopLeads] = useState("");
  const [salesActivity, setSalesActivity] = useState([]);

  const dashBoardApicCall = async () => {
    const response = await post(API.dashboardContentAPIData, {
      emp_id: "su",
      modules: ["leads"],
    });
    setDashboardData(response.data);
    setTopLeads(response.data.Topleads);
    setSalesActivity(response.data.activities);
  };
  useEffect(() => {
    dashBoardApicCall();
  }, []);

  // console.log("dashboardData", dashboardData);

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  const DataReportSummary = (index, headerTitle, numberData, color) => {
    return (
      <Box
        key={index}
        bgcolor="#FFFFFF"
        boxShadow="rgba(0, 0, 0, 0.15) 0px 2px 8px;"
        padding={2}
        borderRadius="6px"
        borderLeft={`10px solid ${color}`}
        sx={{
          "@media (max-width: 600px)": {
            width: "90%",
            margin: "0 auto",
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography fontSize="14px" fontWeight="600" color="#858585" mb="8px">
            {headerTitle}
          </Typography>
        </Box>
        <Divider />
        <Typography
          fontSize="25px"
          fontWeight="700"
          my="10px"
          textAlign="center"
        >
          {numberData}
        </Typography>
      </Box>
    );
  };

  const overAllTeamReport = [
    { text: "FTD" },
    { text: "MTD" },
    { text: "YTD " },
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

  const datareportsummary = [
    { headerTitle: "DM Leads", numberData: "0", color: "#6E76E5" },
    {
      headerTitle: "Assigned",
      numberData: "0",
      color: "rgba(255, 212, 29, 1)",
    },
    { headerTitle: "Upload", numberData: "0", color: "#6E76E5" },
    {
      headerTitle: "Untouched Data",
      numberData: "0",
      color: "rgba(255, 212, 29, 1)",
    },
  ];

  const calloutput = [
    { headerTitle: "Dial Out", numberData: "0", color: "#6E76E5" },
    {
      headerTitle: "Connected Call",
      numberData: "0",
      color: "rgba(255, 212, 29, 1)",
    },
    { headerTitle: "Avg. Time", numberData: "0", color: "#6E76E5" },
    {
      headerTitle: "Total Time",
      numberData: "0",
      color: "rgba(255, 212, 29, 1)",
    },
  ];

  const dataoutput = [
    { headerTitle: "Fresh Meeting", numberData: "0", color: "#6E76E5" },
    { headerTitle: "MFU", numberData: "0", color: "rgba(255, 212, 29, 1)" },
    { headerTitle: "NMFU", numberData: "0", color: "rgba(255, 212, 29, 1)" },
    { headerTitle: "CBWP", numberData: "0", color: "rgba(255, 212, 29, 1)" },
    { headerTitle: "CBWP", numberData: "0", color: "#6E76E5" },
  ];

  const handleNavigateToManagersTeam = () => {
    navigate(API.routerLink + "/team-report-employee-list");
  };
  return (
    <>
      <DashboardLayout>
        <TeamReportHeader dashboardData={dashboardData} />

        <Stack direction={["column", "row"]} justifyContent={"space-between"}>
          <Box
            bgcolor={"#FFFFFF"}
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            padding={2}
            width={"100%"}
            height={"100%"}
            borderRadius={"6px"}
            border={"0.1px solid #C8C8C8"}
            sx={{
              "@media (max-width: 600px)": {
                width: "90%",
              },
            }}
          >
            <Stack
              flexDirection={["column", "row"]}
              justifyContent={"space-between"}
              mb={"20px"}
            >
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Summary
              </Typography>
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
            {/* 1 */}
            <Box>
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Data Report
              </Typography>
              <Box
                display="grid"
                gridTemplateColumns="repeat(auto-fill, minmax(20%, 1fr))"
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
                {datareportsummary.map((summary, index) =>
                  DataReportSummary(
                    index,
                    summary.headerTitle,
                    summary.numberData,
                    summary.color
                  )
                )}
              </Box>
            </Box>

            {/* 2 */}
            <Box>
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Call Output(Avg)
              </Typography>
              <Box
                display="grid"
                gridTemplateColumns="repeat(auto-fill, minmax(20%, 1fr))"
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
                {calloutput.map((summary, index) =>
                  DataReportSummary(
                    index,
                    summary.headerTitle,
                    summary.numberData,
                    summary.color
                  )
                )}
              </Box>
            </Box>

            {/* 3 */}

            <Box>
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Data Output
              </Typography>
              <Box
                display="grid"
                gridTemplateColumns="repeat(auto-fill, minmax(30%, 1fr))"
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
                {dataoutput.map((summary, index) =>
                  DataReportSummary(
                    index,
                    summary.headerTitle,
                    summary.numberData,
                    summary.color
                  )
                )}
              </Box>
            </Box>
          </Box>
        </Stack>

        {/*  employee list */}
        <Stack direction={["column", "row"]} justifyContent={"space-between"}>
          <Box
            bgcolor={"#FFFFFF"}
            mr={"3px"}
            m={1}
            width={"70%"}
            height={"100%"}
            borderTop={"10px solid #6E76E5"}
            borderRadius={"6px"}
            mb={"3px"}
          >
            <Box
              sx={{
                padding: "10px",
                backgroundColor: "#F3F4FF",
                marginBottom: "10px",
                height: "50px",
                boxShadow: "none",
              }}
            >
              <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                Employee List
              </Typography>
            </Box>

            <Box
              display="flex"
              justifyContent={"center"}
              flexWrap="wrap"
              gap={"10px"}
              padding="5px"
            >
              {employees.map((employee, index) => (
                <Grid item xs={12} sm={3} key={index}>
                  <EmployeeCard
                    name={employee.name}
                    team={employee.team}
                    image={employee.image}
                    // handleClickNavigateToSingleEmployeeReport={() =>
                    //   handleNavigateToSingleEmployeeReport(employee.name)
                    // }
                  />
                </Grid>
              ))}
            </Box>
            <Box
              display={"flex"}
              justifyContent={"space-between"}
              marginTop="20px"
            >
              <Typography
                color={"#000000"}
                fontSize={"14px"}
                fontWeight={"600"}
              >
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
            width={"35%"}
            height={"auto"}
            m={1}
            sx={{
              "@media (max-width: 600px)": {
                width: "100%",
              },
            }}
          >
            <Stack direction={"column"} spacing={1}>
              <Box
                bgcolor={"#FFFFFF"}
                boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                padding={2}
                borderRadius={"6px"}
                border={"0.1px solid #C8C8C8"}
                mr={"3px"}
                sx={{
                  "@media (max-width: 600px)": {
                    width: "90%",
                  },
                }}
              >
                <Typography fontWeight={"600"} mb={"20px"} fontSize={"20px"}>
                  Call Output
                </Typography>
                <PieChart
                  series={[
                    {
                      data:
                        salesActivity &&
                        salesActivity.map((data) => ({
                          value: data.count,
                          color: data.color,
                          label: data.activityName,
                        })),
                      cx: "50%",
                      cy: "50%",
                      innerRadius: 50,
                      outerRadius: 85,
                    },
                  ]}
                  height={220}
                  slotProps={{
                    legend: { hidden: true },
                  }}
                />
                <Box
                  sx={{
                    overflowY: "auto",
                    // height: '8vh',
                    "&::-webkit-scrollbar": {
                      width: "8px",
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
                  {Array.isArray(salesActivity) &&
                    salesActivity.map((activity, index) => (
                      <Box key={index}>
                        <Stack direction="row" alignItems="center" m={2}>
                          <Box
                            width="20px"
                            height="20px"
                            bgcolor={activity?.color}
                            mr="12px"
                            borderRadius="3px"
                          />
                          <Typography
                            fontSize="14px"
                            fontWeight="500"
                            color="#6b6b6b"
                            mr="12px"
                          >
                            {activity?.activityName}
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
                borderRadius={"6px"}
                border={"0.1px solid #C8C8C8"}
                mr={"3px"}
                sx={{
                  "@media (max-width: 600px)": {
                    width: "90%",
                  },
                }}
              >
                <Typography fontWeight={"600"} mb={"20px"} fontSize={"20px"}>
                  Call Output
                </Typography>
                <PieChart
                  series={[
                    {
                      data:
                        salesActivity &&
                        salesActivity.map((data) => ({
                          value: data.count,
                          color: data.color,
                          label: data.activityName,
                        })),
                      cx: "50%",
                      cy: "50%",
                      innerRadius: 50,
                      outerRadius: 85,
                    },
                  ]}
                  height={220}
                  slotProps={{
                    legend: { hidden: true },
                  }}
                />
                <Box
                  sx={{
                    overflowY: "auto",
                    // height: '25vh',
                    "&::-webkit-scrollbar": {
                      width: "8px",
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
                  {Array.isArray(salesActivity) &&
                    salesActivity.map((activity, index) => (
                      <Box key={index}>
                        <Stack direction="row" alignItems="center" m={2}>
                          <Box
                            width="20px"
                            height="20px"
                            bgcolor={activity?.color}
                            mr="12px"
                            borderRadius="3px"
                          />
                          <Typography
                            fontSize="14px"
                            fontWeight="500"
                            color="#6b6b6b"
                            mr="12px"
                          >
                            {activity?.activityName}
                          </Typography>
                        </Stack>
                      </Box>
                    ))}
                </Box>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </DashboardLayout>
    </>
  );
}
