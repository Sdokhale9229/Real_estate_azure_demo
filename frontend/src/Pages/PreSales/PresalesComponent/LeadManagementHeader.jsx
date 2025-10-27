import React, {
  useState,
  useMemo,
  useCallback,
  useRef,
  useEffect,
} from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  Chip,
  useTheme,
  useMediaQuery,
  Fade,
  Tooltip,
  Badge,
  CircularProgress,
  Alert,
  Snackbar,
  IconButton,
  Collapse,
} from "@mui/material";
import {
  Add as AddIcon,
  DateRange as DateRangeIcon,
  Upload as UploadIcon,
  FileUpload as ExportIcon,
  TrendingUp as TrendingUpIcon,
  Person as PersonIcon,
  CheckCircle as SuccessIcon,
  Error as ErrorIcon,
  ExpandMore as ExpandMoreIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";
import AddNewLeadModal from "./AddNewLeadModal";
import ImportCSVModal from "./ImportCSVModal";
import { userInfo } from "../../../common_component/CurrentUserDetails";

const LeadManagementHeader = ({
  onAddLead,
  onCalendarView,
  onExport,
  onRefresh,
  leadStats = {},
  isLoading = false,
  hasUnsavedChanges = false,
  recentActivity = null,
  customActions = [],
  showWelcomeMessage = false,
  compactMode = false,
}) => {
  // State management
  const [addOpen, setAddOpen] = useState(false);
  const [notification, setNotification] = useState({
    open: false,
    message: "",
    type: "info",
  });
  const [expandedStats, setExpandedStats] = useState(false);
  const [actionStates, setActionStates] = useState({});

  // Refs
  const headerRef = useRef(null);
  const lastActivityRef = useRef(null);

  // Theme and responsive
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("lg"));

  // Parse user info with error handling
  const currentUser = useMemo(() => {
    try {
      return JSON.parse(userInfo);
    } catch (error) {
      console.warn("Failed to parse user info:", error);
      return { department: "User", ename: "User" };
    }
  }, []);

  const isAdmin = currentUser.department === "Admin";

  // Smart stats calculation
  const enhancedStats = useMemo(() => {
    const stats = { ...leadStats };

    // Calculate additional smart metrics
    if (stats.total && stats.active) {
      stats.conversionRate = Math.round(
        ((stats.converted || 0) / stats.total) * 100
      );
      stats.activeRate = Math.round((stats.active / stats.total) * 100);
    }

    // Determine trend direction
    if (stats.previousTotal) {
      stats.trend =
        stats.total > stats.previousTotal
          ? "up"
          : stats.total < stats.previousTotal
          ? "down"
          : "stable";
    }

    return stats;
  }, [leadStats]);

  // Smart button state management
  const updateActionState = useCallback((actionId, state) => {
    setActionStates((prev) => ({ ...prev, [actionId]: state }));
  }, []);

  // Enhanced handlers with smart feedback
  const handleAddOpen = useCallback(() => {
    setAddOpen(true);
    updateActionState("add-lead", "active");
  }, [updateActionState]);

  const handleAddClose = useCallback(
    (success = false, message = "") => {
      setAddOpen(false);
      updateActionState("add-lead", "idle");

      if (success && message) {
        showNotification(message, "success");
        // Refresh stats if handler provided
        onRefresh?.();
      }
    },
    [updateActionState, onRefresh]
  );

  const handleCalendarClick = useCallback(async () => {
    if (!onCalendarView) return;

    updateActionState("calendar-view", "loading");
    try {
      await onCalendarView();
      updateActionState("calendar-view", "success");
    } catch (error) {
      updateActionState("calendar-view", "error");
      showNotification("Failed to load calendar view", "error");
    } finally {
      setTimeout(() => updateActionState("calendar-view", "idle"), 2000);
    }
  }, [onCalendarView, updateActionState]);

  const handleExportClick = useCallback(async () => {
    if (!onExport) return;

    updateActionState("export", "loading");
    try {
      await onExport();
      updateActionState("export", "success");
      showNotification("Export completed successfully!", "success");
    } catch (error) {
      updateActionState("export", "error");
      showNotification("Export failed. Please try again.", "error");
    } finally {
      setTimeout(() => updateActionState("export", "idle"), 2000);
    }
  }, [onExport, updateActionState]);

  const handleRefresh = useCallback(async () => {
    if (!onRefresh) return;

    updateActionState("refresh", "loading");
    try {
      await onRefresh();
      updateActionState("refresh", "success");
      showNotification("Data refreshed!", "success");
    } catch (error) {
      updateActionState("refresh", "error");
      showNotification("Refresh failed", "error");
    } finally {
      setTimeout(() => updateActionState("refresh", "idle"), 1500);
    }
  }, [onRefresh, updateActionState]);

  // Smart notification system
  const showNotification = useCallback((message, type = "info") => {
    setNotification({ open: true, message, type });
  }, []);

  const handleCloseNotification = useCallback(() => {
    setNotification((prev) => ({ ...prev, open: false }));
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case "n":
            event.preventDefault();
            handleAddOpen();
            break;
          case "r":
            event.preventDefault();
            handleRefresh();
            break;
          case "e":
            if (onExport) {
              event.preventDefault();
              handleExportClick();
            }
            break;
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleAddOpen, handleRefresh, handleExportClick, onExport]);

  // Smart button configuration with enhanced states
  const actionButtons = useMemo(
    () => [
      {
        id: "add-lead",
        label: "Add Lead",
        icon: <AddIcon />,
        onClick: handleAddOpen,
        primary: true,
        tooltip: "Add a new lead (Ctrl+N)",
        shortcut: "Ctrl+N",
        badge: hasUnsavedChanges ? "!" : null,
      },
      {
        id: "calendar-view",
        label: isMobile ? "Calendar" : "Calendar View",
        icon: <DateRangeIcon />,
        onClick: handleCalendarClick,
        primary: false,
        tooltip: "View leads in calendar format",
        disabled: isLoading,
      },
      {
        id: "export",
        label: "Export",
        icon: <ExportIcon />,
        onClick: handleExportClick,
        primary: false,
        tooltip: "Export leads data (Ctrl+E)",
        shortcut: "Ctrl+E",
        show: !!onExport,
        badge: enhancedStats.total > 0 ? String(enhancedStats.total) : null,
      },
      ...customActions,
    ],
    [
      handleAddOpen,
      handleCalendarClick,
      handleExportClick,
      isMobile,
      isLoading,
      hasUnsavedChanges,
      enhancedStats.total,
      onExport,
      customActions,
    ]
  );

  // Render button with smart state
  const renderActionButton = useCallback(
    (button) => {
      const state = actionStates[button.id] || "idle";
      const isButtonLoading = state === "loading";
      const hasError = state === "error";
      const hasSuccess = state === "success";

      let icon = button.icon;
      if (isButtonLoading) icon = <CircularProgress size={18} />;
      else if (hasSuccess) icon = <SuccessIcon />;
      else if (hasError) icon = <ErrorIcon />;

      const ButtonComponent = (
        <Button
          variant={button.primary ? "contained" : "outlined"}
          startIcon={icon}
          onClick={button.onClick}
          disabled={button.disabled || isButtonLoading}
          sx={{
            ...buttonStyles,
            ...(button.primary ? primaryButtonStyles : secondaryButtonStyles),
            ...(hasError && errorButtonStyles),
            ...(hasSuccess && successButtonStyles),
            minWidth: { xs: "100%", sm: "auto" },
          }}
          size={isMobile ? "medium" : "large"}
          aria-label={`${button.label}${
            button.shortcut ? ` (${button.shortcut})` : ""
          }`}
        >
          {button.label}
        </Button>
      );

      return button.badge ? (
        <Badge badgeContent={button.badge} color="error" variant="dot">
          {ButtonComponent}
        </Badge>
      ) : (
        ButtonComponent
      );
    },
    [actionStates, isMobile]
  );

  // Smart stats chips with enhanced info
  const renderStatsChips = useCallback(() => {
    if (!enhancedStats || Object.keys(enhancedStats).length === 0) return null;

    const chips = [];

    if (enhancedStats.total) {
      chips.push(
        <Chip
          key="total"
          size="small"
          icon={<PersonIcon />}
          label={`${enhancedStats.total} Total`}
          sx={statsChipStyles}
          clickable={!!onCalendarView}
          onClick={onCalendarView}
        />
      );
    }

    if (enhancedStats.active) {
      chips.push(
        <Chip
          key="active"
          size="small"
          label={`${enhancedStats.active} Active (${enhancedStats.activeRate}%)`}
          sx={{
            ...statsChipStyles,
            bgcolor: "rgba(34, 197, 94, 0.1)",
            color: "#059669",
          }}
        />
      );
    }

    if (enhancedStats.conversionRate !== undefined) {
      chips.push(
        <Chip
          key="conversion"
          size="small"
          label={`${enhancedStats.conversionRate}% Conversion`}
          sx={{
            ...statsChipStyles,
            bgcolor:
              enhancedStats.conversionRate > 20
                ? "rgba(34, 197, 94, 0.1)"
                : "rgba(251, 191, 36, 0.1)",
            color: enhancedStats.conversionRate > 20 ? "#059669" : "#D97706",
          }}
        />
      );
    }

    return (
      <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
        {chips}
        {chips.length > 2 && (
          <IconButton
            size="small"
            onClick={() => setExpandedStats(!expandedStats)}
            sx={{ ml: 0.5 }}
          >
            <ExpandMoreIcon
              sx={{
                transform: expandedStats ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s",
              }}
            />
          </IconButton>
        )}
      </Stack>
    );
  }, [enhancedStats, onCalendarView, expandedStats]);

  if (compactMode) {
    return (
      <Paper elevation={0} sx={compactHeaderStyles}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h6" sx={titleStyles}>
            Leads {enhancedStats.total && `(${enhancedStats.total})`}
          </Typography>
          <Stack direction="row" spacing={1}>
            {onRefresh && (
              <IconButton
                onClick={handleRefresh}
                disabled={actionStates.refresh === "loading"}
                size="small"
              >
                {actionStates.refresh === "loading" ? (
                  <CircularProgress size={16} />
                ) : (
                  <RefreshIcon />
                )}
              </IconButton>
            )}
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddOpen}
              size="small"
              sx={primaryButtonStyles}
            >
              Add
            </Button>
          </Stack>
        </Stack>
        <AddNewLeadModal open={addOpen} handleClose={handleAddClose} />
      </Paper>
    );
  }

  return (
    <>
      <Fade in timeout={500}>
        <Paper elevation={0} sx={headerContainerStyles} ref={headerRef}>
          {/* Recent Activity Alert */}
          {recentActivity && (
            <Alert
              severity="info"
              sx={{ mb: 2, fontSize: "13px" }}
              onClose={() => (lastActivityRef.current = null)}
            >
              {recentActivity}
            </Alert>
          )}

          {/* Header Content */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={{ xs: 3, md: 2 }}
          >
            {/* Title Section */}
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
                <Box sx={iconContainerStyles}>
                  <TrendingUpIcon sx={{ color: "#6E76E5", fontSize: 20 }} />
                </Box>
                <Typography variant={isMobile ? "h5" : "h4"} sx={titleStyles}>
                  Lead Management
                </Typography>
                {isLoading && (
                  <CircularProgress
                    size={20}
                    sx={{ ml: 1, color: "#6E76E5" }}
                  />
                )}
              </Stack>

              <Typography sx={subtitleStyles}>
                Monitor your sales progress and boost conversions
              </Typography>

              {/* Enhanced Stats */}
              <Box mt={1.5}>
                {renderStatsChips()}
                <Collapse in={expandedStats}>
                  <Stack direction="row" spacing={1} mt={1} flexWrap="wrap">
                    {enhancedStats.trend && (
                      <Chip
                        size="small"
                        label={`Trend: ${enhancedStats.trend}`}
                        sx={statsChipStyles}
                      />
                    )}
                  </Stack>
                </Collapse>
              </Box>
            </Box>

            {/* Action Buttons */}
            <Box>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                alignItems="stretch"
                width={{ xs: "100%", sm: "auto" }}
              >
                {/* Refresh Button */}
                {onRefresh && !isMobile && (
                  <Tooltip title="Refresh data (Ctrl+R)" arrow>
                    <IconButton
                      onClick={handleRefresh}
                      disabled={actionStates.refresh === "loading"}
                      sx={{ alignSelf: "center" }}
                    >
                      {actionStates.refresh === "loading" ? (
                        <CircularProgress size={20} />
                      ) : (
                        <RefreshIcon />
                      )}
                    </IconButton>
                  </Tooltip>
                )}

                {actionButtons
                  .filter((button) => button.show !== false)
                  .map((button) => (
                    <Tooltip
                      key={button.id}
                      title={button.tooltip}
                      arrow
                      placement="top"
                    >
                      <Box>{renderActionButton(button)}</Box>
                    </Tooltip>
                  ))}

                {/* Admin-only Import CSV */}
                {isAdmin && (
                  <Tooltip title="Import leads from CSV file" arrow>
                    <Box sx={{ display: "flex" }}>
                      <ImportCSVModal
                        onImportSuccess={() =>
                          showNotification("Import completed!", "success")
                        }
                      />
                    </Box>
                  </Tooltip>
                )}
              </Stack>
            </Box>
          </Stack>

          {/* Welcome Message */}
          {showWelcomeMessage && !isMobile && (
            <Box sx={welcomeMessageStyles}>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Welcome back, <strong>{currentUser.ename}</strong> 👋
                {isAdmin
                  ? " You have admin access to all features."
                  : " Ready to convert some leads today?"}
              </Typography>
            </Box>
          )}

          {/* Add Lead Modal */}
          <AddNewLeadModal
            open={addOpen}
            handleClose={handleAddClose}
            onSuccess={(message) => handleAddClose(true, message)}
          />
        </Paper>
      </Fade>

      {/* Smart Notifications */}
      <Snackbar
        open={notification.open}
        autoHideDuration={4000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseNotification}
          severity={notification.type}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </>
  );
};

