// src/OverallPaymentPlanTable.js

import React, { useState, useEffect, useRef } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Card,
  CardContent,
  useTheme,
  Tooltip,
  Divider,
  CircularProgress,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { v4 as uuidv4 } from "uuid";
import dayjs from "dayjs";
import {
  Info as InfoIcon,
  Send as SendIcon,
  Edit as EditIcon,
} from "@mui/icons-material";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import PropTypes from "prop-types";
import API from "../../../../../../call_api/BaseURL";

const OverallPaymentPlanTable = ({
  totalFlatAmount,
  gstRate,
  initialPaymentPlans,
  customerId, // Ensure customerId is passed as a prop
  setNextPaymentDate,
  tableData,
  setTableData,
}) => {
  const theme = useTheme();

  // Separate Payment Plans and Other Plans
  const paymentPlans = initialPaymentPlans.filter(
    (plan) => plan.type === "Payment Plan"
  );
  const otherPlans = initialPaymentPlans.filter(
    (plan) => plan.type !== "Payment Plan"
  );

  // Function to calculate GST for a given amount based on gstRate
  const calculateGST = (amount) => {
    return parseFloat(((amount * gstRate) / 100).toFixed(2));
  };

  // Function to format numbers with commas and fixed decimals
  const formatNumber = (num) => {
    return num.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // State to manage estimated dates separately
  const [estimatedDates, setEstimatedDates] = useState({});

  // Initialize slab1Id and slab3Id via useRef to maintain stability
  const slab1IdRef = useRef(uuidv4());
  const slab3IdRef = useRef(uuidv4());

  // State to manage form submission and disable state
  const [isDisabled, setIsDisabled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // To manage loading state

  // Effect to build table data based on payment plans
  useEffect(() => {
    console.log("Re-render triggered");

    const slab1Id = slab1IdRef.current;
    const slab3Id = slab3IdRef.current;

    let totalPercentage = 0;
    paymentPlans.forEach((item) => {
      totalPercentage += parseFloat(item.percentage);
    });

    const slab3RemainingPercentage = 100 - totalPercentage;
    const slab3TotalRemainingAmount =
      (slab3RemainingPercentage / 100) * totalFlatAmount;

    const slab1PaymentPlan = paymentPlans[0];
    const slab1Amount =
      (slab1PaymentPlan?.amount || 0) +
      otherPlans.reduce((acc, plan) => acc + (parseFloat(plan.amount) || 0), 0);
    const slab1GSTApplicable =
      slab1PaymentPlan?.gstApplicable ||
      otherPlans.some((plan) => plan.gstApplicable);
    const slab1GSTAmount = slab1GSTApplicable ? calculateGST(slab1Amount) : 0;
    const slab1TotalAmount =
      slab1GSTAmount > 0 ? slab1Amount + slab1GSTAmount : slab1Amount;

    const slab1Title = slab1PaymentPlan?.description
      ? otherPlans.reduce(
          (acc, plan) => `${acc} + ${plan.description}`,
          slab1PaymentPlan.description
        )
      : "Combined Payments";

    const additionalSlabs = paymentPlans.slice(1).map((plan, index) => {
      const amount = plan.amount || 0;
      const gstAmount = plan.gstApplicable ? calculateGST(amount) : 0;
      const totalAmount = gstAmount > 0 ? amount + gstAmount : amount;

      return {
        id: plan.id || uuidv4(),
        sNo: index + 2,
        title: plan.description || `Slab ${index + 1}`,
        amount,
        gstAmount: gstAmount > 0 ? gstAmount : null,
        totalAmount,
        type: plan.type,
        estimatedDate: estimatedDates[plan.id] || null,
      };
    });

    const sumOfSlab1AndAdditional =
      slab1Amount +
      additionalSlabs.reduce((acc, slab) => acc + (slab.amount || 0), 0);
    const slab3Amount = parseFloat(
      (totalFlatAmount - sumOfSlab1AndAdditional).toFixed(2)
    );
    const slab3GSTAmount = calculateGST(slab3Amount);
    const slab3TotalAmount = slab3Amount + slab3GSTAmount;

    const slab1 = {
      id: slab1Id,
      sNo: 1,
      title: slab1Title,
      amount: slab1Amount,
      gstAmount: slab1GSTAmount > 0 ? slab1GSTAmount : null,
      totalAmount: slab1TotalAmount,
      type: "Combined Plan",
      estimatedDate: estimatedDates[slab1Id] || null,
    };

    const slab3 = {
      id: slab3Id,
      sNo: paymentPlans.length + 1,
      title: "Remaining Amount",
      amount: slab3TotalRemainingAmount,
      gstAmount: calculateGST(slab3TotalRemainingAmount),
      totalAmount:
        calculateGST(slab3TotalRemainingAmount) + slab3TotalRemainingAmount,
      type: "Remaining Amount",
      estimatedDate: estimatedDates[slab3Id] || null,
    };

    let combinedTableData = [slab1, ...additionalSlabs];

    // Only add slab3 if totalAmount > 0
    if (slab3.totalAmount > 0) {
      combinedTableData.push(slab3);
    }

    // **Prevent unnecessary state updates**
    if (JSON.stringify(combinedTableData) !== JSON.stringify(tableData)) {
      setTableData(combinedTableData);
    }
  }, [paymentPlans, otherPlans, totalFlatAmount, gstRate, estimatedDates]); // Dependencies remain the same

  // paymentPlans, otherPlans, totalFlatAmount, gstRate, estimatedDates
  // Handle Date Change
  const handleDateChange = (id, date) => {
    setEstimatedDates((prevDates) => ({
      ...prevDates,
      [id]: date ? dayjs(date).format("YYYY-MM-DD") : "",
    }));
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent submission if already disabled
    if (isDisabled) return;

    // Validate that all estimated dates are filled
    for (let row of tableData) {
      if (!row.estimatedDate) {
        toast.error(`Please select an estimated date for "${row.title}".`);
        return;
      }
    }

    // Prepare the payload as per the API requirements
    const slabsPayload = tableData.map((row) => ({
      title: row.title,
      amount: row.amount,
      gstAmount: row.gstAmount,
      totalAmount: row.totalAmount,
      type: row.type,
      estimatedDate: row.estimatedDate, // Ensure it's in 'YYYY-MM-DD' format
    }));

    setNextPaymentDate(slabsPayload[0].estimatedDate);

    const payload = {
      id: customerId, // Dynamic customer ID from props
      slabs: slabsPayload,
    };

    setIsSubmitting(true); // Start loading

    try {
      // Make POST request to the API endpoint
      const response = await axios.post(API.addDemandDraft, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      // Handle success
      setIsSubmitting(false);
      setIsDisabled(true); // Disable all fields after successful submission
      toast.success("Demand Draft Plan submitted successfully!");
      console.log("Response from API:", response.data);
    } catch (error) {
      // Handle error
      setIsSubmitting(false);
      toast.error(
        error.response?.data?.message ||
          "Failed to submit the Demand Draft Plan."
      );
      console.error("Error submitting Demand Draft Plan:", error);
    }
  };

  // Handle Edit Action
  const handleEdit = () => {
    setIsDisabled(false); // Re-enable the form for editing
    toast("You can now edit the payment plans.", {
      icon: "✏️",
    });
  };

  // Reusable header cell style
  const headerCellStyle = {
    backgroundColor: "primary.main",
    color: "common.white",
    fontWeight: "bold",
    fontSize: "1rem",
    position: "sticky",
    top: 0,
    zIndex: 1,
  };

  return (
    <Card
      sx={{
        mt: 5,
        p: { xs: 2, sm: 4 },
        boxShadow: 6,
        borderRadius: 3,
        backgroundColor: theme.palette.background.paper,
      }}
    >
      <CardContent>
        <Typography
          variant="h4"
          sx={{
            mb: 2,
            color: "primary.main",
            fontWeight: "bold",
            textAlign: "center",
            fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
          }}
        >
          All Payment Plans
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            mb: 4,
            color: "text.secondary",
            textAlign: "center",
          }}
        >
          Please review and set the estimated dates for each payment plan below.
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <form>
          <TableContainer
            component={Paper}
            sx={{
              mb: 3,
              overflowX: "auto",
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <Table aria-label="payment plan table" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={headerCellStyle}>S.No</TableCell>
                  <TableCell sx={headerCellStyle}>Title</TableCell>
                  <TableCell align="right" sx={headerCellStyle}>
                    Amount (₹)
                  </TableCell>
                  <TableCell align="right" sx={headerCellStyle}>
                    GST Amount (₹)
                  </TableCell>
                  <TableCell align="right" sx={headerCellStyle}>
                    Total Amount (₹)
                  </TableCell>
                  <TableCell sx={headerCellStyle}>
                    <Tooltip title="Type of Payment Plan">
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        Type <InfoIcon fontSize="small" sx={{ ml: 0.5 }} />
                      </Box>
                    </Tooltip>
                  </TableCell>
                  <TableCell sx={headerCellStyle}>
                    <Tooltip title="Select the estimated date for the payment plan">
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        Estimated Date{" "}
                        <InfoIcon fontSize="small" sx={{ ml: 0.5 }} />
                      </Box>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tableData.map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      "&:nth-of-type(odd)": {
                        backgroundColor: (theme) => theme.palette.action.hover,
                      },
                      "&:last-child td, &:last-child th": {
                        border: 0,
                      },
                    }}
                  >
                    <TableCell
                      component="th"
                      scope="row"
                      sx={{ fontWeight: "medium" }}
                    >
                      {row.sNo}
                    </TableCell>
                    <TableCell sx={{ fontWeight: "medium" }}>
                      {row.title}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: "medium" }}>
                      {formatNumber(row.amount)}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: "medium" }}>
                      {row.gstAmount !== null
                        ? formatNumber(row.gstAmount)
                        : "-"}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: "medium" }}>
                      {formatNumber(row.totalAmount)}
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: "medium",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {row.type}
                      <InfoIcon
                        fontSize="small"
                        sx={{ ml: 0.5, color: "secondary.main" }}
                      />
                    </TableCell>
                    <TableCell>
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          value={
                            row.estimatedDate ? dayjs(row.estimatedDate) : null
                          }
                          onChange={(newValue) =>
                            handleDateChange(row.id, newValue)
                          }
                          disablePast
                          inputFormat="YYYY-MM-DD"
                          disabled={isDisabled} // Disable DatePicker based on state
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              required
                              size="small"
                              variant="outlined"
                              sx={{
                                "& .MuiInputBase-root": {
                                  borderRadius: 1,
                                },
                              }}
                              InputProps={{
                                ...params.InputProps,
                                readOnly: isDisabled, // Make read-only if disabled
                              }}
                            />
                          )}
                        />
                      </LocalizationProvider>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              mt: 2,
            }}
          >
            {/* Conditionally render Submit or Edit button */}
            {!isDisabled && (
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                startIcon={
                  isSubmitting ? <CircularProgress size={20} /> : <SendIcon />
                }
                disabled={isSubmitting}
                onClick={handleSubmit}
                sx={{
                  px: 5,
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: 3,
                  textTransform: "none",
                  ":hover": {
                    boxShadow: 6,
                  },
                }}
              >
                {isSubmitting ? "Submitting..." : "Submit Payment Plans"}
              </Button>
            )}
          </Box>
        </form>
        {/* Include Toaster for toast notifications */}
        <Toaster position="bottom-right" />
      </CardContent>
    </Card>
  );
};

// PropTypes Definition
OverallPaymentPlanTable.propTypes = {
  totalFlatAmount: PropTypes.number.isRequired,
  gstRate: PropTypes.number.isRequired,
  initialPaymentPlans: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      description: PropTypes.string,
      amount: PropTypes.number,
      gstApplicable: PropTypes.bool,
      percentage: PropTypes.number,
      type: PropTypes.string,
    })
  ).isRequired,
  customerId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired, // Ensure customerId is provided
};

export default OverallPaymentPlanTable;
