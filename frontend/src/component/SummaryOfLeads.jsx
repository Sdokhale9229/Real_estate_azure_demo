import {
  Box,
  Button,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  Typography,
  Card,
  CardContent,
  Snackbar,
  Alert,
  Tooltip,
  IconButton,
  CircularProgress,
} from "@mui/material";
import React, { useMemo, useState, useCallback, useEffect } from "react";
import { theme } from "../common_component/Theme";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import AddIcon from "@mui/icons-material/Add";
import UploadIcon from "@mui/icons-material/Upload";
import DateRangeIcon from "@mui/icons-material/DateRange";
import { IndianFormatRs } from "../common_component/IndianFormatRs";
import {
  isManager,
  user,
  userInfo,
} from "../common_component/CurrentUserDetails";
import { exportExcel } from "../common_component/ExportExcel";

// Import all necessary icons
import LocationCityIcon from "@mui/icons-material/LocationCity";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import CottageIcon from "@mui/icons-material/Cottage";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import HomeIcon from "@mui/icons-material/Home";
import ApartmentIcon from "@mui/icons-material/Apartment";

import { useEmpCodeContext } from "../Pages/context/EmpCode";
import { useAnalyticsContext } from "../Pages/context/AnalyticContext";

// Import the same modals from LeadManagementHeader
import AddNewLeadModal from "../Pages/PreSales/PresalesComponent/AddNewLeadModal";
import ImportCSVModal from "../Pages/PreSales/PresalesComponent/ImportCSVModal";
import { useNavigate } from "react-router-dom";
import API from "../call_api/BaseURL";
import axios from "axios";

// Modern color configuration with all icon types
const MODERN_ICON_CONFIG = {
  LocationCityIcon: {
    Icon: LocationCityIcon,
    color: "#6366F1",
    gradient: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
    background: "#EEF2FF",
  },
  HomeIcon: {
    Icon: HomeIcon,
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
    background: "#FEF3C7",
  },
  ApartmentIcon: {
    Icon: ApartmentIcon,
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)",
    background: "#F3E8FF",
  },
  LocalOfferIcon: {
    Icon: LocalOfferIcon,
    color: "#EF4444",
    gradient: "linear-gradient(135deg, #EF4444 0%, #F97316 100%)",
    background: "#FEF2F2",
  },
  CottageIcon: {
    Icon: CottageIcon,
    color: "#06B6D4",
    gradient: "linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)",
    background: "#ECFEFF",
  },
  CurrencyRupeeIcon: {
    Icon: CurrencyRupeeIcon,
    color: "#10B981",
    gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
    background: "#ECFDF5",
  },
};

