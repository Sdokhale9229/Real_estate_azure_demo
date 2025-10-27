// src/components/Notifications.js
import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Tooltip,
  Button,
  useTheme,
  keyframes,
} from "@mui/material";
import {
  Info as InfoIcon,
  Error as ErrorIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Close as CloseIcon,
  NotificationsActive as NotificationsActiveIcon,
} from "@mui/icons-material";
import { useSnackbar } from "notistack";
import API from "../../call_api/BaseURL";
import { userInfo } from "../../common_component/CurrentUserDetails";
import {
  parseDateString,
  isWithinNextMinutes,
  getShownNotifications,
  saveShownNotifications,
  getSeenNotifications,
  saveSeenNotifications,
} from "../../utils/notificationUtils";

// Define keyframes for pulsing badge
const pulse = keyframes`
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.7);
  }
  70% {
      transform: scale(1.2);
      box-shadow: 0 0 0 10px rgba(255, 0, 0, 0);
  }
  100% {
      transform: scale(1);
      box-shadow: 0 0 0 0 rgba(255, 0, 0, 0);
  }
`;

// Define keyframes for shaking animation
const shake = keyframes`
  0% { transform: rotate(0deg); }
  25% { transform: rotate(10deg); }
  50% { transform: rotate(-10deg); }
  75% { transform: rotate(10deg); }
  100% { transform: rotate(0deg); }
`;

// Icon map for different severities
const severityIcons = {
  info: <InfoIcon color="info" />,
  success: <CheckCircleIcon color="success" />,
  warning: <WarningIcon color="warning" />,
  error: <ErrorIcon color="error" />,
};

