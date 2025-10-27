// components/CoPurchaserDetails.jsx
import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  Grid,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Box,
  Paper,
  InputAdornment,
  Tooltip,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { styled, useTheme } from "@mui/system";
import {
  AddCircle,
  RemoveCircle,
  Person,
  Email,
  Phone,
  CalendarToday,
  Money,
  Business,
  Percent,
} from "@mui/icons-material";
import EnhancedCoPurchaserHeader from "./EnhancedCoPurchaserHeader";

import axios from "axios";
import API from "../../../../../../call_api/BaseURL";

// Styled components
const RequiredAsterisk = styled("sup")({
  color: "#f44336",
  marginLeft: "2px",
});

const FormSection = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  fontWeight: 700,
  color: theme.palette.primary.main,
  textTransform: "uppercase",
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.spacing(2),
  boxShadow: theme.shadows[3],
  background: theme.palette.background.paper,
  position: "relative",
  transition: "transform 0.3s, box-shadow 0.3s",
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: theme.spacing(1.5),
    transition: "all 0.3s",
    "&:hover fieldset": {
      borderColor: theme.palette.primary.dark,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
      boxShadow: `0 0 10px ${theme.palette.primary.light}`,
    },
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  "& .MuiSelect-select": {
    display: "flex",
    alignItems: "center",
  },
}));

const StyledDatePicker = styled(DatePicker)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: theme.spacing(1.5),
    transition: "all 0.3s",
    "&:hover fieldset": {
      borderColor: theme.palette.primary.dark,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
      boxShadow: `0 0 10px ${theme.palette.primary.light}`,
    },
  },
  "& .MuiIconButton-root": {
    color: theme.palette.primary.main,
  },
}));

const AddButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.success.main,
  marginLeft: theme.spacing(2),
  transition: "color 0.3s",
  "&:hover": {
    color: theme.palette.success.dark,
  },
}));

const RemoveButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.error.main,
  marginLeft: theme.spacing(2),
  transition: "color 0.3s",
  "&:hover": {
    color: theme.palette.error.dark,
  },
}));

const CoPurchaserCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  boxShadow: theme.shadows[2],
  marginBottom: theme.spacing(3),
  position: "relative",
  background: `linear-gradient(135deg, ${"#fff"} 25%, ${
    theme.palette.background.paper
  } 100%)`,
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    boxShadow: theme.shadows[4],
  },
}));

