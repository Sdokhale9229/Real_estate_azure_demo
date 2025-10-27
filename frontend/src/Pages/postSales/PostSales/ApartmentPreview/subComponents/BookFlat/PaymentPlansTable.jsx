// src/components/PaymentPlansTable.jsx

import React, { useState, useEffect, useMemo } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Button,
  Checkbox,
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
  ExpandMore,
  ExpandLess,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";

const PaymentPlansTable = ({ paymentPlans, setPaymentPlans, setSnackbar }) => {
  const theme = useTheme();

  // State to manage form submission and validation
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Ref for the "Select All" GST checkbox
  const selectAllGstRef = React.useRef();

  // Column Definitions
  const headers = [
    "Title",
    "Percentage (%)",
    "Amount (₹)",
    "GST Applicable",
    "GST Percentage (%)",
    "GST Amount (₹)",
    "Type",
    "Total Amount (₹)",
    "Estimated Payment Date",
    "Actions",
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
    "actions",
  ];

  // Function to handle individual input changes in the form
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
    const flatAmount = 1000; // You can pass this as a prop if needed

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
    setPaymentPlans(updatedPlans);
  };

  // Function to handle the "Select All" GST checkbox
  const handleSelectAllGstChange = (event) => {
    const { checked } = event.target;
    const updatedPlans = paymentPlans.map((plan) => {
      const amount = (parseFloat(plan.percentage) / 100) * 1000; // flatAmount
      const gstPercentage = parseFloat(plan.gstPercentage) || 0;
      const gstAmount = checked ? (gstPercentage / 100) * amount : 0;
      const totalAmount = checked ? amount + gstAmount : amount;

      return {
        ...plan,
        gstApplicable: checked,
        gstAmount: checked ? gstAmount.toFixed(2) : "",
        totalAmount: checked ? totalAmount.toFixed(2) : amount.toFixed(2),
      };
    });
    setPaymentPlans(updatedPlans);
    setSnackbar({
      open: true,
      message: checked
        ? "GST Applied to All Payment Plans"
        : "GST Removed from All Payment Plans",
      severity: "info",
    });
  };

  // Effect to manage the "Select All" GST checkbox state
  useEffect(() => {
    console.log("This is rendering again and again 13");
    const allChecked =
      paymentPlans.length > 0 &&
      paymentPlans.every((plan) => plan.gstApplicable);
    const noneChecked = paymentPlans.every((plan) => !plan.gstApplicable);

    if (selectAllGstRef.current) {
      selectAllGstRef.current.indeterminate = !allChecked && !noneChecked;
      selectAllGstRef.current.checked = allChecked;
    }
  }, [paymentPlans]);

  // Function to add a new payment plan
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
    setPaymentPlans([...paymentPlans, newPlan]);
    setSnackbar({
      open: true,
      message: "New Payment Plan Added",
      severity: "success",
    });
  };

  // Function to remove a payment plan
  const removePaymentPlan = (index) => {
    const updatedPlans = [...paymentPlans];
    updatedPlans.splice(index, 1);
    setPaymentPlans(updatedPlans);
    setSnackbar({
      open: true,
      message: "Payment Plan Removed",
      severity: "warning",
    });
  };

  // Function to toggle details expansion (if needed)
  const toggleDetails = (index) => {
    const updatedPlans = [...paymentPlans];
    updatedPlans[index].details = updatedPlans[index].details
      ? ""
      : "Additional details here...";
    setPaymentPlans(updatedPlans);
  };

  return (
    <Box mt={4} mb={4}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Payment Plans
      </Typography>
      {/* Button to Add a New Payment Plan */}
      <Box display="flex" justifyContent="flex-end" mb={2}>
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
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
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
          width: "100%",
          "&::-webkit-scrollbar": { height: "8px" },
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
          size="small"
          sx={{
            minWidth: { xs: 800, sm: 1000, md: 1300 },
            width: "100%",
          }}
          aria-label="payment plans table"
        >
          <TableHead>
            <TableRow>
              {headers.map((header, index) => {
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
                        minWidth: 100,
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
                        minWidth: 100,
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
                          width: "120px",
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
                            },
                          }}
                          FormHelperTextProps={{
                            sx: { fontSize: "0.625rem" },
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
                          width: "100px",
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
                            },
                          }}
                          FormHelperTextProps={{
                            sx: { fontSize: "0.625rem" },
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
                          width: "120px",
                        }}
                      >
                        <TextField
                          variant="outlined"
                          size="small"
                          type="number"
                          name="amount"
                          value={plan.amount}
                          InputProps={{
                            readOnly: true,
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
                          width: "100px",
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
                          width: "90px",
                          display: { xs: "none", sm: "table-cell" },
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
                              sx: { fontSize: "0.625rem" },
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
                          width: "90px",
                          display: { xs: "none", sm: "table-cell" },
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
                              readOnly: true,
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
                          width: "120px",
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
                            },
                          }}
                          FormHelperTextProps={{
                            sx: { fontSize: "0.625rem" },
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
                          width: "120px",
                        }}
                      >
                        <TextField
                          variant="outlined"
                          size="small"
                          type="number"
                          name="totalAmount"
                          value={plan.totalAmount}
                          InputProps={{
                            readOnly: true,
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
                          width: "140px",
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
                            },
                          }}
                          FormHelperTextProps={{
                            sx: { fontSize: "0.625rem" },
                          }}
                          error={hasError && !plan.estimatedPaymentDate}
                          helperText={
                            hasError &&
                            !plan.estimatedPaymentDate &&
                            "Estimated Payment Date is required"
                          }
                        />
                      </TableCell>

                      {/* Actions */}
                      <TableCell
                        align="center"
                        sx={{
                          padding: { xs: "4px 8px", sm: "6px 12px" },
                          width: "80px",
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
                              aria-label={`Delete Payment Plan ${index + 1}`}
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
                    colSpan={10}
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
    </Box>
  );
};

PaymentPlansTable.propTypes = {
  paymentPlans: PropTypes.array.isRequired,
  setPaymentPlans: PropTypes.func.isRequired,
  setSnackbar: PropTypes.func.isRequired,
};

export default PaymentPlansTable;