// Enhanced Styles
const headerContainerStyles = {
  background:
    "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 249, 255, 0.95) 100%)",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(110, 118, 229, 0.1)",
  borderRadius: 3,
  p: { xs: 1.5, md: 2.5 },
  //   mb: 1,
  position: "relative",
  overflow: "hidden",
  boxShadow: "0 8px 32px rgba(110, 118, 229, 0.08)",
  transition: "all 0.3s ease",

  "&:hover": {
    boxShadow: "0 12px 40px rgba(110, 118, 229, 0.12)",
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "linear-gradient(135deg, rgba(110, 118, 229, 0.02) 0%, rgba(110, 118, 229, 0.08) 100%)",
    opacity: 0.5,
    zIndex: -1,
  },
};

const compactHeaderStyles = {
  ...headerContainerStyles,
  p: 1.5,
  mb: 1,
};

const iconContainerStyles = {
  p: 1,
  borderRadius: 2,
  bgcolor: "rgba(110, 118, 229, 0.1)",
  display: "flex",
  alignItems: "center",
  transition: "transform 0.2s ease",

  "&:hover": {
    transform: "scale(1.05)",
  },
};

const titleStyles = {
  fontWeight: 700,
  color: "#1F2937",
  letterSpacing: "-0.02em",
  background: "linear-gradient(135deg, #1F2937 0%, #374151 100%)",
  backgroundClip: "text",
  textFillColor: "transparent",
};