// Styled Box for Notifications Button
const NotificationsButton = ({ onClick, badgeContent, animateBell }) => {
  const theme = useTheme();

  return (
    <Tooltip title="Notifications" placement="left">
      <Box
        onClick={onClick}
        sx={{
          position: "fixed",
          top: "35%",
          right: 20,
          transform: "translate(50%, -50%) rotate(90deg)",
          transformOrigin: "center center",
          zIndex: 1300,
          border: "2px solid #6e76e5",
          background:
            theme.palette.mode === "dark"
              ? "linear-gradient(135deg, #424242, #616161)" // Dark mode gradient
              : "linear-gradient(135deg, #6e76e5, #6e99e9)", // Light mode gradient
          borderRadius: "12px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.3)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: theme.spacing(1.5, 0),
          minWidth: 180,
          color: "#ffffff", // White text and icon for contrast
          transition: "transform 0.3s ease, background 0.5s ease",
          "&:hover": {
            background:
              theme.palette.mode === "dark"
                ? "linear-gradient(135deg, #616161, #424242)"
                : "linear-gradient(135deg, #1a237e, #3f51b5)",
            transform: "translate(50%, -50%) rotate(90deg) scale(1.05)",
          },
          "&:active": {
            transform: "translate(50%, -50%) rotate(90deg) scale(0.95)",
          },
        }}
        aria-label="Open notifications"
        tabIndex={0}
        onKeyPress={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            onClick();
          }
        }}
      >
        <NotificationsActiveIcon
          sx={{
            fontSize: 24,
            color: "#ffffff",
            animation: animateBell ? `${shake} 0.5s infinite` : "none",
            transition: "transform 0.5s ease",
            marginRight: 1,
          }}
          aria-hidden="true"
        />
        <Typography
          variant="body1"
          sx={{
            whiteSpace: "nowrap",
            fontWeight: "bold",
            fontFamily: "'Roboto Slab', serif",
            letterSpacing: "0.5px",
            color: "#ffffff", // Ensure text is white
            position: "relative",
          }}
        >
          Follow Ups
          <Badge
            badgeContent={badgeContent}
            color="error"
            overlap="circular"
            // anchorOrigin={{
            //   vertical: "top",
            //   horizontal: "right",
            // }}
            sx={{
              mr: 1,
              "& .MuiBadge-badge": {
                animation: badgeContent > 0 ? `${pulse} 2s infinite` : "none",
              },
              position: "absolute",
              right: -40,
              // top: -3,
            }}
          ></Badge>
        </Typography>
      </Box>
    </Tooltip>
  );
};

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [shownNotifications, setShownNotifications] = useState(() =>
    getShownNotifications()
  );
  const [seenNotifications, setSeenNotifications] = useState(() =>
    getSeenNotifications()
  ); // New state for seen notifications
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [eligibleNotifications, setEligibleNotifications] = useState([]);
  const [displayNotifications, setDisplayNotifications] = useState([]);

  const theme = useTheme();
  const { enqueueSnackbar } = useSnackbar(); // Initialize enqueueSnackbar

  // Fetch notifications from API
  const fetchNotifications = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API.getNotification}?emp_id=${JSON.parse(userInfo).emp_id}`
      );

      if (response.data && response.data.status && response.data.data) {
        // Remove duplicate notifications based on 'id'
        const uniqueNotifications = Array.from(
          new Map(
            response.data.data.historyList.map((item) => [item.id, item])
          ).values()
        );

        setNotifications(uniqueNotifications);
        console.log("Fetched unique notifications:", uniqueNotifications);
      } else {
        console.warn("Unexpected API response format:", response);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
      // Optionally, handle error notifications here
    }
  }, []);

  // Determine eligible notifications without marking them as seen
  const determineEligibleNotifications = useCallback(() => {
    console.log("Determining eligible notifications at:", new Date());
    const eligible = notifications.filter(
      (notification) =>
        isWithinNextMinutes(
          parseDateString(notification.next_update_time),
          30
        ) && !seenNotifications.includes(notification.id.toString())
    );

    if (eligible.length) {
      setEligibleNotifications(eligible);
      console.log("Eligible notifications:", eligible);

      // Trigger pop-up for each eligible notification
      eligible.forEach((notification) => {
        enqueueSnackbar(notification.action, {
          variant: notification.severity || "info",
          autoHideDuration: 6000, // Customize duration if needed
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
          // Optionally, add action buttons or other customizations
        });
      });
    } else {
      setEligibleNotifications([]); // No eligible notifications
    }
  }, [notifications, seenNotifications, enqueueSnackbar]);

  // Initial and interval-based fetching of notifications
  useEffect(() => {
    fetchNotifications();
    const fetchInterval = setInterval(fetchNotifications, 60000); // Fetch every 60 seconds
    return () => clearInterval(fetchInterval);
  }, [fetchNotifications]);

  // Determine eligible notifications initially and on updates
  useEffect(() => {
    determineEligibleNotifications();
  }, [notifications, determineEligibleNotifications]);

  // Handle opening the drawer
  const handleDrawerOpen = () => {
    setDrawerOpen(true);

    if (eligibleNotifications.length > 0) {
      // Transfer eligibleNotifications to displayNotifications
      setDisplayNotifications(eligibleNotifications);
      console.log("Displaying notifications in drawer:", eligibleNotifications);
    }
  };

  // Handle closing the drawer
  const handleDrawerClose = () => {
    setDrawerOpen(false);
    // Do not clear displayNotifications to allow users to mark them as seen
    // If desired, you can keep them until marked as seen
  };

  // Function to mark a single notification as seen
  const markAsSeen = (id) => {
    if (!seenNotifications.includes(id.toString())) {
      const updatedSeen = [...seenNotifications, id.toString()];
      setSeenNotifications(updatedSeen);
      saveSeenNotifications(updatedSeen);

      // Remove the notification from displayNotifications
      setDisplayNotifications((prev) => prev.filter((n) => n.id !== id));

      // Optional: Show a success message
      enqueueSnackbar("Notification marked as seen", { variant: "success" });

      console.log(`Marked notification ${id} as seen.`);
    }
  };

  // Function to mark all displayed notifications as seen
  const markAllAsSeen = () => {
    const idsToMark = displayNotifications.map((n) => n.id.toString());
    const newSeenNotifications = idsToMark.filter(
      (id) => !seenNotifications.includes(id)
    );
    if (newSeenNotifications.length > 0) {
      const updatedSeen = [...seenNotifications, ...newSeenNotifications];
      setSeenNotifications(updatedSeen);
      saveSeenNotifications(updatedSeen);

      // Remove all notifications from displayNotifications
      setDisplayNotifications([]);

      // Optional: Show a success message
      enqueueSnackbar("All notifications marked as seen", {
        variant: "success",
      });

      console.log("Marked all displayed notifications as seen.");
    }
  };

  // Compute unseen notifications within the next 30 minutes
  const unseenNotifications = notifications.filter(
    (notification) => !seenNotifications.includes(notification.id.toString())
  );

  // Badge count is the number of eligible (unseen and within 30 minutes) notifications
  const badgeCount = eligibleNotifications.length;

  // Determine if there are notifications in the drawer
  const animateBell = displayNotifications.length > 0;

  // Update displayNotifications when seenNotifications changes and drawer is open
  useEffect(() => {
    if (drawerOpen) {
      setDisplayNotifications((prev) =>
        prev.filter((n) => !seenNotifications.includes(n.id.toString()))
      );
    }
  }, [seenNotifications, drawerOpen]);

  return (
    <>
      {/* Enhanced Notifications Button */}
      {!drawerOpen && (
        <NotificationsButton
          onClick={handleDrawerOpen}
          badgeContent={badgeCount}
          animateBell={animateBell}
        />
      )}

      {/* Notifications Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={handleDrawerClose}>
        <Box
          sx={{
            width: { xs: 300, sm: 350 },
            display: "flex",
            flexDirection: "column",
            height: "100%",
            bgcolor: theme.palette.background.default,
          }}
          role="presentation"
        >
          {/* Header of the Drawer */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 2,
              borderBottom: `1px solid ${theme.palette.divider}`,
              bgcolor: "#6e76e5", // Changed to match button border color
              color: theme.palette.primary.contrastText,
            }}
          >
            <Typography variant="h6">Notifications</Typography>
            <IconButton
              onClick={handleDrawerClose}
              aria-label="Close notifications"
              sx={{ color: theme.palette.primary.contrastText }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Action Buttons */}
          {displayNotifications.length > 0 && (
            <Box
              sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}
            >
              <Button
                variant="contained"
                color="primary"
                onClick={markAllAsSeen}
                sx={{ bgcolor: "#6e76e5" }}
              >
                Mark All as Seen
              </Button>
            </Box>
          )}

          {/* List of Display Notifications */}
          <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
            <List>
              {displayNotifications.length === 0 ? (
                <Box sx={{ p: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    No new notifications within the next 30 minutes.
                  </Typography>
                </Box>
              ) : (
                displayNotifications.map((notification) => (
                  <ListItem
                    key={notification.id}
                    alignItems="flex-start"
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      transition: "background 0.3s ease",
                      "&:hover": {
                        bgcolor: theme.palette.action.hover,
                      },
                    }}
                  >
                    <Box sx={{ display: "flex", width: "100%" }}>
                      <ListItemIcon>
                        {severityIcons[notification.severity] || <InfoIcon />}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="subtitle1" fontWeight="bold">
                            {notification.action}
                          </Typography>
                        }
                        secondary={
                          <>
                            <Typography variant="body2" color="text.primary">
                              Lead ID: {notification.lead_id}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {notification.remarks || "No remarks provided."}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Next Update:{" "}
                              {notification.next_update_time
                                ? new Date(
                                    notification.next_update_time
                                  ).toLocaleString()
                                : "N/A"}
                            </Typography>
                          </>
                        }
                      />
                    </Box>
                    <Box sx={{ alignSelf: "flex-end", mt: 1 }}>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => markAsSeen(notification.id)}
                      >
                        Mark as Seen
                      </Button>
                    </Box>
                  </ListItem>
                ))
              )}
            </List>
          </Box>

          {/* Optional Footer */}
          <Box
            sx={{
              p: 2,
              borderTop: `1px solid ${theme.palette.divider}`,
              bgcolor: theme.palette.background.paper,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {displayNotifications.length > 0
                ? `You have ${displayNotifications.length} new notification${
                    displayNotifications.length !== 1 ? "s" : ""
                  } within the next 30 minutes.`
                : "No new notifications within the next 30 minutes."}
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

export default Notifications;
