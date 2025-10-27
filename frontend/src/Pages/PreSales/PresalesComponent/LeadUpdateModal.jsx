import React, { useState, useEffect, useMemo } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  IconButton,
  Grow,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Chip,
  Divider,
  CircularProgress,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import {
  Close as CloseIcon,
  Update as UpdateIcon,
  Comment as CommentIcon,
  Schedule as ScheduleIcon,
  Flag as FlagIcon,
  CheckCircle as CheckCircleIcon,
  Person as PersonIcon,
  CloudUpload as CloudUploadIcon,
  Description as DocumentIcon,
  VerifiedUser as VerifiedIcon,
  ArrowForward as ArrowForwardIcon,
  Dashboard as DashboardIcon,
  BookOnline as BookingIcon,
} from "@mui/icons-material";
import LinearLoader from "./Loader.jsx";
import { useWidthContext } from "../../../context/widthContext";
import API from "../../../call_api/BaseURL.jsx";
import useLeadPagination from "./hooks/useLeadPagination.js";
import { userInfo } from "../../../common_component/CurrentUserDetails.jsx";
import toast from "react-hot-toast";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import KYCVerificationStep from "./KYCVerificationStep.jsx";
import { useNavigate } from "react-router-dom";
import { NextActionStep } from "./NextActionStep.jsx";

// Transition component
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Grow in direction="up" ref={ref} {...props} />;
});

// Steps for Booked Status
const STEPS = [
  { label: "Lead Details", icon: <UpdateIcon /> },
  { label: "KYC Verification", icon: <VerifiedIcon /> },
  { label: "Next Action", icon: <ArrowForwardIcon /> },
];

// Success Page for Regular Updates
const LeadUpdateSuccessPage = ({ formData }) => (
  <DialogContent sx={{ p: 4, textAlign: "center" }}>
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        py: 2,
      }}
    >
      <Box
        sx={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #10B981, #059669)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 25px rgba(16, 185, 129, 0.3)",
            animation: "successPulse 2s ease-in-out infinite",
          }}
        >
          <CheckCircleIcon
            sx={{
              fontSize: "40px",
              color: "white",
              animation: "checkmark 0.6s ease-in-out",
            }}
          />
        </Box>
        <Box
          sx={{
            position: "absolute",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            border: "2px solid rgba(16, 185, 129, 0.3)",
            animation: "ripple 2s infinite",
          }}
        />
      </Box>

      <Box>
        <Typography
          variant="h5"
          sx={{ fontWeight: 700, color: "#059669", mb: 1 }}
        >
          🎉 Lead Updated Successfully!
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: "#6B7280", maxWidth: "350px", lineHeight: 1.6, mb: 2 }}
        >
          The lead has been updated to status{" "}
          <strong style={{ color: "#374151" }}>"{formData.Status}"</strong>
          {formData.Remarks && " with your remarks."}.
        </Typography>
        {formData.Remarks && (
          <Box
            sx={{
              mt: 2,
              p: 2,
              backgroundColor: "rgba(110, 118, 229, 0.05)",
              borderRadius: "8px",
              borderLeft: "4px solid #6E76E5",
            }}
          >
            <Typography
              variant="body2"
              sx={{ color: "#6B7280", fontStyle: "italic", fontSize: "14px" }}
            >
              Remarks: "{formData.Remarks}"
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  </DialogContent>
);

// Form Field Component
const FormField = ({ label, icon, required = false, children, sx = {} }) => (
  <Box sx={{ mb: 3, ...sx }}>
    <Typography
      sx={{
        mb: 1,
        fontWeight: 600,
        color: "#374151",
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      {icon && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            color: "#6E76E5",
            fontSize: "18px",
          }}
        >
          {icon}
        </Box>
      )}
      {label}
      {required && <sup style={{ color: "#EF4444" }}>*</sup>}
    </Typography>
    {children}
  </Box>
);

