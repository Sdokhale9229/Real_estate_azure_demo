import React, { useEffect, useState, useMemo } from "react";
import PropTypes from "prop-types";
import {
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Paper,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  Typography,
  Divider,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { styled, useTheme } from "@mui/system";
import OtherHeader from "./EnhancedOtherHeader";
import axios from "axios";
import OverallPaymentPlan from "./OverallPaymentPlan";
import { v4 as uuidv4 } from "uuid";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DescriptionIcon from "@mui/icons-material/Description";
import CancelIcon from "@mui/icons-material/Cancel";
import VisibilityIcon from "@mui/icons-material/Visibility";

// Styled Components
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: "16px",
  background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 100%)`,
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.15)",
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    backgroundColor: theme.palette.background.paper,
    transition: "border-color 0.3s",
    "&:hover fieldset": {
      borderColor: theme.palette.primary.light,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
    },
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    backgroundColor: theme.palette.background.paper,
    transition: "border-color 0.3s",
    "&:hover fieldset": {
      borderColor: theme.palette.primary.light,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
    },
  },
}));

const StyledDatePicker = styled(DatePicker)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    backgroundColor: theme.palette.background.paper,
    transition: "border-color 0.3s",
    "&:hover fieldset": {
      borderColor: theme.palette.primary.light,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
    },
  },
}));

const OutlinedButton = styled(Button)(({ theme }) => ({
  paddingY: theme.spacing(1.5),
  borderRadius: "12px",
  textTransform: "none",
  fontWeight: 600,
  border: `2px solid ${theme.palette.primary.main}`,
  color: theme.palette.primary.main,
  backgroundColor: theme.palette.background.paper,
  transition: "background-color 0.3s, transform 0.2s",
  "&:hover": {
    backgroundColor: `${theme.palette.primary.light}20`,
    transform: "scale(1.02)",
  },
}));

const StyledSnackbar = styled(Snackbar)(({ theme }) => ({
  "& .MuiAlert-root": {
    borderRadius: "8px",
  },
}));

const UploadButton = styled(Button)(({ theme }) => ({
  borderRadius: "8px",
  textTransform: "none",
  fontWeight: 600,
  padding: theme.spacing(1.5, 3),
}));

const NocSection = styled(Box)(({ theme }) => ({
  border: `2px solid ${theme.palette.primary.main}`,
  borderRadius: "12px",
  padding: theme.spacing(3),
  backgroundColor: theme.palette.background.default,
  marginTop: theme.spacing(2),
}));

const OtherDetails = ({
  formData,
  handleInputChange,
  handleDropDownChange,
  handleDateChange,
  paymentSchemes,
  specialSchemes,
  loanProviders,
  paymentPlans,
  setPaymentPlans,
  gstRate,
  totalAgreementAmountWithoutGST,
  selectedBrokeragePlan,
  entries,
  setEntries,
}) => {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [errors, setErrors] = useState({});
  const [selectedPaymentPlan, setSelectedPaymentPlan] = useState([]);
  const [selectedParkingPlan, setSelectedParkingPlan] = useState([]);
  const [selectedPaymentScheme, setSelectedPaymentScheme] = useState([]);

  // NOC related states
  const [activeNoc, setActiveNoc] = useState(null);
  const [nocLoading, setNocLoading] = useState(false);
  const [showUploadField, setShowUploadField] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [filePreview, setFilePreview] = useState(null);
  const [fileBase64, setFileBase64] = useState(null);
  const [extractedFileName, setExtractedFileName] = useState("");
  const [showActiveNocPreview, setShowActiveNocPreview] = useState(false);

  // Handler for mapping slabs to entries
  const mapSlabsToEntries = (slabs, flatAmount) => {
    return slabs.map((slab, index) => {
      const percentage = parseFloat(slab.percentage);
      const amount = ((flatAmount * percentage) / 100).toFixed(2);

      // const gstApplicable = slab.cost_type === "Agreement";
      const gstApplicable = true;
      const gstPercentage = gstApplicable ? gstRate : 0;
      const gstAmount = ((amount * gstPercentage) / 100).toFixed(2);

      const discountPercentage = 0;
      const amountAfterDiscount = (
        (amount * (100 - discountPercentage)) /
        100
      ).toFixed(2);
      const totalAmount = (
        parseFloat(amountAfterDiscount) + parseFloat(gstAmount)
      ).toFixed(2);

      return {
        id: uuidv4(),
        type: "Payment Plan",
        description: slab.plan_title,
        amount: parseFloat(amount),
        percentage: percentage,
        gstApplicable: gstApplicable,
        gstPercentage: gstPercentage,
        gstAmount: parseFloat(gstAmount),
        discountPercentage: discountPercentage,
        amountAfterDiscount: parseFloat(amountAfterDiscount),
        totalAmount: parseFloat(totalAmount),
        notes: `Scheduled payment based on ${slab.plan_title}`,
        agreementType: slab.cost_type,
      };
    });
  };

  const mapSpecialSchemeToEntry = (scheme, totalAmountWithoutGST, gstRate) => {
    const discountPercentage = parseFloat(scheme.percent);
    const discountAmount = (discountPercentage / 100) * totalAmountWithoutGST;

    let amountAfterDiscount;
    if (scheme.cost_type.toLowerCase() === "decrement") {
      amountAfterDiscount = totalAmountWithoutGST - discountAmount;
    } else if (scheme.cost_type.toLowerCase() === "increment") {
      amountAfterDiscount = totalAmountWithoutGST + discountAmount;
    } else {
      amountAfterDiscount = totalAmountWithoutGST;
    }

    const gstApplicable = false;
    const gstAmount = gstApplicable ? (gstRate / 100) * amountAfterDiscount : 0;
    const totalAmount = amountAfterDiscount + gstAmount;

    return {
      id: uuidv4(),
      type: "Special Scheme",
      description: scheme.plan_name,
      amount: 0,
      percentage: 0,
      gstApplicable: gstApplicable,
      gstPercentage: gstRate,
      gstAmount: parseFloat(gstAmount.toFixed(2)),
      discountPercentage: discountPercentage,
      amountAfterDiscount: parseFloat(discountAmount.toFixed(2)),
      totalAmount: parseFloat(discountAmount.toFixed(2)),
      notes: "Discount for special scheme",
      agreementType: "Non-Agreemental",
    };
  };

  const mapParkingToEntry = (parkingAmount, gstRate) => {
    const gstApplicable = true;
    const gstAmount = ((parkingAmount * gstRate) / 100).toFixed(2);
    const totalAmount = parseFloat(parkingAmount) + parseFloat(gstAmount);

    return {
      id: uuidv4(),
      type: "Parking Fee",
      description: "Monthly Parking Slot",
      amount: parseFloat(parkingAmount),
      percentage: 0,
      gstApplicable: gstApplicable,
      gstPercentage: gstRate,
      gstAmount: parseFloat(gstAmount),
      discountPercentage: 0,
      amountAfterDiscount: parseFloat(parkingAmount),
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      notes: "Monthly parking fee",
      agreementType: "Non-Agreemental",
    };
  };

  // NOC API Functions
  const fetchActiveNoc = async (customerId) => {
    if (!customerId) {
      console.error("Customer ID is required to fetch NOC");
      return;
    }

    setNocLoading(true);
    try {
      const response = await axios.get(
        `https://uponlytech.com/uponly_one_realestate_uat_backend/api/noc/update_noc.php?customer_id=${customerId}`
      );

      if (response.data.status === true && response.data.data) {
        setActiveNoc(response.data.data);
        setShowUploadField(false);
      } else if (response.data.statusCode === 404 || !response.data.data) {
        setActiveNoc(null);
        setShowUploadField(true);
      }
    } catch (error) {
      console.error("Error fetching NOC:", error);
      setActiveNoc(null);
      setShowUploadField(true);
    } finally {
      setNocLoading(false);
    }
  };

  const handleCancelAndUploadNoc = async () => {
    if (!selectedFile) {
      setErrorMsg("Please select a file to upload");
      setErrorOpen(true);
      return;
    }

    if (!formData.id) {
      setErrorMsg("Customer ID is required");
      setErrorOpen(true);
      return;
    }

    setUploadLoading(true);

    try {
      // Strip the data URL prefix from base64 string
      const base64Data = fileBase64.split(",")[1] || fileBase64;

      // Create URL-encoded form data
      const formDataToSend = new URLSearchParams();
      formDataToSend.append("customer_id", formData.id);
      formDataToSend.append("file_name", extractedFileName);
      formDataToSend.append("base64_file", base64Data);

      const response = await axios.post(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/noc/update_noc.php",
        formDataToSend.toString(),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      if (response.data.statusCode === 201 || response.data.status === true) {
        setSuccessOpen(true);
        setSelectedFile(null);
        setShowUploadField(false);
        setFilePreview(null);
        setFileBase64(null);
        setExtractedFileName("");
        // Refresh NOC data
        await fetchActiveNoc(formData.id);
      } else {
        setErrorMsg(response.data.message || "Failed to update NOC");
        setErrorOpen(true);
      }
    } catch (error) {
      console.error("Error updating NOC:", error);
      setErrorMsg(error.response?.data?.message || "Failed to update NOC");
      setErrorOpen(true);
    } finally {
      setUploadLoading(false);
    }
  };

  const handleUploadNewNoc = async () => {
    if (!selectedFile) {
      setErrorMsg("Please select a file to upload");
      setErrorOpen(true);
      return;
    }

    if (!formData.id) {
      setErrorMsg("Customer ID is required");
      setErrorOpen(true);
      return;
    }

    setUploadLoading(true);

    try {
      // Strip the data URL prefix from base64 string
      const base64Data = fileBase64.split(",")[1] || fileBase64;

      // Create URL-encoded form data
      const formDataToSend = new URLSearchParams();
      formDataToSend.append("customer_id", formData.id);
      formDataToSend.append("file_name", extractedFileName);
      formDataToSend.append("base64_file", base64Data);

      const response = await axios.post(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/noc/noc.php",
        formDataToSend.toString(),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      if (response.data.statusCode === 201 || response.data.status === true) {
        setSuccessOpen(true);
        setSelectedFile(null);
        setShowUploadField(false);
        setFilePreview(null);
        setFileBase64(null);
        setExtractedFileName("");
        // Refresh NOC data
        await fetchActiveNoc(formData.id);
      } else {
        setErrorMsg(response.data.message || "Failed to upload NOC");
        setErrorOpen(true);
      }
    } catch (error) {
      console.error("Error uploading NOC:", error);
      setErrorMsg(error.response?.data?.message || "Failed to upload NOC");
      setErrorOpen(true);
    } finally {
      setUploadLoading(false);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);

      // Extract file name with extension for proper display
      const fileName = file.name;
      const nameWithoutExtension =
        fileName.substring(0, fileName.lastIndexOf(".")) || fileName;
      const fileExtension = fileName.substring(fileName.lastIndexOf(".")) || "";
      setExtractedFileName(nameWithoutExtension + fileExtension);

      // Convert file to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFileBase64(base64String);

        // Generate preview based on file type
        if (file.type.startsWith("image/")) {
          setFilePreview({ type: "image", url: base64String });
        } else if (file.type === "application/pdf") {
          setFilePreview({ type: "pdf", url: base64String });
        } else {
          setFilePreview({ type: "document", name: fileName });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFundSourceChange = async (event) => {
    handleDropDownChange(event);

    if (event.target.value === "bank-loan" && formData.id) {
      await fetchActiveNoc(formData.id);
    }
  };

  // Effect to map payment schemes to payment plans
  useEffect(() => {
    if (formData.paymentScheme) {
      const paymentPlan = paymentSchemes.find(
        (scheme) => scheme.id === formData.paymentScheme
      );
      if (paymentPlan && paymentPlan.slabs) {
        const resultData = mapSlabsToEntries(
          paymentPlan.slabs,
          totalAgreementAmountWithoutGST
        );
        setSelectedPaymentPlan(resultData);
      } else {
        setSelectedPaymentPlan([]);
      }
    } else {
      setSelectedPaymentPlan([]);
    }
  }, [
    formData.paymentScheme,
    paymentSchemes,
    gstRate,
    totalAgreementAmountWithoutGST,
  ]);

  useEffect(() => {
    if (formData.specialScheme) {
      const scheme = specialSchemes.find(
        (scheme) => scheme.id === formData.specialScheme
      );

      if (scheme) {
        const mappedEntry = mapSpecialSchemeToEntry(
          scheme,
          totalAgreementAmountWithoutGST,
          gstRate
        );
        setSelectedPaymentScheme([mappedEntry]);
      } else {
        setSelectedPaymentScheme([]);
      }
    } else {
      setSelectedPaymentScheme([]);
    }
  }, [
    formData.specialScheme,
    specialSchemes,
    gstRate,
    totalAgreementAmountWithoutGST,
  ]);

  useEffect(() => {
    if (formData.parking === "yes" && formData.parkingAmount > 0) {
      const parkingAmount = parseFloat(formData.parkingAmount).toFixed(2);
      setSelectedParkingPlan([mapParkingToEntry(parkingAmount, gstRate)]);
    } else {
      setSelectedParkingPlan([]);
    }
  }, [formData.parking, formData.parkingAmount, gstRate]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.paymentScheme) {
      newErrors.paymentScheme = "Payment Scheme is required.";
    }

    if (!formData.bookingDate) {
      newErrors.bookingDate = "Booking Date is required.";
    }

    if (!formData.fundSource) {
      newErrors.fundSource = "Fund Source is required.";
    }

    if (!formData.parking) {
      newErrors.parking = "Parking selection is required.";
    }

    // if (formData.parking === "yes") {
    //   if (!formData.parkingAmount) {
    //     newErrors.parkingAmount = "Parking Amount is required.";
    //   } else if (parseFloat(formData.parkingAmount) <= 0) {
    //     newErrors.parkingAmount = "Parking Amount must be a positive number.";
    //   }
    // }

    if (!formData.handoverDate) {
      newErrors.handoverDate = "Hand Over Date is required.";
    }

    if (formData.fundSource === "bank-loan") {
      if (!formData.loanAmount || formData.loanAmount <= 0) {
        newErrors.loanAmount = "Loan Amount must be a positive number.";
      }

      if (!formData.loanProvider) {
        newErrors.loanProvider = "Loan Provider is required.";
      }

      if (!formData.registrationDate) {
        newErrors.registrationDate = "Registration Date is required.";
      }

      if (!formData.applicationDate) {
        newErrors.applicationDate = "Application Date is required.";
      }

      if (formData.applicationNumber === "" || formData.applicationNumber < 0) {
        newErrors.applicationNumber =
          "Application Number must be a positive number.";
      }

      if (
        formData.registrationNumber === "" ||
        formData.registrationNumber < 0
      ) {
        newErrors.registrationNumber =
          "Registration Number must be a positive number.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateTotalAmount = () => {
    const allPlans = [
      ...selectedPaymentPlan,
      ...selectedPaymentScheme,
      ...selectedParkingPlan,
    ];

    const total = allPlans.reduce((accumulator, plan) => {
      const planTotal = parseFloat(plan.totalAmount) || 0;
      return accumulator + planTotal;
    }, 0);

    return total;
  };

  const totalAmount = useMemo(
    () => calculateTotalAmount(),
    [selectedPaymentPlan, selectedPaymentScheme, selectedParkingPlan]
  );

  const handleSubmit = async () => {
    if (isDisabled) return;

    if (!validateForm()) {
      setErrorMsg("Please fix the errors before submitting.");
      setErrorOpen(true);
      return;
    }

    setLoading(true);
    try {
      const dataToSend = { ...formData };

      if (dataToSend.bookingDate && dataToSend.bookingDate.toISOString) {
        dataToSend.bookingDate = dataToSend.bookingDate.toISOString();
      }
      if (
        dataToSend.registrationDate &&
        dataToSend.registrationDate.toISOString
      ) {
        dataToSend.registrationDate = dataToSend.registrationDate.toISOString();
      }
      if (
        dataToSend.applicationDate &&
        dataToSend.applicationDate.toISOString
      ) {
        dataToSend.applicationDate = dataToSend.applicationDate.toISOString();
      }
      if (dataToSend.handoverDate && dataToSend.handoverDate.toISOString) {
        dataToSend.handoverDate = dataToSend.handoverDate.toISOString();
      }

      dataToSend.paymentPlans = [...entries];

      const postData = {
        id: formData.id,
        paymentScheme: dataToSend.paymentScheme,
        specialScheme: dataToSend.specialScheme,
        bookingDate: dataToSend.bookingDate,
        fundSource: dataToSend.fundSource,
        loanAmount: dataToSend.loanAmount,
        loanProvider: dataToSend.loanProvider,
        registrationDate: dataToSend.registrationDate,
        applicationDate: dataToSend.applicationDate,
        handoverDate: dataToSend.handoverDate,
        applicationNumber: dataToSend.applicationNumber,
        registrationNumber: dataToSend.registrationNumber,
        parking: dataToSend.parking,
        parkingAmount:
          dataToSend.parking === "yes" ? dataToSend.parkingAmount : 0,
        all_paymentPlan: dataToSend.paymentPlans,
      };

      const response = await axios.post(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/customer/otherDetails.php",
        postData
      );

      setLoading(false);
      setSuccessOpen(true);
      setIsDisabled(true);
    } catch (error) {
      setLoading(false);
      setErrorMsg(
        error.response?.data?.message || "Failed to submit other details."
      );
      setErrorOpen(true);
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

  const hasFormData = (data) => {
    if (
      !data.paymentScheme ||
      !data.bookingDate ||
      !data.fundSource ||
      data.parking === ""
    ) {
      return false;
    }

    // if (data.parking === "yes") {
    //   if (!data.parkingAmount || parseFloat(data.parkingAmount) <= 0) {
    //     return false;
    //   }
    // }

    if (data.fundSource === "bank-loan") {
      if (
        !data.loanAmount ||
        parseFloat(data.loanAmount) <= 0 ||
        !data.loanProvider ||
        !data.registrationDate ||
        !data.applicationDate ||
        data.applicationNumber === "" ||
        data.applicationNumber < 0 ||
        data.registrationNumber === "" ||
        data.registrationNumber < 0
      ) {
        return false;
      }
    }

    return true;
  };

  // Function to get the full URL for active NOC file
  const getActiveNocFileUrl = (fileName) => {
    if (!fileName) return null;
    return `https://uponlytech.com/uponly_one_realestate_uat_backend/api/noc/${fileName}`;
  };

  // Function to determine file type from extension
  const getFileTypeFromExtension = (fileName) => {
    if (!fileName) return "document";
    const extension = fileName.split(".").pop().toLowerCase();

    if (["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(extension)) {
      return "image";
    } else if (extension === "pdf") {
      return "pdf";
    }
    return "document";
  };

  return (
    <StyledPaper>
      <Grid container spacing={4}>
        <OtherHeader />

        <Grid item xs={12} sm={6} md={4}>
          <FormControl
            fullWidth
            variant="outlined"
            size="medium"
            required
            error={Boolean(errors.paymentScheme)}
            disabled={isDisabled}
          >
            <InputLabel id="payment-scheme-label">Payment Plan</InputLabel>
            <StyledSelect
              labelId="payment-scheme-label"
              label="Payment Scheme"
              id="paymentScheme"
              name="paymentScheme"
              value={formData.paymentScheme}
              onChange={handleDropDownChange}
              aria-label="Payment Scheme"
            >
              <MenuItem value="">
                <em>Select</em>
              </MenuItem>
              {paymentSchemes.map((scheme) => (
                <MenuItem key={scheme.id} value={scheme.id}>
                  {scheme.plan_name}
                </MenuItem>
              ))}
            </StyledSelect>
            {errors.paymentScheme && (
              <Box mt={0.5}>
                <Alert severity="error" sx={{ borderRadius: "4px", p: 0.5 }}>
                  {errors.paymentScheme}
                </Alert>
              </Box>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Box sx={{ width: "100%" }}>
            <StyledDatePicker
              label="Booking Date"
              value={formData.bookingDate || null}
              onChange={(newValue) => handleDateChange("bookingDate", newValue)}
              disabled={isDisabled}
              renderInput={(params) => (
                <StyledTextField
                  {...params}
                  fullWidth
                  size="medium"
                  variant="outlined"
                  required
                  error={Boolean(errors.bookingDate)}
                  helperText={errors.bookingDate}
                  aria-label="Booking Date"
                />
              )}
            />
          </Box>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <FormControl
            fullWidth
            variant="outlined"
            size="medium"
            required
            error={Boolean(errors.fundSource)}
            disabled={isDisabled}
          >
            <InputLabel id="fund-source-label">Fund Source</InputLabel>
            <StyledSelect
              labelId="fund-source-label"
              label="Fund Source"
              id="fundSource"
              name="fundSource"
              value={formData.fundSource}
              onChange={handleFundSourceChange}
              aria-label="Fund Source"
            >
              <MenuItem value="">
                <em>Select</em>
              </MenuItem>
              <MenuItem value="self-funding">Self Funding</MenuItem>
              <MenuItem value="bank-loan">Bank Loan</MenuItem>
            </StyledSelect>
            {errors.fundSource && (
              <Box mt={0.5}>
                <Alert severity="error" sx={{ borderRadius: "4px", p: 0.5 }}>
                  {errors.fundSource}
                </Alert>
              </Box>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <FormControl
            fullWidth
            variant="outlined"
            size="medium"
            required
            error={Boolean(errors.parking)}
            disabled={isDisabled}
          >
            <InputLabel id="parking-label">Parking</InputLabel>
            <StyledSelect
              labelId="parking-label"
              label="Parking"
              id="parking"
              name="parking"
              value={formData.parking}
              onChange={handleDropDownChange}
              aria-label="Parking"
            >
              <MenuItem value="">
                <em>Select</em>
              </MenuItem>
              <MenuItem value="yes">Yes</MenuItem>
              <MenuItem value="no">No</MenuItem>
            </StyledSelect>
            {errors.parking && (
              <Box mt={0.5}>
                <Alert severity="error" sx={{ borderRadius: "4px", p: 0.5 }}>
                  {errors.parking}
                </Alert>
              </Box>
            )}
          </FormControl>
        </Grid>

        {/* {formData.parking === "yes" && (
          <Grid item xs={12} sm={6} md={4}>
            <StyledTextField
              label="Parking Amount"
              required
              fullWidth
              variant="outlined"
              size="medium"
              type="number"
              placeholder="Enter Parking Amount"
              id="parkingAmount"
              name="parkingAmount"
              value={formData.parkingAmount}
              onChange={handleInputChange}
              error={Boolean(errors.parkingAmount)}
              helperText={errors.parkingAmount}
              disabled={isDisabled}
              InputProps={{
                startAdornment: (
                  <Box component="span" sx={{ mr: 1 }}>
                    ₹
                  </Box>
                ),
                inputProps: { min: 0 },
                "aria-label": "Parking Amount",
              }}
            />
          </Grid>
        )} */}

        <Grid item xs={12} sm={6} md={4}>
          <Box sx={{ width: "100%" }}>
            <StyledDatePicker
              label="Hand Over Date"
              value={formData.handoverDate || null}
              onChange={(newValue) =>
                handleDateChange("handoverDate", newValue)
              }
              disabled={isDisabled}
              renderInput={(params) => (
                <StyledTextField
                  {...params}
                  fullWidth
                  size="medium"
                  variant="outlined"
                  required
                  error={Boolean(errors.handoverDate)}
                  helperText={errors.handoverDate}
                  aria-label="Hand Over Date"
                />
              )}
            />
          </Box>
        </Grid>

        {formData.fundSource === "bank-loan" && (
          <>
            <Grid item xs={12} sm={6} md={4}>
              <StyledTextField
                label="Loan Amount"
                required
                fullWidth
                variant="outlined"
                size="medium"
                type="number"
                placeholder="Enter Loan Amount"
                id="loanAmount"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleInputChange}
                error={Boolean(errors.loanAmount)}
                helperText={errors.loanAmount}
                disabled={isDisabled}
                InputProps={{
                  startAdornment: (
                    <Box component="span" sx={{ mr: 1 }}>
                      ₹
                    </Box>
                  ),
                  inputProps: { min: 0 },
                  "aria-label": "Loan Amount",
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <FormControl
                fullWidth
                variant="outlined"
                size="medium"
                required
                error={Boolean(errors.loanProvider)}
                disabled={isDisabled}
              >
                <InputLabel id="loan-provider-label">Loan Provider</InputLabel>
                <StyledSelect
                  labelId="loan-provider-label"
                  label="Loan Provider"
                  id="loanProvider"
                  name="loanProvider"
                  value={formData.loanProvider}
                  onChange={handleDropDownChange}
                  aria-label="Loan Provider"
                >
                  <MenuItem value="">
                    <em>Select</em>
                  </MenuItem>
                  {loanProviders.map((provider) => (
                    <MenuItem key={provider.value} value={provider.value}>
                      {provider.label}
                    </MenuItem>
                  ))}
                </StyledSelect>
                {errors.loanProvider && (
                  <Box mt={0.5}>
                    <Alert
                      severity="error"
                      sx={{ borderRadius: "4px", p: 0.5 }}
                    >
                      {errors.loanProvider}
                    </Alert>
                  </Box>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ width: "100%" }}>
                <StyledDatePicker
                  label="Loan Registration Date"
                  value={formData.registrationDate || null}
                  onChange={(newValue) =>
                    handleDateChange("registrationDate", newValue)
                  }
                  disabled={isDisabled}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      fullWidth
                      size="medium"
                      variant="outlined"
                      required
                      error={Boolean(errors.registrationDate)}
                      helperText={errors.registrationDate}
                      aria-label="Registration Date"
                    />
                  )}
                />
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ width: "100%" }}>
                <StyledDatePicker
                  label="Loan Application Date"
                  value={formData.applicationDate || null}
                  onChange={(newValue) =>
                    handleDateChange("applicationDate", newValue)
                  }
                  disabled={isDisabled}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      fullWidth
                      size="medium"
                      variant="outlined"
                      required
                      error={Boolean(errors.applicationDate)}
                      helperText={errors.applicationDate}
                      aria-label="Application Date"
                    />
                  )}
                />
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <StyledTextField
                label="Loan Application Number"
                required
                fullWidth
                variant="outlined"
                size="medium"
                type="number"
                placeholder="Enter Application Number"
                id="applicationNumber"
                name="applicationNumber"
                value={formData.applicationNumber}
                onChange={handleInputChange}
                error={Boolean(errors.applicationNumber)}
                helperText={errors.applicationNumber}
                disabled={isDisabled}
                InputProps={{
                  inputProps: { min: 0 },
                  "aria-label": "Application Number",
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <StyledTextField
                label="Loan Registration Number"
                required
                fullWidth
                variant="outlined"
                size="medium"
                type="number"
                placeholder="Enter Registration Number"
                id="registrationNumber"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleInputChange}
                error={Boolean(errors.registrationNumber)}
                helperText={errors.registrationNumber}
                disabled={isDisabled}
                InputProps={{
                  inputProps: { min: 0 },
                  "aria-label": "Registration Number",
                }}
              />
            </Grid>

            {/* NOC Management Section - Inline */}
            <Grid item xs={12}>
              <NocSection>
                <Typography
                  variant="h6"
                  sx={{ mb: 3, fontWeight: 600, color: "primary.main" }}
                >
                  NOC Management
                </Typography>
                <Divider sx={{ mb: 3 }} />

                {nocLoading ? (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      minHeight: 200,
                    }}
                  >
                    <CircularProgress />
                  </Box>
                ) : activeNoc ? (
                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{ mb: 2, fontWeight: 600 }}
                    >
                      Active NOC Found
                    </Typography>
                    <Box
                      sx={{
                        p: 3,
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        mb: 3,
                        border: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 2,
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <DescriptionIcon
                            sx={{ mr: 1, color: "primary.main" }}
                          />
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            File Name: {activeNoc.file_name || "NOC Document"}
                          </Typography>
                        </Box>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<VisibilityIcon />}
                          onClick={() =>
                            setShowActiveNocPreview(!showActiveNocPreview)
                          }
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 600,
                          }}
                        >
                          {showActiveNocPreview
                            ? "Hide Preview"
                            : "View Preview"}
                        </Button>
                      </Box>

                      {showActiveNocPreview && activeNoc.base64_file && (
                        <Box sx={{ mt: 2 }}>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 1, fontWeight: 600 }}
                          >
                            Preview:
                          </Typography>
                          {(() => {
                            const fullPath = getActiveNocFileUrl(
                              activeNoc.base64_file
                            );
                            const fileType = getFileTypeFromExtension(
                              activeNoc.base64_file
                            );

                            if (fileType === "image") {
                              return (
                                <Box
                                  sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    p: 2,
                                    maxHeight: 400,
                                    overflow: "auto",
                                    bgcolor: "background.paper",
                                  }}
                                >
                                  <img
                                    src={fullPath}
                                    alt="Active NOC Preview"
                                    style={{
                                      maxWidth: "100%",
                                      height: "auto",
                                      borderRadius: "8px",
                                    }}
                                    onError={(e) => {
                                      e.target.style.display = "none";
                                      e.target.nextSibling.style.display =
                                        "block";
                                    }}
                                  />
                                  <Box
                                    sx={{
                                      display: "none",
                                      textAlign: "center",
                                      p: 3,
                                    }}
                                  >
                                    <DescriptionIcon
                                      sx={{
                                        fontSize: 48,
                                        color: "primary.main",
                                        mb: 1,
                                      }}
                                    />
                                    <Typography variant="body2">
                                      Unable to load image preview
                                    </Typography>
                                    <a
                                      href={fullPath}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      style={{
                                        color: theme.palette.primary.main,
                                      }}
                                    >
                                      Click here to view document
                                    </a>
                                  </Box>
                                </Box>
                              );
                            }

                            if (fileType === "pdf") {
                              return (
                                <Box
                                  sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    p: 2,
                                    bgcolor: "background.paper",
                                  }}
                                >
                                  <iframe
                                    src={fullPath}
                                    width="100%"
                                    height="500px"
                                    style={{
                                      border: "none",
                                      borderRadius: "8px",
                                    }}
                                    title="Active NOC PDF Preview"
                                  />
                                </Box>
                              );
                            }

                            return (
                              <Box
                                sx={{
                                  border: "1px solid",
                                  borderColor: "divider",
                                  borderRadius: 2,
                                  p: 3,
                                  textAlign: "center",
                                  bgcolor: "background.paper",
                                }}
                              >
                                <DescriptionIcon
                                  sx={{
                                    fontSize: 56,
                                    color: "primary.main",
                                    mb: 2,
                                  }}
                                />
                                <Typography
                                  variant="body1"
                                  sx={{ mb: 1, fontWeight: 500 }}
                                >
                                  {activeNoc.base64_file}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ display: "block", mb: 2 }}
                                >
                                  Preview not available for this file type
                                </Typography>
                                <a
                                  href={fullPath}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{
                                    color: theme.palette.primary.main,
                                    textDecoration: "none",
                                    fontWeight: 600,
                                  }}
                                >
                                  View Document →
                                </a>
                              </Box>
                            );
                          })()}
                        </Box>
                      )}
                    </Box>

                    {!showUploadField ? (
                      <Button
                        variant="outlined"
                        color="error"
                        fullWidth
                        onClick={() => setShowUploadField(true)}
                        startIcon={<CancelIcon />}
                        sx={{
                          borderRadius: 2,
                          py: 1.5,
                          textTransform: "none",
                          fontWeight: 600,
                        }}
                      >
                        Cancel Active NOC and Upload New One
                      </Button>
                    ) : (
                      <Box>
                        <Typography
                          variant="subtitle1"
                          sx={{ mb: 2, fontWeight: 600 }}
                        >
                          Upload New NOC
                        </Typography>
                        <Box
                          sx={{
                            border: "2px dashed",
                            borderColor: "primary.main",
                            borderRadius: 2,
                            p: 3,
                            textAlign: "center",
                            bgcolor: "background.paper",
                          }}
                        >
                          <input
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            style={{ display: "none" }}
                            id="noc-file-input"
                            type="file"
                            onChange={handleFileChange}
                          />
                          <label htmlFor="noc-file-input">
                            <Button
                              variant="contained"
                              component="span"
                              startIcon={<CloudUploadIcon />}
                              sx={{
                                borderRadius: 2,
                                textTransform: "none",
                                fontWeight: 600,
                              }}
                            >
                              Choose File
                            </Button>
                          </label>
                          {selectedFile && (
                            <Typography
                              variant="body2"
                              sx={{ mt: 2, color: "text.secondary" }}
                            >
                              Selected: {selectedFile.name}
                            </Typography>
                          )}

                          {filePreview && (
                            <Box sx={{ mt: 3 }}>
                              <Typography
                                variant="body2"
                                sx={{ mb: 1, fontWeight: 600 }}
                              >
                                Preview:
                              </Typography>
                              {filePreview.type === "image" && (
                                <Box
                                  sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    p: 2,
                                    maxHeight: 300,
                                    overflow: "auto",
                                  }}
                                >
                                  <img
                                    src={filePreview.url}
                                    alt="NOC Preview"
                                    style={{
                                      maxWidth: "100%",
                                      height: "auto",
                                      borderRadius: "8px",
                                    }}
                                  />
                                </Box>
                              )}
                              {filePreview.type === "pdf" && (
                                <Box
                                  sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    p: 2,
                                  }}
                                >
                                  <iframe
                                    src={filePreview.url}
                                    width="100%"
                                    height="400px"
                                    style={{
                                      border: "none",
                                      borderRadius: "8px",
                                    }}
                                    title="PDF Preview"
                                  />
                                </Box>
                              )}
                              {filePreview.type === "document" && (
                                <Box
                                  sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    p: 3,
                                    textAlign: "center",
                                    bgcolor: "background.default",
                                  }}
                                >
                                  <DescriptionIcon
                                    sx={{
                                      fontSize: 48,
                                      color: "primary.main",
                                      mb: 1,
                                    }}
                                  />
                                  <Typography variant="body2">
                                    {filePreview.name}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    Preview not available for this file type
                                  </Typography>
                                </Box>
                              )}
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ mt: 1, display: "block" }}
                              >
                                Document Name: {extractedFileName}
                              </Typography>
                            </Box>
                          )}
                        </Box>
                        <UploadButton
                          variant="contained"
                          color="primary"
                          fullWidth
                          onClick={handleCancelAndUploadNoc}
                          disabled={!selectedFile || uploadLoading}
                          startIcon={
                            uploadLoading ? (
                              <CircularProgress size={20} color="inherit" />
                            ) : (
                              <CloudUploadIcon />
                            )
                          }
                          sx={{ mt: 2 }}
                        >
                          {uploadLoading ? "Uploading..." : "Upload NOC"}
                        </UploadButton>
                      </Box>
                    )}
                  </Box>
                ) : (
                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{ mb: 2, fontWeight: 600 }}
                    >
                      Upload New NOC
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 3 }}
                    >
                      No active NOC found. Please upload a new NOC document.
                    </Typography>
                    <Box
                      sx={{
                        border: "2px dashed",
                        borderColor: "primary.main",
                        borderRadius: 2,
                        p: 3,
                        textAlign: "center",
                        bgcolor: "background.paper",
                      }}
                    >
                      <input
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        style={{ display: "none" }}
                        id="noc-file-input-new"
                        type="file"
                        onChange={handleFileChange}
                      />
                      <label htmlFor="noc-file-input-new">
                        <Button
                          variant="contained"
                          component="span"
                          startIcon={<CloudUploadIcon />}
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 600,
                          }}
                        >
                          Choose File
                        </Button>
                      </label>
                      {selectedFile && (
                        <Typography
                          variant="body2"
                          sx={{ mt: 2, color: "text.secondary" }}
                        >
                          Selected: {selectedFile.name}
                        </Typography>
                      )}

                      {filePreview && (
                        <Box sx={{ mt: 3 }}>
                          <Typography
                            variant="body2"
                            sx={{ mb: 1, fontWeight: 600 }}
                          >
                            Preview:
                          </Typography>
                          {filePreview.type === "image" && (
                            <Box
                              sx={{
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                p: 2,
                                maxHeight: 300,
                                overflow: "auto",
                              }}
                            >
                              <img
                                src={filePreview.url}
                                alt="NOC Preview"
                                style={{
                                  maxWidth: "100%",
                                  height: "auto",
                                  borderRadius: "8px",
                                }}
                              />
                            </Box>
                          )}
                          {filePreview.type === "pdf" && (
                            <Box
                              sx={{
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                p: 2,
                              }}
                            >
                              <iframe
                                src={filePreview.url}
                                width="100%"
                                height="400px"
                                style={{ border: "none", borderRadius: "8px" }}
                                title="PDF Preview"
                              />
                            </Box>
                          )}
                          {filePreview.type === "document" && (
                            <Box
                              sx={{
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                p: 3,
                                textAlign: "center",
                                bgcolor: "background.default",
                              }}
                            >
                              <DescriptionIcon
                                sx={{
                                  fontSize: 48,
                                  color: "primary.main",
                                  mb: 1,
                                }}
                              />
                              <Typography variant="body2">
                                {filePreview.name}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Preview not available for this file type
                              </Typography>
                            </Box>
                          )}
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ mt: 1, display: "block" }}
                          >
                            Document Name: {extractedFileName}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                    <UploadButton
                      variant="contained"
                      color="primary"
                      fullWidth
                      onClick={handleUploadNewNoc}
                      disabled={!selectedFile || uploadLoading}
                      startIcon={
                        uploadLoading ? (
                          <CircularProgress size={20} color="inherit" />
                        ) : (
                          <CloudUploadIcon />
                        )
                      }
                      sx={{ mt: 2 }}
                    >
                      {uploadLoading ? "Uploading..." : "Upload NOC"}
                    </UploadButton>
                  </Box>
                )}
              </NocSection>
            </Grid>
          </>
        )}

        <Grid item xs={12}>
          <Box width={"100%"}>
            <OverallPaymentPlan
              selectedPaymentPlan={selectedPaymentPlan}
              selectedParkingPlan={selectedParkingPlan}
              selectedPaymentScheme={selectedPaymentScheme}
              setPaymentPlans={setPaymentPlans}
              flatAmount={totalAgreementAmountWithoutGST}
              selectedBrokeragePlan={selectedBrokeragePlan}
              entries={entries}
              setEntries={setEntries}
            />
          </Box>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
            {!isDisabled && (
              <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
                disabled={loading || !hasFormData(formData)}
                startIcon={
                  loading && <CircularProgress size={20} color="inherit" />
                }
                sx={{
                  paddingY: 1,
                  paddingX: 3,
                  borderRadius: "8px",
                  boxShadow: 3,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {loading ? "Submitting..." : "Save Details"}
              </Button>
            )}
          </Box>
        </Grid>
      </Grid>

      <StyledSnackbar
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
          Details submitted successfully!
        </Alert>
      </StyledSnackbar>

      <StyledSnackbar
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
      </StyledSnackbar>
    </StyledPaper>
  );
};

