import React, { useState, useEffect } from "react";
import {
  Button,
  Typography,
  Snackbar,
  Alert,
  Box,
  CircularProgress,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  Paper,
  Divider,
} from "@mui/material";
import { Stack } from "@mui/system";
import { alpha } from "@mui/material/styles";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import DescriptionIcon from "@mui/icons-material/Description";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import ArticleIcon from "@mui/icons-material/Article";
import AssignmentIcon from "@mui/icons-material/Assignment";
import RequestPageIcon from "@mui/icons-material/RequestPage";
import SecurityIcon from "@mui/icons-material/Security";
import API from "../../../../call_api/BaseURL";
import PdfModal from "./PdfModal";
import { useParams } from "react-router-dom";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { user } from "../../../../common_component/CurrentUserDetails";

// --- New Icons for the Dialog ---
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser"; // For Signed
import ListAltIcon from "@mui/icons-material/ListAlt"; // For Dialog Title
import PaymentIcon from "@mui/icons-material/Payment"; // For Plans Dialog

const DownloadLetter = () => {
  const [SnackbarMessage, setSnackbarMessage] = React.useState("");
  const [SnackbarSeverity, setSnackbarSeverity] = React.useState("");
  const [SnackbarOpen, setSnackbarOpen] = React.useState(false);
  const [welcomeLetter, setWelcomeLetter] = React.useState(false);
  const [demandLetter, setDemandLetter] = React.useState(false);
  const [intimationOfRegistrationLetter, setIntimationOfRegistrationLetter] =
    React.useState(false);
  const [transferRequestLetter, setTransferRequestLetter] =
    React.useState(false);
  const [open, setOpen] = useState(false); // This controls the PDFModal
  const [pdfPath, setPdfPath] = useState("");
  const [allotmentLetter, setAllotmentLetter] = useState(false);
  const [loadingStates, setLoadingStates] = useState({
    welcome: false,
    demand: false,
    intimation: false,
    transfer: false,
    allotment: false,
    plans: false, // <-- New loading state for plans
    agreement: false, // <-- Added agreement state
  });

  const [signatureModalOpen, setSignatureModalOpen] = useState(false);
  const [signatureOption, setSignatureOption] = useState("unsigned");
  const [currentLetterType, setCurrentLetterType] = useState(null);

  const [currentLetterForModal, setCurrentLetterForModal] = useState(null);
  // --- NEW STATE TO HOLD PLAN ID FOR MODAL ---
  const [currentPlanIdForModal, setCurrentPlanIdForModal] = useState(null);

  // --- New State for Plans Modal ---
  const [plans, setPlans] = useState([]);
  const [plansModalOpen, setPlansModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  const params = useParams();
  const { customerId } = params;


  // --- UPDATED: Removed demandLetter from this effect ---
  useEffect(() => {
    if (intimationOfRegistrationLetter || transferRequestLetter) {
      fetchCustomerDetails();
    }
  }, [intimationOfRegistrationLetter, transferRequestLetter]);

  const setLoading = (type, isLoading) => {
    setLoadingStates((prev) => ({ ...prev, [type]: isLoading }));
  };

  // --- START: REPLACED handleWelcomeLetter ---
  const handleWelcomeLetter = async () => {
    setDemandLetter(false);
    setIntimationOfRegistrationLetter(false);
    setTransferRequestLetter(false);
    setAllotmentLetter(false);
    setWelcomeLetter(true); // Set this flag
    setLoading("welcome", true);

    try {
      // 1. First, fetch customer details to get required IDs
      const detailsResponse = await fetch(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/customer_details/get_customer_details.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ customer_id: customerId }),
        }
      );

      const detailsData = await detailsResponse.json();

      if (
        !detailsResponse.ok ||
        detailsData.status !== 200 ||
        !detailsData.data?.customer_details
      ) {
        throw new Error(
          detailsData.message || "Could not retrieve customer details"
        );
      }

      // 2. Extract the required IDs
      const customerDetails = detailsData.data.customer_details;
      const apiCustomerId = customerDetails.id;
      const apiFlatId = customerDetails.flat;
      const apiLeadId = customerDetails.lead_id;

      if (!apiCustomerId || !apiFlatId || !apiLeadId) {
        throw new Error("Missing required IDs (flat or lead) from customer");
      }

      // 3. Prepare payload for the generation API
      const generationPayload = {
        customer_id: apiCustomerId,
        flat_id: parseInt(apiFlatId),
        company_id: 1,
        emp_id: user.emp_id,
        lead_id: apiLeadId,
      };

      // 4. Second, call the generate API
      const genResponse = await fetch(
        "https://uponlytech.com//uponly_one_realestate_uat_backend/api/letters/generate_welcome_letter.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(generationPayload),
        }
      );

      const genData = await genResponse.json();

      if (!genResponse.ok || !genData.status) {
        throw new Error(
          genData.message || "Error generating the welcome letter"
        );
      }

      // 5. Success - Use the new path directly
      setSnackbarMessage(
        genData.message || "Welcome letter generated successfully"
      );
      setSnackbarSeverity("success");

      // Assuming the response structure is similar to allotment letter
      if (!genData.pdf_path) {
        throw new Error("API succeeded but did not return a PDF path.");
      }

      const fullPdfUrl = "https://uponlytech.com/" + genData.pdf_path;

      setPdfPath(fullPdfUrl);
      setCurrentLetterForModal("welcome");
      setCurrentPlanIdForModal(null); // <-- MODIFIED
      setOpen(true);
      setSnackbarOpen(true);
    } catch (error) {
      setSnackbarMessage(
        error.message || "Error generating the welcome letter"
      );
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setLoading("welcome", false);
    }
  };
  // --- END: REPLACED handleWelcomeLetter ---

  // --- NEW: Function to fetch customer plans ---
  const fetchCustomerPlans = async () => {
    setLoading("plans", true);
    setLoading("demand", true); // Set button to loading
    try {
      const response = await fetch(
        `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/get_customer_plans.php?customer_id=${customerId}`
      );
      const data = await response.json();

      if (!response.ok || data.status !== 200) {
        throw new Error(data.message || "Failed to fetch plans");
      }

      if (data.data?.plans && data.data.plans.length > 0) {
        setPlans(data.data.plans);
        setSelectedPlanId(null); // Reset selection
        setPlansModalOpen(true); // Open the new plans modal
      } else {
        setPlans([]);
        throw new Error("No payment plans found for this customer.");
      }
    } catch (error) {
      setSnackbarMessage(error.message);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setLoading("plans", false);
      setLoading("demand", false); // Stop button loading
    }
  };

  // --- UPDATED: handleDemandLetterClick ---
  const handleDemandLetterClick = () => {
    // This now fetches plans first
    fetchCustomerPlans();
  };

  const handleAllotmentLetterClick = () => {
    setCurrentLetterType("allotment");
    setSignatureOption("unsigned");
    setSignatureModalOpen(true);
  };

  // --- NEW: Handler for the Plans modal "Next" button ---
  const handlePlanModalNext = () => {
    if (!selectedPlanId) {
      setSnackbarMessage("Please select a payment plan.");
      setSnackbarSeverity("warning");
      setSnackbarOpen(true);
      return;
    }
    setPlansModalOpen(false);

    // Now, open the signature modal
    setCurrentLetterType("demand");
    setSignatureOption("unsigned");
    setSignatureModalOpen(true);
  };

  // --- UPDATED: handleSignatureModalNext ---
  const handleSignatureModalNext = () => {
    setSignatureModalOpen(false);
    if (currentLetterType === "demand") {
      // Pass the selectedPlanId to the generation function
      generateDemandLetter(signatureOption, selectedPlanId);
    } else if (currentLetterType === "allotment") {
      generateAllotmentLetter(signatureOption);
    }
    setCurrentLetterType(null);
    setSelectedPlanId(null); // Clear the selected plan
  };

  // --- START: REFACTORED generateDemandLetter ---
  const generateDemandLetter = async (signType, planId) => {
    setDemandLetter(true);
    setWelcomeLetter(false);
    setIntimationOfRegistrationLetter(false);
    setTransferRequestLetter(false);
    setAllotmentLetter(false);
    setLoading("demand", true);

    try {
      // 1. First, fetch customer details to get required IDs
      const detailsResponse = await fetch(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/customer_details/get_customer_details.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ customer_id: customerId }),
        }
      );

      const detailsData = await detailsResponse.json();

      if (
        !detailsResponse.ok ||
        detailsData.status !== 200 ||
        !detailsData.data?.customer_details
      ) {
        throw new Error(
          detailsData.message || "Could not retrieve customer details"
        );
      }

      // 2. Extract the required IDs
      const customerDetails = detailsData.data.customer_details;
      const apiCustomerId = customerDetails.id;
      const apiLeadId = customerDetails.lead_id;

      if (!apiCustomerId || !apiLeadId) {
        throw new Error("Missing required IDs (customer or lead) from customer details");
      }

      // 3. Prepare payload for the generation API
      const isSign = signType === "signed" ? 1 : 0;
      const generationPayload = {
        customer_id: apiCustomerId,
        payment_plan_id: parseInt(planId),
        company_id: 1,
        isSign: isSign,
        emp_id: user.emp_id,
        lead_id: apiLeadId,
      };

      // 4. Second, call the generate API
      const genResponse = await fetch(
        "https://uponlytech.com//uponly_one_realestate_uat_backend/api/letters/generate_demand_letter.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(generationPayload),
        }
      );

      const genData = await genResponse.json();

      if (!genResponse.ok || !genData.status) {
        throw new Error(
          genData.message || "Error generating the demand letter"
        );
      }

      // 5. Success - Use the new path directly
      setSnackbarMessage(
        genData.message || "Demand letter generated successfully"
      );
      setSnackbarSeverity("success");

      if (!genData.pdf_path) {
        throw new Error("API succeeded but did not return a PDF path.");
      }

      // --- FIXED URL as requested ---
      const fullPdfUrl = "https://uponlytech.com/uponly_one_realestate_uat_backend/" + genData.pdf_path;

      setPdfPath(fullPdfUrl);
      setCurrentLetterForModal("demand");
      setCurrentPlanIdForModal(planId); // <-- MODIFIED
      setOpen(true);
      setSnackbarOpen(true);
    } catch (error) {
      setSnackbarMessage(error.message || "Error generating the demand letter");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setLoading("demand", false);
    }
  };
  // --- END: REFACTORED generateDemandLetter ---

  const generateAllotmentLetter = async (signType) => {
    setTransferRequestLetter(false);
    setDemandLetter(false);
    setIntimationOfRegistrationLetter(false);
    setWelcomeLetter(false);
    setAllotmentLetter(true);
    setLoading("allotment", true);

    try {
      // 1. First, fetch customer details to get required IDs
      const detailsResponse = await fetch(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/customer_details/get_customer_details.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ customer_id: customerId }),
        }
      );

      const detailsData = await detailsResponse.json();

      if (
        !detailsResponse.ok ||
        detailsData.status !== 200 ||
        !detailsData.data?.customer_details
      ) {
        throw new Error(
          detailsData.message || "Could not retrieve customer details"
        );
      }

      // 2. Extract the required IDs
      const customerDetails = detailsData.data.customer_details;
      const apiCustomerId = customerDetails.id;
      const apiFlatId = customerDetails.flat;
      const apiLeadId = customerDetails.lead_id;

      if (!apiCustomerId || !apiFlatId || !apiLeadId) {
        throw new Error("Missing required IDs (flat or lead) from customer");
      }

      // 3. Prepare payload for the generation API
      const isSign = signType === "signed" ? 1 : 0;
      const generationPayload = {
        customer_id: apiCustomerId,
        flat_id: parseInt(apiFlatId),
        company_id: 1,
        emp_id: user.emp_id,
        lead_id: apiLeadId,
        isSign: isSign,
      };

      // 4. Second, call the generate API
      const genResponse = await fetch(
        "https://uponlytech.com//uponly_one_realestate_uat_backend/api/letters/generate_allotment_letter.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(generationPayload),
        }
      );

      const genData = await genResponse.json();

      if (!genResponse.ok || !genData.status) {
        throw new Error(
          genData.message || "Error generating the allotment letter"
        );
      }

      // 5. Success - Use the new path directly
      setSnackbarMessage(
        genData.message || "Allotment letter generated successfully"
      );
      setSnackbarSeverity("success");

      if (!genData.pdf_path) {
        throw new Error("API succeeded but did not return a PDF path.");
      }

      // --- URL as per original code ---
      const fullPdfUrl = "https://uponlytech.com/" + genData.pdf_path;

      setPdfPath(fullPdfUrl);
      setCurrentLetterForModal("allotment");
      setCurrentPlanIdForModal(null); // <-- MODIFIED
      setOpen(true);
      setSnackbarOpen(true);
    } catch (error) {
      setSnackbarMessage(
        error.message || "Error generating the allotment letter"
      );
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setLoading("allotment", false);
    }
  };

  const handleIntimationOfRegistrationLetter = async () => {
    // ... (your existing code)
  };
  const handleTransferRequestLetter = async () => {
    // ... (your existing code)
  };

  // --- UPDATED: Removed demandLetter logic from this function ---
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

      if (data.data) {
        // These are now only used for the letter types that
        // use the indirect "generate then fetch" model
        if (welcomeLetter)
          setPdfPath(data.data.welcomeletter?.[0]?.pdf_path || "");
        if (intimationOfRegistrationLetter)
          setPdfPath(
            data.data.registration_intimation_letter?.[0]?.pdf_path || ""
          );
        if (transferRequestLetter)
          setPdfPath(data.data.transfer_letter?.[0]?.pdf_path || "");
        if (allotmentLetter)
          setPdfPath(data.data.allotmentletter?.[0]?.pdf_path || "");
      } else {
        throw new Error(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Reusable components (matching other components style)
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

  const DocumentCard = ({
    icon,
    title,
    description,
    onClick,
    loading,
    color,
    bgColor,
  }) => (
    <Card
      sx={{
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        borderRadius: "16px",
        border: "1px solid rgba(0, 0, 0, 0.04)",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
        transition: "all 0.3s ease",
        cursor: loading ? "not-allowed" : "pointer",
        height: "100%",
        opacity: loading ? 0.7 : 1,
        "&:hover": loading
          ? {}
          : {
              transform: "translateY(-4px)",
              boxShadow: "0 12px 32px rgba(0, 0, 0, 0.15)",
              borderColor: color,
            },
      }}
      onClick={loading ? undefined : onClick}
    >
      <CardContent sx={{ padding: "24px !important", textAlign: "center" }}>
        <Box
          sx={{
            backgroundColor: bgColor,
            borderRadius: "16px",
            padding: "16px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "16px",
            transition: "all 0.3s ease",
          }}
        >
          {loading ? (
            <CircularProgress size={32} sx={{ color: color }} />
          ) : (
            React.cloneElement(icon, {
              sx: { fontSize: "32px", color: color },
            })
          )}
        </Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "700",
            color: "#333",
            marginBottom: "8px",
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#666",
            lineHeight: 1.5,
            marginBottom: "16px",
          }}
        >
          {description}
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            color: color,
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          <FileDownloadIcon sx={{ fontSize: "16px" }} />
          {/* --- Updated text for agreement letter --- */}
          {title === "Agreement Letter" ? "View Document" : (loading ? "Loading..." : "Generate & Share")}
        </Box>
      </CardContent>
    </Card>
  );

  const letterButtons = [
    {
      title: "Welcome Letter",
      description: "Official welcome document for new customers",
      onClick: handleWelcomeLetter,
      loading: loadingStates.welcome,
      icon: <ArticleIcon />,
      color: "#4caf50",
      bgColor: "#f0f9f0",
    },
    {
      title: "Demand Letter",
      description: "Payment demand notice for outstanding amounts",
      onClick: handleDemandLetterClick,
      loading: loadingStates.demand,
      icon: <CurrencyRupeeIcon />,
      color: "#ff9800",
      bgColor: "#fff8e1",
    },
    {
      title: "Allotment Letter",
      description: "Generate and manage customer allotment letters",
      onClick: handleAllotmentLetterClick,
      loading: loadingStates.allotment,
      icon: <AssignmentIcon />,
      color: "#2196f3",
      bgColor: "#e3f2fd",
    },
    // --- NEW AGREEMENT LETTER ---
    {
      title: "Agreement Letter",
      description: "View the official sales agreement document",
      onClick: () => {
        // Does nothing as requested
        console.log("Agreement letter clicked - no action configured.");
      }, 
      loading: loadingStates.agreement,
      icon: <RequestPageIcon />,
      color: "#9c27b0", // Purple
      bgColor: "#f9f0fb", // Light purple
    },
  ];

  // --- Helper to format currency ---
  const formatCurrency = (num) => {
    if (typeof num === "undefined" || num === null) return "N/A";
    const number = Number(num);
    if (isNaN(number)) return "N/A";
    return number.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    });
  };

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        open={SnackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={SnackbarSeverity}
          sx={{ width: "100%" }}
        >
          {SnackbarMessage}
        </Alert>
      </Snackbar>

      {/* --- MODIFIED PdfModal --- */}
      <PdfModal
        open={open}
        handleClose={() => {
          setIntimationOfRegistrationLetter(false);
          setDemandLetter(false);
          setWelcomeLetter(false);
          setTransferRequestLetter(false);
          setAllotmentLetter(false);
          setPdfPath("");
          setOpen(false);
          setCurrentLetterForModal(null);
          setCurrentPlanIdForModal(null); // <-- MODIFIED
        }}
        pdfUrl={pdfPath}
        letterType={currentLetterForModal}
        customerId={customerId}
        planId={currentPlanIdForModal} // <-- MODIFIED
      />

      {/* --- NEW: Plans Modal --- */}
      <Dialog
        open={plansModalOpen}
        onClose={() => setPlansModalOpen(false)}
        maxWidth="sm" // Wider for plan details
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
          },
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <PaymentIcon color="primary" />
            <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
              Select Payment Plan
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ p: 2, pt: 1, maxHeight: "60vh" }}>
          <Divider sx={{ mb: 2.5 }} />

          {loadingStates.plans ? (
            <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <FormControl component="fieldset" sx={{ width: "100%" }}>
              <RadioGroup
                aria-label="plan-option"
                name="plan-option"
                value={selectedPlanId || ""}
                onChange={(e) => setSelectedPlanId(e.target.value)}
                sx={{ gap: 1.5 }}
              >
                {plans.map((plan) => (
                  <Paper
                    key={plan.id}
                    variant="outlined"
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      borderColor:
                        selectedPlanId == plan.id ? "primary.main" : "divider",
                      boxShadow:
                        selectedPlanId == plan.id
                          ? (theme) => `0 0 0 1px ${theme.palette.primary.main}`
                          : "none",
                      cursor: "pointer",
                    }}
                    // Allow clicking the whole paper to select
                    onClick={() => setSelectedPlanId(plan.id.toString())}
                  >
                    <FormControlLabel
                      value={plan.id.toString()}
                      control={<Radio />}
                      label={
                        <Box sx={{ ml: 1, width: "100%" }}>
                          <Typography
                            sx={{
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "1rem",
                            }}
                          >
                            {plan.title}
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{ color: "text.secondary", mt: 0.5 }}
                          >
                            Due: {plan.estimated_date} | Status:{" "}
                            <Box
                              component="span"
                              sx={{
                                fontWeight: "bold",
                                color:
                                  plan.status === "Pending"
                                    ? "warning.main"
                                    : "success.main",
                              }}
                            >
                              {plan.status}
                            </Box>
                          </Typography>
                          
                          {/* --- FIXED GRID LAYOUT --- */}
                          <Grid container spacing={1} sx={{ mt: 1 }}>
                            <Grid item xs={4} sm={4}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: 'block', textAlign: 'left' }}
                              >
                                Amount
                              </Typography>
                              <Typography variant="body2" sx={{ fontWeight: 500, textAlign: 'left' }}>
                                ₹{formatCurrency(plan.amount)}
                              </Typography>
                            </Grid>
                            <Grid item xs={4} sm={4}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: 'block', textAlign: 'left' }}
                              >
                                GST
                              </Typography>
                              <Typography variant="body2" sx={{ fontWeight: 500, textAlign: 'left' }}>
                                ₹{formatCurrency(plan.gst_amount)}
                              </Typography>
                            </Grid>
                            <Grid item xs={4} sm={4}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: 'block', textAlign: 'left' }}
                              >
                                Total Amount
                              </Typography>
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: 600, color: "primary.main", textAlign: 'left' }}
                              >
                                ₹{formatCurrency(plan.total_amount)}
                              </Typography>
                            </Grid>
                          </Grid>
                          {/* --- END OF FIXED GRID --- */}
                        </Box>
                      }
                      sx={{ width: "100%", alignItems: "flex-start", ml: -1 }}
                    />
                  </Paper>
                ))}
              </RadioGroup>
            </FormControl>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2.5, pt: 1 }}>
          <Button
            onClick={() => setPlansModalOpen(false)}
            variant="text"
            sx={{ color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handlePlanModalNext}
            variant="contained"
            disableElevation
            disabled={!selectedPlanId || loadingStates.plans} // Disable if no selection or loading
            sx={{ borderRadius: 2 }}
          >
            Next
          </Button>
        </DialogActions>
      </Dialog>
      {/* --- END OF Plans Modal --- */}

      {/* --- Signature Dialog Box --- */}
      <Dialog
        open={signatureModalOpen}
        onClose={() => setSignatureModalOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4, // More rounded corners
          },
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <ListAltIcon color="primary" />
            <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
              Select Document Type
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ p: 2, pt: 1 }}>
          <Divider sx={{ mb: 2.5 }} />

          <FormControl component="fieldset" sx={{ width: "100%" }}>
            <RadioGroup
              aria-label="signature-option"
              name="signature-option"
              value={signatureOption}
              onChange={(e) => setSignatureOption(e.target.value)}
              sx={{ gap: 1.5 }} // Spacing between options
            >
              {/* --- Option 1: Unsigned (Simple) --- */}
              <FormControlLabel
                value="unsigned"
                control={<Radio />}
                label={
                  <Box sx={{ ml: 1 }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        color: "text.primary",
                        fontSize: "1rem",
                      }}
                    >
                      Unsigned Document
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      A standard, draft version.
                    </Typography>
                  </Box>
                }
              />

              {/* --- Option 2: Signed (Simple) --- */}
              <FormControlLabel
                value="signed"
                control={<Radio />}
                label={
                  <Box sx={{ ml: 1 }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        color: "text.primary",
                        fontSize: "1rem",
                      }}
                    >
                      Signed Document
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      An official, e-signed version.
                    </Typography>
                  </Box>
                }
              />
            </RadioGroup>
          </FormControl>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, pt: 1 }}>
          <Button
            onClick={() => setSignatureModalOpen(false)}
            variant="text"
            sx={{ color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSignatureModalNext}
            variant="contained"
            disableElevation
            sx={{ borderRadius: 2 }}
          >
            Next
          </Button>
        </DialogActions>
      </Dialog>
      {/* --- END OF Signature Dialog --- */}

      <Box>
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
          <CloudDownloadIcon sx={{ color: "#667eea", fontSize: "32px" }} />
          Document Downloads & Share
        </Typography>

        <SectionCard
          title="Available Documents"
          icon={<DescriptionIcon sx={{ fontSize: "24px" }} />}
          gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        >
          <Typography
            variant="body1"
            sx={{
              color: "#666",
              marginBottom: "24px",
              textAlign: "center",
              fontSize: "16px",
            }}
          >
            Generate and download official documents for this booking
          </Typography>

          <Grid container spacing={3}>
            {letterButtons.map((button, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <DocumentCard {...button} />
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: "12px",
              backgroundColor: "#f0f4ff",
              border: "1px solid #e0e7ff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
            }}
          >
            <SecurityIcon sx={{ color: "#667eea" }} />
            <Typography
              variant="body2"
              sx={{
                color: "#667eea",
                fontWeight: 600,
              }}
            >
              Documents are generated based on current booking data and are
              legally compliant
            </Typography>
          </Box>
        </SectionCard>
      </Box>
    </>
  );
};

export default DownloadLetter;