// Modern, clean SalesCard component
const ModernSalesCard = React.memo(({ item, salesData }) => {
  const maxSales = useMemo(() => {
    return salesData && salesData.length > 0 ? Math.max(...salesData) : 0;
  }, [salesData]);

  const isNegativeTrend = item.salesPercentage?.startsWith("-");
  const iconConfig = MODERN_ICON_CONFIG[item.alt];
  const IconComponent = iconConfig?.Icon;

  // Format the display value - check if it's revenue (has decimal)
  const displayValue = useMemo(() => {
    if (item.text === "Total Revenue" && item.salesEarning) {
      return IndianFormatRs(parseFloat(item.salesEarning));
    }
    return item.salesEarning
      ? parseInt(item.salesEarning).toLocaleString()
      : "0";
  }, [item.salesEarning, item.text]);

  return (
    <Card
      sx={{
        minWidth: "240px",
        borderRadius: "16px",
        border: "1px solid #E5E7EB",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        overflow: "hidden",
        height: "100%",
        "&:hover": {
          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
          transform: "translateY(-4px)",
          border: `1px solid ${iconConfig?.color}30`,
        },
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "4px",
          background: iconConfig?.gradient || "#6366F1",
        },
      }}
    >
      <CardContent sx={{ padding: "24px" }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          sx={{ height: "100%" }}
        >
          {/* Left Content */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: "500",
                color: "#6B7280",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "16px",
              }}
            >
              {item.text}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontSize: item.text === "Total Revenue" ? "24px" : "32px",
                fontWeight: "700",
                color: "#111827",
                lineHeight: 1.2,
                marginBottom: "12px",
                wordBreak: "break-word",
              }}
            >
              {displayValue}
            </Typography>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "4px 8px",
                  borderRadius: "6px",
                  backgroundColor: isNegativeTrend ? "#FEF2F2" : "#ECFDF5",
                }}
              >
                {isNegativeTrend ? (
                  <TrendingDownIcon
                    sx={{ fontSize: "14px", color: "#EF4444" }}
                  />
                ) : (
                  <TrendingUpIcon sx={{ fontSize: "14px", color: "#10B981" }} />
                )}
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: "12px",
                    fontWeight: "600",
                    color: isNegativeTrend ? "#EF4444" : "#10B981",
                  }}
                >
                  {item.salesPercentage}
                </Typography>
              </Box>
            </Stack>
          </Box>

          {/* Right Content - Mini Chart */}
          <Box sx={{ marginLeft: "16px" }}>
            {/* Icon */}
            <Box
              sx={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: iconConfig?.background || "#F3F4F6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "16px",
              }}
            >
              {IconComponent && (
                <IconComponent
                  sx={{
                    fontSize: "24px",
                    color: iconConfig?.color || "#6366F1",
                  }}
                />
              )}
            </Box>

            {/* Mini Bar Chart */}
            {salesData && salesData.length > 0 && (
              <Box
                display="flex"
                alignItems="flex-end"
                gap={0.5}
                sx={{ height: "40px", justifyContent: "center" }}
              >
                {salesData.slice(0, 7).map((sales, index) => (
                  <Box
                    key={`bar-${index}`}
                    sx={{
                      width: "4px",
                      height: `${
                        maxSales > 0 ? Math.max((sales / maxSales) * 32, 3) : 3
                      }px`,
                      backgroundColor:
                        sales === maxSales
                          ? iconConfig?.color || "#6366F1"
                          : "#E5E7EB",
                      borderRadius: "2px",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        backgroundColor: iconConfig?.color || "#6366F1",
                      },
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
});

// Clean loading skeleton
const CardSkeleton = () => (
  <Card sx={{ minWidth: "240px", height: "100%" }}>
    <Skeleton
      variant="rounded"
      width="100%"
      height="160px"
      sx={{
        borderRadius: "16px",
        backgroundColor: "#F3F4F6",
      }}
      animation="wave"
    />
  </Card>
);

// Main component with clean, professional design
export default function SummaryOfLeads() {
  const { empCode, setEmpCode } = useEmpCodeContext();
  const navigate = useNavigate();

  // Local state for API data
  const [salesData, setSalesData] = useState([]);
  const [cardSalesData, setCardSalesData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  // Modal states
  const [addOpen, setAddOpen] = useState(false);
  const [notification, setNotification] = useState({
    open: false,
    message: "",
    type: "info",
  });
  const [actionStates, setActionStates] = useState({});

  // Parse user info for admin check
  const currentUser = useMemo(() => {
    try {
      return JSON.parse(userInfo);
    } catch (error) {
      console.warn("Failed to parse user info:", error);
      return { department: "User", ename: "User" };
    }
  }, []);

  const isAdmin = currentUser.department === "Admin";

  // Fetch analytics data from API
  const fetchAnalyticsData = useCallback(async () => {
    setIsLoading(true);
    setApiError(null);

    try {
      const response = await axios.post(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/analytics_dashboard/analytics_data_card_api.php",
        {},
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "*/*",
          },
        }
      );

      if (response.data.status && response.data.data) {
        setSalesData(response.data.data.salesData || []);
        setCardSalesData(response.data.data.cardSalesData || {});
      } else {
        throw new Error(
          response.data.message || "Failed to fetch analytics data"
        );
      }
    } catch (error) {
      console.error("Error fetching analytics data:", error);
      setApiError(error.message || "Failed to load analytics data");
      showNotification(
        error.message || "Failed to load analytics data. Please try again.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch data on component mount
  useEffect(() => {
    fetchAnalyticsData();
  }, [fetchAnalyticsData]);

  React.useEffect(() => {
    if (user?.emp_code && empCode !== user.emp_code) {
      setEmpCode(user.emp_code);
    }
  }, [empCode, setEmpCode]);

  // Smart notification system
  const showNotification = useCallback((message, type = "info") => {
    setNotification({ open: true, message, type });
  }, []);

  const handleCloseNotification = useCallback(() => {
    setNotification((prev) => ({ ...prev, open: false }));
  }, []);

  // Modal handlers
  const handleAddOpen = useCallback(() => {
    setAddOpen(true);
    setActionStates((prev) => ({ ...prev, "add-lead": "active" }));
  }, []);

  const handleAddClose = useCallback(
    (success = false, message = "") => {
      setAddOpen(false);
      setActionStates((prev) => ({ ...prev, "add-lead": "idle" }));

      if (success && message) {
        showNotification(message, "success");
        // Refresh data after successful lead addition
        fetchAnalyticsData();
      }
    },
    [showNotification, fetchAnalyticsData]
  );

  // Calendar view handler
  const handleCalendarView = useCallback(() => {
    setActionStates((prev) => ({ ...prev, "calendar-view": "loading" }));
    try {
      navigate(API.routerLink + "/preSales/calendarView");
      showNotification("Navigating to calendar view...", "info");
    } catch (error) {
      console.error("Calendar navigation error:", error);
      showNotification("Failed to load calendar view", "error");
    } finally {
      setTimeout(() => {
        setActionStates((prev) => ({ ...prev, "calendar-view": "idle" }));
      }, 1500);
    }
  }, [navigate, showNotification]);

  const hasData = salesData && salesData.length > 0;

  const handleExportExcel = () => {
    if (hasData) {
      exportExcel(salesData, "Analytics_Summary");
      showNotification("Exporting data to Excel...", "success");
    } else {
      showNotification("No data available to export", "warning");
    }
  };

  // Button styles
  const buttonStyles = {
    borderRadius: "8px",
    textTransform: "none",
    fontWeight: "600",
    fontSize: "14px",
    padding: "8px 16px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  };

  const primaryButtonStyles = {
    ...buttonStyles,
    backgroundColor: "#6366F1",
    color: "white",
    boxShadow: "0 4px 14px rgba(99, 102, 241, 0.3)",
    "&:hover": {
      backgroundColor: "#5855D6",
      boxShadow: "0 6px 20px rgba(99, 102, 241, 0.4)",
      transform: "translateY(-1px)",
    },
  };

  const secondaryButtonStyles = {
    ...buttonStyles,
    borderColor: "#D1D5DB",
    color: "#5855D6",
    "&:hover": {
      borderColor: "#5855D6",
      backgroundColor: "#F9FAFB",
      transform: "translateY(-1px)",
    },
  };

  return (
    <Box>
      {/* Modern Header Section */}
      <Card
        sx={{
          borderRadius: "16px",
          border: "1px solid #E5E7EB",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          marginBottom: "14px",
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          borderTop: "4px solid #6366F1",
        }}
      >
        <CardContent sx={{ padding: "20px" }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontSize: "28px",
                  fontWeight: "700",
                  color: "#111827",
                  letterSpacing: "-0.025em",
                  marginBottom: "8px",
                }}
              >
                Analytics Dashboard
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: "16px",
                  color: "#6B7280",
                  fontWeight: "400",
                  lineHeight: 1.5,
                }}
              >
                Monitor your sales progress and track key performance metrics
              </Typography>
            </Box>

            {/* Action Buttons */}
            <Stack direction="row" spacing={2} alignItems="center">
              {/* Add Lead Button */}
              <Tooltip title="Add a new lead" arrow>
                <Button
                  onClick={handleAddOpen}
                  variant="contained"
                  startIcon={
                    actionStates["add-lead"] === "loading" ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <AddIcon />
                    )
                  }
                  sx={primaryButtonStyles}
                  disabled={actionStates["add-lead"] === "loading"}
                >
                  Add Lead
                </Button>
              </Tooltip>

              {/* Calendar View Button */}
              <Tooltip title="View leads in calendar format" arrow>
                <Button
                  onClick={handleCalendarView}
                  variant="outlined"
                  startIcon={
                    actionStates["calendar-view"] === "loading" ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <DateRangeIcon />
                    )
                  }
                  sx={secondaryButtonStyles}
                  disabled={actionStates["calendar-view"] === "loading"}
                >
                  Calendar View
                </Button>
              </Tooltip>

              {/* Import CSV Button (Admin only) */}
              {isAdmin && (
                <Tooltip title="Import leads from CSV file" arrow>
                  <Box sx={{ display: "flex" }}>
                    <ImportCSVModal
                      onImportSuccess={() => {
                        showNotification(
                          "Import completed successfully!",
                          "success"
                        );
                        fetchAnalyticsData();
                      }}
                    />
                  </Box>
                </Tooltip>
              )}

              {/* Export Data Button (Manager only) */}
              {isManager && (
                <Button
                  onClick={handleExportExcel}
                  variant="outlined"
                  startIcon={<FileUploadOutlinedIcon />}
                  sx={secondaryButtonStyles}
                  disabled={!hasData}
                >
                  Export Data
                </Button>
              )}
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Cards Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(auto-fit, minmax(280px, 1fr))",
          },
          gap: 3,
          width: "100%",
        }}
      >
        {isLoading
          ? Array.from({ length: 5 }, (_, index) => (
              <CardSkeleton key={`skeleton-${index}`} />
            ))
          : hasData
          ? salesData.map((item, index) => (
              <ModernSalesCard
                key={`sales-card-${index}-${item.text}`}
                item={item}
                salesData={cardSalesData?.[item.text] || []}
              />
            ))
          : null}
      </Box>

      {/* Error state */}
      {apiError && !isLoading && (
        <Box
          sx={{
            textAlign: "center",
            padding: "40px",
            marginTop: "20px",
          }}
        >
          <Typography variant="h6" color="error" gutterBottom>
            Failed to load analytics data
          </Typography>
          <Button
            variant="contained"
            onClick={fetchAnalyticsData}
            sx={{ marginTop: 2 }}
          >
            Retry
          </Button>
        </Box>
      )}

      {/* Add Lead Modal */}
      <AddNewLeadModal
        open={addOpen}
        handleClose={handleAddClose}
        onSuccess={(message) => handleAddClose(true, message)}
      />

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
    </Box>
  );
}