import React, { useState, useEffect } from "react";
import { Box, Stack, Typography, Select, MenuItem, Chip } from "@mui/material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Paper,
  Button,
  Card,
  CardContent,
  CircularProgress,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import NoDataAvailable from "../Pages/PreSales/PresalesComponent/NoDataAvailable";

// Register necessary components for charts
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Modern chart options with improved styling
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top",
      labels: {
        usePointStyle: true,
        padding: 20,
        font: {
          size: 12,
          weight: "500",
        },
      },
    },
    tooltip: {
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      titleColor: "#fff",
      bodyColor: "#fff",
      borderColor: "rgba(255, 255, 255, 0.1)",
      borderWidth: 1,
      cornerRadius: 8,
      padding: 12,
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
        font: {
          size: 11,
        },
        color: "#6B7280",
      },
    },
    y: {
      grid: {
        color: "rgba(0, 0, 0, 0.05)",
        lineWidth: 1,
      },
      ticks: {
        font: {
          size: 11,
        },
        color: "#6B7280",
      },
    },
  },
  elements: {
    point: {
      radius: 4,
      hoverRadius: 6,
      borderWidth: 2,
      backgroundColor: "#fff",
    },
    line: {
      borderWidth: 3,
    },
  },
};

export default function TopLeadsAndLeadsbyCountry() {
  // State for transactions
  const [transactions, setTransactions] = useState([]);
  const [transactionsLoading, setTransactionsLoading] = useState(true);
  const [transactionsError, setTransactionsError] = useState(null);

  // State for Customer Statistics (Sales)
  const [customerStatistics, setCustomerStatistics] = useState(null);
  const [customerLoading, setCustomerLoading] = useState(true);
  const [customerError, setCustomerError] = useState(null);

  // State for Transaction Monthly Statistics (Bookings)
  const [transactionMonthlyStats, setTransactionMonthlyStats] = useState(null);
  const [transactionMonthlyLoading, setTransactionMonthlyLoading] =
    useState(true);
  const [transactionMonthlyError, setTransactionMonthlyError] = useState(null);

  const [timePeriod, setTimePeriod] = useState("Monthly");

  // Fetch Customer Statistics (for Sales chart)
  useEffect(() => {
    const fetchCustomerStatistics = async () => {
      try {
        setCustomerLoading(true);
        const response = await fetch(
          "https://uponlytech.com/uponly_one_realestate_uat_backend/api/analytics_dashboard/customer_chart_api.php",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Accept: "*/*",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch customer statistics");
        }

        const result = await response.json();

        if (result.status === "success" && result.data) {
          setCustomerStatistics(result.data);
          setCustomerError(null);
        } else {
          throw new Error(result.message || "Failed to load customer data");
        }
      } catch (err) {
        console.error("Error fetching customer statistics:", err);
        setCustomerError(err.message);
        setCustomerStatistics(null);
      } finally {
        setCustomerLoading(false);
      }
    };

    fetchCustomerStatistics();
  }, []);

  // Fetch Transaction Monthly Statistics (for Bookings chart)
  useEffect(() => {
    const fetchTransactionMonthlyStats = async () => {
      try {
        setTransactionMonthlyLoading(true);
        const response = await fetch(
          "https://uponlytech.com/uponly_one_realestate_uat_backend/api/analytics_dashboard/transactions_monthly_chart_api.php",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Accept: "*/*",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch transaction statistics");
        }

        const result = await response.json();

        if (result.status === "success" && result.data) {
          setTransactionMonthlyStats(result.data);
          setTransactionMonthlyError(null);
        } else {
          throw new Error(result.message || "Failed to load transaction data");
        }
      } catch (err) {
        console.error("Error fetching transaction monthly statistics:", err);
        setTransactionMonthlyError(err.message);
        setTransactionMonthlyStats(null);
      } finally {
        setTransactionMonthlyLoading(false);
      }
    };

    fetchTransactionMonthlyStats();
  }, []);

  // Fetch transactions table data
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setTransactionsLoading(true);
        const response = await fetch(
          "https://uponlytech.com/uponly_one_realestate_uat_backend/api/analytics_dashboard/transactions_api.php"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch transactions");
        }

        const data = await response.json();
        setTransactions(Array.isArray(data) ? data : []);
        setTransactionsError(null);
      } catch (err) {
        console.error("Error fetching transactions:", err);
        setTransactionsError(err.message);
        setTransactions([]);
      } finally {
        setTransactionsLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // Helper function to determine status color and variant
  const getStatusChip = (status) => {
    const statusLower = status?.toLowerCase() || "";
    const statusConfig = {
      completed: { color: "#10B981", bg: "#ECFDF5", label: "Completed" },
      cleared: { color: "#10B981", bg: "#ECFDF5", label: "Cleared" },
      pending: { color: "#F59E0B", bg: "#FFFBEB", label: "Pending" },
      rejected: { color: "#EF4444", bg: "#FEF2F2", label: "Rejected" },
      success: { color: "#10B981", bg: "#ECFDF5", label: "Success" },
      failed: { color: "#EF4444", bg: "#FEF2F2", label: "Failed" },
    };

    const config = statusConfig[statusLower] || {
      color: "#6B7280",
      bg: "#F9FAFB",
      label: status || "N/A",
    };

    return (
      <Chip
        label={config.label}
        size="small"
        sx={{
          backgroundColor: config.bg,
          color: config.color,
          fontWeight: "600",
          fontSize: "11px",
          height: "24px",
          borderRadius: "6px",
          textTransform: "capitalize",
        }}
      />
    );
  };

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Format amount helper
  const formatAmount = (amount) => {
    if (!amount) return "N/A";
    return `₹${parseFloat(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigals: 2,
    })}`;
  };

  const handleTimePeriodChange = (event) => {
    setTimePeriod(event.target.value);
  };

  return (
    <Box
      sx={{ padding: "24px", backgroundColor: "#F8FAFC", minHeight: "100vh" }}
    >
      {/* Statistics Charts Section */}
      <Stack
        direction={{ xs: "column", lg: "row" }}
        spacing={3}
        sx={{ marginBottom: "32px" }}
      >
        {/* Customer Statistics Card (Sales) */}
        <Card
          sx={{
            flex: 1,
            borderRadius: "16px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            border: "1px solid #E5E7EB",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ padding: "24px" }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ marginBottom: "24px" }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#111827",
                  letterSpacing: "-0.025em",
                }}
              >
                Customer Booking Statistics
              </Typography>
              {/* <Select
                value={timePeriod}
                onChange={handleTimePeriodChange}
                size="small"
                sx={{
                  minWidth: "120px",
                  borderRadius: "8px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#D1D5DB",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#9CA3AF",
                  },
                }}
              >
                <MenuItem value="Daily">Daily</MenuItem>
                <MenuItem value="Weekly">Weekly</MenuItem>
                <MenuItem value="Monthly">Monthly</MenuItem>
                <MenuItem value="Yearly">Yearly</MenuItem>
              </Select> */}
            </Stack>
            <Box sx={{ height: "300px", width: "100%" }}>
              {customerLoading ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <CircularProgress size={40} />
                </Box>
              ) : customerError ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <Typography sx={{ color: "#EF4444", fontSize: "14px" }}>
                    Error: {customerError}
                  </Typography>
                </Box>
              ) : customerStatistics ? (
                <Line
                  data={{
                    labels: customerStatistics.labels || [],
                    datasets: [
                      {
                        ...(customerStatistics.datasets?.[0] || {}),
                        label: "Customers",
                        fill: false,
                        borderColor: "#6366F1",
                        backgroundColor: "#6366F1",
                        tension: 0.4,
                      },
                    ],
                  }}
                  options={chartOptions}
                />
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <Typography sx={{ color: "#6B7280", fontSize: "14px" }}>
                    No data available
                  </Typography>
                </Box>
              )}
            </Box>
          </CardContent>
        </Card>

        {/* Transaction Monthly Statistics Card (Bookings) */}
        <Card
          sx={{
            flex: 1,
            borderRadius: "16px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            border: "1px solid #E5E7EB",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ padding: "24px" }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ marginBottom: "24px" }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#111827",
                  letterSpacing: "-0.025em",
                }}
              >
                Transaction Statistics
              </Typography>
              {/* <Select
                value={timePeriod}
                onChange={handleTimePeriodChange}
                size="small"
                sx={{
                  minWidth: "120px",
                  borderRadius: "8px",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#D1D5DB",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#9CA3AF",
                  },
                }}
              >
                <MenuItem value="Daily">Daily</MenuItem>
                <MenuItem value="Weekly">Weekly</MenuItem>
                <MenuItem value="Monthly">Monthly</MenuItem>
                <MenuItem value="Yearly">Yearly</MenuItem>
              </Select> */}
            </Stack>
            <Box sx={{ height: "300px", width: "100%" }}>
              {transactionMonthlyLoading ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <CircularProgress size={40} />
                </Box>
              ) : transactionMonthlyError ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <Typography sx={{ color: "#EF4444", fontSize: "14px" }}>
                    Error: {transactionMonthlyError}
                  </Typography>
                </Box>
              ) : transactionMonthlyStats ? (
                <Line
                  data={{
                    labels: transactionMonthlyStats.labels || [],
                    datasets: [
                      {
                        ...(transactionMonthlyStats.datasets?.[0] || {}),
                        label: "Transactions",
                        fill: false,
                        borderColor: "#10B981",
                        backgroundColor: "#10B981",
                        tension: 0.4,
                      },
                    ],
                  }}
                  options={chartOptions}
                />
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100%",
                  }}
                >
                  <Typography sx={{ color: "#6B7280", fontSize: "14px" }}>
                    No data available
                  </Typography>
                </Box>
              )}
            </Box>
          </CardContent>
        </Card>
      </Stack>

      {/* Transactions Table Section */}
      <Card
        sx={{
          borderRadius: "16px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #E5E7EB",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ padding: "0" }}>
          <Box sx={{ padding: "24px 24px 16px 24px" }}>
            <Typography
              variant="h6"
              sx={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#111827",
                letterSpacing: "-0.025em",
              }}
            >
              Latest Transactions
            </Typography>
          </Box>

          <TableContainer>
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
                  <TableCell
                    sx={{
                      fontWeight: "600",
                      color: "#374151",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      padding: "16px 24px",
                      borderBottom: "1px solid #E5E7EB",
                    }}
                  >
                    Transaction ID
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: "600",
                      color: "#374151",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      padding: "16px 24px",
                      borderBottom: "1px solid #E5E7EB",
                    }}
                  >
                    Customer ID
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: "600",
                      color: "#374151",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      padding: "16px 24px",
                      borderBottom: "1px solid #E5E7EB",
                    }}
                  >
                    Payment Type
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: "600",
                      color: "#374151",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      padding: "16px 24px",
                      borderBottom: "1px solid #E5E7EB",
                    }}
                  >
                    Amount
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: "600",
                      color: "#374151",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      padding: "16px 24px",
                      borderBottom: "1px solid #E5E7EB",
                    }}
                  >
                    Mode
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: "600",
                      color: "#374151",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      padding: "16px 24px",
                      borderBottom: "1px solid #E5E7EB",
                    }}
                  >
                    Transaction Date
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: "600",
                      color: "#374151",
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      padding: "16px 24px",
                      borderBottom: "1px solid #E5E7EB",
                    }}
                  >
                    Check Status
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactionsLoading ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      sx={{
                        textAlign: "center",
                        padding: "48px 24px",
                        borderBottom: "none",
                      }}
                    >
                      <CircularProgress size={40} />
                      <Typography
                        sx={{
                          marginTop: "16px",
                          color: "#6B7280",
                          fontSize: "14px",
                        }}
                      >
                        Loading transactions...
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : transactionsError ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      sx={{
                        textAlign: "center",
                        padding: "48px 24px",
                        borderBottom: "none",
                      }}
                    >
                      <Typography sx={{ color: "#EF4444", fontSize: "14px" }}>
                        Error loading transactions: {transactionsError}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : transactions && transactions.length > 0 ? (
                  transactions.map((transaction, index) => (
                    <TableRow
                      key={transaction.transaction_id || index}
                      sx={{
                        "&:hover": {
                          backgroundColor: "#F9FAFB",
                        },
                        "&:last-child td": {
                          borderBottom: "none",
                        },
                      }}
                    >
                      <TableCell
                        sx={{
                          padding: "16px 24px",
                          borderBottom: "1px solid #F3F4F6",
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#6366F1",
                        }}
                      >
                        {transaction.transaction_id || "N/A"}
                      </TableCell>
                      <TableCell
                        sx={{
                          padding: "16px 24px",
                          borderBottom: "1px solid #F3F4F6",
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            fontSize: "14px",
                            fontWeight: "600",
                            color: "#111827",
                          }}
                        >
                          {transaction.customer_id || "N/A"}
                        </Typography>
                      </TableCell>
                      <TableCell
                        sx={{
                          padding: "16px 24px",
                          borderBottom: "1px solid #F3F4F6",
                          fontSize: "14px",
                          color: "#6B7280",
                        }}
                      >
                        {transaction.payment_type || "N/A"}
                      </TableCell>
                      <TableCell
                        sx={{
                          padding: "16px 24px",
                          borderBottom: "1px solid #F3F4F6",
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#111827",
                        }}
                      >
                        {formatAmount(transaction.amount)}
                      </TableCell>
                      <TableCell
                        sx={{
                          padding: "16px 24px",
                          borderBottom: "1px solid #F3F4F6",
                          fontSize: "14px",
                          color: "#6B7280",
                          textTransform: "capitalize",
                        }}
                      >
                        {transaction.mode || "N/A"}
                      </TableCell>
                      <TableCell
                        sx={{
                          padding: "16px 24px",
                          borderBottom: "1px solid #F3F4F6",
                          fontSize: "14px",
                          color: "#6B7280",
                        }}
                      >
                        {formatDate(transaction.created_at)}
                      </TableCell>
                      <TableCell
                        sx={{
                          padding: "16px 24px",
                          borderBottom: "1px solid #F3F4F6",
                        }}
                      >
                        {transaction.check_status ? (
                          getStatusChip(transaction.check_status)
                        ) : (
                          <Typography
                            sx={{ color: "#6B7280", fontSize: "14px" }}
                          >
                            N/A
                          </Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      sx={{
                        textAlign: "center",
                        padding: "48px 24px",
                        borderBottom: "none",
                      }}
                    >
                      <NoDataAvailable text={"No Transactions Available"} />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