const LeadUpdateModal = ({
  lead,
  onClose,
  onSave,
  onBookModalChange,
  showModal,
}) => {
  const [formData, setFormData] = useState(lead);
  const [statusOptions, setStatusOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // New state for next call time option
  const [hasNextCallTime, setHasNextCallTime] = useState("no");

  // Multi-step states for Booked Status
  const [currentStep, setCurrentStep] = useState(0);
  const [kycData, setKycData] = useState({ documents: {} });
  const [selectedAction, setSelectedAction] = useState("");
  const navigate = useNavigate();

  // New states for KYC status tracking
  const [kycStatus, setKycStatus] = useState({
    hasExistingKyc: false,
    existingKycData: null,
    kycApplicationStatus: null, // 'Pending', 'Approved', 'Rejected', null
    isResubmitting: false,
  });

  const { screenWidth } = useWidthContext();
  const { changePage, currentPage } = useLeadPagination();

  // Check if current status is Booked
  const isBookedStatus = formData.Status === "Booked";

  useEffect(() => {
    const initialStatusOptions = [
      "Follow Up",
      "Dead Lead",
      "Hot Lead",
      "Inactive",
      "New Lead",
      "Booked",
      "Site Visit Planned",
      "Site Visit Done",
      "Backlog",
    ];
    setStatusOptions(initialStatusOptions);
    setIsSuccess(false);

    // Reset next call time option when modal opens
    setHasNextCallTime("no");
  }, [lead.Status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNextCallTimeOptionChange = (e) => {
    const value = e.target.value;
    setHasNextCallTime(value);

    // Clear NextCallTime if user selects "no"
    if (value === "no") {
      setFormData({ ...formData, NextCallTime: null });
    }
  };

  const formatDate = (inputDate) => {
    const date = new Date(inputDate);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = "00";
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  // Regular lead update (for non-booked status)
  const updateLeadDetails = async (updatedData) => {
    try {
      if (!updatedData.LeadID) {
        toast.error("Lead ID not found.");
        return;
      }
      if (!updatedData.Status) {
        toast.error("Status is required.");
        return;
      }
      if (!updatedData.Remarks) {
        toast.error("Remarks is required.");
        return;
      }

      // Only validate NextCallTime if user selected "yes" for having next call time
      if (hasNextCallTime === "yes" && !updatedData.NextCallTime) {
        toast.error(
          "Next Call Time is required when you select to schedule a call."
        );
        return;
      }

      const postData = {
        lead_id: updatedData.LeadID,
        emp_id: JSON.parse(userInfo).emp_id,
        status: updatedData.Status,
        remark: updatedData.Remarks,
      };

      // Only add next_call_time if user selected "yes" and provided a time
      if (hasNextCallTime === "yes" && updatedData.NextCallTime) {
        postData.next_call_time = formatDate(updatedData.NextCallTime);
      }

      const response = await fetch(API.updateLead, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      toast.success("Lead Updated Successfully");
      setIsSuccess(true);

      setTimeout(() => {
        onClose(updatedData.Status);
      }, 3000);
    } catch (error) {
      toast.error("Error: " + error.message);
    } finally {
      setLoading(false);
      changePage(currentPage);
    }
  };

  // Handle save for regular status updates
  const handleSave = () => {
    if (
      hasNextCallTime === "yes" &&
      formData.NextCallTime &&
      formData.NextCallTime.isBefore(dayjs())
    ) {
      alert("The selected time cannot be in the past.");
      return;
    }
    setLoading(true);
    updateLeadDetails(formData);
  };

  // Multi-step navigation for Booked Status
  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Callback to receive KYC status from KYCVerificationStep
  const handleKycStatusUpdate = (status) => {
    setKycStatus(status);
  };

  // Updated validation functions for Booked Status
  const isStep1Valid = () => {
    const basicValidation = formData.Status && formData.Remarks;

    // If user selected "yes" for next call time, validate the time is provided
    if (hasNextCallTime === "yes") {
      return basicValidation && formData.NextCallTime;
    }

    return basicValidation;
  };

  const isStep2Valid = () => {
    console.log("Step 2 Validation - KYC Status:", kycStatus);

    // If there's an existing approved or pending KYC, step is valid
    if (
      kycStatus.hasExistingKyc &&
      (kycStatus.kycApplicationStatus === "Approved" ||
        kycStatus.kycApplicationStatus === "Pending")
    ) {
      console.log("Step 2 Valid: Existing KYC with approved/pending status");
      return true;
    }

    // If there's a rejected KYC and user is not resubmitting, step is valid
    if (
      kycStatus.hasExistingKyc &&
      kycStatus.kycApplicationStatus === "Rejected" &&
      !kycStatus.isResubmitting
    ) {
      console.log("Step 2 Valid: Rejected KYC, not resubmitting");
      return true;
    }

    // If user is resubmitting or no existing KYC, check for required documents
    const requiredDocuments = [
      "Aadhaar Card",
      "PAN Card",
      
    ];
    const hasAllRequiredDocs = requiredDocuments.every(
      (doc) => kycData.documents[doc]
    );
    console.log(
      "Step 2 Validation - Required docs check:",
      hasAllRequiredDocs,
      kycData.documents
    );

    return hasAllRequiredDocs;
  };

  const isStep3Valid = () => {
    return selectedAction !== "";
  };

  // Handle final submission for Booked Status
  const handleFinalSubmit = async () => {
    try {
      setLoading(true);

      // First, update the lead status
      const leadUpdateData = {
        lead_id: formData.LeadID,
        emp_id: JSON.parse(userInfo).emp_id,
        status: formData.Status,
        remark: formData.Remarks,
      };

      // Only add next_call_time if user selected "yes" and provided a time
      if (hasNextCallTime === "yes" && formData.NextCallTime) {
        leadUpdateData.next_call_time = formatDate(formData.NextCallTime);
      }

      leadUpdateData.kyc = kycStatus;
      leadUpdateData.leadData = lead;

      // Only submit KYC if there's no existing approved/pending KYC or if user is resubmitting
      const shouldSubmitKyc =
        !kycStatus.hasExistingKyc ||
        (kycStatus.kycApplicationStatus === "Rejected" &&
          kycStatus.isResubmitting);

      if (shouldSubmitKyc && Object.keys(kycData.documents).length > 0) {
        // Prepare KYC submission data
        const kycSubmissionData = {
          lead_id: formData.LeadID,
          customer_name: formData.CustomerName || "",
          email: formData.Email || "",
          phone: formData.Phone || "",
          status: "Pending", // Initial KYC status
          priority: "Medium", // Default priority
          risk_score: 0, // Initial risk score
          completion_percentage: 0, // Initial completion
          assigned_to_user_id:
            formData.AssignedToID || JSON.parse(userInfo).emp_id,
          documents: [],
          initial_comment: `KYC documents ${
            kycStatus.isResubmitting ? "resubmitted" : "submitted"
          } for ${formData.CustomerName || "customer"}`,
          emp_id: JSON.parse(userInfo).emp_id,
          comment_type: kycStatus.isResubmitting ? "resubmission" : "system",
        };

        // Process documents - convert to base64
        const documentPromises = Object.entries(kycData.documents).map(
          async ([docType, file]) => {
            // Skip if no file
            if (!file) return null;

            return new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => {
                // Get base64 data by removing prefix (e.g., "data:application/pdf;base64,")
                const base64Data = reader.result.split(",")[1];

                resolve({
                  document_type: docType,
                  file_name: file.name,
                  file_data: base64Data,
                });
              };
              reader.onerror = reject;
              reader.readAsDataURL(file);
            });
          }
        );

        // Wait for all file processing to complete
        const processedDocuments = await Promise.all(documentPromises);
        kycSubmissionData.documents = processedDocuments.filter(
          (doc) => doc !== null
        );

        // Submit KYC data to the API
        const kycResponse = await fetch(
          "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/kyc/add_kyc.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(kycSubmissionData),
          }
        );

        const kycResponseData = await kycResponse.json();
        if (!kycResponse.ok) {
          throw new Error(kycResponseData.error || "Error submitting KYC data");
        }

        toast.success(
          `Lead updated and KYC documents ${
            kycStatus.isResubmitting ? "resubmitted" : "submitted"
          } successfully!`
        );
      } else {
        toast.success("Lead updated successfully!");
      }

      // Handle next action based on selection
      if (selectedAction === "booking") {
        setTimeout(() => {
          onClose();
          onBookModalChange(leadUpdateData);
          toast.success("Proceeding to booking process...");
        }, 1000);
      } else if (selectedAction === "approval") {
        // const response = await fetch(API.updateLead, {
        //   method: "POST",
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify(leadUpdateData),
        // });

        // const data = await response.json();
        // if (!response.ok) {
        //   throw new Error(data.error || "Something went wrong");
        // }
        setTimeout(() => {
          onClose();
          toast.success("Sent to approval dashboard...");
          navigate(API.routerLink + "/kyc");
        }, 1000);
      }
    } catch (error) {
      console.error("Error in submission:", error);
      toast.error("Error: " + error.message);
    } finally {
      setLoading(false);
      changePage(currentPage);
    }
  };

  // Get button configuration based on current step
  const getStepButtonConfig = () => {
    switch (currentStep) {
      case 0:
        return {
          text: "Proceed to KYC",
          disabled: !isStep1Valid(),
          handler: handleNext,
        };
      case 1:
        return {
          text: kycStatus.hasExistingKyc ? "Proceed" : "Verify Documents",
          disabled: !isStep2Valid(),
          handler: handleNext,
        };
      case 2:
        return {
          text:
            selectedAction === "approval"
              ? "Redirect to KYC Dashboard"
              : "Submit & Continue",
          disabled: !isStep3Valid(),
          handler: handleFinalSubmit,
        };
      default:
        return { text: "Next", disabled: false, handler: handleNext };
    }
  };

  const stepButtonConfig = isBookedStatus ? getStepButtonConfig() : null;

  const handleModalClose = () => {
    if (!loading) {
      onClose();
    }
  };

  // Next Call Time Field Component
  const NextCallTimeField = () => (
    <>
      <FormField label="Schedule Next Call" icon={<ScheduleIcon />} required>
        <FormControl component="fieldset">
          <RadioGroup
            value={hasNextCallTime}
            onChange={handleNextCallTimeOptionChange}
            row
            sx={{ mb: 2 }}
          >
            <FormControlLabel
              value="no"
              control={<Radio sx={{ color: "#6E76E5" }} />}
              label="No next call needed"
            />
            <FormControlLabel
              value="yes"
              control={<Radio sx={{ color: "#6E76E5" }} />}
              label="Schedule next call"
            />
          </RadioGroup>
        </FormControl>

        {hasNextCallTime === "yes" && (
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateTimePicker
              value={
                formData.NextCallTime ? dayjs(formData.NextCallTime) : null
              }
              onChange={(newValue) =>
                handleChange({
                  target: { name: "NextCallTime", value: newValue },
                })
              }
              sx={{
                width: "100%",
                "& .MuiOutlinedInput-root": {
                  ...textFieldStyles["& .MuiOutlinedInput-root"],
                },
              }}
              slotProps={{
                textField: {
                  InputLabelProps: { shrink: true },
                  placeholder: "Select date and time",
                },
              }}
            />
          </LocalizationProvider>
        )}
      </FormField>
    </>
  );

  const dialogProps = useMemo(
    () => ({
      sx: {
        border: "1px solid rgba(110, 118, 229, 0.3)",
        borderTop: "10px solid #6E76E5",
        borderRadius: "16px",
        fontFamily: "Montserrat",
        width: screenWidth > 768 ? "700px" : "95vw",
        maxWidth: "95vw",
        maxHeight: "90vh",
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        boxShadow:
          "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(110, 118, 229, 0.1)",
      },
    }),
    [screenWidth]
  );

  const backdropProps = useMemo(
    () => ({
      sx: {
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
      },
    }),
    []
  );

  return (
    <Dialog
      open={true}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleModalClose}
      PaperProps={dialogProps}
      BackdropProps={backdropProps}
      maxWidth="md"
      fullWidth
      disableEnforceFocus
    >
      <DialogTitle sx={titleStyles}>
        <Typography variant="h5" fontWeight={600}>
          {isBookedStatus
            ? "📝 Lead Update & KYC Process"
            : "📝 Update Lead Status"}
        </Typography>
        <IconButton onClick={handleModalClose} disabled={loading}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* SUCCESS PAGE - Only for regular updates */}
      {isSuccess && !isBookedStatus && (
        <LeadUpdateSuccessPage formData={formData} />
      )}

      {/* REGULAR FORM - For non-booked status */}
      {!isSuccess && !isBookedStatus && (
        <>
          <DialogContent sx={{ p: 3 }}>
            <Box sx={formContainerStyles}>
              {/* Assigned To Info */}
              <FormField label="Assigned To" icon={<PersonIcon />}>
                <Typography
                  sx={{
                    p: 2,
                    backgroundColor: "rgba(110, 118, 229, 0.05)",
                    borderRadius: "12px",
                    border: "1px solid rgba(110, 118, 229, 0.2)",
                    fontWeight: 600,
                    color: "#374151",
                  }}
                >
                  {formData.AssignedToName}
                </Typography>
              </FormField>

              {/* Status */}
              <FormField label="Update Status" icon={<FlagIcon />} required>
                <TextField
                  select
                  name="Status"
                  value={formData.Status || ""}
                  onChange={handleChange}
                  fullWidth
                  sx={textFieldStyles}
                  placeholder="Select status"
                >
                  {statusOptions.map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
                </TextField>
              </FormField>

              {/* Next Call Time Field */}
              <NextCallTimeField />

              <FormField label="Remarks" icon={<CommentIcon />} required>
                <TextField
                  name="Remarks"
                  value={formData.Remarks || ""}
                  onChange={handleChange}
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="Enter your remarks about this lead..."
                  sx={textFieldStyles}
                />
              </FormField>
            </Box>
          </DialogContent>

          <DialogActions sx={actionStyles}>
            {loading ? (
              <Box sx={{ width: "100%", px: 2, py: 1 }}>
                <LinearLoader />
                <Typography
                  variant="body2"
                  sx={{
                    textAlign: "center",
                    mt: 1,
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  Updating lead...
                </Typography>
              </Box>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                <Button
                  onClick={handleSave}
                  variant="contained"
                  disabled={loading}
                  sx={submitButtonStyles}
                >
                  Update Lead
                </Button>
                <Button
                  onClick={handleModalClose}
                  variant="outlined"
                  disabled={loading}
                  sx={cancelButtonStyles}
                >
                  Cancel
                </Button>
              </Box>
            )}
          </DialogActions>
        </>
      )}

      {/* MULTI-STEP FORM - For booked status */}
      {!isSuccess && isBookedStatus && (
        <>
          {/* Stepper */}
          <Box sx={{ px: 3, pt: 2 }}>
            <Stepper activeStep={currentStep} alternativeLabel>
              {STEPS.map((step, index) => (
                <Step key={step.label}>
                  <StepLabel
                    StepIconComponent={({ active, completed }) => (
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          backgroundColor: completed
                            ? "#10B981"
                            : active
                            ? "#6E76E5"
                            : "#E5E7EB",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "20px",
                        }}
                      >
                        {completed ? <CheckCircleIcon /> : step.icon}
                      </Box>
                    )}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 600,
                        color:
                          index === currentStep
                            ? "#6E76E5"
                            : index < currentStep
                            ? "#10B981"
                            : "#6B7280",
                      }}
                    >
                      {step.label}
                    </Typography>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>

          <DialogContent sx={{ p: 3, maxHeight: "60vh", overflowY: "auto" }}>
            {/* Step 1: Lead Details */}
            {currentStep === 0 && (
              <Box sx={formContainerStyles}>
                <FormField label="Assigned To" icon={<PersonIcon />}>
                  <Typography
                    sx={{
                      p: 2,
                      backgroundColor: "rgba(110, 118, 229, 0.05)",
                      borderRadius: "12px",
                      border: "1px solid rgba(110, 118, 229, 0.2)",
                      fontWeight: 600,
                      color: "#374151",
                    }}
                  >
                    {formData.AssignedToName}
                  </Typography>
                </FormField>

                <FormField label="Update Status" icon={<FlagIcon />} required>
                  <TextField
                    select
                    name="Status"
                    value={formData.Status || ""}
                    onChange={handleChange}
                    fullWidth
                    sx={textFieldStyles}
                    placeholder="Select status"
                  >
                    {statusOptions.map((status) => (
                      <MenuItem key={status} value={status}>
                        {status}
                      </MenuItem>
                    ))}
                  </TextField>
                </FormField>

                {/* Next Call Time Field */}
                <NextCallTimeField />

                <FormField label="Remarks" icon={<CommentIcon />} required>
                  <TextField
                    name="Remarks"
                    value={formData.Remarks || ""}
                    onChange={handleChange}
                    fullWidth
                    multiline
                    rows={3}
                    placeholder="Enter your remarks about this lead..."
                    sx={textFieldStyles}
                  />
                </FormField>
              </Box>
            )}

            {/* Step 2: KYC Verification */}
            {currentStep === 1 && (
              <KYCVerificationStep
                kycData={kycData}
                setKycData={setKycData}
                lead={formData}
                onKycStatusUpdate={handleKycStatusUpdate}
                initialKycStatus={kycStatus}
              />
            )}

            {/* Step 3: Next Action */}
            {currentStep === 2 && (
              <NextActionStep
                onActionSelect={setSelectedAction}
                selectedAction={selectedAction}
              />
            )}
          </DialogContent>

          <DialogActions sx={actionStyles}>
            {loading ? (
              <Box sx={{ width: "100%", px: 2, py: 1 }}>
                <LinearLoader />
                <Typography
                  variant="body2"
                  sx={{
                    textAlign: "center",
                    mt: 1,
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  Processing...
                </Typography>
              </Box>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                {currentStep > 0 && (
                  <Button
                    onClick={handleBack}
                    variant="outlined"
                    disabled={loading}
                    sx={cancelButtonStyles}
                  >
                    Back
                  </Button>
                )}
                <Box sx={{ flex: 1 }} />
                <Button
                  onClick={stepButtonConfig.handler}
                  variant="contained"
                  disabled={loading || stepButtonConfig.disabled}
                  sx={submitButtonStyles}
                >
                  {stepButtonConfig.text}
                </Button>
                <Button
                  onClick={handleModalClose}
                  variant="outlined"
                  disabled={loading}
                  sx={cancelButtonStyles}
                >
                  Cancel
                </Button>
              </Box>
            )}
          </DialogActions>
        </>
      )}
    </Dialog>
  );
};

// Styles
const titleStyles = {
  bgcolor: "rgba(248, 249, 255, 0.8)",
  backdropFilter: "blur(10px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: "1px solid rgba(229, 231, 235, 0.5)",
  py: 2,
};

const formContainerStyles = { mt: 1 };

const actionStyles = {
  justifyContent: "center",
  p: 3,
  borderTop: "1px solid rgba(229, 231, 235, 0.5)",
  bgcolor: "rgba(250, 250, 250, 0.8)",
  backdropFilter: "blur(10px)",
};

const submitButtonStyles = {
  borderRadius: "12px",
  bgcolor: "#6E76E5",
  py: 1.5,
  px: 3,
  fontWeight: 600,
  boxShadow: "0 4px 12px rgba(110, 118, 229, 0.3)",
  "&:hover": {
    bgcolor: "#5A63D1",
    boxShadow: "0 6px 16px rgba(110, 118, 229, 0.4)",
  },
  "&:disabled": { bgcolor: "#C4C4C4", boxShadow: "none" },
};

const cancelButtonStyles = {
  borderRadius: "12px",
  borderColor: "#6E76E5",
  color: "#6E76E5",
  py: 1.5,
  px: 3,
  fontWeight: 600,
  backgroundColor: "rgba(255, 255, 255, 0.8)",
  "&:hover": {
    borderColor: "#5A63D1",
    backgroundColor: "rgba(110, 118, 229, 0.05)",
  },
  "&:disabled": { borderColor: "#E5E7EB", color: "#9CA3AF" },
};

const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FFFFFF",
    transition: "all 0.2s ease-in-out",
    "& fieldset": { borderColor: "#D1D5DB", borderWidth: "1.5px" },
    "&:hover fieldset": { borderColor: "#6E76E5" },
    "&.Mui-focused fieldset": { borderColor: "#6E76E5", borderWidth: "2px" },
  },
  "& .MuiInputBase-input": { padding: "12px 14px" },
  "& .MuiInputBase-inputMultiline": { padding: "12px 14px", lineHeight: "1.5" },
};

// Add animations
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes successPulse {
      0%, 100% { transform: scale(1); box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3); }
      50% { transform: scale(1.05); box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4); }
    }
    @keyframes checkmark {
      0% { transform: scale(0); opacity: 0; }
      50% { transform: scale(1.2); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes ripple {
      0% { transform: scale(1); opacity: 1; }
      100% { transform: scale(1.8); opacity: 0; }
    }
  `;
  if (
    !document.head.querySelector("style[data-lead-update-modal-animations]")
  ) {
    styleSheet.setAttribute("data-lead-update-modal-animations", "true");
    document.head.appendChild(styleSheet);
  }
}

export default LeadUpdateModal;
