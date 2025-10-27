// components/AddressDetails.jsx
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  Grid,
  Typography,
  TextField,
  Box,
  Paper,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  Checkbox,
  FormControlLabel,
  InputAdornment,
} from "@mui/material";
import { styled, useTheme } from "@mui/system";
import AddressDetailsHeader from "./AddressDetailsHeader";
import axios from "axios"; // Ensure axios is installed: npm install axios or yarn add axios
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import API from "../../../../../../call_api/BaseURL";

// Styled Components
const RequiredAsterisk = styled("sup")(({ theme }) => ({
  color: theme.palette.error.main,
  marginLeft: "2px",
}));

const SectionHeader = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  fontWeight: 700,
  color: theme.palette.primary.main,
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiFilledInput-root": {
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(1.5),
    "&:hover": {
      backgroundColor: theme.palette.action.hover,
    },
    "&.Mui-focused": {
      backgroundColor: theme.palette.background.paper,
      borderColor: theme.palette.primary.main,
    },
  },
}));

const AddressDetails = ({ formData, handleInputChange }) => {
  const theme = useTheme();

  // State for submission
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDisabled, setIsDisabled] = useState(false); // Disable all fields after submission
  const [errors, setErrors] = useState({}); // Validation errors

  // State for "Same as Residential Address" option
  const [isSameAddress, setIsSameAddress] = useState(false);

  // Effect to handle synchronization when isSameAddress changes
  useEffect(() => {
    console.log("This is rendering again and again 4");
    if (isSameAddress) {
      // Copy Residential Address data to Service Address
      handleInputChange({
        target: { name: "serviceAddress", value: formData.residentialAddress },
      });
      handleInputChange({
        target: { name: "serviceEmail", value: formData.residentialEmail },
      });
      handleInputChange({
        target: {
          name: "serviceMobileNumber",
          value: formData.residentialMobileNumber,
        },
      });
      handleInputChange({
        target: { name: "servicePincode", value: formData.residentialPincode },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSameAddress]);

  // Effect to synchronize Service Address if Residential Details change while "Same as Residential" is checked
  useEffect(() => {
    console.log("This is rendering again and again 5");
    if (isSameAddress) {
      handleInputChange({
        target: { name: "serviceAddress", value: formData.residentialAddress },
      });
      handleInputChange({
        target: { name: "serviceEmail", value: formData.residentialEmail },
      });
      handleInputChange({
        target: {
          name: "serviceMobileNumber",
          value: formData.residentialMobileNumber,
        },
      });
      handleInputChange({
        target: { name: "servicePincode", value: formData.residentialPincode },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    formData.residentialAddress,
    formData.residentialEmail,
    formData.residentialMobileNumber,
    formData.residentialPincode,
  ]);

  // Validation function
  const validateAddressDetails = () => {
    const newErrors = {};

    // Residential Address
    if (!formData.residentialAddress || !formData.residentialAddress.trim()) {
      newErrors.residentialAddress = "Residential Address is required.";
    }

    // Residential Email
    if (!formData.residentialEmail || !formData.residentialEmail.trim()) {
      newErrors.residentialEmail = "Residential Email is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        formData.residentialEmail
      )
    ) {
      newErrors.residentialEmail = "Invalid Residential Email Address.";
    }

    // Residential Mobile Number
    if (
      !formData.residentialMobileNumber ||
      !formData.residentialMobileNumber.trim()
    ) {
      newErrors.residentialMobileNumber =
        "Residential Mobile Number is required.";
    } else if (!/^[6-9]\d{9}$/.test(formData.residentialMobileNumber)) {
      newErrors.residentialMobileNumber = "Invalid Residential Mobile Number.";
    }

    // Residential Pincode
    if (!formData.residentialPincode || !formData.residentialPincode.trim()) {
      newErrors.residentialPincode = "Residential Pincode is required.";
    } else if (!/^\d{6}$/.test(formData.residentialPincode)) {
      newErrors.residentialPincode =
        "Residential Pincode must be exactly 6 digits.";
    }

    // Service Address
    if (!isSameAddress) {
      if (!formData.serviceAddress || !formData.serviceAddress.trim()) {
        newErrors.serviceAddress = "Service Address is required.";
      }
    }

    // Service Email
    if (!isSameAddress) {
      if (!formData.serviceEmail || !formData.serviceEmail.trim()) {
        newErrors.serviceEmail = "Service Email is required.";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.serviceEmail)
      ) {
        newErrors.serviceEmail = "Invalid Service Email Address.";
      }
    }

    // Service Mobile Number
    if (!isSameAddress) {
      if (
        !formData.serviceMobileNumber ||
        !formData.serviceMobileNumber.trim()
      ) {
        newErrors.serviceMobileNumber = "Service Mobile Number is required.";
      } else if (!/^[6-9]\d{9}$/.test(formData.serviceMobileNumber)) {
        newErrors.serviceMobileNumber = "Invalid Service Mobile Number.";
      }
    }

    // Service Pincode
    if (!isSameAddress) {
      if (!formData.servicePincode || !formData.servicePincode.trim()) {
        newErrors.servicePincode = "Service Pincode is required.";
      } else if (!/^\d{6}$/.test(formData.servicePincode)) {
        newErrors.servicePincode = "Service Pincode must be exactly 6 digits.";
      }
    }

    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  // Submission handler
  const handleSubmit = async () => {
    // Prevent submission if already disabled
    if (isDisabled) return;

    // Validate before submission
    if (!validateAddressDetails()) {
      // If validation fails, do not proceed
      setErrorMsg("Please fix the errors before submitting.");
      setErrorOpen(true);
      return;
    }

    setLoading(true);
    try {
      // Prepare data to send
      const dataToSend = {
        residential_address: formData.residentialAddress,
        service_address: isSameAddress
          ? formData.residentialAddress
          : formData.serviceAddress,
        residential_email: formData.residentialEmail,
        residential_mobile: formData.residentialMobileNumber,
        service_email: isSameAddress
          ? formData.residentialEmail
          : formData.serviceEmail,
        service_mobile: isSameAddress
          ? formData.residentialMobileNumber
          : formData.serviceMobileNumber,
        residential_pincode: formData.residentialPincode,
        service_pincode: isSameAddress
          ? formData.residentialPincode
          : formData.servicePincode,
        id: formData.id,
      };

      console.log(dataToSend);

      // Make POST request (replace with your actual API endpoint)
      const response = await axios.post(API.updateAddress, dataToSend);

      // Handle success
      setLoading(false);
      setSuccessOpen(true);
      setIsDisabled(true); // Disable all fields after successful submission
      console.log("Address details submitted successfully:", response.data);
    } catch (error) {
      // Handle error
      setLoading(false);
      setErrorMsg(
        error.response?.data?.message || "Failed to submit address details."
      );
      setErrorOpen(true);
      console.error("Error submitting address details:", error);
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

  // Handler for "Same as Residential Address" Checkbox
  const handleSameAddressChange = (event) => {
    setIsSameAddress(event.target.checked);
    if (!event.target.checked) {
      // Optionally clear Service Address fields when unchecked
      // Uncomment the following lines if you want to clear the fields

      handleInputChange({ target: { name: "serviceAddress", value: "" } });
      handleInputChange({ target: { name: "serviceEmail", value: "" } });
      handleInputChange({ target: { name: "serviceMobileNumber", value: "" } });
      handleInputChange({ target: { name: "servicePincode", value: "" } });
    }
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
      <Grid container spacing={4} style={{ marginTop: "20px" }}>
        {/* Address Details Header */}
        <AddressDetailsHeader
          isDisabled={isDisabled}
          handleSubmit={handleSubmit}
        />

        {/* Residential Details Section */}
        <Grid item xs={12}>
          <SectionHeader variant="h6">Residential Details</SectionHeader>
        </Grid>

        {/* Residential Address */}
        <Grid item xs={12}>
          <StyledTextField
            required
            fullWidth
            multiline
            rows={2}
            variant="filled"
            placeholder="Enter Residential Address"
            size="small"
            id="residentialAddress"
            name="residentialAddress"
            value={formData.residentialAddress}
            onChange={handleInputChange}
            aria-label="Residential Address"
            disabled={isDisabled}
            error={Boolean(errors.residentialAddress)}
            helperText={errors.residentialAddress}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOnIcon
                    sx={{
                      marginRight: theme.spacing(1),
                      color: theme.palette.text.secondary,
                    }}
                  />
                </InputAdornment>
              ),
              disableUnderline: false, // Ensures the underline is visible in 'filled' variant
            }}
          />
        </Grid>

        {/* Residential Email, Mobile Number, Pincode in the same row */}
        <Grid item xs={12} sm={4}>
          <Typography variant="subtitle2" sx={{ fontWeight: "500", mb: 1 }}>
            Residential Email <RequiredAsterisk>*</RequiredAsterisk>
          </Typography>
          <StyledTextField
            required
            fullWidth
            variant="filled"
            type="email"
            placeholder="Enter Residential Email"
            size="small"
            id="residentialEmail"
            name="residentialEmail"
            value={formData.residentialEmail}
            onChange={handleInputChange}
            aria-label="Residential Email"
            disabled={isDisabled}
            error={Boolean(errors.residentialEmail)}
            helperText={errors.residentialEmail}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon
                    sx={{
                      marginRight: theme.spacing(1),
                      color: theme.palette.text.secondary,
                    }}
                  />
                </InputAdornment>
              ),
              disableUnderline: false,
            }}
          />
        </Grid>

        <Grid item xs={12} sm={4}>
          <Typography variant="subtitle2" sx={{ fontWeight: "500", mb: 1 }}>
            Residential Mobile Number <RequiredAsterisk>*</RequiredAsterisk>
          </Typography>
          <StyledTextField
            required
            fullWidth
            variant="filled"
            type="tel"
            placeholder="Enter Residential Mobile Number"
            size="small"
            id="residentialMobileNumber"
            name="residentialMobileNumber"
            value={formData.residentialMobileNumber}
            onChange={handleInputChange}
            aria-label="Residential Mobile Number"
            disabled={isDisabled}
            error={Boolean(errors.residentialMobileNumber)}
            helperText={errors.residentialMobileNumber}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon
                    sx={{
                      marginRight: theme.spacing(1),
                      color: theme.palette.text.secondary,
                    }}
                  />
                </InputAdornment>
              ),
              disableUnderline: false,
            }}
          />
        </Grid>

        <Grid item xs={12} sm={4}>
          <Typography variant="subtitle2" sx={{ fontWeight: "500", mb: 1 }}>
            Residential Pincode <RequiredAsterisk>*</RequiredAsterisk>
          </Typography>
          <StyledTextField
            required
            fullWidth
            variant="filled"
            type="text"
            placeholder="Enter Residential Pincode"
            size="small"
            id="residentialPincode"
            name="residentialPincode"
            value={formData.residentialPincode}
            onChange={handleInputChange}
            aria-label="Residential Pincode"
            disabled={isDisabled}
            error={Boolean(errors.residentialPincode)}
            helperText={errors.residentialPincode}
            inputProps={{
              maxLength: 6,
              inputMode: "numeric",
              pattern: "[0-9]*",
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOnIcon
                    sx={{
                      marginRight: theme.spacing(1),
                      color: theme.palette.text.secondary,
                    }}
                  />
                </InputAdornment>
              ),
              disableUnderline: false,
            }}
          />
        </Grid>

        {/* Service Details Section */}
        <Grid item xs={12}>
          <SectionHeader variant="h6">Service Details</SectionHeader>
        </Grid>

        {/* "Same as Residential Address" Checkbox */}
        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Checkbox
                checked={isSameAddress}
                onChange={handleSameAddressChange}
                color="primary"
                disabled={isDisabled}
              />
            }
            label="Same as Residential Address"
          />
        </Grid>

        {/* Service Address */}
        <Grid item xs={12}>
          <StyledTextField
            required={!isSameAddress}
            fullWidth
            multiline
            rows={2}
            variant="filled"
            placeholder="Enter Service Address"
            size="small"
            id="serviceAddress"
            name="serviceAddress"
            value={formData.serviceAddress}
            onChange={handleInputChange}
            aria-label="Service Address"
            disabled={isSameAddress || isDisabled}
            error={Boolean(errors.serviceAddress)}
            helperText={errors.serviceAddress}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOnIcon
                    sx={{
                      marginRight: theme.spacing(1),
                      color: theme.palette.text.secondary,
                    }}
                  />
                </InputAdornment>
              ),
              disableUnderline: false,
            }}
          />
        </Grid>

        {/* Service Email, Mobile Number, Pincode in the same row */}
        <Grid item xs={12} sm={4}>
          <Typography variant="subtitle2" sx={{ fontWeight: "500", mb: 1 }}>
            Service Email <RequiredAsterisk>*</RequiredAsterisk>
          </Typography>
          <StyledTextField
            required={!isSameAddress}
            fullWidth
            variant="filled"
            type="email"
            placeholder="Enter Service Email"
            size="small"
            id="serviceEmail"
            name="serviceEmail"
            value={formData.serviceEmail}
            onChange={handleInputChange}
            aria-label="Service Email"
            disabled={isSameAddress || isDisabled}
            error={Boolean(errors.serviceEmail)}
            helperText={errors.serviceEmail}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon
                    sx={{
                      marginRight: theme.spacing(1),
                      color: theme.palette.text.secondary,
                    }}
                  />
                </InputAdornment>
              ),
              disableUnderline: false,
            }}
          />
        </Grid>

        <Grid item xs={12} sm={4}>
          <Typography variant="subtitle2" sx={{ fontWeight: "500", mb: 1 }}>
            Service Mobile Number <RequiredAsterisk>*</RequiredAsterisk>
          </Typography>
          <StyledTextField
            required={!isSameAddress}
            fullWidth
            variant="filled"
            type="tel"
            placeholder="Enter Service Mobile Number"
            size="small"
            id="serviceMobileNumber"
            name="serviceMobileNumber"
            value={formData.serviceMobileNumber}
            onChange={handleInputChange}
            aria-label="Service Mobile Number"
            disabled={isSameAddress || isDisabled}
            error={Boolean(errors.serviceMobileNumber)}
            helperText={errors.serviceMobileNumber}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon
                    sx={{
                      marginRight: theme.spacing(1),
                      color: theme.palette.text.secondary,
                    }}
                  />
                </InputAdornment>
              ),
              disableUnderline: false,
            }}
          />
        </Grid>

        <Grid item xs={12} sm={4}>
          <Typography variant="subtitle2" sx={{ fontWeight: "500", mb: 1 }}>
            Service Pincode <RequiredAsterisk>*</RequiredAsterisk>
          </Typography>
          <StyledTextField
            required={!isSameAddress}
            fullWidth
            variant="filled"
            type="text"
            placeholder="Enter Service Pincode"
            size="small"
            id="servicePincode"
            name="servicePincode"
            value={formData.servicePincode}
            onChange={handleInputChange}
            aria-label="Service Pincode"
            disabled={isSameAddress || isDisabled}
            error={Boolean(errors.servicePincode)}
            helperText={errors.servicePincode}
            inputProps={{
              maxLength: 6,
              inputMode: "numeric",
              pattern: "[0-9]*",
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationOnIcon
                    sx={{
                      marginRight: theme.spacing(1),
                      color: theme.palette.text.secondary,
                    }}
                  />
                </InputAdornment>
              ),
              disableUnderline: false,
            }}
          />
        </Grid>
      </Grid>

      {/* Save Button */}
      {!isDisabled && (
        <Box display="flex" justifyContent="flex-end" mt={3}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={loading}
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
            {loading ? "Submitting..." : "Save Address Details"}
          </Button>
        </Box>
      )}

      {/* Edit Button to Re-enable Form */}
      {/* {isDisabled && (
        <Box display="flex" justifyContent="flex-end" mt={3}>
          <Button
            variant="outlined"
            color="primary"
            onClick={() => setIsDisabled(false)}
            sx={{
              paddingX: 4,
              paddingY: 1.5,
              borderRadius: "8px",
              borderWidth: 2,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Edit
          </Button>
        </Box>
      )} */}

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
          Address details submitted successfully!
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

AddressDetails.propTypes = {
  formData: PropTypes.shape({
    residentialAddress: PropTypes.string.isRequired,
    serviceAddress: PropTypes.string.isRequired,
    residentialEmail: PropTypes.string.isRequired,
    serviceEmail: PropTypes.string.isRequired,
    residentialMobileNumber: PropTypes.string.isRequired,
    serviceMobileNumber: PropTypes.string.isRequired,
    residentialPincode: PropTypes.string.isRequired,
    servicePincode: PropTypes.string.isRequired,
  }).isRequired,
  handleInputChange: PropTypes.func.isRequired,
};

export default AddressDetails;
