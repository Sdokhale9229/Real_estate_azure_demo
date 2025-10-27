// src/components/SummarySection.jsx

import React, { useMemo } from "react";
import PropTypes from "prop-types";
import {
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  Avatar,
  Tooltip,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  CurrencyRupee, // Replaced AttachMoney with CurrencyRupee
  Percent,
  TrendingUp,
  LocalOffer,
  SportsScore,
  BusinessCenter,
  DirectionsCar,
  Build, // Replaced CustomIcon with a valid icon
} from "@mui/icons-material"; // Updated imports
import { styled } from "@mui/system";

// Styled Components

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.spacing(2),
  background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 100%)`,
  boxShadow: theme.shadows[6],
}));

const SummaryCard = styled(Card)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(2),
  borderRadius: theme.spacing(1),
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: theme.shadows[4],
  },
}));

const SummaryAvatar = styled(Avatar)(({ theme }) => ({
  marginRight: theme.spacing(2),
  backgroundColor: theme.palette.primary.main,
}));

const HighlightTypography = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  color: theme.palette.text.primary,
}));

const SummarySection = ({ entries }) => {
  const theme = useTheme();

  /**
   * Helper Function: Validates if the total percentage equals 100%
   */
  const totalPercentageIsValid = (plansAndBrokerage) => {
    const total = plansAndBrokerage.reduce(
      (acc, item) => acc + (parseFloat(item.percentage) || 0),
      0
    );
    // Allow a small margin of error due to floating point precision
    return Math.abs(total - 100) < 0.01;
  };

  /**
   * Memoized Calculations for Summary
   */
  const summary = useMemo(() => {
    const specialSchemes = entries.filter(
      (entry) => entry.type === "Special Scheme"
    );
    const parkingFees = entries.filter((entry) => entry.type === "Parking Fee");
    const brokerageFees = entries.filter(
      (entry) => entry.type === "Brokerage Fee"
    );
    const customRows = entries.filter((entry) => entry.type === "Custom Entry");
    const paymentPlans = entries.filter(
      (entry) => entry.type === "Payment Plan"
    );

    // Total Percentage for Payment Plans and Brokerage Fees
    const totalPercentage =
      paymentPlans.reduce(
        (acc, plan) => acc + (parseFloat(plan.percentage) || 0),
        0
      ) +
      brokerageFees.reduce(
        (acc, fee) => acc + (parseFloat(fee.percentage) || 0),
        0
      );

    // Sum of amounts before GST and discounts
    const totalAmount = entries.reduce(
      (acc, entry) => acc + (parseFloat(entry.amount) || 0),
      0
    );

    // Sum of GST amounts
    const totalGstAmount = entries.reduce(
      (acc, entry) =>
        entry.gstApplicable
          ? acc +
            ((parseFloat(entry.amount) || 0) *
              (parseFloat(entry.gstPercentage) || 0)) /
              100
          : acc,
      0
    );

    // Calculate Weighted Average GST Percentage
    const weightedAverageGstPercentage =
      totalAmount > 0
        ? ((totalGstAmount / totalAmount) * 100).toFixed(2)
        : "0.00";

    // Sum of discounts
    const totalDiscount = specialSchemes.reduce(
      (acc, scheme) =>
        acc +
        ((parseFloat(scheme.amountAfterDiscount) || 0) *
          (parseFloat(scheme.discountPercentage) || 0)) /
          100,
      0
    );

    // Sum of specific fees
    const totalPaymentPlans = paymentPlans.reduce(
      (acc, plan) => acc + (parseFloat(plan.amount) || 0),
      0
    );
    const totalBrokerage = brokerageFees.reduce(
      (acc, fee) => acc + (parseFloat(fee.amount) || 0),
      0
    );
    const totalParking = parkingFees.reduce(
      (acc, fee) => acc + (parseFloat(fee.amount) || 0),
      0
    );
    const totalCustom = customRows.reduce(
      (acc, row) => acc + (parseFloat(row.amount) || 0),
      0
    );

    // Grand Total Calculation
    const grandTotal = entries.reduce(
      (acc, entry) => acc + (parseFloat(entry.totalAmount) || 0),
      0
    );

    return {
      totalPercentage: totalPercentage.toFixed(2),
      totalAmount: totalAmount.toFixed(2),
      totalGstAmount: totalGstAmount.toFixed(2),
      weightedAverageGstPercentage,
      totalDiscount: totalDiscount.toFixed(2),
      totalPaymentPlans: totalPaymentPlans.toFixed(2),
      totalBrokerage: totalBrokerage.toFixed(2),
      totalParking: totalParking.toFixed(2),
      totalCustom: totalCustom.toFixed(2),
      grandTotal: grandTotal.toFixed(2),
    };
  }, [entries]);

  // Validate Total Percentage
  const isPercentageValid = useMemo(() => {
    const combined = [
      ...entries.filter(
        (entry) =>
          entry.type === "Payment Plan" || entry.type === "Brokerage Fee"
      ),
    ];
    return totalPercentageIsValid(combined);
  }, [entries]);

  /**
   * Map each summary metric to an icon and color for visual enhancement
   */
  const metrics = [
    {
      label: "Total Amount",
      value: `₹${summary.totalAmount}`,
      icon: <CurrencyRupee />, // Updated icon to CurrencyRupee
      color: theme.palette.primary.main,
    },
    {
      label: `Total GST (${summary.weightedAverageGstPercentage}%)`,
      value: `₹${summary.totalGstAmount}`,
      icon: <Percent />,
      color: theme.palette.secondary.main,
    },
    {
      label: "Grand Total",
      value: `₹${summary.grandTotal}`,
      icon: <TrendingUp />,
      color: theme.palette.success.main,
    },
    {
      label: "Total Percentage",
      value: `${summary.totalPercentage}%`,
      icon: <Percent />,
      color: theme.palette.warning.main,
      // Removed alert and alertMessage
    },
    {
      label: "Total Discounts",
      value: `-₹${summary.totalDiscount}`,
      icon: <LocalOffer />,
      color: theme.palette.error.main,
    },
    {
      label: "Payment Plans",
      value: `₹${summary.totalPaymentPlans}`,
      icon: <SportsScore />,
      color: theme.palette.info.main,
    },
    {
      label: "Brokerage Fees",
      value: `₹${summary.totalBrokerage}`,
      icon: <BusinessCenter />,
      color: theme.palette.info.dark,
    },
    {
      label: "Parking Fees",
      value: `₹${summary.totalParking}`,
      icon: <DirectionsCar />,
      color: theme.palette.warning.dark,
    },
    {
      label: "Custom Entries",
      value: `₹${summary.totalCustom}`,
      icon: <Build />, // Replaced AttachMoney with Build for Custom Entries
      color: theme.palette.grey[700],
    },
  ];

  return (
    <Box mt={4} mb={4} width="100%">
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          fontWeight: 800,
          mb: 3,
          textAlign: "center",
          color: theme.palette.text.primary,
        }}
      >
        Financial Summary
      </Typography>
      <StyledPaper>
        <Grid container spacing={4}>
          {metrics.map((metric, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <SummaryCard>
                <SummaryAvatar sx={{ backgroundColor: metric.color }}>
                  {metric.icon}
                </SummaryAvatar>
                <Box>
                  <Typography variant="subtitle1" color="textSecondary">
                    {metric.label}
                  </Typography>
                  <HighlightTypography variant="h6">
                    {metric.value}
                  </HighlightTypography>
                  {/* Removed the Alert and Tooltip for Total Percentage */}
                </Box>
              </SummaryCard>
            </Grid>
          ))}
        </Grid>
        {/* Optional: Add more detailed breakdowns or visual representations here */}
      </StyledPaper>
    </Box>
  );
};

SummarySection.propTypes = {
  entries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      description: PropTypes.string,
      amount: PropTypes.number,
      percentage: PropTypes.number,
      gstApplicable: PropTypes.bool,
      gstPercentage: PropTypes.number,
      gstAmount: PropTypes.number,
      discountPercentage: PropTypes.number,
      amountAfterDiscount: PropTypes.number,
      totalAmount: PropTypes.number,
      notes: PropTypes.string,
      discountAmount: PropTypes.number,
    })
  ).isRequired,
};

export default SummarySection;
