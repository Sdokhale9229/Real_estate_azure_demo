import React, { useState, useEffect } from "react";
import {
  Button,
  IconButton,
  Modal,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Box,
  Divider,
  Card,
  CardContent,
  Grid,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import SecurityIcon from "@mui/icons-material/Security";
import PaymentIcon from "@mui/icons-material/Payment";
import { useParams } from "react-router-dom";
import { user } from "../../../../common_component/CurrentUserDetails";

const Action = () => {
  const [SnackbarOpen, setSnackbarOpen] = useState(false);
  const [SnackbarSeverity, setSnackbarSeverity] = useState("success");
  const [SnackbarMessage, setSnackbarMessage] = useState("");

  const params = useParams();
  const { customerId } = params;
  // const { setData } = useBookingDetailsContext(); // Removed
  const [recordTransaction, setRecordTransaction] = useState(false);

  // New state for the new form fields
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState("");
  const [paymentCategory, setPaymentCategory] = useState("non_gst");
  const [demandDraftPlanId, setDemandDraftPlanId] = useState("");
  const [chequeNo, setChequeNo] = useState("");
  const [accountNo, setAccountNo] = useState("");
  // Renamed from chequeDate and initialized with today's date
  const [transactionDate, setTransactionDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [bankName, setBankName] = useState("");
  const [remark, setRemark] = useState("");
  const [paymentType, setPaymentType] = useState("Part Payment");
  const [leadId, setLeadId] = useState(""); 
  // const [generateReceipt, setGenerateReceipt] = useState(true); // Removed state

  // State to store customer plans for the dropdown
  const [customerPlans, setCustomerPlans] = useState([]);

  // Fetch lead_id on component load
  useEffect(() => {
    const fetchLeadId = async () => {
      if (!customerId) return;
      try {
        const response = await fetch(
          "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/customer_details/get_customer_details.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ customer_id: customerId }),
          }
        );
        const data = await response.json();
        if (response.ok && data.status === 200 && data.data.customer_details) {
          setLeadId(data.data.customer_details.lead_id);
        } else {
          throw new Error(data.message || "Failed to fetch lead ID");
        }
      } catch (error) {
        console.error(error);
        setSnackbarMessage("Failed to fetch customer data (Lead ID).");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    };

    fetchLeadId();
  }, [customerId]); 


  useEffect(() => {
    const fetchCustomerPlans = async () => {
      if (!customerId) return;
      try {
        const response = await fetch(
          `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/get_customer_plans.php?customer_id=${customerId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        if (response.ok && data.status === 200) {
          setCustomerPlans(data.data.plans || []);
        } else {
          throw new Error(data.message || "Failed to fetch customer plans");
        }
      } catch (error) {
        console.error(error);
        setSnackbarMessage("Failed to fetch customer plans.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    };

    if (recordTransaction) {
      fetchCustomerPlans();
    }
  }, [recordTransaction, customerId]);

  const handleUpdate = () => {
    console.log("update clicked");
  };

  const handleRecord = () => {
    setRecordTransaction(!recordTransaction);
  };

  const clearForm = () => {
    setAmount("");
    setMode("");
    setPaymentCategory("non_gst");
    setDemandDraftPlanId("");
    setChequeNo("");
    setAccountNo("");
    // Reset transactionDate to today
    setTransactionDate(new Date().toISOString().split("T")[0]);
    setBankName("");
    setRemark("");
    setPaymentType("Part Payment");
    // setGenerateReceipt(true); // Removed
  };

  const handleSave = async () => {
    const payload = {
      customer_id: parseInt(customerId),
      amount: parseFloat(amount),
      payment_type: paymentType,
      mode: mode,
      emp_id: user.emp_id,
      payment_category: paymentCategory,
      demand_draft_plan_id: parseInt(demandDraftPlanId),
      lead_id: leadId, 
      
      // Always include these fields
      account_no: accountNo,
      bank_name: bankName,
      cheque_date: transactionDate, // Send transactionDate as cheque_date

      // Conditionally add cheque_no
      ...(mode === "Cheque" && { cheque_no: chequeNo }),
      
      remark: remark,
      generate_receipt: true, 
      isSign: 1, 
    };

    try {
      const response = await fetch(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/letters/record_transaction.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }
      
      // await fetchCustomerDetails(); // Removed as requested
      setSnackbarMessage("Transaction Recorded Successfully");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      setRecordTransaction(false); // Close modal on success
      clearForm(); // Clear form fields
    } catch (error) {
      console.error(error);
      setSnackbarMessage(error.message || "An error occurred, please try again later.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  // Removed fetchCustomerDetails function as requested
  // const fetchCustomerDetails = async () => { ... };

  // Reusable components (matching other components style)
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

  const ActionCard = ({
    icon,
    title,
    description,
    onClick,
    color,
    bgColor,
  }) => (
    <Card
      sx={{
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        borderRadius: "16px",
        border: "1px solid rgba(0, 0, 0, 0.04)",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
        transition: "all 0.3s ease",
        cursor: "pointer",
        height: "100%",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.15)",
          borderColor: color,
        },
      }}
      onClick={onClick}
    >
      <CardContent sx={{ padding: "24px !important", textAlign: "center" }}>
        <Box
          sx={{
            backgroundColor: bgColor,
            borderRadius: "16px",
            padding: "16px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "16px",
            transition: "all 0.3s ease",
          }}
        >
          {React.cloneElement(icon, {
            sx: { fontSize: "32px", color: color },
          })}
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "700",
            color: "#333",
            marginBottom: "8px",
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#666",
            lineHeight: 1.5,
          }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );

  const inputFieldStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      background: "rgba(255, 255, 255, 0.9)",
      transition: "all 0.3s ease",
      "& fieldset": {
        borderColor: "rgba(102, 126, 234, 0.2)",
        borderWidth: "2px",
      },
      "&:hover fieldset": {
        borderColor: "rgba(102, 126, 234, 0.4)",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#667eea",
        boxShadow: "0 0 0 3px rgba(102, 126, 234, 0.1)",
      },
    },
    "& .MuiInputLabel-root": {
      fontWeight: "600",
      "&.Mui-focused": {
        color: "#667eea",
      },
    },
  };

  const formControlStyle = {
    ...inputFieldStyle,
    minWidth: 120,
    "& .MuiInputLabel-root": {
      fontWeight: "600",
      "&.Mui-focused": {
        color: "#667eea",
      },
    },
    "& .MuiSelect-select": {
      borderRadius: "12px",
    },
  };

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        open={SnackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={SnackbarSeverity}
          sx={{ width: "100%" }}
        >
          {SnackbarMessage}
        </Alert>
      </Snackbar>

      <Box>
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
          <FlashOnIcon sx={{ color: "#667eea", fontSize: "32px" }} />
          Quick Actions
        </Typography>

        <SectionCard
          title="Available Actions"
          icon={<SecurityIcon sx={{ fontSize: "24px" }} />}
          gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        >
          <Typography
            variant="body1"
            sx={{
              color: "#666",
              marginBottom: "24px",
              textAlign: "center",
              fontSize: "16px",
            }}
          >
            Manage booking details and record new transactions efficiently
          </Typography>

          <Grid
            container
            spacing={3}
            justifyContent="center"
            alignItems="center"
          >
            <Grid item xs={12} md={6}>
              <ActionCard
                icon={<PaymentIcon />}
                title="Record Transaction"
                description="Add new payment transactions and update financial records"
                onClick={handleRecord}
                color="#4ecdc4"
                bgColor="#f0fdfc"
              />
            </Grid>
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
            <SecurityIcon sx={{ color: "#667eea" }} />
            <Typography
              variant="body2"
              sx={{
                color: "#667eea",
                fontWeight: 600,
              }}
            >
              All actions are logged and require appropriate permissions
            </Typography>
          </Box>
        </SectionCard>
      </Box>

      {/* Enhanced Modal */}
      {recordTransaction && (
        <Modal
          open={recordTransaction}
          sx={{
            backdropFilter: "blur(8px)",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "90%",
              maxWidth: "900px",
              maxHeight: "90vh",
              overflowY: "auto",
              bgcolor: "background.paper",
              borderRadius: "24px",
              boxShadow: "0 24px 64px rgba(0, 0, 0, 0.2)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            }}
          >
            {/* Modal Header */}
            <Box
              sx={{
                background: "linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)",
                padding: "24px 32px",
                borderRadius: "24px 24px 0 0",
                color: "white",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <PaymentIcon sx={{ fontSize: "28px" }} />
                <Box>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: "700", marginBottom: "4px" }}
                  >
                    Record New Transaction
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Enter transaction details for processing
                  </Typography>
                </Box>
              </Box>
              <IconButton
                onClick={() => setRecordTransaction(false)}
                sx={{
                  color: "white",
                  background: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(8px)",
                  "&:hover": {
                    background: "rgba(255, 255, 255, 0.25)",
                  },
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            {/* Modal Content */}
            <Box sx={{ padding: "32px" }}>
              {/* Payment Details Section */}
              <Box sx={{ marginBottom: "32px" }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "700",
                    color: "#333",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <PaymentIcon sx={{ color: "#4ecdc4", fontSize: "20px" }} />
                  Payment Details
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <TextField
                      label="Amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      variant="outlined"
                      placeholder="Enter Amount"
                      type="number"
                      fullWidth
                      required
                      sx={inputFieldStyle}
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth required sx={formControlStyle}>
                      <InputLabel id="payment-type-label">
                        Payment Type
                      </InputLabel>
                      <Select
                        labelId="payment-type-label"
                        value={paymentType}
                        label="Payment Type"
                        onChange={(e) => setPaymentType(e.target.value)}
                      >
                        <MenuItem value="Part Payment">Part Payment</MenuItem>
                        {/* <MenuItem value="Full Payment">Full Payment</MenuItem>
                        <MenuItem value="Booking Amount">
                          Booking Amount
                        </MenuItem> */}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth required sx={formControlStyle}>
                      <InputLabel id="mode-label">Mode</InputLabel>
                      <Select
                        labelId="mode-label"
                        value={mode}
                        label="Mode"
                        onChange={(e) => setMode(e.target.value)}
                        required
                      >
                        <MenuItem value="Cheque">Cheque</MenuItem>
                        <MenuItem value="RTGS">RTGS</MenuItem>
                        <MenuItem value="NEFT">NEFT</MenuItem>
                        <MenuItem value="Cash">Cash</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth required sx={formControlStyle}>
                      <InputLabel id="payment-category-label">
                        Payment Category
                      </InputLabel>
                      <Select
                        labelId="payment-category-label"
                        value={paymentCategory}
                        label="Payment Category"
                        onChange={(e) => setPaymentCategory(e.target.value)}
                        required
                      >
                        <MenuItem value="non_gst">Non-GST</MenuItem>
                        <MenuItem value="gst">GST</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={8}>
                    <FormControl fullWidth required sx={formControlStyle}>
                      <InputLabel id="payment-plan-label">
                        Payment Plan
                      </InputLabel>
                      <Select
                        labelId="payment-plan-label"
                        value={demandDraftPlanId}
                        label="Payment Plan"
                        onChange={(e) => setDemandDraftPlanId(e.target.value)}
                        required
                      >
                        {customerPlans.length === 0 ? (
                          <MenuItem disabled>Loading plans...</MenuItem>
                        ) : (
                          customerPlans.map((plan) => (
                            <MenuItem key={plan.id} value={plan.id}>
                              {plan.title} (₹{plan.total_amount})
                            </MenuItem>
                          ))
                        )}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
              </Box>

              {/* Bank Information Section (Now always visible) */}
              <Box sx={{ marginBottom: "32px" }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "700",
                    color: "#333",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <TrendingUpIcon
                    sx={{ color: "#ff9800", fontSize: "20px" }}
                  />
                  Bank & Transaction Details
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Bank Name"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      variant="outlined"
                      placeholder="Enter Bank Name"
                      fullWidth
                      required
                      sx={inputFieldStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Account Number"
                      value={accountNo}
                      onChange={(e) => setAccountNo(e.target.value)}
                      variant="outlined"
                      placeholder="Enter Account Number"
                      type="number"
                      fullWidth
                      required
                      sx={inputFieldStyle}
                    />
                  </Grid>
                  
                  {/* Renamed from Cheque Date, now always visible */}
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Transaction Date" 
                      value={transactionDate}
                      onChange={(e) => setTransactionDate(e.target.value)}
                      variant="outlined"
                      type="date"
                      fullWidth
                      required
                      InputLabelProps={{ shrink: true }}
                      sx={inputFieldStyle}
                    />
                  </Grid>

                  {/* Cheque Number is still conditional */}
                  {mode === "Cheque" && (
                    <Grid item xs={12} md={6}>
                      <TextField
                        label="Cheque Number"
                        value={chequeNo}
                        onChange={(e) => setChequeNo(e.target.value)}
                        variant="outlined"
                        placeholder="Enter Cheque Number"
                        type="number"
                        fullWidth
                        required
                        sx={inputFieldStyle}
                      />
                    </Grid>
                  )}
                </Grid>
              </Box>

              {/* Additional Information Section */}
              <Box sx={{ marginBottom: "32px" }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "700",
                    color: "#333",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <EditIcon sx={{ color: "#9c27b0", fontSize: "20px" }} />
                  Additional Information
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      label="Remark"
                      value={remark}
                      onChange={(e) => setRemark(e.target.value)}
                      variant="outlined"
                      placeholder="Enter a remark"
                      fullWidth
                      multiline
                      rows={3}
                      required
                      sx={inputFieldStyle}
                    />
                  </Grid>
                  {/* Removed Generate Receipt Checkbox */}
                </Grid>
              </Box>

              <Divider sx={{ marginBottom: "24px" }} />

              {/* Action Buttons */}
              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
                <Button
                  onClick={() => setRecordTransaction(false)}
                  sx={{
                    borderRadius: "12px",
                    padding: "12px 24px",
                    color: "#666",
                    border: "2px solid #e0e0e0",
                    fontWeight: "600",
                    textTransform: "none",
                    "&:hover": {
                      background: "#f5f5ff",
                      borderColor: "#c9d1fd",
                    },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  startIcon={<SaveIcon />}
                  disabled={
                    !amount ||
                    !paymentType ||
                    !mode ||
                    !paymentCategory ||
                    !demandDraftPlanId ||
                    !bankName ||
                    !accountNo ||
                    !transactionDate ||
                    !remark ||
                    !leadId || // Added check for leadId
                    (mode === "Cheque" && !chequeNo)
                  }
                  sx={{
                    background:
                      "linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)",
                    borderRadius: "12px",
                    color: "#fff",
                    height: "48px",
                    padding: "0 24px",
                    fontSize: "16px",
                    fontWeight: "600",
                    textTransform: "none",
                    boxShadow: "0 4px 16px rgba(78, 205, 196, 0.3)",
                    transition: "all 0.3s cubic-bezier(0.4, 0.2, 1)",
                    minWidth: "160px",
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #26c6da 0%, #00acc1 100%)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 24px rgba(78, 205, 196, 0.4)",
                    },
                    "&:active": {
                      transform: "translateY(0px)",
                    },
                    "&:disabled": {
                      background: "#bdc3c7",
                      boxShadow: "none",
                      color: "#7f8c8d"
                    }
                  }}
                >
                  Save Transaction
                </Button>
              </Box>
            </Box>
          </Box>
        </Modal>
      )}
    </>
  );
};

export default Action;
