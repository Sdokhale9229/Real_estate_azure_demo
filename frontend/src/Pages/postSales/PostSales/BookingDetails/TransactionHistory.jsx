import React, { useMemo, useState } from "react";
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
  Chip,
  Grid,
  IconButton,
  Collapse,
  Snackbar,
  Alert,
} from "@mui/material";
import { useBookingDetailsContext } from "./BookingDetailsContext";
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import HistoryIcon from "@mui/icons-material/History";
import PaymentsIcon from "@mui/icons-material/Payments";
import DateRangeIcon from "@mui/icons-material/DateRange";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { user } from "../../../../common_component/CurrentUserDetails";

// --- ADDED: Import for useParams ---
import { useParams } from "react-router-dom";

// --- ADDED: Import your PdfModal component ---
// *** (Adjust the path as needed) ***
import PdfModal from "./PdfModal";

const TransactionHistory = () => {
  const { data } = useBookingDetailsContext();
  const transactions = data?.TransactionHistory || [];

  // --- CHANGED: Get customerId from URL params ---
  const params = useParams();
  const { customerId } = params;

  // --- MODIFIED: leadId is optional and comes from context ---
  const leadId = data?.BookingDetails?.lead_id;

  const [expandedRow, setExpandedRow] = React.useState(null);

  const [modalState, setModalState] = React.useState({
    open: false,
    pdfUrl: null,
    letterType: "receipt",
    customerId: null,
  });
  const [toast, setToast] = React.useState({
    open: false,
    message: "",
    severity: "info",
  });

  const handleToastClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setToast({ ...toast, open: false });
  };

  console.log("Transaction History Data:", transactions);

  // Format currency
  const formatCurrency = (amount) => {
    // ... (no change)
    if (!amount || amount === "-") return "-";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Format date with validation
  const formatDate = (dateString) => {
    // ... (no change)
    if (!dateString || dateString === "-") return "-";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateForAPI = (dateString) => {
    // ... (no change)
    if (!dateString || dateString === "-") return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-GB"); // "en-GB" gives dd/mm/yyyy
  };

  // Get transaction summary using useMemo
  const summary = useMemo(() => {
    // ... (no change)
    if (!transactions.length)
      return {
        total: 0,
        count: 0,
        completed: 0,
        pending: 0,
        latestDate: null,
      };

    return transactions.reduce(
      (acc, transaction) => {
        const amount = parseFloat(transaction.amount) || 0;
        acc.total += amount;
        acc.count++;
        if (transaction.check_status?.toLowerCase() === "cleared") {
          acc.completed++;
        } else {
          acc.pending++;
        }
        if (transaction.clearing_due) {
          const date = new Date(transaction.clearing_due);
          if (!isNaN(date.getTime())) {
            if (!acc.latestDate || date > new Date(acc.latestDate)) {
              acc.latestDate = transaction.clearing_due;
            }
          }
        }
        return acc;
      },
      { total: 0, count: 0, completed: 0, pending: 0, latestDate: null }
    );
  }, [transactions]);

  // Get payment mode icon
  const getPaymentModeIcon = (mode) => {
    // ... (no change)
    const modeLower = mode?.toLowerCase() || "";
    if (modeLower.includes("check") || modeLower.includes("cheque")) {
      return <PaymentsIcon sx={{ color: "#5c6bc0" }} />;
    }
    if (
      modeLower.includes("card") ||
      modeLower.includes("credit") ||
      modeLower.includes("debit")
    ) {
      return <CreditCardIcon sx={{ color: "#ec407a" }} />;
    }
    if (modeLower.includes("cash")) {
      return <AccountBalanceWalletIcon sx={{ color: "#43a047" }} />;
    }
    if (
      modeLower.includes("bank") ||
      modeLower.includes("transfer") ||
      modeLower.includes("rtgs") ||
      modeLower.includes("neft")
    ) {
      return <AccountBalanceIcon sx={{ color: "#fb8c00" }} />;
    }
    return <PaymentsIcon sx={{ color: "#5c6bc0" }} />;
  };

  // Get status configuration
  const getStatusConfig = (status) => {
    // ... (no change)
    const statusLower = status?.toLowerCase() || "";
    if (statusLower === "cleared") {
      return {
        icon: <CheckCircleOutlineIcon />,
        color: "success",
        textColor: "#4caf50",
        bgColor: "#e8f5e9",
        text: "Cleared",
      };
    }
    if (statusLower === "bounced") {
      return {
        icon: <ErrorOutlineIcon />,
        color: "error",
        textColor: "#f44336",
        bgColor: "#ffebee",
        text: "Bounced",
      };
    }
    return {
      icon: <HistoryIcon />,
      color: "warning",
      textColor: "#ff9800",
      bgColor: "#fff3e0",
      text: status || "Pending",
    };
  };

  // Function to call API and show receipt
  const handleViewReceipt = async (transaction) => {

    // --- CHANGED: Guard clause now only checks for customerId ---
    if (!customerId) {
      setToast({
        open: true,
        message: "Error: Missing customer ID from URL.",
        severity: "error",
      });
      return;
    }

    // 1. Open modal in loading state
    setModalState({
      open: true,
      pdfUrl: null,
      letterType: "receipt",
      customerId: customerId, // Pass the customerId from params
    });

    // 2. Build API request body
    const apiBody = {
      customer_id: parseInt(customerId),
      payment_id: transaction.payment_id,
      company_id: 1,
      emp_id: user.emp_id,
      lead_id: leadId || null,
      amount: parseFloat(transaction.amount) || 0,
      payment_type: transaction.payment_type || "N/A",
      payment_mode: transaction.mode || "N/A",
      cheque_no: transaction.ref_no || "N/A",
      cheque_date: formatDateForAPI(transaction.instrument_due),
      bank_name: transaction.bank_name || "N/A",
      transaction_id: transaction.transaction_id || "N/A",
      isSign: 1,
    };

    try {
      const response = await fetch(
        "https://uponlytech.com//uponly_one_realestate_uat_backend/api/letters/generate_payment_receipt.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(apiBody),
        }
      );

      const result = await response.json();

      if (result.status && result.pdf_path) {
        // 3. On success, build full URL and set it
        const finalPdfUrl = `https://uponlytech.com/uponly_one_realestate_uat_backend/${result.pdf_path}`;
        setModalState((prev) => ({ ...prev, pdfUrl: finalPdfUrl }));
      } else {
        // 4. On API error, show message and close modal
        setToast({
          open: true,
          message: result.message || "Failed to generate receipt.",
          severity: "error",
        });
        setModalState({ open: false, pdfUrl: null }); // Close modal
      }
    } catch (error) {
      // 5. On network error, show message and close modal
      console.error("Receipt generation error:", error);
      setToast({
        open: true,
        message: "A network error occurred. Please try again.",
        severity: "error",
      });
      setModalState({ open: false, pdfUrl: null }); // Close modal
    }
  };

  // Reusable components
  const InfoCard = ({ icon, label, value, color, bgColor }) => (
    // ... (no change)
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
    // ... (no change)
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
    // ... (no change)
    {
      icon: <PaymentsIcon />,
      label: "Total Transactions",
      value: summary.count,
      color: "#667eea",
      bgColor: "#f0f4ff",
    },
    {
      icon: <AccountBalanceWalletIcon />,
      label: "Total Amount",
      value: formatCurrency(summary.total),
      color: "#4caf50",
      bgColor: "#f0f9f0",
    },
    {
      icon: <CheckCircleOutlineIcon />,
      label: "Cleared Transactions",
      value: summary.completed,
      color: "#2196f3",
      bgColor: "#e3f2fd",
    },
    {
      icon: <DateRangeIcon />,
      label: "Latest Transaction",
      value: formatDate(summary.latestDate) || "None",
      color: "#ff9800",
      bgColor: "#fff8e1",
    },
  ];

  // Row component with expandable detail
  const TransactionRow = ({ transaction, index, isExpanded, onToggle }) => {
    // ... (no change)
    const statusConfig = getStatusConfig(transaction.check_status);

    return (
      <>
        <TableRow
          sx={{
            "&:hover": { backgroundColor: "#f8f9ff" },
            "&:last-child td": { border: 0 },
            transition: "background-color 0.2s ease",
            cursor: "pointer",
          }}
          onClick={() => onToggle(index)}
        >
          <TableCell sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton size="small">
                {isExpanded ? (
                  <KeyboardArrowUpIcon />
                ) : (
                  <KeyboardArrowDownIcon />
                )}
              </IconButton>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {transaction.account_no || "-"}
              </Typography>
            </Box>
          </TableCell>
          <TableCell sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}>
            <Chip
              label={transaction.transaction_type || "Standard"}
              size="small"
              sx={{
                backgroundColor: "#f0f4ff",
                color: "#667eea",
                fontWeight: 500,
                border: "none",
              }}
            />
          </TableCell>
          <TableCell sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {getPaymentModeIcon(transaction.mode)}
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {transaction.mode || "-"}
              </Typography>
            </Box>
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
              {formatCurrency(transaction.amount)}
            </Typography>
          </TableCell>
          <TableCell sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}>
            <Typography variant="body2" sx={{ fontWeight: 500, color: "#666" }}>
              {formatDate(transaction.clearing_due)}
            </Typography>
          </TableCell>
          <TableCell
            align="center"
            sx={{ py: 1.5, px: 2, borderBottom: "1px solid #ecf0f1" }}
          >
            <Chip
              icon={statusConfig.icon}
              label={statusConfig.text}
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
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                handleViewReceipt(transaction);
              }}
              title="View Receipt"
              sx={{
                color: "#667eea",
                "&:hover": { backgroundColor: "#f0f4ff" }
              }}
            >
              <ReceiptLongIcon />
            </IconButton>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell
            style={{ paddingBottom: 0, paddingTop: 0, border: "none" }}
            colSpan={7} // (Kept at 7)
          >
            <Collapse in={isExpanded} timeout="auto" unmountOnExit>
              <Box
                sx={{
                  margin: 2,
                  backgroundColor: "#f8f9fa",
                  p: 3,
                  borderRadius: "12px",
                  border: "1px solid #ecf0f1",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: "#333",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <TrendingUpIcon sx={{ color: "#667eea", fontSize: "20px" }} />
                  Transaction Details
                </Typography>
                <Grid container spacing={3}>
                  {/* ... (no change to grid items) ... */}
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#666",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Customer Account
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: "#333" }}
                    >
                      {transaction.customer_account_no || "-"}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#666",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Payment Type
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: "#333" }}
                    >
                      {transaction.payment_type || "-"}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#666",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Instrument Due
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: "#333" }}
                    >
                      {formatDate(transaction.instrument_due) || "-"}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#666",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Reference No
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: "#333" }}
                    >
                      {transaction.ref_no || "-"}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#666",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Balance
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: "#2196f3" }}
                    >
                      {formatCurrency(transaction.balance)}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#666",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Tax Amount
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: "#e91e63" }}
                    >
                      {formatCurrency(transaction.tax_amount)}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#666",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Tax Balance
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, color: "#9c27b0" }}
                    >
                      {formatCurrency(transaction.tax_balance)}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#666",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        display: "block",
                        mb: 1,
                      }}
                    >
                      Bouncing Charges
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: transaction.bouncing_charges
                          ? "#f44336"
                          : "#666",
                      }}
                    >
                      {formatCurrency(transaction.bouncing_charges) || "₹0"}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </Collapse>
          </TableCell>
        </TableRow>
      </>
    );
  };

  if (!transactions.length) {
    // ... (no change)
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
          <HistoryIcon sx={{ color: "#667eea", fontSize: "32px" }} />
          Transaction History
        </Typography>
        <NoDataAvailable />
      </>
    );
  }

  return (
    <Box>
      {/* ... (no change to header) ... */}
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
        <HistoryIcon sx={{ color: "#667eea", fontSize: "32px" }} />
        Transaction History
      </Typography>

      {/* ... (no change to summary section) ... */}
      <SectionCard
        title="Transaction Summary"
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
          <TrendingUpIcon sx={{ color: "#667eea" }} />
          <Typography
            variant="body1"
            sx={{
              color: "#667eea",
              fontWeight: 600,
            }}
          >
            {`${summary.count} transaction${summary.count > 1 ? "s" : ""
              } found with ${summary.completed} cleared and ${summary.pending
              } pending`}
          </Typography>
        </Box>
      </SectionCard>

      {/* ... (no change to Transaction Details card) ... */}
      <SectionCard
        title="Transaction Details"
        icon={<PaymentsIcon sx={{ fontSize: "24px" }} />}
        gradient="linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
      >
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: "none",
            border: "1px solid rgba(0, 0, 0, 0.08)",
            borderRadius: "12px",
            maxHeight: "600px",
            overflowY: "auto",
          }}
        >
          <Table
            sx={{ minWidth: 650 }}
            size="small"
            aria-label="transaction history table"
          >
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "#f8f9fa",
                  position: "sticky",
                  top: 0,
                  zIndex: 1,
                }}
              >
                {/* ... (no change to table headers) ... */}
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
                  Account No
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
                  Transaction Type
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
                  Payment Mode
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
                  sx={{
                    py: 1.5,
                    px: 2,
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#2c3e50",
                    borderBottom: "2px solid #ecf0f1",
                  }}
                >
                  Clearing Date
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
                  Receipt
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.map((transaction, index) => (
                <TransactionRow
                  key={index}
                  transaction={transaction}
                  index={index}
                  isExpanded={expandedRow === index}
                  onToggle={(idx) =>
                    setExpandedRow(expandedRow === idx ? null : idx)
                  }
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* ... (no change to status legend) ... */}
        <Box
          sx={{
            mt: 2,
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Chip
            icon={<CheckCircleOutlineIcon sx={{ fontSize: "16px" }} />}
            label="Cleared"
            color="success"
            size="small"
            sx={{ fontWeight: 600, fontSize: "12px" }}
          />
          <Chip
            icon={<ErrorOutlineIcon sx={{ fontSize: "16px" }} />}
            label="Bounced"
            color="error"
            size="small"
            sx={{ fontWeight: 600, fontSize: "12px" }}
          />
          <Chip
            icon={<HistoryIcon sx={{ fontSize: "16px" }} />}
            label="Pending"
            color="warning"
            size="small"
            sx={{ fontWeight: 600, fontSize: "12px" }}
          />
          <Typography
            variant="caption"
            sx={{
              color: "#666",
              display: "flex",
              alignItems: "center",
              fontStyle: "italic",
            }}
          >
            Click on any row to view detailed information
          </Typography>
        </Box>
      </SectionCard>

      {/* --- Modal and Snackbar components --- */}
      <PdfModal
        open={modalState.open}
        handleClose={() =>
          setModalState({ ...modalState, open: false, pdfUrl: null })
        }
        pdfUrl={modalState.pdfUrl}
        letterType={modalState.letterType}
        customerId={customerId} // <-- THIS IS THE CORRECTED LINE
      // planId is not needed for receipt
      />

      <Snackbar
        open={toast.open}
        autoHideDuration={6000}
        onClose={handleToastClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleToastClose}
          severity={toast.severity}
          sx={{ width: "100%", boxShadow: 6 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default TransactionHistory;