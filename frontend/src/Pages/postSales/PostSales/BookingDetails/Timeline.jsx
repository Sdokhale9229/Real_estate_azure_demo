import React, { useMemo, useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // 1. Import useParams
import axios from "axios";
import {
  Typography,
  Box,
  Chip,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Alert,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import TimelineIcon from "@mui/icons-material/Timeline";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AssignmentIcon from "@mui/icons-material/Assignment";


const InfoCard = ({ icon, label, value, color, bgColor }) => (
  <Card
    sx={{
      background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
      borderRadius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.04)",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
      transition: "all 0.3s ease",
      height: "100%",
      "&:hover": {
        transform: "translateY(-2px)",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
      },
    }}
  >
    <CardContent sx={{ padding: "16px !important" }}>
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
        <Box
          sx={{
            backgroundColor: bgColor,
            borderRadius: "8px",
            padding: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {React.cloneElement(icon, {
            sx: { fontSize: "20px", color: color },
          })}
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{
              color: "#666",
              fontWeight: "500",
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: "4px",
            }}
          >
            {label}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "#333",
              fontWeight: "600",
              fontSize: "16px",
              lineHeight: 1.4,
              wordBreak: "break-word",
            }}
          >
            {value || "Not specified"}
          </Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const SectionCard = ({ title, icon, children, gradient }) => (
  <Card
    sx={{
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
      border: "1px solid rgba(0, 0, 0, 0.04)",
      background: "white",
      mb: 3,
    }}
  >
    <Box
      sx={{
        background: gradient,
        padding: "16px",
        color: "white",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {icon}
        <Typography variant="h6" sx={{ fontWeight: "700" }}>
          {title}
        </Typography>
      </Box>
    </Box>
    <CardContent sx={{ padding: "20px !important" }}>{children}</CardContent>
  </Card>
);

// Main Timeline Component
const Timeline = () => {
  // 2. Get customerId from URL params
  const params = useParams();
  const { customerId } = params;

  // State for data, loading, and error
  const [timelineData, setTimelineData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Data Fetching ---
  useEffect(() => {
    if (!customerId) {
      setLoading(false);
      setError("Customer ID not found in URL.");
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.post(
          "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/history_post.php",
          { customer_id: customerId }, // Use customerId from params
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.data && response.data.status === 200) {
          setTimelineData(response.data.data || []);
        } else {
          setError(response.data.message || "Failed to fetch data.");
        }
      } catch (err) {
        setError(err.message || "An error occurred while fetching data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [customerId]); // 3. Re-run effect if customerId changes

  // --- Memos and Helpers ---

  // Calculate summary using useMemo, now dependent on timelineData
  const summary = useMemo(() => {
    const completedCount = timelineData.filter(
      (item) => item.status === "completed"
    ).length;
    const totalCount = timelineData.length;
    const progressPercentage =
      totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    return {
      completedCount,
      totalCount,
      progressPercentage,
      pendingCount: totalCount - completedCount,
    };
  }, [timelineData]); // Dependency is the fetched data

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    try {
      // API date format "22-october-2025" is parsable by new Date()
      return new Date(dateString.replace(/-/g, " ")).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
          year: "numeric",
        }
      );
    } catch {
      return dateString;
    }
  };

  // Status helper
  const getStatusConfig = (status) => {
    const statusLower = status?.toLowerCase();
    if (statusLower === "completed") {
      return {
        color: "success",
        icon: <CheckCircleIcon sx={{ fontSize: "16px" }} />,
        textColor: "#4caf50",
        bgColor: "#f0f9f0",
      };
    }
    return {
      color: "warning",
      icon: <PendingIcon sx={{ fontSize: "16px" }} />,
      textColor: "#ff9800",
      bgColor: "#fff8e1",
    };
  };

  // Summary cards data (now uses the memoized summary)
  const summaryCards = [
    {
      icon: <AssignmentIcon />,
      label: "Total Steps",
      value: summary.totalCount,
      color: "#667eea",
      bgColor: "#f0f4ff",
    },
    {
      icon: <CheckCircleIcon />,
      label: "Completed",
      value: summary.completedCount,
      color: "#4caf50",
      bgColor: "#f0f9f0",
    },
    {
      icon: <PendingIcon />,
      label: "Pending",
      value: summary.pendingCount,
      color: "#ff9800",
      bgColor: "#fff8e1",
    },
    {
      icon: <TrendingUpIcon />,
      label: "Progress",
      value: `${Math.round(summary.progressPercentage)}%`,
      color: "#2196f3",
      bgColor: "#e3f2fd",
    },
  ];

  // --- Styles ---
  const timelineItemStyle = {
    position: "relative",
    marginBottom: "24px",
    paddingLeft: "80px",
    "&:last-child": {
      marginBottom: 0,
    },
  };

  const timelineMarkerStyle = (status) => ({
    position: "absolute",
    left: "24px",
    top: "8px",
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      status === "completed"
        ? "linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
        : "linear-gradient(135deg, #ff9800 0%, #f57c00 100%)",
    boxShadow:
      status === "completed"
        ? "0 4px 16px rgba(76, 175, 80, 0.3)"
        : "0 4px 16px rgba(255, 152, 0, 0.3)",
    color: "white",
    animation: status === "pending" ? "pulse 2s infinite" : "none",
    "@keyframes pulse": {
      "0%": {
        boxShadow: "0 0 0 0 rgba(255, 152, 0, 0.7)",
      },
      "70%": {
        boxShadow: "0 0 0 10px rgba(255, 152, 0, 0)",
      },
      "100%": {
        boxShadow: "0 0 0 0 rgba(255, 152, 0, 0)",
      },
    },
  });

  const timelineLineStyle = (index) => ({
    position: "absolute",
    left: "47px",
    top: "56px",
    width: "2px",
    height: "24px",
    background:
      index < timelineData.length - 1 // Use timelineData.length
        ? "linear-gradient(180deg, #e0e0e0 0%, #bdbdbd 100%)"
        : "transparent",
  });

  // --- Render Logic ---

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "300px",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box>
      {/* Gradient Header */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: "700",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "24px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <TimelineIcon sx={{ color: "#667eea", fontSize: "32px" }} />
        Audit Progress Timeline
      </Typography>

      {/* Show "No data" message if fetch was successful but returned no items */}
      {timelineData.length === 0 ? (
        <SectionCard
          title="Progress Summary"
          icon={<TrendingUpIcon sx={{ fontSize: "24px" }} />}
          gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        >
          <Typography
            variant="body1"
            sx={{ textAlign: "center", color: "#666" }}
          >
            No audit history found for this customer.
          </Typography>
        </SectionCard>
      ) : (
        <>
          {/* Summary Section */}
          <SectionCard
            title="Progress Summary"
            icon={<TrendingUpIcon sx={{ fontSize: "24px" }} />}
            gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          >
            <Grid container spacing={2}>
              {summaryCards.map((card, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <InfoCard {...card} />
                </Grid>
              ))}
            </Grid>

            {/* Status Summary */}
            <Box
              sx={{
                mt: 3,
                p: 2,
                borderRadius: "12px",
                backgroundColor:
                  summary.completedCount === summary.totalCount
                    ? "#f0f9f0"
                    : "#fff8e1",
                border: `1px solid ${
                  summary.completedCount === summary.totalCount
                    ? "#c8e6c9"
                    : "#ffe0b2"
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
              }}
            >
              {summary.completedCount === summary.totalCount ? (
                <CheckCircleIcon sx={{ color: "#4caf50" }} />
              ) : (
                <PendingIcon sx={{ color: "#ff9800" }} />
              )}
              <Typography
                variant="body1"
                sx={{
                  color:
                    summary.completedCount === summary.totalCount
                      ? "#4caf50"
                      : "#ff9800",
                  fontWeight: 600,
                }}
              >
                {summary.completedCount === summary.totalCount
                  ? "All steps completed successfully"
                  : `${summary.pendingCount} step${
                      summary.pendingCount > 1 ? "s" : ""
                    } remaining`}
              </Typography>
            </Box>
          </SectionCard>

          {/* Timeline Section */}
          <SectionCard
            title="Audit Timeline"
            icon={<CalendarTodayIcon sx={{ fontSize: "24px" }} />}
            gradient="linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
          >
            <Box sx={{ position: "relative" }}>
              {timelineData.map((item, index) => {
                const statusConfig = getStatusConfig(item.status);
                // Handle "0" or "" in remarks from API
                const hasRemarks =
                  item.remarks &&
                  item.remarks.trim() !== "" &&
                  item.remarks.trim() !== "0";

                return (
                  <Box key={index} sx={timelineItemStyle}>
                    {/* Timeline Marker */}
                    <Box sx={timelineMarkerStyle(item.status)}>
                      {item.status === "completed" ? (
                        <CheckCircleIcon sx={{ fontSize: "24px" }} />
                      ) : (
                        <PendingIcon sx={{ fontSize: "24px" }} />
                      )}
                    </Box>

                    {/* Connecting Line */}
                    {index < timelineData.length - 1 && (
                      <Box sx={timelineLineStyle(index)} />
                    )}

                    {/* Content Card */}
                    <Card
                      sx={{
                        background:
                          "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                        borderRadius: "12px",
                        border: "1px solid rgba(0, 0, 0, 0.04)",
                        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
                        },
                      }}
                    >
                      <CardContent sx={{ padding: "20px !important" }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            marginBottom: "16px",
                          }}
                        >
                          <Box sx={{ flex: 1 }}>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: "700",
                                color: "#333",
                                marginBottom: "8px",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              {item.title}
                              <Chip
                                icon={statusConfig.icon}
                                label={item.status}
                                color={statusConfig.color}
                                size="small"
                                sx={{
                                  fontWeight: 600,
                                  fontSize: "12px",
                                  textTransform: "capitalize",
                                }}
                              />
                            </Typography>

                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: "16px",
                                marginBottom: "12px",
                                flexWrap: "wrap",
                              }}
                            >
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                }}
                              >
                                <CalendarTodayIcon
                                  sx={{ fontSize: "16px", color: "#666" }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{ color: "#666", fontWeight: "500" }}
                                >
                                  {formatDate(item.date)}
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "4px",
                                }}
                              >
                                <AccessTimeIcon
                                  sx={{ fontSize: "16px", color: "#666" }}
                                />
                                <Typography
                                  variant="body2"
                                  sx={{ color: "#666", fontWeight: "500" }}
                                >
                                  {item.time}
                                </Typography>
                              </Box>
                              {item.person && (
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "4px",
                                  }}
                                >
                                  <PersonIcon
                                    sx={{
                                      fontSize: "16px",
                                      color: "#667eea",
                                    }}
                                  />
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      color: "#667eea",
                                      fontWeight: "600",
                                    }}
                                  >
                                    {item.person}
                                  </Typography>
                                </Box>
                              )}
                            </Box>
                          </Box>
                        </Box>

                        {/* Only show remarks if they exist and are not "0" */}
                        {hasRemarks && (
                          <Box
                            sx={{
                              backgroundColor: statusConfig.bgColor,
                              borderRadius: "8px",
                              padding: "12px",
                              borderLeft: `4px solid ${statusConfig.textColor}`,
                            }}
                          >
                            <Typography
                              variant="body2"
                              sx={{
                                color: "#555",
                                fontStyle: "italic",
                                lineHeight: 1.5,
                                fontWeight: "500",
                              }}
                            >
                              {item.remarks}
                            </Typography>
                          </Box>
                        )}
                      </CardContent>
                    </Card>
                  </Box>
                );
              })}
            </Box>
          </SectionCard>
        </>
      )}
    </Box>
  );
};

export default Timeline;