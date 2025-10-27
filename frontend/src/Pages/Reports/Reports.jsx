import React, { useState } from "react";
import DashboardLayout from "../../component/DashboardLayout";
import { Box, Stack, Typography } from "@mui/material";
import { theme } from "../../common_component/Theme";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";
import Diversity3Icon from "@mui/icons-material/Diversity3";
import WorkHistoryIcon from "@mui/icons-material/WorkHistory";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CampaignIcon from "@mui/icons-material/Campaign";
import BarChartIcon from "@mui/icons-material/BarChart";
import { Link } from "react-router-dom";
import API from "../../call_api/BaseURL";
import AccordionGroup from "@mui/joy/AccordionGroup";
import Accordion, { accordionClasses } from "@mui/joy/Accordion";
import AccordionDetails from "@mui/joy/AccordionDetails";
import AccordionSummary from "@mui/joy/AccordionSummary";
import { StyledEngineProvider, CssVarsProvider } from "@mui/joy/styles";
import AssessmentIcon from "@mui/icons-material/Assessment";
import BadgeIcon from "@mui/icons-material/Badge";
import Person4Icon from "@mui/icons-material/Person4";
import BeenhereIcon from "@mui/icons-material/Beenhere";

export default function Reports() {
  const [expanded, setExpanded] = useState("panel1"); // Initial state for the first panel

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false); // Toggle the state of the clicked panel
  };
  return (
    <DashboardLayout>
      <Box
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        borderRadius={2}
        bgcolor={"#fff"}
        padding={"15px"}
      >
        <Box>
          <Typography fontWeight={"600"} fontSize={"20px"} color={"#000"}>
            Report Dashboard
          </Typography>
          <Typography color={"#858585"} fontWeight={"600"} fontSize={"14px"}>
            Select the reports
          </Typography>
        </Box>
      </Box>
      <StyledEngineProvider injectFirst>
        <CssVarsProvider>
          <Box>
            <AccordionGroup
              size="lg"
              sx={(theme) => ({
                maxWidth: "100%",
                [`& .${accordionClasses.root}`]: {
                  marginTop: "0.5rem",
                  transition: "0.2s ease",
                  background: "white",
                  boxShadow:
                    "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
                  '& button:not([aria-expanded="true"])': {
                    transition: "0.2s ease",
                    paddingBottom: "0.625rem",
                  },
                  "& button:hover": {
                    background: "transparent",
                  },
                },
                [`& .${accordionClasses.root}.${accordionClasses.expanded}`]: {
                  bgcolor: "#F3F4FF",
                  borderRadius: "md",
                  borderBottom: "1px solid",
                  borderColor: "#6E76E5",
                },
                '& [aria-expanded="true"]': {
                  boxShadow: `inset 0 -1px 0 ${theme.vars.palette.divider}`,
                },
              })}
            >
              <Accordion
                expanded={expanded === "panel1"}
                onChange={handleChange("panel1")}
                sx={{
                  borderTop:
                    expanded === "panel1"
                      ? "10px solid #6E76E5"
                      : "5px solid #6E76E5",
                  borderRadius: "10px",
                }}
              >
                <AccordionSummary sx={{ fontWeight: "600" }}>
                  ➡️ Quick Report
                </AccordionSummary>
                <AccordionDetails>
                  <Box sx={{ cursor: "pointer" }}>
                    <Stack
                      direction={"row"}
                      justifyContent={"center"}
                      sx={{ flexWrap: "wrap", ml: "10px", mb: "15px" }}
                      gap={4}
                    >
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/employee-wise-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "22px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Employee Wise Booking
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <BadgeIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            Total Employee
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Booking Done
                          </Typography>
                        </Stack>
                      </Box>
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/booking-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Booking Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <BeenhereIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          spacing={2}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Total Booking{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Booking Done
                          </Typography>
                        </Stack>
                      </Box>
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/broker-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Broker Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <Person4Icon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          spacing={2}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Total Broker{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Booking Done
                          </Typography>
                        </Stack>
                      </Box>
                      {/* <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/call-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "22px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Call Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <ContactPhoneIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            Dailout{" "}
                            <span style={{ color: "#858585" }}>- 1 Lakhs</span>
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Call time{" "}
                            <span style={{ color: "#858585" }}>- 140 Hrs</span>
                          </Typography>
                        </Stack>
                      </Box>
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/follow-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Follow-Up Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <CalendarMonthIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          spacing={2}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Total Follow-Up{" "}
                            <span style={{ color: "#858585" }}>- 12 Lakhs</span>
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Pending Follow-Up{" "}
                            <span style={{ color: "#858585" }}>- 2 Lakhs</span>
                          </Typography>
                        </Stack>
                      </Box>
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                          <Typography
                            sx={{
                              fontSize: "22px",
                              fontWeight: "600",
                              color: "#000",
                            }}
                          >
                            F2F Meeting Report
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            mb: "15px",
                          }}
                        >
                          <Box
                            sx={{
                              borderRadius: "50%",
                              bgcolor: "#F3F4FF",
                              p: 2,
                            }}
                          >
                            <ContactPhoneIcon
                              sx={{ fontSize: "60px", color: theme.background }}
                            />
                          </Box>
                        </Box>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            Dailout{" "}
                            <span style={{ color: "#858585" }}>- 1 Lakhs</span>
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Call time{" "}
                            <span style={{ color: "#858585" }}>- 140 Hrs</span>
                          </Typography>
                        </Stack>
                      </Box>

                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/bussiness-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Business Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <WorkHistoryIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            Dailout{" "}
                            <span style={{ color: "#858585" }}>- 1 Lakhs</span>
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Call time{" "}
                            <span style={{ color: "#858585" }}>- 140 Hrs</span>
                          </Typography>
                        </Stack>
                      </Box>
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/team-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Team Report
                            </Typography>
                          </Box>
                        </Link>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            mb: "15px",
                          }}
                        >
                          <Box
                            sx={{
                              borderRadius: "50%",
                              bgcolor: "#F3F4FF",
                              p: 2,
                            }}
                          >
                            <BarChartIcon
                              sx={{ fontSize: "60px", color: theme.background }}
                            />
                          </Box>
                        </Box>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            Dailout{" "}
                            <span style={{ color: "#858585" }}>- 1 Lakhs</span>
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Call time{" "}
                            <span style={{ color: "#858585" }}>- 140 Hrs</span>
                          </Typography>
                        </Stack>
                      </Box>

                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/campaign"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Campaign Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <CampaignIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            Dailout{" "}
                            <span style={{ color: "#858585" }}>- 1 Lakhs</span>
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Call time{" "}
                            <span style={{ color: "#858585" }}>- 140 Hrs</span>
                          </Typography>
                        </Stack>
                      </Box> */}
                    </Stack>
                  </Box>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel2"}
                onChange={handleChange("panel2")}
                sx={{
                  borderTop:
                    expanded === "panel1"
                      ? "10px solid #6E76E5"
                      : "5px solid #6E76E5",
                  borderRadius: "10px",
                }}
              >
                <AccordionSummary>➡️ Status Report</AccordionSummary>
                <AccordionDetails>
                  <Box sx={{ cursor: "pointer" }}>
                    <Stack
                      direction={"row"}
                      justifyContent={"center"}
                      sx={{ flexWrap: "wrap", ml: "10px", mb: "15px" }}
                      gap={4}
                    >
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/employee-lead-status-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "22px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Employee Lead Status Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <ContactPhoneIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            Employee{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Lead Status{" "}
                          </Typography>
                        </Stack>
                      </Box>

                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/property-status-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Property Lead Status Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <CalendarMonthIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          spacing={2}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Property{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Lead Status{" "}
                          </Typography>
                        </Stack>
                      </Box>

                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={
                            API.routerLink + "/reports/employeeWiseCallReport"
                          }
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Agent Call Report
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <AssessmentIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          spacing={2}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Agent{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Call Status{" "}
                          </Typography>
                        </Stack>
                      </Box>
                    </Stack>
                  </Box>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded === "panel3"}
                onChange={handleChange("panel3")}
                sx={{
                  borderTop:
                    expanded === "panel1"
                      ? "10px solid #6E76E5"
                      : "5px solid #6E76E5",
                  borderRadius: "10px",
                }}
              >
                <AccordionSummary>➡️ Collection Report</AccordionSummary>
                <AccordionDetails>
                  <Box sx={{ cursor: "pointer" }}>
                    <Stack
                      direction={"row"}
                      justifyContent={"center"}
                      sx={{ flexWrap: "wrap", ml: "10px", mb: "15px" }}
                      gap={4}
                    >
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/project-level-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "22px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Project Level
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <ContactPhoneIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            project{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Property{" "}
                          </Typography>
                        </Stack>
                      </Box>
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Link
                          to={API.routerLink + "/follow-report"}
                          style={{ textDecoration: "none" }}
                        >
                          <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                            <Typography
                              sx={{
                                fontSize: "20px",
                                fontWeight: "600",
                                color: "#000",
                              }}
                            >
                              Building Level
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              mb: "15px",
                            }}
                          >
                            <Box
                              sx={{
                                borderRadius: "50%",
                                bgcolor: "#F3F4FF",
                                p: 2,
                              }}
                            >
                              <CalendarMonthIcon
                                sx={{
                                  fontSize: "60px",
                                  color: theme.background,
                                }}
                              />
                            </Box>
                          </Box>
                        </Link>

                        <Stack
                          direction={"row"}
                          spacing={2}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Property{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Building{" "}
                          </Typography>
                        </Stack>
                      </Box>
                      <Box
                        sx={{
                          bgcolor: "#fff",
                          width: "360px",
                          borderTop: "10px solid #6E76E5",
                          mr: "20px",
                          mt: "15px",
                        }}
                        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                      >
                        <Box sx={{ bgcolor: "#F3F4FF", p: 1, mb: "20px" }}>
                          <Typography
                            sx={{
                              fontSize: "22px",
                              fontWeight: "600",
                              color: "#000",
                            }}
                          >
                            Total Collection
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            mb: "15px",
                          }}
                        >
                          <Box
                            sx={{
                              borderRadius: "50%",
                              bgcolor: "#F3F4FF",
                              p: 2,
                            }}
                          >
                            <ContactPhoneIcon
                              sx={{ fontSize: "60px", color: theme.background }}
                            />
                          </Box>
                        </Box>

                        <Stack
                          direction={"row"}
                          justifyContent={"space-between"}
                          p={1}
                        >
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#37CD2A",
                            }}
                          >
                            Property Sold{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#FFD41D",
                            }}
                          >
                            Collected Amount{" "}
                          </Typography>
                        </Stack>
                      </Box>
                    </Stack>
                  </Box>
                </AccordionDetails>
              </Accordion>
            </AccordionGroup>
          </Box>
        </CssVarsProvider>
      </StyledEngineProvider>
    </DashboardLayout>
  );
}
