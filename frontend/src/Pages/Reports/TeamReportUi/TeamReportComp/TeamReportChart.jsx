import React, { useState } from "react";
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
import { theme } from "../../../../common_component/Theme";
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
export default function TeamReportChart({ salesActivity }) {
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

  const teamsummary = [
    {
      headerTitle: "Team size",
      numberData: "10",
      color: "#6E76E5",
    },
    {
      headerTitle: "Active User",
      numberData: "6",
      color: "rgba(255, 212, 29, 1)",
    },
    {
      headerTitle: "Upload Data",
      numberData: "2",
      color: "#6E76E5",
    },
    {
      headerTitle: "Dial Out",
      numberData: "10",
      color: "#6E76E5",
    },
    {
      headerTitle: "Connected Call ",
      numberData: "6",
      color: "rgba(255, 212, 29, 1)",
    },
    {
      headerTitle: "Time",
      numberData: "2",
      color: "#6E76E5",
    },
    {
      headerTitle: "Fresh Meeting ",
      numberData: "20",
      color: "#6E76E5",
    },
    {
      headerTitle: "MFU",
      numberData: "7",
      color: "rgba(255, 212, 29, 1)",
    },
    {
      headerTitle: "NMFU",
      numberData: "6",
      color: "#6E76E5",
    },
    {
      headerTitle: "CBWP",
      numberData: "7",
      color: "#6E76E5",
    },
    {
      headerTitle: "DM Leads",
      numberData: "8",
      color: "rgba(255, 212, 29, 1)",
    },
    {
      headerTitle: "CBWOP",
      numberData: "3",
      color: "#6E76E5",
    },
  ];

  const handleNavigateToManagersTeam = () => {
    navigate(API.routerLink + "/team-report-emp-list");
  };
  return (
    <>
      <Stack direction={["column", "row"]} justifyContent={"space-between"}>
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
          <Typography fontWeight={"600"} fontSize={"20px"}>
            Data Report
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
            {teamsummary.map((summary, index) => (
              <Box
                key={index}
                bgcolor="#FFFFFF"
                boxShadow="rgba(0, 0, 0, 0.15) 0px 2px 8px;"
                padding={2}
                borderRadius="6px"
                borderLeft={`10px solid ${summary.color}`}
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
                    {summary.headerTitle}
                  </Typography>
                </Box>
                <Divider />
                <Typography
                  fontSize="25px"
                  fontWeight="700"
                  my="10px"
                  textAlign="center"
                >
                  {summary.numberData}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          width={"35%"}
          height={"auto"}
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

      {/*  employee list */}
      <Box
        bgcolor={"#FFFFFF"}
        // boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        mr={"3px"}
        padding={2}
        borderRadius={"6px"}
        border={"0.1px solid #C8C8C8"}
        mb={"3px"}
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
    </>
  );
}
