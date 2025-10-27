import React, { useEffect, useRef, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  Input,
  Tooltip,
  Typography,
  Stack,
  Drawer,
  Paper,
  List,
  ListItemText,
  ListItem,
  ButtonBase,
  Divider,
  CircularProgress,
  //   CircularProgress,
} from "@mui/material";
import { theme } from "../common_component/Theme";
import ModalErr from "../common_component/ModalErr";
// import profileimg from "../${API.assetPath}assets/images/Ellipse 48.png";
import MenuIcon from "@mui/icons-material/Menu";
import SidebarLinks from "./SidebarLinks";
import API from "../call_api/BaseURL";
import { useLocation, useNavigate } from "react-router-dom";
import { user, userInfo } from "../common_component/CurrentUserDetails";
import { useWidthContext } from "../context/widthContext";
import { useAlertContext } from "../Pages/SalesPost/context/AlertContext";
import Notifications from "../Pages/NotificationPopups/Notification";
import { SnackbarProvider } from "notistack";

export default function NavbarLinks() {
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  // Handle navigation when `selectedLeadId` changes
  console.log("User ", user);
  useEffect(() => {
    if (selectedLeadId) {
      navigate(`/temp`, { replace: true }); // Navigate to a temporary route
      setTimeout(() => {
        navigate(API.routerLink + "/leadDetailView/" + selectedLeadId);
      }, 100); // Small delay to ensure proper re-render
    }
  }, [selectedLeadId, navigate]);

  const { alerts, setAlerts } = useAlertContext();
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [ismodalOpen, setIsmodalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [typeMailOrNotifi, setTypeMailOrNotifi] = useState("");
  const [loading, setLoading] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const paperRef = useRef(null);
  const { screenWidth } = useWidthContext();

  // fetching search
  useEffect(() => {
    const handleInputChange = async () => {
      const params = {
        search_term: query,
      };

      try {
        const response = await fetch(API.globalSearch, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(params),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("This is search result-", data.data.results);
        setSearchResult(
          data.data.results.length > 0 ? data.data.results : ["No Data"]
        );
      } catch (error) {
        console.error(error);
        setSearchResult([]); // Set an empty array if there's an error
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      setLoading(true);
      const timerId = setTimeout(handleInputChange, 1000);
      return () => {
        clearTimeout(timerId);
      };
    } else {
      setSearchResult([]);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (paperRef.current && !paperRef.current.contains(event.target)) {
        setSearchResult([]);
        setQuery("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleShowModal = (type) => {
    setIsmodalOpen(true);
    setTypeMailOrNotifi(type);
  };

  const handleCloseModal = () => {
    setIsmodalOpen(false);
    // setAlerts([]);
    // localStorage.removeItem("alerts"); // Remove alerts from local storage
  };

  const handleDrawerOpen = () => {
    setIsDrawerOpen(true);
  };
  const handleDrawerClosed = () => {
    setIsDrawerOpen(false);
  };

  const handleClick = (item) => {
    setSpinner(true); // Show the spinner
    console.log("item from table", item.table_name);
    console.log("this is id", item.id);
    if (item.table_name === "leads") {
      setTimeout(() => {
        // Assuming the `item.id` holds the lead ID you want to show
        setSelectedLeadId(item.id);
        // navigate(API.routerLink + "/leadDetailView/" + item.id);
        setSpinner(false); // Hide the spinner after navigating
      }, 1000);
    }

    if (item.table_name === "property") {
      setTimeout(() => {
        navigate("/uponly_realestate/preSales", {
          state: { item },
        });
        setSpinner(false); // Hide the spinner after navigating
      }, 1000);
    }
    if (item.table_name === "customer") {
      setTimeout(() => {
        navigate("/uponly_realestate/postSales", {
          state: { item },
        });
        setSpinner(false); // Hide the spinner after navigating
      }, 1000);
    }
  };
  console.log("search result from navbar", userInfo);
  return (
    <>
      <Box
        sx={{
          ml: 0.7,
          "@media (max-width: 600px)": {
            mr: 0,
            ml: 0,
          },
        }}
      >
        <AppBar
          position="-webkit-sticky"
          sx={{
            backgroundColor: theme.background,
            borderTopLeftRadius: "8px",
            borderBottomLeftRadius: "8px",
            "@media (max-width: 600px)": {
              borderTopRightRadius: "0px",
              borderBottomRightRadius: "0px",
              borderTopLeftRadius: "0px",
              borderBottomLeftRadius: "0px",
            },
          }}
        >
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            {screenWidth > 480 && (
              <Stack
                direction={"column"}
                sx={{ width: "100%", maxWidth: "400px", position: "relative" }}
              >
                <Stack direction={"row"} sx={{ display: { md: "flex" } }}>
                  <Input
                    placeholder="Search..."
                    sx={{
                      color: "black",
                      fontWeight: 600,
                      bgcolor: "#fff",
                      borderTopLeftRadius: "20px",
                      borderBottomLeftRadius: "20px",
                      p: 0.5,
                      mr: "1px",
                      pl: "20px",
                      width: "80%",
                    }}
                    disableUnderline
                    onChange={(e) => {
                      setQuery(e.target.value);
                    }}
                  />
                  <Box
                    sx={{
                      borderTopRightRadius: "20px",
                      borderBottomRightRadius: "20px",
                      bgcolor: "#fff",
                      pt: "8px",
                      pl: 0.4,
                      width: "10%",
                      color: theme.background,
                    }}
                  >
                    <SearchIcon />
                  </Box>
                </Stack>

                {query && (
                  <Paper
                    ref={paperRef}
                    elevation={10}
                    sx={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      right: 0,
                      maxHeight: "200px",
                      fontSize: "14px",
                      overflowY: "auto",
                      "&::-webkit-scrollbar": {
                        width: "8px",
                        // display: "none",
                      },
                      "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "#888",
                        borderRadius: "8px",
                      },
                      "&::-webkit-scrollbar-track": {
                        backgroundColor: "#f1f1f1",
                      },
                      mt: 1,
                      borderRadius: "10px",
                      boxShadow: "lg",
                      width: "90%",
                      zIndex: 1,
                    }}
                  >
                    <List>
                      {loading ? (
                        <ListItem>
                          <ListItemText
                            primary="Loading..."
                            sx={{ fontSize: "14px", textAlign: "center" }}
                          />
                        </ListItem>
                      ) : searchResult &&
                        searchResult.length === 1 &&
                        searchResult[0] === "No Data" ? (
                        <ListItem>
                          <ListItemText
                            primary="No Data"
                            sx={{ fontSize: "14px", textAlign: "center" }}
                          />
                        </ListItem>
                      ) : (
                        searchResult &&
                        searchResult.map((item, index) => (
                          <React.Fragment key={index}>
                            <ButtonBase
                              onClick={() => handleClick(item)}
                              sx={{
                                width: "100%",
                                textAlign: "left",
                                padding: "2px 5px",
                                "&:hover": {
                                  backgroundColor: "#f5f5f5",
                                },
                              }}
                            >
                              <ListItem sx={{ pl: 2 }}>
                                <ListItemText
                                  primary={`${item.name} (${item.table_name})`}
                                  secondary={`Additional Info: ${
                                    item.email ||
                                    item.contact ||
                                    item.address ||
                                    "N/A"
                                  }`}
                                  sx={{
                                    fontSize: "16px",
                                    color: "#000",
                                    fontWeight: "600",
                                  }}
                                />
                              </ListItem>
                            </ButtonBase>
                            {index < searchResult.length - 1 && <Divider />}
                          </React.Fragment>
                        ))
                      )}
                    </List>
                  </Paper>
                )}
              </Stack>
            )}

            {spinner && ( // Conditionally render the spinner
              <Box
                sx={{
                  position: "fixed",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 2,
                }}
              >
                <CircularProgress />
              </Box>
            )}
            <Box display={"flex"} justifyContent={"end"}>
              <IconButton>
                <MenuIcon
                  sx={{
                    color: "#fff",
                    fontSize: "30px",
                    display: { xs: "flex", md: "none" },
                  }}
                  onClick={handleDrawerOpen}
                />
              </IconButton>

              <Drawer
                anchor="left"
                open={isDrawerOpen}
                onClose={handleDrawerClosed}
              >
                <SidebarLinks />
              </Drawer>
            </Box>

            <Stack direction={"row"} spacing={1}>
              <Box sx={{ display: { xs: "none", md: "flex" } }}>
                <IconButton
                  size="large"
                  aria-label="show 0 new mails"
                  sx={{ color: theme.color }}
                >
                  <Badge
                    badgeContent={0}
                    color="error"
                    onClick={() => handleShowModal("Mail")}
                  >
                    <MailOutlineIcon />
                  </Badge>

                  <ModalErr
                    isopen={ismodalOpen}
                    closeModal={handleCloseModal}
                    type={typeMailOrNotifi}
                  />
                </IconButton>
                <SnackbarProvider
                  maxSnack={3} // Maximum number of snackbars to display at once
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  autoHideDuration={5000} // Duration before auto-hiding (in milliseconds)
                >
                  {userInfo && <Notifications />}
                </SnackbarProvider>
                <IconButton
                  size="large"
                  aria-label="show 0 new notifications"
                  sx={{ color: theme.color }}
                  // onClick={() => handleShowModal("Notification")}
                >
                  <Badge
                    badgeContent={alerts.length}
                    color="error"
                    onClick={() => handleShowModal("Notification")}
                  >
                    <NotificationsNoneIcon />
                  </Badge>

                  <ModalErr
                    isopen={ismodalOpen}
                    closeModal={handleCloseModal}
                    type={typeMailOrNotifi}
                  />
                </IconButton>
              </Box>
              <Stack direction={"row"}>
                <Tooltip title="Profile">
                  <IconButton>
                    <img
                      style={{
                        height: "45px",
                        width: "45px",
                        borderRadius: "50%",
                      }}
                      margin="0px"
                      p={0}
                      src={API.profileImgPath + user.profileimg}
                    />
                  </IconButton>
                </Tooltip>
                <Stack sx={{ whiteSpace: "nowrap", mt: "10px" }}>
                  <Typography fontSize={"13px"} fontWeight={"600"}>
                    {user.ename}
                  </Typography>
                  <Typography fontSize={"12px"} fontWeight={"500"}>
                    {user.ename === "Amaan Sayyed" ? "Manager" : user.post}
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
}
