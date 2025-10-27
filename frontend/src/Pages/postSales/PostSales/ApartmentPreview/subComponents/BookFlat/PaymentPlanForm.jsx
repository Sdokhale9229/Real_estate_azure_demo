// src/components/PaymentPlanForm.jsx

import React, { useState, useRef, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Button,
  Checkbox,
  Container,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Tooltip,
  Snackbar,
  Alert,
  useTheme,
} from "@mui/material";
import {
  AddCircleOutline,
  Delete,
  Save,
  ExpandMore,
  ExpandLess,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";

const PaymentPlanForm = ({
  selectedPaymentPlan = [],
  selectedParkingPlan = [],
  selectedPaymentScheme = [],
  setPaymentPlans,
  flatAmount, // baseTotalAmount
}) => {
  const theme = useTheme();

  // Combine all payment plans into a single array
  const allPlans = [
    ...selectedPaymentPlan,
    ...selectedPaymentScheme,
    ...selectedParkingPlan,
  ];

  // State to manage the list of payment plans
  const [paymentPlans, setLocalPaymentPlans] = useState(allPlans);

  // State to manage form submission and validation
  const [isSubmitted, setIsSubmitted] = useState(false);

  // State and methods for Snackbar notifications
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarContent, setSnackbarContent] = useState({
    message: "",
    severity: "success",
  });

  // Ref for the "Select All" GST checkbox
  const selectAllGstRef = useRef();

  // Define column headers and keys
  const headers = [
    "Title",
    "Percentage (%)",
    "Amount ($)",
    "GST Applicable",
    "GST Percentage (%)",
    "GST Amount ($)",
    "Type",
    "Total Amount ($)",
    "Estimated Payment Date",
    "Action",
  ];

  const columnKeys = [
    "title",
    "percentage",
    "amount",
    "gstApplicable",
    "gstPercentage",
    "gstAmount",
    "type",
    "totalAmount",
    "estimatedPaymentDate",
    "action",
  ];

  // Define column widths
  const columnWidths = {
    title: { xs: "100px", sm: "120px" },
    percentage: { xs: "80px", sm: "100px" },
    amount: { xs: "100px", sm: "120px" },
    gstApplicable: { xs: "80px", sm: "100px" },
    gstPercentage: { xs: "70px", sm: "90px" },
    gstAmount: { xs: "70px", sm: "90px" },
    type: { xs: "100px", sm: "120px" },
    totalAmount: { xs: "100px", sm: "120px" },
    estimatedPaymentDate: { xs: "120px", sm: "140px" },
    action: { xs: "60px", sm: "80px" },
  };

  /**
   * Effect to synchronize local paymentPlans state when props change
   */
  useEffect(() => {
    console.log("This is rendering again and again 11");
    setLocalPaymentPlans([
      ...selectedPaymentPlan,
      ...selectedPaymentScheme,
      ...selectedParkingPlan,
    ]);
  }, [selectedPaymentPlan, selectedPaymentScheme, selectedParkingPlan]);

  /**
   * Function to handle individual input changes in the form.
   * It updates the corresponding field in the paymentPlans state and recalculates amounts.
   */
  const handleInputChange = (index, event) => {
    const { name, value, type, checked } = event.target;
    const updatedPlans = [...paymentPlans];
    const currentPlan = { ...updatedPlans[index] };

    if (name === "gstApplicable") {
      currentPlan[name] = checked;
    } else {
      currentPlan[name] = value;
    }

    // Parse numerical values
    const percentage = parseFloat(currentPlan.percentage) || 0;
    const gstPercentage = parseFloat(currentPlan.gstPercentage) || 0;

    // Calculate Amount based on Percentage and flatAmount
    const amount = (percentage / 100) * flatAmount;
    currentPlan.amount = isNaN(amount) ? "" : amount.toFixed(2);

    // Calculate GST Amount if applicable
    if (currentPlan.gstApplicable) {
      const calculatedGstAmount = (gstPercentage / 100) * amount;
      currentPlan.gstAmount = isNaN(calculatedGstAmount)
        ? ""
        : calculatedGstAmount.toFixed(2);
      currentPlan.totalAmount = isNaN(calculatedGstAmount)
        ? amount.toFixed(2)
        : (amount + calculatedGstAmount).toFixed(2);
    } else {
      currentPlan.gstAmount = "";
      currentPlan.totalAmount = amount.toFixed(2);
    }

    // Update the specific plan in the array
    updatedPlans[index] = currentPlan;
    setLocalPaymentPlans(updatedPlans);
    setPaymentPlans(updatedPlans); // Update parent state
  };

  /**
   * Function to handle the "Select All" GST checkbox.
   * It applies or removes GST applicability across all payment plans.
   */
  const handleSelectAllGstChange = (event) => {
    const { checked } = event.target;
    const updatedPlans = paymentPlans.map((plan) => {
      const amount = (parseFloat(plan.percentage) / 100) * flatAmount;
      const gstPercentage = parseFloat(plan.gstPercentage) || 0;
      const gstAmount = checked ? (gstPercentage / 100) * amount : 0;
      const totalAmount = checked ? amount + gstAmount : amount;

      return {
        ...plan,
        gstApplicable: checked,
        gstAmount: checked ? gstAmount.toFixed(2) : "",
        totalAmount: checked
          ? (amount + gstAmount).toFixed(2)
          : amount.toFixed(2),
      };
    });
    setLocalPaymentPlans(updatedPlans);
    setPaymentPlans(updatedPlans);
    setSnackbarContent({
      message: checked
        ? "GST Applied to All Payment Plans"
        : "GST Removed from All Payment Plans",
      severity: "info",
    });
    setOpenSnackbar(true);
  };

  /**
   * Effect to manage the "Select All" GST checkbox state based on individual checkboxes.
   */
  useEffect(() => {
    console.log("This is rendering again and again 12");
    const allChecked =
      paymentPlans.length > 0 &&
      paymentPlans.every((plan) => plan.gstApplicable);
    const noneChecked = paymentPlans.every((plan) => !plan.gstApplicable);

    if (selectAllGstRef.current) {
      selectAllGstRef.current.indeterminate = !allChecked && !noneChecked;
      selectAllGstRef.current.checked = allChecked;
    }
  }, [paymentPlans]);

  /**
   * Function to add a new payment plan row to the form.
   */
  const addPaymentPlan = () => {
    const newPlan = {
      id: `New Plan-${Date.now()}`,
      title: "New Plan",
      percentage: "0", // Default percentage
      amount: "0.00", // Calculated based on percentage
      gstApplicable: false,
      gstPercentage: "5.00",
      gstAmount: "0.00",
      type: "Default Type",
      totalAmount: "0.00",
      estimatedPaymentDate: "", // Users should select a date
      details: "",
    };
    const updatedPlans = [...paymentPlans, newPlan];
    setLocalPaymentPlans(updatedPlans);
    setPaymentPlans(updatedPlans);
    setSnackbarContent({
      message: "New Payment Plan Added",
      severity: "success",
    });
    setOpenSnackbar(true);
  };

  /**
   * Function to remove a payment plan row from the form.
   */
  const removePaymentPlan = (index) => {
    const updatedPlans = [...paymentPlans];
    updatedPlans.splice(index, 1);
    setLocalPaymentPlans(updatedPlans);
    setPaymentPlans(updatedPlans);
    setSnackbarContent({
      message: "Payment Plan Removed",
      severity: "warning",
    });
    setOpenSnackbar(true);
  };

  /**
   * Function to toggle the expansion of the "Additional Details" section for a payment plan.
   */
  const toggleDetails = (index) => {
    const updatedPlans = [...paymentPlans];
    updatedPlans[index].details = updatedPlans[index].details
      ? ""
      : "Additional details here...";
    setLocalPaymentPlans(updatedPlans);
    setPaymentPlans(updatedPlans);
  };

  /**
   * Function to validate the entire form before submission.
   */
  const validateForm = () => {
    let isValid = true;
    paymentPlans.forEach((plan) => {
      if (
        !plan.title ||
        plan.percentage === "" ||
        isNaN(parseFloat(plan.percentage)) ||
        parseFloat(plan.percentage) < 0 ||
        parseFloat(plan.percentage) > 100 ||
        isNaN(parseFloat(plan.amount)) ||
        parseFloat(plan.amount) <= 0 ||
        !plan.type ||
        !plan.estimatedPaymentDate
      ) {
        isValid = false;
      }
      if (plan.gstApplicable) {
        if (
          plan.gstPercentage === "" ||
          isNaN(parseFloat(plan.gstPercentage)) ||
          parseFloat(plan.gstPercentage) < 0 ||
          parseFloat(plan.gstPercentage) > 100 ||
          isNaN(parseFloat(plan.gstAmount))
        ) {
          isValid = false;
        }
      }
    });
    return isValid;
  };

  /**
   * Function to handle form submission.
   */
  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);

    if (validateForm()) {
      console.log("Payment Plans:", paymentPlans);
      // TODO: Send the data to your backend server or perform desired actions

      setSnackbarContent({
        message: "Payment Plans Submitted Successfully!",
        severity: "success",
      });
      setOpenSnackbar(true);

      // Optional: Reset the form after submission
      // setLocalPaymentPlans([]);
      // setPaymentPlans([]);
      // setIsSubmitted(false);
    } else {
      setSnackbarContent({
        message: "Please correct the errors in the form.",
        severity: "error",
      });
      setOpenSnackbar(true);
    }
  };

  /**
   * Function to close the Snackbar notification.
   */
  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  /**
   * Memoized Calculations for Summary
   */
  const summary = useMemo(() => {
    const totalPercentage = paymentPlans.reduce(
      (acc, plan) => acc + (parseFloat(plan.percentage) || 0),
      0
    );
    const totalAmount = paymentPlans.reduce(
      (acc, plan) => acc + (parseFloat(plan.amount) || 0),
      0
    );
    const totalGstAmount = paymentPlans.reduce(
      (acc, plan) => acc + (parseFloat(plan.gstAmount) || 0),
      0
    );
    const grandTotal = paymentPlans.reduce(
      (acc, plan) => acc + (parseFloat(plan.totalAmount) || 0),
      0
    );

    return {
      totalPercentage: totalPercentage.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      totalGstAmount: totalGstAmount.toFixed(2),
      grandTotal: grandTotal.toFixed(2),
    };
  }, [paymentPlans]);

  return (
    <Container
      maxWidth={false} // Full width
      sx={{
        mt: 4,
        mb: 4,
        width: "100%",
        px: { xs: 0, md: 0 }, // Removed horizontal padding
        mx: { xs: 0, md: 0 }, // Removed horizontal margin
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: { xs: 2, md: 4 },
          borderRadius: 3,
          background:
            theme.palette.mode === "light"
              ? "linear-gradient(135deg, #FFFFFF 0%, #F0F2F5 100%)"
              : "linear-gradient(135deg, #2C2C2C 0%, #1E1E1E 100%)",
          boxShadow:
            theme.palette.mode === "light"
              ? "0 8px 32px 0 rgba(222, 224, 240, 0.37)"
              : "0 8px 32px 0 rgba(255, 255, 255, 0.1)",
          transition: "background 0.5s ease",
          width: "100%", // Full width
          boxSizing: "border-box", // Include padding and border in width
        }}
      >
        <Typography
          variant="h5"
          align="center"
          gutterBottom
          color="primary.main"
          sx={{ fontWeight: 600, fontSize: { xs: "1.2rem", sm: "1.5rem" } }}
        >
          Payment Plans Details
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          {/* Button to Add a New Payment Plan */}
          <Box display="flex" justifyContent="flex-end" mb={2} width="100%">
            <Tooltip title="Add a new Payment Plan" arrow>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddCircleOutline />}
                onClick={addPaymentPlan}
                size="small"
                sx={{
                  boxShadow: 3,
                  "&:hover": {
                    boxShadow: 6,
                  },
                  textTransform: "none",
                  fontSize: { xs: "0.75rem", sm: "0.875rem" }, // 12px and 14px
                }}
              >
                Add Payment Plan
              </Button>
            </Tooltip>
          </Box>

          {/* Payment Plans Table */}
          <TableContainer
            component={Paper}
            elevation={3}
            sx={{
              overflowX: "auto",
              borderRadius: "16px",
              backgroundColor: "transparent",
              boxShadow: "none",
              width: "100%", // Full width
              "&::-webkit-scrollbar": { height: "8px" }, // Optional: Customize scrollbar
              "&::-webkit-scrollbar-thumb": {
                background: "#888",
                borderRadius: "4px",
              },
              "&::-webkit-scrollbar-thumb:hover": { background: "#555" },
              "& .MuiTableCell-head": {
                position: "sticky",
                top: 0,
                backgroundColor:
                  theme.palette.mode === "light" ? "#f5f5f5" : "#424242",
                zIndex: 1,
              },
            }}
          >
            <Table
              size="small" // Set table size to small to reduce padding
              sx={{
                minWidth: { xs: 800, sm: 1000, md: 1300 },
                width: "100%",
              }}
              aria-label="payment plans table"
            >
              <TableHead>
                <TableRow>
                  {headers.map((header, index) => {
                    // Special handling for "GST Applicable" header
                    if (header === "GST Applicable") {
                      return (
                        <TableCell
                          key={index}
                          align="center"
                          sx={{
                            padding: { xs: "8px", sm: "12px" },
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            backgroundColor:
                              theme.palette.mode === "light"
                                ? "#f5f5f5"
                                : "#424242",
                            borderBottom: "2px solid",
                            borderColor: theme.palette.divider,
                            minWidth: columnWidths.gstApplicable.xs,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            sx={{ fontSize: "0.875rem" }}
                          >
                            <Checkbox
                              inputRef={selectAllGstRef}
                              onChange={handleSelectAllGstChange}
                              color="secondary"
                              sx={{ padding: "4px" }}
                              aria-label="Select All GST Applicable"
                            />
                            <Typography
                              variant="subtitle2"
                              fontWeight={600}
                              sx={{ fontSize: "0.75rem" }}
                            >
                              GST Applicable
                            </Typography>
                          </Box>
                        </TableCell>
                      );
                    } else {
                      // Regular headers
                      const key = columnKeys[index];
                      return (
                        <TableCell
                          key={index}
                          align="center"
                          sx={{
                            padding: { xs: "8px", sm: "12px" },
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            backgroundColor:
                              theme.palette.mode === "light"
                                ? "#f5f5f5"
                                : "#424242",
                            borderBottom: "2px solid",
                            borderColor: theme.palette.divider,
                            minWidth: columnWidths[key].xs,
                          }}
                        >
                          {header}
                        </TableCell>
                      );
                    }
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                <AnimatePresence>
                  {paymentPlans.length > 0 ? (
                    paymentPlans.map((plan, index) => {
                      const hasError =
                        isSubmitted &&
                        (!plan.title ||
                          plan.percentage === "" ||
                          isNaN(parseFloat(plan.percentage)) ||
                          parseFloat(plan.percentage) < 0 ||
                          parseFloat(plan.percentage) > 100 ||
                          isNaN(parseFloat(plan.amount)) ||
                          parseFloat(plan.amount) <= 0 ||
                          !plan.type ||
                          !plan.estimatedPaymentDate ||
                          (plan.gstApplicable &&
                            (plan.gstPercentage === "" ||
                              isNaN(parseFloat(plan.gstPercentage)) ||
                              parseFloat(plan.gstPercentage) < 0 ||
                              parseFloat(plan.gstPercentage) > 100 ||
                              isNaN(parseFloat(plan.gstAmount)))));

                      return (
                        <motion.tr
                          key={plan.id || index}
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {/* Title */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.title.xs,
                            }}
                          >
                            <TextField
                              variant="outlined"
                              size="small"
                              name="title"
                              value={plan.title}
                              onChange={(e) => handleInputChange(index, e)}
                              required
                              placeholder="Title"
                              fullWidth
                              InputProps={{
                                style: {
                                  borderRadius: "12px",
                                  fontSize: "0.75rem",
                                }, // 12px
                              }}
                              FormHelperTextProps={{
                                sx: { fontSize: "0.625rem" }, // 10px
                              }}
                              error={hasError && !plan.title}
                              helperText={
                                hasError && !plan.title && "Title is required"
                              }
                            />
                          </TableCell>

                          {/* Percentage */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.percentage.xs,
                            }}
                          >
                            <TextField
                              variant="outlined"
                              size="small"
                              type="number"
                              name="percentage"
                              value={plan.percentage}
                              onChange={(e) => handleInputChange(index, e)}
                              inputProps={{ min: 0, max: 100, step: "0.01" }}
                              required
                              placeholder="%"
                              fullWidth
                              InputProps={{
                                style: {
                                  borderRadius: "12px",
                                  fontSize: "0.75rem",
                                }, // 12px
                              }}
                              FormHelperTextProps={{
                                sx: { fontSize: "0.625rem" }, // 10px
                              }}
                              error={
                                hasError &&
                                (plan.percentage === "" ||
                                  isNaN(parseFloat(plan.percentage)) ||
                                  parseFloat(plan.percentage) < 0 ||
                                  parseFloat(plan.percentage) > 100)
                              }
                              helperText={
                                hasError &&
                                (plan.percentage === ""
                                  ? "Percentage is required"
                                  : isNaN(parseFloat(plan.percentage))
                                  ? "Percentage must be a number"
                                  : parseFloat(plan.percentage) < 0 ||
                                    parseFloat(plan.percentage) > 100
                                  ? "Percentage must be between 0 and 100"
                                  : "")
                              }
                            />
                          </TableCell>

                          {/* Amount */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.amount.xs,
                            }}
                          >
                            <TextField
                              variant="outlined"
                              size="small"
                              type="number"
                              name="amount"
                              value={plan.amount}
                              InputProps={{
                                readOnly: true, // Read-only as it's calculated
                                style: {
                                  borderRadius: "12px",
                                  fontSize: "0.75rem",
                                },
                              }}
                              placeholder="Amount"
                              fullWidth
                              error={
                                hasError &&
                                (plan.amount === "" ||
                                  isNaN(parseFloat(plan.amount)) ||
                                  parseFloat(plan.amount) <= 0)
                              }
                              helperText={
                                hasError &&
                                (plan.amount === ""
                                  ? "Amount is required"
                                  : isNaN(parseFloat(plan.amount))
                                  ? "Invalid amount"
                                  : parseFloat(plan.amount) <= 0
                                  ? "Amount must be greater than 0"
                                  : "")
                              }
                            />
                          </TableCell>

                          {/* GST Applicable */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.gstApplicable.xs,
                            }}
                          >
                            <Checkbox
                              name="gstApplicable"
                              checked={plan.gstApplicable}
                              onChange={(e) => handleInputChange(index, e)}
                              color="secondary"
                              sx={{ padding: "4px" }}
                              aria-label={`GST Applicable for ${plan.title}`}
                            />
                          </TableCell>

                          {/* GST Percentage */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.gstPercentage.xs,
                              display: { xs: "none", sm: "table-cell" }, // Hide on xs
                            }}
                          >
                            {plan.gstApplicable ? (
                              <TextField
                                variant="outlined"
                                size="small"
                                type="number"
                                name="gstPercentage"
                                value={plan.gstPercentage}
                                onChange={(e) => handleInputChange(index, e)}
                                inputProps={{
                                  min: 0,
                                  max: 100,
                                  step: "0.01",
                                }}
                                required
                                placeholder="GST %"
                                fullWidth
                                InputProps={{
                                  style: {
                                    borderRadius: "12px",
                                    fontSize: "0.75rem",
                                  },
                                }}
                                FormHelperTextProps={{
                                  sx: { fontSize: "0.625rem" }, // 10px
                                }}
                                error={
                                  hasError &&
                                  (plan.gstPercentage === "" ||
                                    isNaN(parseFloat(plan.gstPercentage)) ||
                                    parseFloat(plan.gstPercentage) < 0 ||
                                    parseFloat(plan.gstPercentage) > 100)
                                }
                                helperText={
                                  hasError &&
                                  (plan.gstPercentage === ""
                                    ? "GST Percentage is required"
                                    : isNaN(parseFloat(plan.gstPercentage))
                                    ? "Invalid GST Percentage"
                                    : parseFloat(plan.gstPercentage) < 0 ||
                                      parseFloat(plan.gstPercentage) > 100
                                    ? "GST Percentage must be between 0 and 100"
                                    : "")
                                }
                              />
                            ) : (
                              <Typography
                                variant="body2"
                                color="textSecondary"
                                sx={{ fontSize: "0.75rem" }}
                              >
                                N/A
                              </Typography>
                            )}
                          </TableCell>

                          {/* GST Amount */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.gstAmount.xs,
                              display: { xs: "none", sm: "table-cell" }, // Hide on xs
                            }}
                          >
                            {plan.gstApplicable ? (
                              <TextField
                                variant="outlined"
                                size="small"
                                type="number"
                                name="gstAmount"
                                value={plan.gstAmount}
                                InputProps={{
                                  readOnly: true, // Read-only as it's calculated
                                  style: {
                                    borderRadius: "12px",
                                    backgroundColor:
                                      theme.palette.mode === "light"
                                        ? "#F5F5F5"
                                        : "#3C3C3C",
                                    fontSize: "0.75rem",
                                  },
                                }}
                                placeholder="GST Amount"
                                fullWidth
                                error={
                                  hasError &&
                                  plan.gstApplicable &&
                                  (plan.gstAmount === "" ||
                                    isNaN(parseFloat(plan.gstAmount)))
                                }
                                helperText={
                                  hasError &&
                                  plan.gstApplicable &&
                                  (plan.gstAmount === ""
                                    ? "GST Amount is required"
                                    : isNaN(parseFloat(plan.gstAmount))
                                    ? "Invalid GST Amount"
                                    : "")
                                }
                              />
                            ) : (
                              <Typography
                                variant="body2"
                                color="textSecondary"
                                sx={{ fontSize: "0.75rem" }}
                              >
                                N/A
                              </Typography>
                            )}
                          </TableCell>

                          {/* Type */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.type.xs,
                            }}
                          >
                            <TextField
                              variant="outlined"
                              size="small"
                              name="type"
                              value={plan.type}
                              onChange={(e) => handleInputChange(index, e)}
                              required
                              placeholder="Type"
                              fullWidth
                              InputProps={{
                                style: {
                                  borderRadius: "12px",
                                  fontSize: "0.75rem",
                                }, // 12px
                              }}
                              FormHelperTextProps={{
                                sx: { fontSize: "0.625rem" }, // 10px
                              }}
                              error={hasError && !plan.type}
                              helperText={
                                hasError && !plan.type && "Type is required"
                              }
                            />
                          </TableCell>

                          {/* Total Amount */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.totalAmount.xs,
                            }}
                          >
                            <TextField
                              variant="outlined"
                              size="small"
                              type="number"
                              name="totalAmount"
                              value={plan.totalAmount}
                              InputProps={{
                                readOnly: true, // Read-only as it's calculated
                                style: {
                                  borderRadius: "12px",
                                  backgroundColor:
                                    theme.palette.mode === "light"
                                      ? "#F5F5F5"
                                      : "#3C3C3C",
                                  fontSize: "0.75rem",
                                },
                              }}
                              placeholder="Total"
                              fullWidth
                            />
                          </TableCell>

                          {/* Estimated Payment Date */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.estimatedPaymentDate.xs,
                            }}
                          >
                            <TextField
                              variant="outlined"
                              size="small"
                              type="date"
                              name="estimatedPaymentDate"
                              value={plan.estimatedPaymentDate}
                              onChange={(e) => handleInputChange(index, e)}
                              required
                              fullWidth
                              InputLabelProps={{
                                shrink: true,
                              }}
                              InputProps={{
                                style: {
                                  borderRadius: "12px",
                                  fontSize: "0.75rem",
                                }, // 12px
                              }}
                              FormHelperTextProps={{
                                sx: { fontSize: "0.625rem" }, // 10px
                              }}
                              error={hasError && !plan.estimatedPaymentDate}
                              helperText={
                                hasError &&
                                !plan.estimatedPaymentDate &&
                                "Estimated Payment Date is required"
                              }
                            />
                          </TableCell>

                          {/* Action Buttons */}
                          <TableCell
                            align="center"
                            sx={{
                              padding: { xs: "4px 8px", sm: "6px 12px" },
                              width: columnWidths.action.xs,
                            }}
                          >
                            <Box
                              display="flex"
                              flexDirection="column"
                              alignItems="center"
                            >
                              <Tooltip title="Delete Payment Plan" arrow>
                                <IconButton
                                  color="error"
                                  onClick={() => removePaymentPlan(index)}
                                  aria-label={`Delete Payment Plan ${
                                    index + 1
                                  }`}
                                  size="small"
                                >
                                  <Delete fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Toggle Details" arrow>
                                <IconButton
                                  color="primary"
                                  onClick={() => toggleDetails(index)}
                                  aria-label={`Toggle Details for Payment Plan ${
                                    index + 1
                                  }`}
                                  size="small"
                                >
                                  {plan.details ? (
                                    <ExpandLess fontSize="small" />
                                  ) : (
                                    <ExpandMore fontSize="small" />
                                  )}
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </TableCell>
                        </motion.tr>
                      );
                    })
                  ) : (
                    // Placeholder Row
                    <TableRow>
                      <TableCell
                        colSpan={10} // Corrected colSpan
                        align="center"
                        sx={{
                          padding: "20px",
                        }}
                      >
                        <Typography variant="body2" color="textSecondary">
                          No payment plans added yet. Please click "Add Payment
                          Plan" to create one.
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </AnimatePresence>
              </TableBody>
            </Table>
          </TableContainer>

          {/* Summary Section */}
          <Box mt={2} width="100%">
            <Paper
              elevation={4}
              sx={{
                p: 2,
                borderRadius: "12px",
                backgroundColor:
                  theme.palette.mode === "light" ? "#EEF1F5" : "#3A3A3A",
                width: "100%",
              }}
            >
              <Typography
                variant="h6"
                gutterBottom
                sx={{ fontSize: "1rem", fontWeight: 600, mb: 2 }}
              >
                Summary
              </Typography>
              <Box display="flex" flexDirection="column" gap={1}>
                <Box display="flex" justifyContent="space-between">
                  <Typography sx={{ fontSize: "0.875rem" }}>
                    Total Percentage (%)
                  </Typography>
                  <Typography sx={{ fontSize: "0.875rem" }}>
                    {summary.totalPercentage}
                  </Typography>
                </Box>
                <Box display="flex" justifyContent="space-between">
                  <Typography sx={{ fontSize: "0.875rem" }}>
                    Total Amount ($)
                  </Typography>
                  <Typography sx={{ fontSize: "0.875rem" }}>
                    {summary.totalAmount}
                  </Typography>
                </Box>
                {paymentPlans.some((plan) => plan.gstApplicable) && (
                  <>
                    <Box display="flex" justifyContent="space-between">
                      <Typography sx={{ fontSize: "0.875rem" }}>
                        Total GST Amount ($)
                      </Typography>
                      <Typography sx={{ fontSize: "0.875rem" }}>
                        {summary.totalGstAmount}
                      </Typography>
                    </Box>
                    <Box display="flex" justifyContent="space-between">
                      <Typography
                        sx={{ fontSize: "0.875rem", fontWeight: 600 }}
                      >
                        Grand Total ($)
                      </Typography>
                      <Typography
                        sx={{ fontSize: "0.875rem", fontWeight: 600 }}
                      >
                        {summary.grandTotal}
                      </Typography>
                    </Box>
                  </>
                )}
                {/* Show flatAmount when no plans are present */}
                {paymentPlans.length === 0 && (
                  <Box display="flex" justifyContent="space-between">
                    <Typography sx={{ fontSize: "0.875rem" }}>
                      Flat Amount ($)
                    </Typography>
                    <Typography sx={{ fontSize: "0.875rem" }}>
                      {flatAmount.toFixed(2)}
                    </Typography>
                  </Box>
                )}
              </Box>
              {/* Optional: Validation Message */}
              <Box mt={1}>
                {paymentPlans.length > 0 &&
                  paymentPlans.reduce(
                    (acc, plan) => acc + (parseFloat(plan.percentage) || 0),
                    0
                  ) !== 100 && (
                    <Alert severity="warning" sx={{ fontSize: "0.75rem" }}>
                      The total percentage does not equal 100%.
                    </Alert>
                  )}
              </Box>
            </Paper>
          </Box>

          {/* Expanded Details Section */}
          {paymentPlans.some((plan) => plan.details) && (
            <Box mt={2} width="100%">
              {paymentPlans.map((plan, index) =>
                plan.details ? (
                  <motion.div
                    key={`details-${plan.id || index}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ width: "100%" }}
                  >
                    <Paper
                      elevation={4}
                      sx={{
                        p: 2,
                        borderRadius: "12px",
                        mb: 2,
                        backgroundColor:
                          theme.palette.mode === "light"
                            ? "#EEF1F5"
                            : "#3A3A3A",
                        width: "100%", // Full width
                      }}
                    >
                      <Typography
                        variant="subtitle1"
                        gutterBottom
                        sx={{ fontSize: "0.875rem", fontWeight: 600 }}
                      >
                        Additional Details for Payment Plan {index + 1}
                      </Typography>
                      <TextField
                        variant="outlined"
                        name="details"
                        value={plan.details}
                        onChange={(e) => handleInputChange(index, e)}
                        placeholder="Enter additional details..."
                        fullWidth
                        multiline
                        rows={4}
                        InputProps={{
                          style: { borderRadius: "12px", fontSize: "0.75rem" }, // 12px
                        }}
                        FormHelperTextProps={{
                          sx: { fontSize: "0.625rem" }, // 10px
                        }}
                      />
                    </Paper>
                  </motion.div>
                ) : null
              )}
            </Box>
          )}

          {/* Submit Button */}
          <Box mt={4} width="100%">
            <Button
              variant="contained"
              color="success"
              type="submit"
              size="small" // Changed from large to small
              startIcon={<Save fontSize="small" />}
              fullWidth
              sx={{
                padding: "8px", // Reduced padding
                borderRadius: "12px",
                boxShadow: 4,
                transition: "all 0.3s ease",
                background: "linear-gradient(45deg, #66BB6A 30%, #81C784 90%)",
                "&:hover": {
                  boxShadow: 8,
                  transform: "scale(1.02)",
                  background:
                    "linear-gradient(45deg, #81C784 30%, #66BB6A 90%)",
                },
                textTransform: "none",
                fontSize: { xs: "0.75rem", sm: "0.875rem" }, // 12px and 14px
              }}
            >
              Submit Payment Plans
            </Button>
          </Box>
        </Box>

        {/* Snackbar for Notifications */}
        <Snackbar
          open={openSnackbar}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbarContent.severity}
            variant="filled"
            sx={{ width: "100%", fontSize: "0.75rem" }} // 12px
          >
            {snackbarContent.message}
          </Alert>
        </Snackbar>
      </Paper>
    </Container>
  );
};

PaymentPlanForm.propTypes = {
  selectedPaymentPlan: PropTypes.array.isRequired,
  selectedParkingPlan: PropTypes.array.isRequired,
  selectedPaymentScheme: PropTypes.array.isRequired,
  setPaymentPlans: PropTypes.func.isRequired,
  flatAmount: PropTypes.number.isRequired,
};

export default PaymentPlanForm;
