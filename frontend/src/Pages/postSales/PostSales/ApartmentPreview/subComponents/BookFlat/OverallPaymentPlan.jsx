// src/components/OverallPaymentPlan.jsx

import React, { useState, useEffect } from "react";
import UnifiedTable from "./UnifiedTable";
import SummarySection from "./SummarySection";
import { Snackbar, Alert, Container, Typography } from "@mui/material";
import PropTypes from "prop-types";

const OverallPaymentPlan = ({
  selectedPaymentScheme = [],
  selectedParkingPlan = [],
  selectedBrokeragePlan = [], // Brokerage Plans
  selectedPaymentPlan = [], // Brokerage Plans
  flatAmount,
  entries,
  setEntries,
}) => {
  console.log("Entries in OverallPaymentPlan", entries);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success", // 'success' | 'error' | 'warning' | 'info'
  });

  console.log("This is rendering again and again 8 : ", selectedPaymentPlan);

  useEffect(() => {
    console.log("This is rendering again and again 9");
    // Combine all entries whenever any of the selected plans change
    setEntries([
      ...selectedPaymentPlan,
      ...selectedPaymentScheme,
      ...selectedParkingPlan,
      ...selectedBrokeragePlan, // Include Brokerage Plans
    ]);
  }, [
    selectedPaymentScheme,
    selectedParkingPlan,
    selectedBrokeragePlan,
    selectedPaymentPlan,
  ]);

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" align="center" gutterBottom sx={{ mt: 4 }}>
        Payment Plan Management
      </Typography>
      {entries && entries.length > 0 ? (
        <UnifiedTable
          entries={entries}
          setEntries={setEntries}
          setSnackbar={setSnackbar}
        />
      ) : (
        <Typography
          variant="body1"
          align="center"
          color="textSecondary"
          sx={{ mt: 4 }}
        >
          No payment entries available. Please add a payment plan, special
          scheme, brokerage fee, or parking fee.
        </Typography>
      )}
      {/* <SummarySection entries={entries} /> */}
      {/* Snackbar for Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

OverallPaymentPlan.propTypes = {
  selectedPaymentScheme: PropTypes.array,
  selectedParkingPlan: PropTypes.array,
  selectedBrokeragePlan: PropTypes.array, // New PropTypes
  flatAmount: PropTypes.number.isRequired,
};

export default OverallPaymentPlan;
