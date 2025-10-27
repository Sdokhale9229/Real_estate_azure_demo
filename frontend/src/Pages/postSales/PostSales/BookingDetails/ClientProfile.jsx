import React, { useEffect, useState, useMemo } from "react";
import {
  Box,
  Grid,
  Button,
  Typography,
  TextField,
  Snackbar,
  Alert,
  Chip,
  IconButton,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Avatar,
  Card,
  CardContent,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import BadgeIcon from "@mui/icons-material/Badge";
import CallIcon from "@mui/icons-material/Call";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MaleSharpIcon from "@mui/icons-material/MaleSharp";
import EmailSharpIcon from "@mui/icons-material/EmailSharp";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import NearMeIcon from "@mui/icons-material/NearMe";
import PersonIcon from "@mui/icons-material/Person";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import NotVerified from "@mui/icons-material/GppMaybe";
import BusinessIcon from "@mui/icons-material/Business";
import ContactPageIcon from "@mui/icons-material/ContactPage";
import HomeIcon from "@mui/icons-material/Home";
import NotesIcon from "@mui/icons-material/Notes";
import { useParams } from "react-router-dom";
import { useBookingDetailsContext } from "./BookingDetailsContext";
import API from "../../../../call_api/BaseURL";
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";

const ClientProfile = () => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  const params = useParams();
  const { customerId } = params;
  const { customerDetails, setCustomerDetails, setData } =
    useBookingDetailsContext();

  // Helper function to handle null/empty values
  const getSafeValue = (value, fallback = "Not Available") => {
    if (
      value === null ||
      value === undefined ||
      value === "" ||
      value === "null"
    ) {
      return fallback;
    }
    return value;
  };

  // Process customer details with safe values
  const processedCustomerDetails = useMemo(() => {
    return customerDetails
      ? {
          name: getSafeValue(customerDetails.name),
          dob: getSafeValue(customerDetails.dob, ""),
          email: getSafeValue(customerDetails.email),
          residential_address: getSafeValue(
            customerDetails.residential_address
          ),
          state: getSafeValue(customerDetails.state),
          marital_status: getSafeValue(customerDetails.marital_status),
          contact: getSafeValue(
            customerDetails.contact || customerDetails.mobile
          ),
          gender: getSafeValue(customerDetails.gender),
          income: getSafeValue(customerDetails.income, "0"),
          city: getSafeValue(customerDetails.city),
          residential_pincode: getSafeValue(
            customerDetails.residential_pincode,
            ""
          ),
          isMobileVerified: customerDetails.isMobileVerified || false,
          isEmailVerified: customerDetails.isEmailVerified || false,
          remark: getSafeValue(customerDetails.remark, ""),
        }
      : {};
  }, [customerDetails]);

  useEffect(() => {
    if (customerDetails) {
      setEditData(processedCustomerDetails);
    }
  }, [customerDetails, processedCustomerDetails]);

  const handleInputChange = (field, value) => {
    setEditData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    setEditData(processedCustomerDetails);
    setIsEditing(false);
  };

  const handleSave = async () => {
    const payload = {
      customer_details: {
        ...editData,
        customer_id: customerId,
      },
    };

    try {
      const response = await fetch(API.editClientProfile, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      await fetchCustomerDetails();
      setIsEditing(false);
      setSnackbarMessage("Client Details Updated Successfully");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
    } catch (error) {
      console.error(error);
      setSnackbarMessage("Failed to update client details");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const fetchCustomerDetails = async () => {
    try {
      const response = await fetch(API.getCustomerDetails, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ customer_id: customerId }),
      });

      const data = await response.json();

      if (response.ok) {
        setData(data.data);
        setCustomerDetails(data.data.customer_details);
      } else {
        throw new Error(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const isVerified = (verified) => {
    return verified === "true" || verified === true;
  };

  // Get initials for avatar
  const getInitials = (name) => {
    if (!name || name === "Not Available") return "N/A";
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Reusable components (matching other components style)
  const InfoCard = ({
    icon,
    label,
    value,
    verified = null,
    isLarge = false,
  }) => (
    <Card
      sx={{
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        borderRadius: "12px",
        border: "1px solid rgba(0, 0, 0, 0.04)",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
        transition: "all 0.3s ease",
        height: "100%",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <CardContent sx={{ padding: "16px !important" }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
          <Box
            sx={{
              backgroundColor: "rgba(102, 126, 234, 0.1)",
              borderRadius: "8px",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {React.cloneElement(icon, {
              sx: { fontSize: "20px", color: "#667eea" },
            })}
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="body2"
              sx={{
                color: "#666",
                fontWeight: "500",
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "4px",
              }}
            >
              {label}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: value === "Not Available" ? "#9e9e9e" : "#333",
                fontWeight: "600",
                fontSize: isLarge ? "18px" : "14px",
                lineHeight: 1.4,
                wordBreak: "break-word",
                fontStyle: value === "Not Available" ? "italic" : "normal",
                marginBottom: verified !== null ? "8px" : "0",
              }}
            >
              {value || "Not specified"}
            </Typography>
            {verified !== null && (
              <Chip
                icon={verified ? <VerifiedUserIcon /> : <NotVerified />}
                label={verified ? "Verified" : "Not Verified"}
                color={verified ? "success" : "error"}
                size="small"
                sx={{
                  height: "24px",
                  fontSize: "11px",
                  fontWeight: "600",
                }}
              />
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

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

  const EditField = ({
    label,
    value,
    field,
    icon,
    type = "text",
    options = null,
  }) => {
    const fieldValue = editData[field] || value;

    return (
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="caption"
          sx={{
            color: "#666",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            display: "block",
            mb: 1,
          }}
        >
          {label}
        </Typography>

        {options ? (
          <FormControl fullWidth size="small">
            <Select
              value={fieldValue === "Not Available" ? "" : fieldValue}
              onChange={(e) => handleInputChange(field, e.target.value)}
              displayEmpty
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                },
              }}
            >
              {options.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ) : (
          <TextField
            fullWidth
            size="small"
            type={type}
            multiline={field === "residential_address" || field === "remark"}
            rows={field === "residential_address" || field === "remark" ? 3 : 1}
            value={fieldValue === "Not Available" ? "" : fieldValue}
            onChange={(e) => handleInputChange(field, e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">{icon}</InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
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
            }}
          />
        )}
      </Box>
    );
  };

  if (!customerDetails) {
    return (
      <>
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
          <PersonIcon sx={{ color: "#667eea", fontSize: "32px" }} />
          Client Profile
        </Typography>
        <NoDataAvailable />
      </>
    );
  }

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      <Box>
        {/* Gradient Header */}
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
          <PersonIcon sx={{ color: "#667eea", fontSize: "32px" }} />
          Client Profile
        </Typography>

        {/* Profile Summary Section */}
        <SectionCard
          title="Profile Overview"
          icon={<ContactPageIcon sx={{ fontSize: "24px" }} />}
          gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 3,
              marginBottom: "24px",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  backgroundColor: "#f8f9ff",
                  color: "#667eea",
                  fontSize: "28px",
                  fontWeight: 700,
                  border: "3px solid #667eea",
                }}
              >
                {getInitials(processedCustomerDetails.name)}
              </Avatar>
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    mb: 1,
                    color: "#2c3e50",
                    fontSize: "24px",
                  }}
                >
                  {processedCustomerDetails.name}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "#666",
                    fontSize: "14px",
                    mb: 2,
                  }}
                >
                  Customer ID: {customerId}
                </Typography>
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  <Chip
                    icon={<CallIcon />}
                    label={
                      isVerified(processedCustomerDetails.isMobileVerified)
                        ? "Mobile Verified"
                        : "Mobile Unverified"
                    }
                    color={
                      isVerified(processedCustomerDetails.isMobileVerified)
                        ? "success"
                        : "error"
                    }
                    size="small"
                    sx={{ fontWeight: "600" }}
                  />
                  <Chip
                    icon={<EmailSharpIcon />}
                    label={
                      isVerified(processedCustomerDetails.isEmailVerified)
                        ? "Email Verified"
                        : "Email Unverified"
                    }
                    color={
                      isVerified(processedCustomerDetails.isEmailVerified)
                        ? "success"
                        : "error"
                    }
                    size="small"
                    sx={{ fontWeight: "600" }}
                  />
                </Box>
              </Box>
            </Box>

            <Box sx={{ display: "flex", gap: 2 }}>
              {isEditing ? (
                <>
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSave}
                    sx={{
                      background:
                        "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                      color: "white",
                      fontWeight: 600,
                      textTransform: "none",
                      borderRadius: "12px",
                      padding: "10px 20px",
                      boxShadow: "0 4px 16px rgba(76, 175, 80, 0.3)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #45a049 0%, #388e3c 100%)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 8px 24px rgba(76, 175, 80, 0.4)",
                      },
                    }}
                  >
                    Save Changes
                  </Button>
                  <IconButton
                    onClick={handleCancel}
                    sx={{
                      color: "#f44336",
                      border: "2px solid rgba(244, 67, 54, 0.3)",
                      borderRadius: "12px",
                      "&:hover": {
                        backgroundColor: "rgba(244, 67, 54, 0.1)",
                        borderColor: "#f44336",
                      },
                    }}
                  >
                    <CancelIcon />
                  </IconButton>
                </>
              ) : (
                <Button
                  variant="contained"
                  startIcon={<EditIcon />}
                  onClick={handleEdit}
                  sx={{
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    fontWeight: 600,
                    textTransform: "none",
                    borderRadius: "12px",
                    padding: "10px 20px",
                    boxShadow: "0 4px 16px rgba(102, 126, 234, 0.3)",
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 24px rgba(102, 126, 234, 0.4)",
                    },
                  }}
                >
                  Edit Profile
                </Button>
              )}
            </Box>
          </Box>
        </SectionCard>

        {isEditing ? (
          /* Edit Mode */
          <SectionCard
            title="Edit Profile Information"
            icon={<EditIcon sx={{ fontSize: "24px" }} />}
            gradient="linear-gradient(135deg, #ff9800 0%, #f57c00 100%)"
          >
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <EditField
                  label="Full Name"
                  value={processedCustomerDetails.name}
                  field="name"
                  icon={<BadgeIcon />}
                />
                <EditField
                  label="Date of Birth"
                  value={processedCustomerDetails.dob}
                  field="dob"
                  icon={<CalendarMonthIcon />}
                  type="date"
                />
                <EditField
                  label="Gender"
                  value={processedCustomerDetails.gender}
                  field="gender"
                  icon={<MaleSharpIcon />}
                  options={["Male", "Female", "Other"]}
                />
                <EditField
                  label="Marital Status"
                  value={processedCustomerDetails.marital_status}
                  field="marital_status"
                  icon={<PersonIcon />}
                  options={["Single", "Married", "Divorced", "Widowed"]}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <EditField
                  label="Mobile Number"
                  value={processedCustomerDetails.contact}
                  field="contact"
                  icon={<CallIcon />}
                  type="tel"
                />
                <EditField
                  label="Email Address"
                  value={processedCustomerDetails.email}
                  field="email"
                  icon={<EmailSharpIcon />}
                  type="email"
                />
                <EditField
                  label="Annual Income"
                  value={processedCustomerDetails.income}
                  field="income"
                  icon={<CurrencyRupeeIcon />}
                  type="number"
                />
                <EditField
                  label="City"
                  value={processedCustomerDetails.city}
                  field="city"
                  icon={<BusinessIcon />}
                />
              </Grid>
              <Grid item xs={12}>
                <EditField
                  label="Residential Address"
                  value={processedCustomerDetails.residential_address}
                  field="residential_address"
                  icon={<LocationOnIcon />}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <EditField
                  label="State"
                  value={processedCustomerDetails.state}
                  field="state"
                  icon={<LocationOnIcon />}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <EditField
                  label="Pincode"
                  value={processedCustomerDetails.residential_pincode}
                  field="residential_pincode"
                  icon={<NearMeIcon />}
                />
              </Grid>
              <Grid item xs={12}>
                <EditField
                  label="Remarks"
                  value={processedCustomerDetails.remark}
                  field="remark"
                  icon={<NotesIcon />}
                />
              </Grid>
            </Grid>
          </SectionCard>
        ) : (
          /* View Mode */
          <>
            {/* Personal Information */}
            <SectionCard
              title="Personal Information"
              icon={<PersonIcon sx={{ fontSize: "24px" }} />}
              gradient="linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
            >
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <InfoCard
                    icon={<BadgeIcon />}
                    label="Full Name"
                    value={processedCustomerDetails.name}
                    isLarge
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <InfoCard
                    icon={<CalendarMonthIcon />}
                    label="Date of Birth"
                    value={processedCustomerDetails.dob || "Not Available"}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <InfoCard
                    icon={<MaleSharpIcon />}
                    label="Gender"
                    value={processedCustomerDetails.gender}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <InfoCard
                    icon={<PersonIcon />}
                    label="Marital Status"
                    value={processedCustomerDetails.marital_status}
                  />
                </Grid>
              </Grid>
            </SectionCard>

            {/* Contact Information */}
            <SectionCard
              title="Contact Information"
              icon={<CallIcon sx={{ fontSize: "24px" }} />}
              gradient="linear-gradient(135deg, #2196f3 0%, #1976d2 100%)"
            >
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <InfoCard
                    icon={<CallIcon />}
                    label="Mobile Number"
                    value={processedCustomerDetails.contact}
                    verified={isVerified(
                      processedCustomerDetails.isMobileVerified
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <InfoCard
                    icon={<EmailSharpIcon />}
                    label="Email Address"
                    value={processedCustomerDetails.email}
                    verified={isVerified(
                      processedCustomerDetails.isEmailVerified
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <InfoCard
                    icon={<CurrencyRupeeIcon />}
                    label="Annual Income"
                    value={
                      processedCustomerDetails.income === "0" ||
                      processedCustomerDetails.income === "Not Available"
                        ? "Not Available"
                        : `₹${parseInt(
                            processedCustomerDetails.income
                          ).toLocaleString()}`
                    }
                  />
                </Grid>
              </Grid>
            </SectionCard>

            {/* Address Information */}
            <SectionCard
              title="Address Information"
              icon={<HomeIcon sx={{ fontSize: "24px" }} />}
              gradient="linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)"
            >
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <InfoCard
                    icon={<LocationOnIcon />}
                    label="Residential Address"
                    value={processedCustomerDetails.residential_address}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <InfoCard
                    icon={<BusinessIcon />}
                    label="City"
                    value={processedCustomerDetails.city}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <InfoCard
                    icon={<LocationOnIcon />}
                    label="State"
                    value={processedCustomerDetails.state}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <InfoCard
                    icon={<NearMeIcon />}
                    label="Pincode"
                    value={processedCustomerDetails.residential_pincode}
                  />
                </Grid>
              </Grid>
            </SectionCard>

            {/* Additional Notes */}
            {processedCustomerDetails.remark !== "Not Available" &&
              processedCustomerDetails.remark && (
                <SectionCard
                  title="Additional Notes"
                  icon={<NotesIcon sx={{ fontSize: "24px" }} />}
                  gradient="linear-gradient(135deg, #ff9800 0%, #f57c00 100%)"
                >
                  <InfoCard
                    icon={<NotesIcon />}
                    label="Remarks"
                    value={processedCustomerDetails.remark}
                  />
                </SectionCard>
              )}
          </>
        )}
      </Box>
    </>
  );
};

export default ClientProfile;