const subtitleStyles = {
  fontSize: { xs: "13px", md: "14px" },
  fontWeight: 500,
  color: "#6B7280",
  letterSpacing: "0.01em",
  lineHeight: 1.4,
};

const buttonStyles = {
  borderRadius: 2.5,
  textTransform: "none",
  fontWeight: 600,
  fontSize: "14px",
  height: { xs: 42, md: 44 },
  px: { xs: 2, md: 3 },
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
    transition: "left 0.5s",
  },

  "&:hover::before": {
    left: "100%",
  },
};

const primaryButtonStyles = {
  bgcolor: "#6E76E5",
  color: "white",
  boxShadow: "0 4px 14px rgba(110, 118, 229, 0.3)",

  "&:hover": {
    bgcolor: "#5A63D1",
    boxShadow: "0 6px 20px rgba(110, 118, 229, 0.4)",
    transform: "translateY(-1px)",
  },

  "&:active": {
    transform: "translateY(0)",
  },
};

const secondaryButtonStyles = {
  bgcolor: "rgba(110, 118, 229, 0.08)",
  color: "#6E76E5",
  border: "1.5px solid rgba(110, 118, 229, 0.2)",

  "&:hover": {
    bgcolor: "rgba(110, 118, 229, 0.15)",
    border: "1.5px solid rgba(110, 118, 229, 0.3)",
    transform: "translateY(-1px)",
  },

  "&:active": {
    transform: "translateY(0)",
  },
};

