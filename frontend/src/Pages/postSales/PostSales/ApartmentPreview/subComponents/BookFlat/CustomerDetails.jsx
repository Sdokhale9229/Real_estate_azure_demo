// components/CustomerDetails.jsx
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
  Box,
  Paper,
  InputAdornment,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { styled, useTheme } from "@mui/system";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import MoneyIcon from "@mui/icons-material/Money";
import BusinessIcon from "@mui/icons-material/Business";
import EnhancedCustomerHeader from "./EnhancedCustomerDetailsHeader";
import axios from "axios"; // Import axios
import API from "../../../../../../call_api/BaseURL";
import { useSelector } from "react-redux";
import { getSelectedBookingFlat } from "../../../../../../redux/slices/property.slice";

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
  padding: theme.spacing(5),
  borderRadius: theme.spacing(2),
  boxShadow: theme.shadows[4],
  background: `linear-gradient(135deg, ${theme.palette.background.paper} 25%, ${theme.palette.grey[100]} 100%)`,
  marginBottom: 10,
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

const CustomerDetails = ({
  formData,
  handleInputChange,
  handleDropDownChange,
  handleDateChange,
  salutations,
  genders,
  maritalStatuses,
  handleSetFormID,
}) => {
  const theme = useTheme();

  // State for loading, success, error, disabling fields, and form errors
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDisabled, setIsDisabled] = useState(false); // State to disable form
  const [errors, setErrors] = useState({}); // State to manage form errors
  const bookingFlat = useSelector(getSelectedBookingFlat);

  console.log(errors);

  // Validation function
  const validate = () => {
    const newErrors = {};

    // Salutation
    if (!formData.salutation) {
      newErrors.salutation = "Salutation is required.";
    }

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    // Birth Date
    if (!formData.birthDate) {
      newErrors.birthDate = "Birth Date is required.";
    }

    // PAN Number
    if (!formData.panNumber.trim()) {
      newErrors.panNumber = "PAN Number is required.";
    } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)) {
      newErrors.panNumber = "Invalid PAN Number format.";
    }

    // Aadhaar Number
    if (!formData.aadhaarNumber.trim()) {
      newErrors.aadhaarNumber = "Aadhaar Number is required.";
    } else if (!/^\d{12}$/.test(formData.aadhaarNumber)) {
      newErrors.aadhaarNumber = "Aadhaar Number must be exactly 12 digits.";
    }

    // Gender
    if (!formData.gender) {
      newErrors.gender = "Gender is required.";
    }

    // Mobile Number
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile Number is required.";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) {
      newErrors.mobileNumber = "Invalid Mobile Number.";
    }

    // Email ID
    if (!formData.primaryEmail.trim()) {
      newErrors.primaryEmail = "Email ID is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.primaryEmail)
    ) {
      newErrors.primaryEmail = "Invalid Email Address.";
    }

    // Income
    if (!formData.income && formData.income !== 0) {
      newErrors.income = "Income is required.";
    } else if (isNaN(formData.income) || Number(formData.income) < 0) {
      newErrors.income = "Income must be a positive number.";
    }

    // Marital Status
    if (!formData.maritalStatus) {
      newErrors.maritalStatus = "Marital Status is required.";
    }

    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    console.log("hhdsfh");
    if (!validate()) {
      // If validation fails, do not proceed
      return;
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString);
      return date.toISOString().split("T")[0]; // Extracts YYYY-MM-DD
    };

    setLoading(true);
    const postData = {
      salutation: formData.salutation,
      name: formData.name,
      dob: formData.birthDate ? formatDate(formData.birthDate) : "",
      anniversary_date: formData.anniversaryDate
        ? formatDate(formData.anniversaryDate)
        : "",
      pan_number: formData.panNumber,
      gender: formData.gender,
      contact: formData.mobileNumber,
      email: formData.primaryEmail,
      income: formData.income,
      marital_status: formData.maritalStatus,
      aadhaar_number: formData.aadhaarNumber,
      ...bookingFlat,
      id: formData.id ? formData.id : "",
    };

    if (postData.salutation) console.log(postData);
    try {
      // Replace with your actual API endpoint
      const response = await axios.post(API.bookFlat, postData);
      console.log("Response : ", response);
      handleSetFormID(response.data.id);
      // Handle success
      setLoading(false);
      setSuccessOpen(true);
      setIsDisabled(true); // Disable all fields after successful save
      console.log("Customer saved successfully:", response.data);
    } catch (error) {
      // Handle error
      setLoading(false);
      setErrorMsg(
        error.response?.data?.message || "Failed to save customer details."
      );
      setErrorOpen(true);
      console.error("Error saving customer:", error);
    }
  };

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

  // Handler for PAN Number to auto-capitalize
  const handlePANChange = (e) => {
    e.target.value = e.target.value.toUpperCase();
    handleInputChange(e);
  };

  console.log("Form Data : ", formData);

  return (
    <StyledPaper>
      <Grid container spacing={4}>
        <EnhancedCustomerHeader />

        {/* Salutation */}
        <Grid item xs={12} sm={6} md={4}>
          <StyledFormControl
            fullWidth
            variant="outlined"
            size="small"
            required
            disabled={isDisabled} // Apply disabled state
            error={Boolean(errors.salutation)}
          >
            <InputLabel id="salutation-label">Salutation</InputLabel>
            <StyledSelect
              labelId="salutation-label"
              label="Salutation"
              id="salutation"
              name="salutation"
              value={formData.salutation}
              onChange={handleDropDownChange}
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
            {errors.salutation && (
              <Typography variant="caption" color="error">
                {errors.salutation}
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
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            label={
              <>
                Name <RequiredAsterisk />
              </>
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon color="action" />
                </InputAdornment>
              ),
            }}
            disabled={isDisabled} // Apply disabled state
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
        </Grid>

        {/* Aadhaar Number */}
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            required
            fullWidth
            variant="outlined"
            placeholder="Enter Aadhaar Number"
            size="small"
            id="aadhaarNumber"
            name="aadhaarNumber"
            value={formData.aadhaarNumber}
            onChange={handleInputChange}
            label={
              <>
                Aadhaar Number <RequiredAsterisk />
              </>
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {/* Using a generic icon; replace with a specific Aadhaar icon if available */}
                  <PersonIcon color="action" />
                </InputAdornment>
              ),
            }}
            disabled={isDisabled} // Apply disabled state
            error={Boolean(errors.aadhaarNumber)}
            helperText={errors.aadhaarNumber}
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
            id="panNumber"
            name="panNumber"
            value={formData.panNumber}
            onChange={handlePANChange} // Changed from handleInputChange
            label={
              <>
                PAN Number <RequiredAsterisk />
              </>
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <BusinessIcon color="action" />
                </InputAdornment>
              ),
            }}
            inputProps={{
              style: { textTransform: "uppercase" }, // Added for visual feedback
            }}
            disabled={isDisabled}
            error={Boolean(errors.panNumber)}
            helperText={errors.panNumber}
          />
        </Grid>

        {/* Gender */}
        <Grid item xs={12} sm={6} md={4}>
          <StyledFormControl
            fullWidth
            variant="outlined"
            size="small"
            required
            disabled={isDisabled} // Apply disabled state
            error={Boolean(errors.gender)}
          >
            <InputLabel id="gender-label">Gender</InputLabel>
            <StyledSelect
              labelId="gender-label"
              label="Gender"
              id="gender"
              name="gender"
              value={formData.gender.toLowerCase() || ""}
              onChange={handleDropDownChange}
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
            {errors.gender && (
              <Typography variant="caption" color="error">
                {errors.gender}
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
            id="mobileNumber"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleInputChange}
            label={
              <>
                Mobile Number <RequiredAsterisk />
              </>
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon color="action" />
                </InputAdornment>
              ),
            }}
            disabled={isDisabled} // Apply disabled state
            error={Boolean(errors.mobileNumber)}
            helperText={errors.mobileNumber}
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
            id="primaryEmail"
            name="primaryEmail"
            value={formData.primaryEmail}
            onChange={handleInputChange}
            label={
              <>
                Email ID <RequiredAsterisk />
              </>
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="action" />
                </InputAdornment>
              ),
            }}
            disabled={isDisabled} // Apply disabled state
            error={Boolean(errors.primaryEmail)}
            helperText={errors.primaryEmail}
          />
        </Grid>

        {/* Income */}
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            required
            fullWidth
            variant="outlined"
            size="small"
            type="number"
            id="income"
            name="income"
            placeholder="₹"
            value={formData.income}
            onChange={handleInputChange}
            label={
              <>
                Income <RequiredAsterisk />
              </>
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MoneyIcon color="action" />
                  <Box component="span" sx={{ ml: 0.5 }}>
                    ₹
                  </Box>
                </InputAdornment>
              ),
            }}
            disabled={isDisabled} // Apply disabled state
            error={Boolean(errors.income)}
            helperText={errors.income}
          />
        </Grid>

        {/* Marital Status */}
        <Grid item xs={12} sm={6} md={4}>
          <StyledFormControl
            fullWidth
            variant="outlined"
            size="small"
            required
            disabled={isDisabled} // Apply disabled state
            error={Boolean(errors.maritalStatus)}
          >
            <InputLabel id="marital-status-label">Marital Status</InputLabel>
            <StyledSelect
              labelId="marital-status-label"
              label="Marital Status"
              id="maritalStatus"
              name="maritalStatus"
              value={formData.maritalStatus.toLowerCase() || ""}
              onChange={handleDropDownChange}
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
            {errors.maritalStatus && (
              <Typography variant="caption" color="error">
                {errors.maritalStatus}
              </Typography>
            )}
          </StyledFormControl>
        </Grid>

        {/* Anniversary Date */}
        {formData.maritalStatus === "married" && (
          <Grid item xs={12} sm={6} md={3}>
            <StyledDatePicker
              label="Anniversary Date"
              value={formData.anniversaryDate || null}
              onChange={(newValue) =>
                handleDateChange("anniversaryDate", newValue)
              }
              disabled={isDisabled} // Apply disabled state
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
                        <CalendarTodayIcon color="action" />
                      </InputAdornment>
                    ),
                    required: true,
                    readOnly: isDisabled, // Make input read-only if disabled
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
            value={formData.birthDate || null}
            onChange={(newValue) => handleDateChange("birthDate", newValue)}
            disabled={isDisabled} // Apply disabled state
            inputFormat="DD-MM-YYYY" // Specify the input format
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                size="small"
                variant="outlined"
                required
                error={Boolean(errors.birthDate)}
                helperText={errors.birthDate}
                InputProps={{
                  ...params.InputProps,
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarTodayIcon color="action" />
                    </InputAdornment>
                  ),
                  readOnly: isDisabled, // Make input read-only if disabled
                }}
              />
            )}
          />
        </Grid>

        {/* Save Button */}
        {!isDisabled && (
          <Grid item xs={12}>
            <Box display="flex" justifyContent="flex-end" mt={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSave}
                disabled={loading}
                startIcon={loading && <CircularProgress size={20} />}
              >
                {loading ? "Saving..." : "Save"}
              </Button>
            </Box>
          </Grid>
        )}

        {/* Optional - Edit Button to Re-enable Form */}
        {/* {isDisabled && (
          <Grid item xs={12}>
            <Box display="flex" justifyContent="flex-end" mt={2}>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => setIsDisabled(false)}
              >
                Edit
              </Button>
            </Box>
          </Grid>
        )} */}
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
          sx={{ width: "100%" }}
        >
          Customer details saved successfully!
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

CustomerDetails.propTypes = {
  formData: PropTypes.shape({
    salutation: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    aadhaarNumber: PropTypes.string.isRequired, // New Prop
    birthDate: PropTypes.object, // Assuming dayjs object
    anniversaryDate: PropTypes.object, // Assuming dayjs object
    panNumber: PropTypes.string.isRequired,
    gender: PropTypes.string.isRequired,
    mobileNumber: PropTypes.string.isRequired,
    primaryEmail: PropTypes.string.isRequired,
    income: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
    maritalStatus: PropTypes.string.isRequired,
  }).isRequired,
  handleInputChange: PropTypes.func.isRequired,
  handleDropDownChange: PropTypes.func.isRequired,
  handleDateChange: PropTypes.func.isRequired,
  salutations: PropTypes.array.isRequired,
  genders: PropTypes.array.isRequired,
  maritalStatuses: PropTypes.array.isRequired,
};

export default CustomerDetails;
