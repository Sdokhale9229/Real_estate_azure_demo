// components/BrokerDetails.jsx
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  Grid,
  Typography,
  TextField,
  IconButton,
  Paper,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  Tooltip,
  Autocomplete,
} from "@mui/material";
import { styled, useTheme } from "@mui/system";
import { RemoveCircle, Person, Percent } from "@mui/icons-material";
import BrokerDetailsHeader from "./BrokerDetailsHeader";
import axios from "axios";
import API from "../../../../../../call_api/BaseURL";

// Styled Components
const RequiredAsterisk = styled("sup")(({ theme }) => ({
  color: theme.palette.error.main,
  marginLeft: "2px",
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: "10px",
  marginBottom: theme.spacing(2),
  position: "relative",
  boxShadow: theme.shadows[1],
  transition: "transform 0.3s, box-shadow 0.3s",
}));

const RemoveButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.error.main,
  position: "absolute",
  top: theme.spacing(1),
  right: theme.spacing(1),
  "&:hover": {
    color: theme.palette.error.dark,
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    transition: "border-color 0.3s, box-shadow 0.3s",
    "&:hover fieldset": {
      borderColor: theme.palette.primary.dark,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.secondary.main,
      boxShadow: `0 0 0 2px ${theme.palette.secondary.light}`,
    },
  },
  "& .MuiInputAdornment-root": {
    marginRight: theme.spacing(1),
  },
}));