const errorButtonStyles = {
  bgcolor: "rgba(239, 68, 68, 0.1)",
  color: "#DC2626",
  border: "1.5px solid rgba(239, 68, 68, 0.2)",
};

const successButtonStyles = {
  bgcolor: "rgba(34, 197, 94, 0.1)",
  color: "#059669",
  border: "1.5px solid rgba(34, 197, 94, 0.2)",
};

const statsChipStyles = {
  bgcolor: "rgba(110, 118, 229, 0.08)",
  color: "#6E76E5",
  fontWeight: 600,
  fontSize: "11px",
  height: 24,
  cursor: "pointer",
  transition: "all 0.2s ease",

  "&:hover": {
    bgcolor: "rgba(110, 118, 229, 0.15)",
    transform: "translateY(-1px)",
  },

  "& .MuiChip-icon": {
    fontSize: 14,
    color: "#6E76E5",
  },
};

const welcomeMessageStyles = {
  mt: 2.5,
  pt: 2,
  borderTop: "1px solid rgba(110, 118, 229, 0.1)",
  textAlign: "left",
};

export default LeadManagementHeader;

// Enhanced Usage Example:
/*
<LeadManagementHeader 
  onCalendarView={handleCalendarClick}
  onExport={handleExport}
  onRefresh={handleRefresh} // New: refresh functionality
  leadStats={{ 
    total: 150, 
    active: 45, 
    converted: 30,
    previousTotal: 140 // For trend calculation
  }}
  isLoading={false} // Show loading states
  hasUnsavedChanges={false} // Show warning badges
  recentActivity="3 new leads added today" // Show recent activity
  customActions={[
    {
      id: "custom-action",
      label: "Custom",
      icon: <CustomIcon />,
      onClick: handleCustomAction,
      tooltip: "Custom action"
    }
  ]} // Add custom actions
  showWelcomeMessage={true} // Control welcome message
  compactMode={false} // Enable compact mode for smaller spaces
/>
*/