const CoPurchaserDetails = ({
  coPurchasers,
  handleCoPurchaserChange,
  handleAddCoPurchaser,
  handleRemoveCoPurchaser,
  salutations,
  genders,
  maritalStatuses,
  formData,
}) => {
  const theme = useTheme();
  console.log("Co Purchaser", coPurchasers);
  // State for submission
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [errors, setErrors] = useState({});

  // Validation function
  const validateCoPurchasers = () => {
    const newErrors = {};

    coPurchasers.forEach((cop, index) => {
      const copErrors = {};

      // Salutation
      if (!cop.salutation) {
        copErrors.salutation = "Salutation is required.";
      }

      // Name
      if (!cop.name || !cop.name.trim()) {
        copErrors.name = "Name is required.";
      }

      // PAN Number
      if (!cop.panNumber || !cop.panNumber.trim()) {
        copErrors.panNumber = "PAN Number is required.";
      } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(cop.panNumber)) {
        copErrors.panNumber = "Invalid PAN Number format.";
      }

      // Gender
      if (!cop.gender) {
        copErrors.gender = "Gender is required.";
      }

      // Mobile Number
      if (!cop.mobileNumber || !cop.mobileNumber.trim()) {
        copErrors.mobileNumber = "Mobile Number is required.";
      } else if (!/^[6-9]\d{9}$/.test(cop.mobileNumber)) {
        copErrors.mobileNumber = "Invalid Mobile Number.";
      }

      // Email ID
      if (!cop.primaryEmail || !cop.primaryEmail.trim()) {
        copErrors.primaryEmail = "Email ID is required.";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(cop.primaryEmail)
      ) {
        copErrors.primaryEmail = "Invalid Email Address.";
      }

      // Income (optional, but if provided must be valid)
      if (cop.income !== undefined && cop.income !== null && cop.income !== "") {
        if (isNaN(cop.income) || Number(cop.income) < 0) {
          copErrors.income = "Income must be a positive number.";
        }
      }

      // Marital Status
      if (!cop.maritalStatus) {
        copErrors.maritalStatus = "Marital Status is required.";
      }

      // Share Holder validation
      if (!cop.isShareHolder || cop.isShareHolder === "") {
        copErrors.isShareHolder = "Please select if they are a share holder.";
      }

      // Shared Ownership Percentage
      if (cop.isShareHolder === "yes") {
        if (
          cop.sharedOwnership === undefined ||
          cop.sharedOwnership === null ||
          cop.sharedOwnership === ""
        ) {
          copErrors.sharedOwnership = "Percentage is required.";
        } else if (
          isNaN(cop.sharedOwnership) ||
          Number(cop.sharedOwnership) < 0 ||
          Number(cop.sharedOwnership) > 100
        ) {
          copErrors.sharedOwnership = "Percentage must be between 0 and 100.";
        }
      }

      if (Object.keys(copErrors).length > 0) {
        newErrors[cop.id] = copErrors;
      }
    });

    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  // Submission handler
  const handleSubmit = async () => {
    // Prevent submission if already disabled
    if (isDisabled) return;

    // Validate before submission
    if (!validateCoPurchasers()) {
      // If validation fails, do not proceed
      setErrorMsg("Please fix the errors before submitting.");
      setErrorOpen(true);
      return;
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString);
      return date.toISOString().split("T")[0]; // Extracts YYYY-MM-DD
    };

    setLoading(true);
    try {
      // Prepare data to send
      const dataToSend = coPurchasers.map((cop) => ({
        salutation: cop.salutation,
        name: cop.name,
        birthDate: cop.birthDate,
        anniversaryDate: cop.anniversaryDate,
        panNumber: cop.panNumber,
        gender: cop.gender,
        mobileNumber: cop.mobileNumber,
        primaryEmail: cop.primaryEmail,
        income: cop.income,
        maritalStatus: cop.maritalStatus,
        is_shared_holder: cop.isShareHolder === "yes" ? true : false,
        shared_ownership:
          cop.isShareHolder === "yes" ? Number(cop.sharedOwnership) : null,
      }));

      const postData = {
        id: formData.id,
        co_purchaser: dataToSend,
      };

      console.log("Post Data : ", postData);

      // Make POST request
      const response = await axios.post(API.updateCoPurchaser, postData);

      // Handle success
      setLoading(false);
      setSuccessOpen(true);
      setIsDisabled(true);
      console.log("Co-Purchasers submitted successfully:", response.data);
    } catch (error) {
      // Handle error
      setLoading(false);
      setErrorMsg(
        error.response?.data?.message ||
          "Failed to submit co-purchaser details."
      );
      setErrorOpen(true);
      console.error("Error submitting co-purchasers:", error);
    }
  };

  // Handlers for Snackbars
  const handleSuccessClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSuccessOpen(false);
  };

  const handleErrorClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setErrorOpen(false);
  };

  return (
    <StyledPaper elevation={4} sx={{ borderRadius: "25px", mb: 1.5 }}>
      <Box>
        <EnhancedCoPurchaserHeader
          handleAddCoPurchaser={handleAddCoPurchaser}
          isDisabled={isDisabled}
        />

        {coPurchasers.map((coPurchaser, index) => (
          <CoPurchaserCard key={coPurchaser.id}>
            <Grid container spacing={3}>
              {/* Header with Remove Button */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" sx={{ fontWeight: "600" }}>
                  Co-Purchaser {index + 1}
                  {!isDisabled && (
                    <Tooltip title="Remove Co-Purchaser" arrow>
                      <RemoveButton
                        color="error"
                        onClick={() => handleRemoveCoPurchaser(coPurchaser.id)}
                        aria-label="remove co-purchaser"
                      >
                        <RemoveCircle fontSize="large" />
                      </RemoveButton>
                    </Tooltip>
                  )}
                </Typography>
              </Grid>

              {/* Salutation */}
              <Grid item xs={12} sm={6} md={4}>
                <StyledFormControl
                  fullWidth
                  variant="outlined"
                  size="small"
                  required
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.salutation ? true : false}
                >
                  <InputLabel id={`salutation-label-${coPurchaser.id}`}>
                    Salutation
                  </InputLabel>
                  <StyledSelect
                    labelId={`salutation-label-${coPurchaser.id}`}
                    label="Salutation"
                    id={`salutation-${coPurchaser.id}`}
                    name="salutation"
                    value={coPurchaser.salutation}
                    onChange={(e) => handleCoPurchaserChange(coPurchaser.id, e)}
                  >
                    <MenuItem value="">
                      <em>Select</em>
                    </MenuItem>
                    {salutations.map((salute) => (
                      <MenuItem key={salute.value} value={salute.value}>
                        {salute.label}
                      </MenuItem>
                    ))}
                  </StyledSelect>
                  {errors[coPurchaser.id]?.salutation && (
                    <Typography variant="caption" color="error">
                      {errors[coPurchaser.id].salutation}
                    </Typography>
                  )}
                </StyledFormControl>
              </Grid>

              {/* Name */}
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  required
                  fullWidth
                  variant="outlined"
                  placeholder="Enter name"
                  size="small"
                  id={`name-${coPurchaser.id}`}
                  name="name"
                  value={coPurchaser.name}
                  onChange={(e) => handleCoPurchaserChange(coPurchaser.id, e)}
                  label={
                    <>
                      Name <RequiredAsterisk />
                    </>
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person />
                      </InputAdornment>
                    ),
                  }}
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.name ? true : false}
                  helperText={errors[coPurchaser.id]?.name}
                />
              </Grid>

              {/* PAN Number */}
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  required
                  fullWidth
                  variant="outlined"
                  placeholder="Enter PAN number"
                  size="small"
                  id={`panNumber-${coPurchaser.id}`}
                  name="panNumber"
                  value={coPurchaser.panNumber}
                  onChange={(e) => {
                    e.target.value = e.target.value.toUpperCase();
                    handleCoPurchaserChange(coPurchaser.id, e);
                  }}
                  label={
                    <>
                      PAN Number <RequiredAsterisk />
                    </>
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Business />
                      </InputAdornment>
                    ),
                  }}
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.panNumber ? true : false}
                  helperText={errors[coPurchaser.id]?.panNumber}
                />
              </Grid>

              {/* Gender */}
              <Grid item xs={12} sm={6} md={4}>
                <StyledFormControl
                  fullWidth
                  variant="outlined"
                  size="small"
                  required
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.gender ? true : false}
                >
                  <InputLabel id={`gender-label-${coPurchaser.id}`}>
                    Gender
                  </InputLabel>
                  <StyledSelect
                    labelId={`gender-label-${coPurchaser.id}`}
                    label="Gender"
                    id={`gender-${coPurchaser.id}`}
                    name="gender"
                    value={
                      coPurchaser.gender ? coPurchaser.gender.toLowerCase() : ""
                    }
                    onChange={(e) => handleCoPurchaserChange(coPurchaser.id, e)}
                  >
                    <MenuItem value="">
                      <em>Select</em>
                    </MenuItem>
                    {genders.map((g) => (
                      <MenuItem key={g.value} value={g.value}>
                        {g.label}
                      </MenuItem>
                    ))}
                  </StyledSelect>
                  {errors[coPurchaser.id]?.gender && (
                    <Typography variant="caption" color="error">
                      {errors[coPurchaser.id].gender}
                    </Typography>
                  )}
                </StyledFormControl>
              </Grid>

              {/* Mobile Number */}
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  required
                  fullWidth
                  variant="outlined"
                  type="tel"
                  placeholder="Enter mobile number"
                  size="small"
                  id={`mobileNumber-${coPurchaser.id}`}
                  name="mobileNumber"
                  value={coPurchaser.mobileNumber}
                  onChange={(e) => handleCoPurchaserChange(coPurchaser.id, e)}
                  label={
                    <>
                      Mobile Number <RequiredAsterisk />
                    </>
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone />
                      </InputAdornment>
                    ),
                  }}
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.mobileNumber ? true : false}
                  helperText={errors[coPurchaser.id]?.mobileNumber}
                />
              </Grid>

              {/* Email ID */}
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  required
                  fullWidth
                  variant="outlined"
                  type="email"
                  placeholder="Enter email"
                  size="small"
                  id={`primaryEmail-${coPurchaser.id}`}
                  name="primaryEmail"
                  value={coPurchaser.primaryEmail}
                  onChange={(e) => handleCoPurchaserChange(coPurchaser.id, e)}
                  label={
                    <>
                      Email ID <RequiredAsterisk />
                    </>
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email />
                      </InputAdornment>
                    ),
                  }}
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.primaryEmail ? true : false}
                  helperText={errors[coPurchaser.id]?.primaryEmail}
                />
              </Grid>

              {/* Income */}
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  variant="outlined"
                  size="small"
                  type="number"
                  id={`income-${coPurchaser.id}`}
                  name="income"
                  placeholder="₹"
                  defaultValue={coPurchaser.income}
                  onChange={(e) => handleCoPurchaserChange(coPurchaser.id, e)}
                  label="Income"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Money />
                        <Box component="span" sx={{ ml: 0.5 }}>
                          ₹
                        </Box>
                      </InputAdornment>
                    ),
                  }}
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.income ? true : false}
                  helperText={errors[coPurchaser.id]?.income}
                />
              </Grid>

              {/* Marital Status */}
              <Grid item xs={12} sm={6} md={4}>
                <StyledFormControl
                  fullWidth
                  variant="outlined"
                  size="small"
                  required
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.maritalStatus ? true : false}
                >
                  <InputLabel id={`marital-status-label-${coPurchaser.id}`}>
                    Marital Status
                  </InputLabel>
                  <StyledSelect
                    labelId={`marital-status-label-${coPurchaser.id}`}
                    label="Marital Status"
                    id={`maritalStatus-${coPurchaser.id}`}
                    name="maritalStatus"
                    value={
                      coPurchaser.maritalStatus
                        ? coPurchaser.maritalStatus.toLowerCase()
                        : ""
                    }
                    onChange={(e) => handleCoPurchaserChange(coPurchaser.id, e)}
                  >
                    <MenuItem value="">
                      <em>Select</em>
                    </MenuItem>
                    {maritalStatuses.map((status) => (
                      <MenuItem key={status.value} value={status.value}>
                        {status.label}
                      </MenuItem>
                    ))}
                  </StyledSelect>
                  {errors[coPurchaser.id]?.maritalStatus && (
                    <Typography variant="caption" color="error">
                      {errors[coPurchaser.id].maritalStatus}
                    </Typography>
                  )}
                </StyledFormControl>
              </Grid>

              {/* Is Share Holder */}
              <Grid item xs={12} sm={6} md={4}>
                <StyledFormControl
                  fullWidth
                  variant="outlined"
                  size="small"
                  required
                  disabled={isDisabled}
                  error={errors[coPurchaser.id]?.isShareHolder ? true : false}
                >
                  <InputLabel id={`is-share-holder-label-${coPurchaser.id}`}>
                    Is he/she a share holder?
                  </InputLabel>
                  <StyledSelect
                    labelId={`is-share-holder-label-${coPurchaser.id}`}
                    label="Is he/she a share holder?"
                    id={`isShareHolder-${coPurchaser.id}`}
                    name="isShareHolder"
                    value={coPurchaser.isShareHolder || ""}
                    onChange={(e) => {
                      handleCoPurchaserChange(coPurchaser.id, e);
                      // Clear shared ownership if "no" is selected
                      if (e.target.value === "no") {
                        handleCoPurchaserChange(coPurchaser.id, {
                          target: { name: "sharedOwnership", value: "" },
                        });
                      }
                    }}
                  >
                    <MenuItem value="">
                      <em>Select</em>
                    </MenuItem>
                    <MenuItem value="yes">Yes</MenuItem>
                    <MenuItem value="no">No</MenuItem>
                  </StyledSelect>
                  {errors[coPurchaser.id]?.isShareHolder && (
                    <Typography variant="caption" color="error">
                      {errors[coPurchaser.id].isShareHolder}
                    </Typography>
                  )}
                </StyledFormControl>
              </Grid>

              {/* Shared Ownership Percentage - Conditional */}
              {coPurchaser.isShareHolder === "yes" && (
                <Grid item xs={12} sm={6} md={4}>
                  <TextField
                    required
                    fullWidth
                    variant="outlined"
                    size="small"
                    type="number"
                    id={`sharedOwnership-${coPurchaser.id}`}
                    name="sharedOwnership"
                    placeholder="Enter percentage"
                    value={coPurchaser.sharedOwnership || ""}
                    onChange={(e) => handleCoPurchaserChange(coPurchaser.id, e)}
                    label={
                      <>
                        Ownership Percentage <RequiredAsterisk />
                      </>
                    }
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Percent />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">%</InputAdornment>
                      ),
                    }}
                    inputProps={{
                      min: 0,
                      max: 100,
                      step: 0.1,
                    }}
                    disabled={isDisabled}
                    error={
                      errors[coPurchaser.id]?.sharedOwnership ? true : false
                    }
                    helperText={errors[coPurchaser.id]?.sharedOwnership}
                  />
                </Grid>
              )}

              {/* Anniversary Date - Conditional */}
              {coPurchaser.maritalStatus === "married" && (
                <Grid item xs={12} sm={6} md={3}>
                  <StyledDatePicker
                    label="Anniversary Date"
                    value={coPurchaser.anniversaryDate || null}
                    onChange={(newValue) =>
                      handleCoPurchaserChange(coPurchaser.id, {
                        target: { name: "anniversaryDate", value: newValue },
                      })
                    }
                    disabled={isDisabled}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        size="small"
                        variant="outlined"
                        InputProps={{
                          ...params.InputProps,
                          startAdornment: (
                            <InputAdornment position="start">
                              <CalendarToday />
                            </InputAdornment>
                          ),
                        }}
                      />
                    )}
                  />
                </Grid>
              )}

              {/* Birth Date */}
              <Grid item xs={12} sm={6} md={3}>
                <StyledDatePicker
                  label={
                    <>
                      Birth Date <RequiredAsterisk />
                    </>
                  }
                  value={coPurchaser.birthDate || null}
                  onChange={(newValue) =>
                    handleCoPurchaserChange(coPurchaser.id, {
                      target: { name: "birthDate", value: newValue },
                    })
                  }
                  disabled={isDisabled}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      size="small"
                      variant="outlined"
                      required
                      error={errors[coPurchaser.id]?.birthDate ? true : false}
                      helperText={errors[coPurchaser.id]?.birthDate}
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <InputAdornment position="start">
                            <CalendarToday />
                          </InputAdornment>
                        ),
                      }}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </CoPurchaserCard>
        ))}

        {/* Save All Button */}
        {!isDisabled && (
          <Box display="flex" justifyContent="flex-end" mt={2}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              disabled={loading || coPurchasers.length === 0}
              startIcon={
                loading && <CircularProgress size={20} color="inherit" />
              }
            >
              {loading ? "Submitting..." : "Save All"}
            </Button>
          </Box>
        )}
      </Box>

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
          sx={{ width: "100%" }}
        >
          Co-Purchasers submitted successfully!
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
          sx={{ width: "100%" }}
        >
          {errorMsg}
        </Alert>
      </Snackbar>
    </StyledPaper>
  );
};

CoPurchaserDetails.propTypes = {
  coPurchasers: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      salutation: PropTypes.string,
      name: PropTypes.string,
      birthDate: PropTypes.object,
      anniversaryDate: PropTypes.object,
      panNumber: PropTypes.string,
      gender: PropTypes.string,
      mobileNumber: PropTypes.string,
      primaryEmail: PropTypes.string,
      income: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      maritalStatus: PropTypes.string,
      isShareHolder: PropTypes.string,
      sharedOwnership: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    })
  ).isRequired,
  handleCoPurchaserChange: PropTypes.func.isRequired,
  handleAddCoPurchaser: PropTypes.func.isRequired,
  handleRemoveCoPurchaser: PropTypes.func.isRequired,
  salutations: PropTypes.array.isRequired,
  genders: PropTypes.array.isRequired,
  maritalStatuses: PropTypes.array.isRequired,
};

export default CoPurchaserDetails;