// BrokerDetails Component
const BrokerDetails = ({
  brokers,
  handleBrokerChange,
  handleAddBroker,
  handleRemoveBroker,
  formData,
}) => {
  const theme = useTheme();

  // State for submission
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [errors, setErrors] = useState({});

  // State for partners list
  const [partners, setPartners] = useState([]);
  const [loadingPartners, setLoadingPartners] = useState(false);
  const [fetchingBrokerage, setFetchingBrokerage] = useState({});

  // Fetch partners on component mount
  useEffect(() => {
    const fetchPartners = async () => {
      setLoadingPartners(true);
      try {
        const response = await axios.get(
          "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/channel_partner/channel_partner.php"
        );
        if (response.data.status && response.data.data.partners) {
          setPartners(response.data.data.partners);
        }
      } catch (error) {
        console.error("Error fetching partners:", error);
        setErrorMsg("Failed to load channel partners.");
        setErrorOpen(true);
      } finally {
        setLoadingPartners(false);
      }
    };

    fetchPartners();
  }, []);

  // Handle broker selection from dropdown
  const handleBrokerSelect = async (brokerId, selectedPartner) => {
    if (!selectedPartner) {
      // If cleared, reset the broker data
      handleBrokerChange(brokerId, {
        target: { name: "brokerName", value: "" },
      });
      handleBrokerChange(brokerId, {
        target: { name: "brokeragePercentage", value: "" },
      });
      handleBrokerChange(brokerId, {
        target: { name: "brokerId", value: "" },
      });
      return;
    }

    // Update broker name and ID
    handleBrokerChange(brokerId, {
      target: { name: "brokerName", value: selectedPartner.name },
    });
    handleBrokerChange(brokerId, {
      target: { name: "brokerId", value: selectedPartner.id },
    });

    // Fetch brokerage details
    setFetchingBrokerage((prev) => ({ ...prev, [brokerId]: true }));
    try {
      const response = await axios.post(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/channel_partner/getBrokerByID.php",
        { id: selectedPartner.id }
      );

      if (response.data.status === 200 && response.data.data) {
        const brokerageValue = response.data.data.brokerage || "";
        handleBrokerChange(brokerId, {
          target: { name: "brokeragePercentage", value: brokerageValue },
        });
      }
    } catch (error) {
      console.error("Error fetching brokerage details:", error);
      setErrorMsg("Failed to fetch brokerage details.");
      setErrorOpen(true);
    } finally {
      setFetchingBrokerage((prev) => ({ ...prev, [brokerId]: false }));
    }
  };

  // Validation function
  const validateBrokers = () => {
    const newErrors = {};
    brokers.forEach((broker, index) => {
      const brokerErrors = {};

      if (!broker.brokerName || !broker.brokerName.trim()) {
        brokerErrors.brokerName = "Broker Name is required.";
      }

      if (
        broker.brokeragePercentage === "" ||
        broker.brokeragePercentage === null
      ) {
        brokerErrors.brokeragePercentage = "Brokerage Percentage is required.";
      } else if (
        isNaN(broker.brokeragePercentage) ||
        broker.brokeragePercentage < 0 ||
        broker.brokeragePercentage > 100
      ) {
        brokerErrors.brokeragePercentage =
          "Brokerage Percentage must be a number between 0 and 100.";
      }

      if (Object.keys(brokerErrors).length > 0) {
        newErrors[broker.id] = brokerErrors;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submission handler
  const handleSubmit = async () => {
    if (isDisabled) return;

    if (!validateBrokers()) {
      setErrorMsg("Please fix the errors before submitting.");
      setErrorOpen(true);
      return;
    }

    setLoading(true);
    try {
      const dataToSend = brokers.map((broker) => ({
        name: broker.brokerName,
        brokerage: broker.brokeragePercentage,
      }));

      const postData = {
        id: formData.id,
        brokers: dataToSend,
      };

      console.log("Broker Data : ", postData);
      const response = await axios.post(API.updateBrokers, postData);

      setLoading(false);
      setSuccessOpen(true);
      setIsDisabled(true);
      console.log("Broker details submitted successfully:", response.data);
    } catch (error) {
      setLoading(false);
      setErrorMsg(
        error.response?.data?.message || "Failed to submit broker details."
      );
      setErrorOpen(true);
      console.error("Error submitting broker details:", error);
    }
  };

  // Handlers for Snackbars
  const handleSuccessClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSuccessOpen(false);
  };

  const handleErrorClose = (event, reason) => {
    if (reason === "clickaway") return;
    setErrorOpen(false);
  };

  return (
    <Paper
      elevation={4}
      sx={{
        paddingX: { xs: 3, sm: 5 },
        paddingY: 3,
        borderRadius: "25px",
        mb: 2,
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Grid container spacing={3} style={{ marginTop: "20px" }}>
        <BrokerDetailsHeader handleAddBroker={handleAddBroker} />

        {brokers.length === 0 && !isDisabled && (
          <Grid item xs={12}>
            <Typography
              variant="body1"
              color="textSecondary"
              align="center"
              sx={{ mt: 2, mb: 2 }}
            >
              No brokers added. Please add at least one broker to proceed.
            </Typography>
          </Grid>
        )}

        {brokers.map((broker, index) => (
          <Grid item xs={12} key={broker.id}>
            <StyledPaper elevation={2}>
              <Typography variant="subtitle1" sx={{ fontWeight: "600", mb: 2 }}>
                Broker {index + 1}
              </Typography>
              <Tooltip title={`Remove Broker ${index + 1}`}>
                <RemoveButton
                  color="error"
                  onClick={() => handleRemoveBroker(broker.id)}
                  aria-label={`Remove Broker ${index + 1}`}
                >
                  <RemoveCircle fontSize="large" />
                </RemoveButton>
              </Tooltip>
              <Grid container spacing={3}>
                {/* Select Broker Dropdown */}
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: "500", mb: 1 }}
                  >
                    Select Broker <RequiredAsterisk>*</RequiredAsterisk>
                  </Typography>
                  <Autocomplete
                    fullWidth
                    size="small"
                    options={partners}
                    getOptionLabel={(option) =>
                      `${option.name} (${option.firmName})`
                    }
                    loading={loadingPartners}
                    disabled={isDisabled}
                    value={
                      partners.find((p) => p.name === broker.brokerName) || null
                    }
                    onChange={(event, newValue) => {
                      handleBrokerSelect(broker.id, newValue);
                    }}
                    renderInput={(params) => (
                      <StyledTextField
                        {...params}
                        placeholder="Search and select broker"
                        error={
                          errors[broker.id] &&
                          Boolean(errors[broker.id].brokerName)
                        }
                        helperText={
                          errors[broker.id] && errors[broker.id].brokerName
                        }
                        InputProps={{
                          ...params.InputProps,
                          startAdornment: (
                            <>
                              <Tooltip title="Select Broker">
                                <span>
                                  <Person
                                    sx={{
                                      marginLeft: theme.spacing(1),
                                      marginRight: theme.spacing(1),
                                      color: theme.palette.text.secondary,
                                    }}
                                  />
                                </span>
                              </Tooltip>
                              {params.InputProps.startAdornment}
                            </>
                          ),
                          endAdornment: (
                            <>
                              {loadingPartners ? (
                                <CircularProgress color="inherit" size={20} />
                              ) : null}
                              {params.InputProps.endAdornment}
                            </>
                          ),
                        }}
                      />
                    )}
                    renderOption={(props, option) => (
                      <li {...props} key={option.id}>
                        <div>
                          <Typography variant="body1">
                            {option.name}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {option.firmName} • {option.contact}
                          </Typography>
                        </div>
                      </li>
                    )}
                  />
                </Grid>

                {/* Brokerage Percentage */}
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: "500", mb: 1 }}
                  >
                    Brokerage % <RequiredAsterisk>*</RequiredAsterisk>
                  </Typography>
                  <StyledTextField
                    required
                    fullWidth
                    variant="outlined"
                    size="small"
                    type="number"
                    placeholder="2.5%"
                    id={`brokeragePercentage-${broker.id}`}
                    name="brokeragePercentage"
                    value={broker.brokeragePercentage}
                    onChange={(e) => handleBrokerChange(broker.id, e)}
                    aria-label={`Broker ${index + 1} Brokerage Percentage`}
                    disabled={
                      isDisabled || fetchingBrokerage[broker.id] || false
                    }
                    error={
                      errors[broker.id] &&
                      Boolean(errors[broker.id].brokeragePercentage)
                    }
                    helperText={
                      errors[broker.id] && errors[broker.id].brokeragePercentage
                    }
                    InputProps={{
                      startAdornment: (
                        <Tooltip title="Brokerage Percentage">
                          <span>
                            <Percent
                              sx={{
                                marginRight: theme.spacing(1),
                                color: theme.palette.text.secondary,
                              }}
                            />
                          </span>
                        </Tooltip>
                      ),
                      endAdornment: fetchingBrokerage[broker.id] ? (
                        <CircularProgress size={20} />
                      ) : (
                        <span>%</span>
                      ),
                      inputProps: {
                        min: 0,
                        max: 100,
                        step: 0.1,
                        "aria-label": `Broker ${
                          index + 1
                        } Brokerage Percentage Input`,
                      },
                      disableUnderline: false,
                    }}
                  />
                </Grid>
              </Grid>
            </StyledPaper>
          </Grid>
        ))}

        {/* Save Button */}
        {!isDisabled && (
          <Grid item xs={12}>
            <Grid container justifyContent="flex-end">
              <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
                disabled={loading || brokers.length === 0}
                startIcon={
                  loading && <CircularProgress size={20} color="inherit" />
                }
                sx={{
                  paddingX: 4,
                  paddingY: 1.5,
                  borderRadius: "8px",
                  boxShadow: theme.shadows[3],
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {loading ? "Submitting..." : "Save Brokers"}
              </Button>
            </Grid>
          </Grid>
        )}
      </Grid>

      {/* Success Snackbar */}
      <Snackbar
        open={successOpen}
        autoHideDuration={6000}
        onClose={handleSuccessClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleSuccessClose}
          severity="success"
          sx={{ width: "100%", borderRadius: "8px" }}
        >
          Broker details submitted successfully!
        </Alert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar
        open={errorOpen}
        autoHideDuration={6000}
        onClose={handleErrorClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleErrorClose}
          severity="error"
          sx={{ width: "100%", borderRadius: "8px" }}
        >
          {errorMsg}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

BrokerDetails.propTypes = {
  brokers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      brokerName: PropTypes.string.isRequired,
      brokeragePercentage: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
      ]).isRequired,
    })
  ).isRequired,
  handleBrokerChange: PropTypes.func.isRequired,
  handleAddBroker: PropTypes.func.isRequired,
  handleRemoveBroker: PropTypes.func.isRequired,
  formData: PropTypes.object.isRequired,
};

export default BrokerDetails;