OtherDetails.propTypes = {
  formData: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    paymentScheme: PropTypes.string.isRequired,
    specialScheme: PropTypes.string.isRequired,
    bookingDate: PropTypes.object,
    fundSource: PropTypes.string.isRequired,
    loanAmount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    loanProvider: PropTypes.string,
    registrationDate: PropTypes.object,
    applicationDate: PropTypes.object,
    applicationNumber: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    registrationNumber: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    parking: PropTypes.string.isRequired,
    parkingAmount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    handoverDate: PropTypes.object,
  }).isRequired,
  handleInputChange: PropTypes.func.isRequired,
  handleDropDownChange: PropTypes.func.isRequired,
  handleDateChange: PropTypes.func.isRequired,
  paymentSchemes: PropTypes.array.isRequired,
  specialSchemes: PropTypes.array.isRequired,
  loanProviders: PropTypes.array.isRequired,
  paymentPlans: PropTypes.array,
  setPaymentPlans: PropTypes.func.isRequired,
  gstRate: PropTypes.number.isRequired,
  totalAgreementAmountWithoutGST: PropTypes.number.isRequired,
  selectedBrokeragePlan: PropTypes.object,
  entries: PropTypes.array.isRequired,
  setEntries: PropTypes.func.isRequired,
};

export default OtherDetails;
