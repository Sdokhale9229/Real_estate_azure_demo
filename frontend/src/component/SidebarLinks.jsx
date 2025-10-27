import React, { useState } from "react";
import {
  Box,
  List,
  ListItem,
  Typography,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import API from "../call_api/BaseURL";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CampaignIcon from "@mui/icons-material/Campaign";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsIcon from "@mui/icons-material/Settings";
import GridViewIcon from "@mui/icons-material/GridView";
import BarChartIcon from "@mui/icons-material/BarChart";
import HandshakeIcon from "@mui/icons-material/Handshake";
import LocalActivityIcon from "@mui/icons-material/LocalActivity";
import PlaylistAddCheckIcon from "@mui/icons-material/PlaylistAddCheck";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import Groups3Icon from "@mui/icons-material/Groups3";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { theme } from "../common_component/Theme";
import MainLink from "./MainLink";
import Cookies from "js-cookie";
import { isManager, user } from "../common_component/CurrentUserDetails";
import { useEmpCodeContext } from "../Pages/context/EmpCode";

export default function SidebarLinks() {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(location.pathname);
  const [openDialog, setOpenDialog] = useState(false);
  const navigate = useNavigate();

  const { empCode, setEmpCode } = useEmpCodeContext();
  // console.log('side bar links',empCode);

  // const userInfo = Cookies.get("userInfo");
  // const user = userInfo ? JSON.parse(userInfo) : null;

  // const isManager = user?.post?.toLowerCase().includes("manager") || false;

  const handleLogoutClick = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false); // Close the dialog
  };

  const handleLogout = () => {
    Cookies.remove("user_data");
    setOpenDialog(false); // Close the dialog

    setTimeout(() => {
      window.location.href = API.routerLink;
    }, 1500);
  };

  const handleLinkClick = (link) => {
    setActiveLink(link);
  };

  const isLinkActive = (link) => {
    return activeLink === link;
  };

  return (
    <>
      <Box
        sx={{
          width: "250px",
          height: "100vh",
          bgcolor: theme.background,
          overflow: "hidden",
          borderTopRightRadius: "8px",
          borderBottomRightRadius: "8px",
          "@media (max-width: 600px)": {
            borderTopRightRadius: "0",
            borderBottomRightRadius: "0",
          },
        }}
      >
        <List component={"nav"}>
          <img
            src={`${API.assetPath}assets/images/Uponly-Technologies-logo-white.png`}
            alt="logo"
            style={{ padding: 12, width: "75%", marginBottom: "10px" }}
          />

          <Box
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"space-evenly"}
          >
            <Box
              sx={{
                overflowY: "auto",
                height: "64vh",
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
              {/* OVERVIEW */}

              <Accordion
                sx={{
                  bgcolor: theme.background,
                  cursor: "pointer",
                  color: theme.color,
                  boxShadow: "none",
                  border: "none",
                  mt: -0.1,
                  mb: -0.1,
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <KeyboardArrowDownIcon
                      sx={{ cursor: "pointer", color: theme.color }}
                    />
                  }
                >
                  <Groups3Icon
                    sx={{ paddingRight: 5 }}
                    style={{ color: theme.color, fontSize: "18px" }}
                  />

                  <Typography
                    fontSize={"14px"}
                    sx={{ cursor: "pointer", color: theme.color }}
                  >
                    Overview
                  </Typography>
                </AccordionSummary>

                <AccordionDetails sx={{ borderRadius: "8px" }}>
                  <Link
                    to={API.routerLink + "/dashboard"}
                    style={{ textDecoration: "none" }}
                  >
                    <ListItem
                      sx={{
                        bgcolor: isLinkActive(API.routerLink + "/dashboard")
                          ? "#fff"
                          : "transparent",
                        width: "auto",
                        borderRadius: "20px",
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/dashboard")
                      }
                    >
                      <Typography
                        fontSize={"13px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/dashboard")
                            ? "#000"
                            : theme.color,
                        }}
                      >
                        Analytics
                      </Typography>
                    </ListItem>
                  </Link>

                  <Link
                    to={API.routerLink + "/agentOverview"}
                    style={{ textDecoration: "none" }}
                  >
                    <ListItem
                      sx={{
                        bgcolor: isLinkActive(API.routerLink + "/agentOverview")
                          ? "#fff"
                          : "transparent",
                        width: "auto",
                        borderRadius: "20px",
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/agentOverview")
                      }
                    >
                      <Typography
                        fontSize={"13px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/agentOverview")
                            ? "#000"
                            : theme.color,
                          whiteSpace: "nowrap",
                        }}
                      >
                        Agents
                      </Typography>
                    </ListItem>
                  </Link>

                  <Link
                    to={API.routerLink + "/customer"}
                    style={{ textDecoration: "none" }}
                  >
                    <ListItem
                      sx={{
                        bgcolor: isLinkActive(API.routerLink + "/customer")
                          ? "#fff"
                          : "transparent",
                        width: "auto",
                        borderRadius: "20px",
                        color: isLinkActive(API.routerLink + "/customer")
                          ? "#000" // Active link should have black color
                          : theme.color,
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/customer")
                      }
                    >
                      <Typography
                        fontSize={"13px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/customer")
                            ? "black" // Set text color to black when the link is active
                            : theme.color,
                        }}
                      >
                        Customer
                      </Typography>
                    </ListItem>
                  </Link>
                </AccordionDetails>
              </Accordion>

              {/* SALES PROCESS */}

              <Accordion
                sx={{
                  bgcolor: theme.background,
                  cursor: "pointer",
                  color: theme.color,
                  boxShadow: "none",
                  border: "none",
                  mt: -0.1,
                  mb: -0.1,
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <KeyboardArrowDownIcon
                      sx={{ cursor: "pointer", color: theme.color }}
                    />
                  }
                >
                  <Groups3Icon
                    sx={{ paddingRight: 5 }}
                    style={{ color: theme.color, fontSize: "18px" }}
                  />

                  <Typography
                    fontSize={"14px"}
                    sx={{ cursor: "pointer", color: theme.color }}
                  >
                    Sales Process
                  </Typography>
                </AccordionSummary>

                <AccordionDetails sx={{ borderRadius: "8px" }}>
                  <Link
                    to={API.routerLink + "/preSales"}
                    style={{ textDecoration: "none" }}
                  >
                    <ListItem
                      sx={{
                        bgcolor: isLinkActive(API.routerLink + "/preSales")
                          ? "#fff"
                          : "transparent",
                        width: "auto",
                        borderRadius: "20px",
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/preSales")
                      }
                    >
                      <Typography
                        fontSize={"14px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/preSales")
                            ? "#000"
                            : theme.color,
                        }}
                      >
                        Pre Sales
                      </Typography>
                    </ListItem>
                  </Link>

                  <Accordion
                    sx={{
                      bgcolor: "#6E76E5",
                      cursor: "pointer",
                      color: theme.color,
                      boxShadow: "none",
                    }}
                  >
                    <AccordionSummary
                      expandIcon={
                        <KeyboardArrowDownIcon
                          sx={{
                            cursor: "pointer",
                            color: isLinkActive(API.routerLink + "/inventory")
                              ? theme.color
                              : "white",
                          }}
                        />
                      }
                      sx={{
                        width: "auto",
                        borderRadius: "20px",
                        color: isLinkActive(API.routerLink + "/inventory")
                          ? "#000" // Active link should have black color
                          : theme.color,
                        height: "20px",
                        // border: "2px solid black",
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/inventory")
                      }
                    >
                      <Typography
                        fontSize={"14px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/inventory")
                            ? theme.color // Set text color to black when the link is active
                            : theme.color,
                        }}
                      >
                        Inventory
                      </Typography>
                    </AccordionSummary>

                    <AccordionDetails
                      sx={{
                        borderRadius: "50px",
                        p: 0,
                        bgcolor:
                          location.pathname ===
                          "/real_estate/inventory/propertyGrid"
                            ? "#fff"
                            : "transparent",
                        color:
                          location.pathname ===
                          "/real_estate/inventory/propertyGrid"
                            ? "black"
                            : theme.color,
                      }}
                      defaultExpanded
                    >
                      <Link
                        to={API.routerLink + "/inventory/propertyGrid"}
                        style={{ textDecoration: "none" }}
                      >
                        <ListItem
                          onClick={() =>
                            handleLinkClick(
                              API.routerLink + "/inventory/propertyGrid"
                            )
                          }
                        >
                          <Typography
                            fontSize={"14px"}
                            fontWeight={"500"}
                            color="black"
                          >
                            Project List
                          </Typography>
                        </ListItem>
                      </Link>
                    </AccordionDetails>

                    <AccordionDetails
                      sx={{
                        p: 0,
                        borderRadius: "50px",
                      }}
                    >
                      <Link
                        to={API.routerLink + "/inventory/addProject"}
                        style={{ textDecoration: "none" }}
                      >
                        <ListItem
                          sx={{
                            bgcolor: isLinkActive(
                              API.routerLink + "/inventory/addProject"
                            )
                              ? "#fff"
                              : "transparent",
                            width: "auto",
                            borderRadius: "20px",
                            // border: "2px solid blue",
                          }}
                          onClick={() =>
                            handleLinkClick(
                              API.routerLink + "/inventory/addProject"
                            )
                          }
                        >
                          <Typography
                            fontSize={"13px"}
                            fontWeight={"500"}
                            sx={{
                              cursor: "pointer",
                              color: isLinkActive(
                                API.routerLink + "/inventory/addProject"
                              )
                                ? "#000"
                                : theme.color,
                              whiteSpace: "nowrap",
                            }}
                          >
                            Add Project
                          </Typography>
                        </ListItem>
                      </Link>
                    </AccordionDetails>
                  </Accordion>

                  <br></br>

                  <Link
                    to={API.routerLink + "/postSales"}
                    style={{ textDecoration: "none" }}
                  >
                    <ListItem
                      sx={{
                        bgcolor: isLinkActive(API.routerLink + "/postSales")
                          ? "#fff"
                          : "transparent",
                        width: "auto",
                        borderRadius: "20px",
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/postSales")
                      }
                    >
                      <Typography
                        fontSize={"14px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/postSales")
                            ? "#000"
                            : theme.color,
                        }}
                      >
                        Post Sales
                      </Typography>
                    </ListItem>
                  </Link>
                </AccordionDetails>
              </Accordion>
              {/* HRMS*/}

              <MainLink
                to={""}
                linkClik={() => window.open(`https://www.uponly.in/HRMS/`)}
                isActive={isLinkActive}
                Icon={CampaignIcon}
                Name={"HRMS"}
              />

              {user?.admin_type === "1" ? (
                <MainLink
                  to={API.routerLink + "/partner"}
                  linkClik={() => handleLinkClick(API.routerLink + "/partner")}
                  isActive={isLinkActive}
                  Icon={HandshakeIcon}
                  Name={"Partner"}
                />
              ) : null}

              {user?.admin_type === "1" ? (
                <Accordion
                  sx={{
                    bgcolor: theme.background,
                    cursor: "pointer",
                    color: theme.color,
                    boxShadow: "none",
                    border: "none",
                    mt: -0.1,
                  }}
                  // expanded={expanded === 'actions' || ['/services', '/batchuploadandassign', '/assignleads', '/importleads'].includes(location.pathname)}
                  // onChange={() => handleAccordionChange('actions')}
                >
                  <AccordionSummary
                    expandIcon={
                      <KeyboardArrowDownIcon
                        sx={{
                          cursor: "pointer",
                          color: theme.color,
                        }}
                      />
                    }
                  >
                    <DirectionsRunIcon
                      sx={{ paddingRight: 5 }}
                      style={{ color: theme.color, fontSize: "18px" }}
                    />

                    <Typography
                      fontSize={"14px"}
                      sx={{ cursor: "pointer", color: theme.color }}
                    >
                      Actions
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ borderRadius: "8px" }}>
                    <Link
                      to={API.routerLink + "/leadbulkupload"}
                      style={{ textDecoration: "none" }}
                    >
                      <ListItem
                        sx={{
                          bgcolor: isLinkActive(
                            API.routerLink + "/leadbulkupload"
                          )
                            ? "#fff"
                            : "transparent",
                          width: "auto",
                          borderRadius: "20px",
                        }}
                        onClick={() =>
                          handleLinkClick(API.routerLink + "/leadbulkupload")
                        }
                      >
                        <Typography
                          fontSize={"13px"}
                          fontWeight={"500"}
                          sx={{
                            cursor: "pointer",
                            color: isLinkActive(
                              API.routerLink + "/leadbulkupload"
                            )
                              ? "#000"
                              : theme.color,
                          }}
                        >
                          Lead Bulk Upload
                        </Typography>
                      </ListItem>
                    </Link>

                    <Link
                      to={API.routerLink + "/batchuploadandassign"}
                      style={{ textDecoration: "none" }}
                    >
                      <ListItem
                        sx={{
                          bgcolor: isLinkActive(
                            API.routerLink + "/batchuploadandassign"
                          )
                            ? "#fff"
                            : "transparent",
                          width: "auto",
                          borderRadius: "20px",
                        }}
                        onClick={() =>
                          handleLinkClick(
                            API.routerLink + "/batchuploadandassign"
                          )
                        }
                      >
                        <Typography
                          fontSize={"13px"}
                          fontWeight={"500"}
                          sx={{
                            cursor: "pointer",
                            color: isLinkActive(
                              API.routerLink + "/batchuploadandassign"
                            )
                              ? "#000"
                              : theme.color,
                          }}
                        >
                          Batch Upload & Assign
                        </Typography>
                      </ListItem>
                    </Link>
                  </AccordionDetails>
                </Accordion>
              ) : null}

              <Accordion
                sx={{
                  bgcolor: theme.background,
                  cursor: "pointer",
                  color: theme.color,
                  boxShadow: "none",
                  border: "none",
                  mt: -0.1,
                  mb: -0.1,
                }}

                // expanded={expanded === 'activities' || ['/activitylist', '/productivity'].includes(location.pathname)}
                // onChange={() => handleAccordionChange('activities')}
              >
                <AccordionSummary
                  expandIcon={
                    <KeyboardArrowDownIcon
                      sx={{
                        cursor: "pointer",
                        color: theme.color,
                      }}
                    />
                  }
                >
                  <PlaylistAddCheckIcon
                    sx={{ paddingRight: 5 }}
                    style={{ color: theme.color, fontSize: "18px" }}
                  />

                  {/* user view + Manager + all */}
                  <Typography
                    fontSize={"14px"}
                    sx={{ cursor: "pointer", color: theme.color }}
                  >
                    Activities
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ borderRadius: "8px" }}>
                  <Link
                    to={API.routerLink + "/productivity"}
                    style={{ textDecoration: "none" }}
                  >
                    <ListItem
                      sx={{
                        bgcolor: isLinkActive(API.routerLink + "/productivity")
                          ? "#fff"
                          : "transparent",
                        width: "auto",
                        borderRadius: "20px",
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/productivity")
                      }
                    >
                      <Typography
                        fontSize={"13px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/productivity")
                            ? "#000"
                            : theme.color,
                        }}
                      >
                        Productivity
                      </Typography>
                    </ListItem>
                  </Link>

                  <Link
                    to={API.routerLink + "/activitylist"}
                    style={{ textDecoration: "none" }}
                  >
                    <ListItem
                      sx={{
                        bgcolor: isLinkActive(API.routerLink + "/activitylist")
                          ? "#fff"
                          : "transparent",
                        width: "auto",
                        borderRadius: "20px",
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/activitylist")
                      }
                    >
                      <Typography
                        fontSize={"13px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/activitylist")
                            ? "#000"
                            : theme.color,
                        }}
                      >
                        Activity list
                      </Typography>
                    </ListItem>
                  </Link>
                </AccordionDetails>
              </Accordion>
              {/* <MainLink
                                to={API.routerLink + "/campaign"}
                                linkClik={() => handleLinkClick(API.routerLink + "/campaign")}
                                isActive={isLinkActive}
                                Icon={CampaignIcon}
                                Name={"Campaign"}
                            /> */}

              {/* user view + Manager + all */}
              <MainLink
                to={API.routerLink + "/reports"}
                linkClik={() => handleLinkClick(API.routerLink + "/reports")}
                isActive={isLinkActive}
                Icon={CampaignIcon}
                Name={"Reports"}
              />

              <Accordion
                sx={{
                  bgcolor: theme.background,
                  cursor: "pointer",
                  color: theme.color,
                  boxShadow: "none",
                  border: "none",
                  mt: -0.1,
                  mb: -0.1,
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <KeyboardArrowDownIcon
                      sx={{
                        cursor: "pointer",
                        color: theme.color,
                        boxShadow: "none",
                        border: "none",
                      }}
                    />
                  }
                >
                  <LocalActivityIcon
                    sx={{ paddingRight: 5 }}
                    style={{ color: theme.color, fontSize: "18px" }}
                  />

                  {/* user view + Manager + all  */}
                  <Typography
                    fontSize={"14px"}
                    sx={{ cursor: "pointer", color: theme.color }}
                  >
                    Concerns
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ borderRadius: "8px", width: "80%" }}>
                  <Link
                    to={API.routerLink + "/RaiseTicket"}
                    style={{ textDecoration: "none" }}
                  >
                    <ListItem
                      sx={{
                        bgcolor: isLinkActive(API.routerLink + "/RaiseTicket")
                          ? "#fff"
                          : "transparent",
                        width: "auto",
                        borderRadius: "20px",
                      }}
                      onClick={() =>
                        handleLinkClick(API.routerLink + "/RaiseTicket")
                      }
                    >
                      <Typography
                        fontSize={"13px"}
                        fontWeight={"500"}
                        sx={{
                          cursor: "pointer",
                          color: isLinkActive(API.routerLink + "/RaiseTicket")
                            ? "#000"
                            : theme.color,
                        }}
                      >
                        Raise a Ticket
                      </Typography>
                    </ListItem>
                  </Link>
                </AccordionDetails>
              </Accordion>

              {/* Manager + admin   */}
              {isManager || user?.admin_type === "1" ? (
                <MainLink
                  to={API.routerLink + "/nudges"}
                  linkClick={() => handleLinkClick(API.routerLink + "/nudges")}
                  isActive={isLinkActive}
                  Icon={CampaignIcon}
                  Name={"Nudges"}
                />
              ) : null}
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                overflowY: "auto",
                height: "20vh",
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
              {user?.admin_type === "1" ? (
                <MainLink
                  to={API.routerLink + "/setting"}
                  linkClik={() => window.open(API.routerLink + "/setting")}
                  isActive={isLinkActive}
                  Icon={SettingsIcon}
                  Name={"Configuration (Beta v0.1)"}
                />
              ) : null}
              <MainLink
                linkClik={handleLogoutClick}
                isActive={isLinkActive}
                Icon={LogoutIcon}
                Name={"Log out"}
              />
              <Dialog
                open={openDialog}
                onClose={handleCloseDialog}
                aria-labelledby="logout-dialog-title"
                aria-describedby="logout-dialog-description"
              >
                <DialogTitle
                  sx={{ color: "#6b6b6b", fontWeight: "600", fontSize: "20px" }}
                >
                  {" Logout"}
                </DialogTitle>
                <DialogContent>
                  <Typography
                    sx={{
                      color: "red",
                      fontWeight: "600",
                      fontSize: "16px",
                      textAlign: "center",
                    }}
                  >
                    Are you sure you want to log out?
                  </Typography>
                </DialogContent>
                <DialogActions
                  sx={{ display: "flex", justifyContent: "center" }}
                >
                  <Button
                    onClick={() => {
                      handleCloseDialog();
                    }}
                    sx={{
                      bgcolor: theme.background,
                      color: "#fff",
                      width: "100%",
                    }}
                  >
                    No
                  </Button>
                  <Button
                    onClick={handleLogout}
                    sx={{
                      bgcolor: theme.background,
                      color: "#fff",
                      width: "100%",
                    }}
                  >
                    Yes
                  </Button>
                </DialogActions>
              </Dialog>

              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                mt={"10%"}
                mr={"25px"}
                marginBottom="10px"
              >
                <img
                  src={`${API.assetPath}assets/images/Uponly-Technologies-icon.png`}
                  style={{
                    width: "35px",
                    height: "35px",
                    marginRight: "10px",
                  }}
                />
                <Box>
                  <Typography sx={{ fontSize: "14px", fontWeight: "500" }}>
                    Powered By
                  </Typography>
                  <Typography
                    color={"white"}
                    sx={{ fontSize: "14px", fontWeight: "500" }}
                  >
                    Uponly Technology
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </List>
      </Box>
    </>
  );
}
