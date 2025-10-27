import React, { useMemo } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
} from "@mui/material";
import { useBookingDetailsContext } from "./BookingDetailsContext";
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";
import HomeIcon from "@mui/icons-material/Home";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import CategoryIcon from "@mui/icons-material/Category";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const FlatCostDetails = () => {
  const { data } = useBookingDetailsContext();
  const flatCostData = data?.flatCost || [];

  // Format currency
  const formatCurrency = (amount) => {
    if (!amount) return "-";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate summary using useMemo
  const summary = useMemo(() => {
    if (!flatCostData.length) {
      return {
        totalAmount: 0,
        totalItems: 0,
        avgCost: 0,
        costTypes: 0,
      };
    }

    const totalAmount = flatCostData.reduce(
      (acc, item) => acc + (parseFloat(item.amount) || 0),
      0
    );
    const totalItems = flatCostData.length;
    const avgCost = totalAmount / totalItems;
    const costTypes = new Set(flatCostData.map((item) => item.flat_cost_type))
      .size;

    return {
      totalAmount,
      totalItems,
      avgCost,
      costTypes,
    };
  }, [flatCostData]);

  // Get cost type color
  const getCostTypeConfig = (costType) => {
    const typeColors = {
      basic: { color: "#2196f3", bgColor: "#e3f2fd" },
      premium: { color: "#9c27b0", bgColor: "#f3e5f5" },
      additional: { color: "#ff9800", bgColor: "#fff8e1" },
      mandatory: { color: "#f44336", bgColor: "#ffebee" },
      optional: { color: "#4caf50", bgColor: "#f0f9f0" },
    };

    const lowerType = costType?.toLowerCase();
    return typeColors[lowerType] || { color: "#666", bgColor: "#f5f5f5" };
  };

  // Reusable components (matching PaymentPlanDetails style)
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

  // Summary cards data
  const summaryCards = [
    {
      icon: <CurrencyRupeeIcon />,
      label: "Total Cost",
      value: formatCurrency(summary.totalAmount),
      color: "#667eea",
      bgColor: "#f0f4ff",
    },
    {
      icon: <ReceiptLongIcon />,
      label: "Total Items",
      value: summary.totalItems,
      color: "#4caf50",
      bgColor: "#f0f9f0",
    },
    {
      icon: <TrendingUpIcon />,
      label: "Average Cost",
      value: formatCurrency(summary.avgCost),
      color: "#ff9800",
      bgColor: "#fff8e1",
    },
    {
      icon: <CategoryIcon />,
      label: "Cost Types",
      value: summary.costTypes,
      color: "#2196f3",
      bgColor: "#e3f2fd",
    },
  ];

  if (!flatCostData.length) {
    return (
      <>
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
          <HomeIcon sx={{ color: "#667eea", fontSize: "32px" }} />
          Flat Cost Details
        </Typography>
        <NoDataAvailable />
      </>
    );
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
        <HomeIcon sx={{ color: "#667eea", fontSize: "32px" }} />
        Flat Cost Details
      </Typography>

      {/* Summary Section */}
      <SectionCard
        title="Cost Summary"
        icon={<ReceiptLongIcon sx={{ fontSize: "24px" }} />}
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
            backgroundColor: "#f0f4ff",
            border: "1px solid #e0e7ff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
          }}
        >
          <HomeIcon sx={{ color: "#667eea" }} />
          <Typography
            variant="body1"
            sx={{
              color: "#667eea",
              fontWeight: 600,
            }}
          >
            {`${summary.totalItems} cost component${
              summary.totalItems > 1 ? "s" : ""
            } defined for this flat`}
          </Typography>
        </Box>
      </SectionCard>

      {/* Cost Details Table Section */}
      <SectionCard
        title="Cost Breakdown"
        icon={<CategoryIcon sx={{ fontSize: "24px" }} />}
        gradient="linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
      >
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: "none",
            border: "1px solid rgba(0, 0, 0, 0.08)",
            borderRadius: "12px",
          }}
        >
          <Table
            sx={{ minWidth: 650 }}
            size="small"
            aria-label="flat cost table"
          >
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f8f9fa" }}>
                <TableCell
                  sx={{
                    py: 1.5,
                    px: 2,
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#2c3e50",
                    borderBottom: "2px solid #ecf0f1",
                  }}
                >
                  Cost Component
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    py: 1.5,
                    px: 2,
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#2c3e50",
                    borderBottom: "2px solid #ecf0f1",
                  }}
                >
                  Amount
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    py: 1.5,
                    px: 2,
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#2c3e50",
                    borderBottom: "2px solid #ecf0f1",
                  }}
                >
                  Cost Type
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {flatCostData.map((row, index) => {
                const typeConfig = getCostTypeConfig(row.flat_cost_type);
                return (
                  <TableRow
                    key={index}
                    sx={{
                      "&:hover": { backgroundColor: "#f8f9ff" },
                      "&:last-child td": { border: 0 },
                      transition: "background-color 0.2s ease",
                    }}
                  >
                    <TableCell
                      sx={{
                        py: 1.5,
                        px: 2,
                        borderBottom: "1px solid #ecf0f1",
                        maxWidth: "300px",
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: "#2c3e50" }}
                      >
                        {row.flat_cost_title || "Unnamed Cost"}
                      </Typography>
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          color: "#2e7d32",
                          fontSize: "15px",
                        }}
                      >
                        {formatCurrency(row.amount)}
                      </Typography>
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
                    >
                      <Chip
                        label={row.flat_cost_type || "Standard"}
                        size="small"
                        sx={{
                          backgroundColor: typeConfig.bgColor,
                          color: typeConfig.color,
                          fontWeight: 600,
                          fontSize: "12px",
                          textTransform: "capitalize",
                          border: `1px solid ${typeConfig.color}20`,
                        }}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </SectionCard>
    </Box>
  );
};

export default FlatCostDetails;
