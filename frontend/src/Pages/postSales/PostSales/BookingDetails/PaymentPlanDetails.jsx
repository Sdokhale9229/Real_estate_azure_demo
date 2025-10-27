import React, { useMemo } from "react";
import {
  Typography,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { useBookingDetailsContext } from "./BookingDetailsContext";
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import PaymentsIcon from "@mui/icons-material/Payments";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import DateRangeIcon from "@mui/icons-material/DateRange";

const PaymentPlanDetails = () => {
  const { data } = useBookingDetailsContext();
  const paymentPlan = data?.payment_plan || [];

  // Format currency once
  const formatCurrency = (amount) => {
    if (!amount) return "-";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    try {
      return new Date(dateString).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  // Status helper
  const getStatusConfig = (status) => {
    const statusLower = status?.toLowerCase();
    if (["paid", "completed"].includes(statusLower)) {
      return {
        color: "success",
        icon: <CheckCircleIcon sx={{ fontSize: "16px" }} />,
        textColor: "#4caf50",
        bgColor: "#f0f9f0",
      };
    }
    if (["pending", "due"].includes(statusLower)) {
      return {
        color: "warning",
        icon: <PendingIcon sx={{ fontSize: "16px" }} />,
        textColor: "#ff9800",
        bgColor: "#fff8e1",
      };
    }
    if (statusLower === "overdue") {
      return {
        color: "error",
        icon: <PendingIcon sx={{ fontSize: "16px" }} />,
        textColor: "#f44336",
        bgColor: "#feeeee",
      };
    }
    return {
      color: "default",
      icon: <PendingIcon sx={{ fontSize: "16px" }} />,
      textColor: "#666",
      bgColor: "#f5f5f5",
    };
  };

  // Calculate summary using useMemo to avoid recalculations
  const summary = useMemo(() => {
    if (!paymentPlan.length) {
      return {
        total: 0,
        paid: 0,
        pending: 0,
        completedCount: 0,
        totalCount: 0,
      };
    }

    return paymentPlan.reduce(
      (acc, item) => {
        const amount = parseFloat(item.total_amount) || 0;
        acc.total += amount;

        const isCompleted = ["paid", "completed"].includes(
          item.status?.toLowerCase()
        );
        if (isCompleted) {
          acc.paid += amount;
          acc.completedCount++;
        } else {
          acc.pending += amount;
        }

        return acc;
      },
      {
        total: 0,
        paid: 0,
        pending: 0,
        completedCount: 0,
        totalCount: paymentPlan.length,
      }
    );
  }, [paymentPlan]);

  // Reusable components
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
      label: "Total Amount",
      value: formatCurrency(summary.total),
      color: "#667eea",
      bgColor: "#f0f4ff",
    },
    {
      icon: <CheckCircleIcon />,
      label: "Paid Amount",
      value: formatCurrency(data?.customer_details?.total_paid_amount),
      color: "#4caf50",
      bgColor: "#f0f9f0",
    },
    {
      icon: <PendingIcon />,
      label: "Pending Amount",
      value: formatCurrency(data?.customer_details?.pending_amount),
      color: "#ff9800",
      bgColor: "#fff8e1",
    },
    {
      icon: <PaymentsIcon />,
      label: "Completed Payments",
      value: `${summary.completedCount} of ${summary.totalCount}`,
      color: "#2196f3",
      bgColor: "#e3f2fd",
    },
  ];

  if (!paymentPlan.length) {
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
          <AccountBalanceIcon sx={{ color: "#667eea", fontSize: "32px" }} />
          Payment Plan Details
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
        <AccountBalanceIcon sx={{ color: "#667eea", fontSize: "32px" }} />
        Payment Plan Details
      </Typography>

      {/* Summary Section */}
      <SectionCard
        title="Payment Summary"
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
              ? "All payments completed successfully"
              : `${summary.totalCount - summary.completedCount} payment${
                  summary.totalCount - summary.completedCount > 1 ? "s" : ""
                } remaining`}
          </Typography>
        </Box>
      </SectionCard>

      {/* Payment Schedule Section */}
      <SectionCard
        title="Payment Schedule"
        icon={<DateRangeIcon sx={{ fontSize: "24px" }} />}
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
            aria-label="payment plan table"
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
                  Slab
                </TableCell>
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
                  Title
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
                  Type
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
                  Tax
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
                  Total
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
                  Status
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
                  Due Date
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paymentPlan.map((row, index) => {
                const statusConfig = getStatusConfig(row.status);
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
                      sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
                    >
                      <Chip
                        label={row.id}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontWeight: 600,
                          borderColor: "#667eea",
                          color: "#667eea",
                        }}
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        py: 1.5,
                        px: 2,
                        borderBottom: "1px solid #ecf0f1",
                        maxWidth: "200px",
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: "#2c3e50" }}
                      >
                        {row.title}
                      </Typography>
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
                    >
                      <Chip
                        label={row.type}
                        size="small"
                        variant="filled"
                        sx={{
                          backgroundColor: "#f0f4ff",
                          color: "#667eea",
                          fontWeight: 500,
                          border: "none",
                        }}
                      />
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: "#666" }}
                      >
                        {formatCurrency(row.amount)}
                      </Typography>
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: "#e91e63" }}
                      >
                        {formatCurrency(row.gst_amount)}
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
                        {formatCurrency(row.total_amount)}
                      </Typography>
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
                    >
                      <Chip
                        icon={statusConfig.icon}
                        label={row.status || "Pending"}
                        color={statusConfig.color}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          fontSize: "12px",
                          textTransform: "capitalize",
                        }}
                      />
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 500, color: "#666" }}
                      >
                        {formatDate(row.estimated_date)}
                      </Typography>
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

export default PaymentPlanDetails;
