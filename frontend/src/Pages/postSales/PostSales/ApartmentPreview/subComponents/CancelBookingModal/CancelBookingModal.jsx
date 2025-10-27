// CancelBookingModal.jsx
import React from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
  Box,
  useMediaQuery,
  useTheme,
  InputAdornment,
  CircularProgress,
  Grid,
  Tooltip,
} from "@mui/material";
import Slide from "@mui/material/Slide";
import { styled, keyframes } from "@mui/system";
import ClearIcon from "@mui/icons-material/Clear";
import InfoIcon from "@mui/icons-material/Info";
import MoneyIcon from "@mui/icons-material/Money";
import CommentIcon from "@mui/icons-material/Comment";
import axios from "axios";
import { useDispatch } from "react-redux";
import BlockDotLottieComponent from "./SubmitLootie";

// Animation for button hover
const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(110, 118, 229, 0.7);
  }
  70% {
      box-shadow: 0 0 0 10px rgba(110, 118, 229, 0);
  }
  100% {
      box-shadow: 0 0 0 0 rgba(110, 118, 229, 0);
  }
`;

// Transition component for smooth dialog animation
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// Styled components for consistent and enhanced styling
const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiPaper-root": {
    border: "2px solid #6E76E5",
    borderRadius: "20px",
    padding: theme.spacing(3),
    width: "100%",
    maxWidth: "700px",
    boxShadow: "0 12px 24px rgba(0, 0, 0, 0.2)",
    background: "linear-gradient(145deg, #FFFFFF, #F0F4FF)",
    position: "relative",
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#6E76E5",
  color: "#fff",
  borderTopLeftRadius: "18px",
  borderTopRightRadius: "18px",
  paddingBottom: theme.spacing(1),
}));

const CustomButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(45deg, #6E76E5 30%, #8C8EF5 90%)",
  color: "#fff",
  padding: theme.spacing(1.2, 5),
  borderRadius: "12px",
  fontSize: "16px",
  fontWeight: "700",
  transition: "transform 0.2s, background 0.3s",
  "&:hover": {
    background: "linear-gradient(45deg, #8C8EF5 30%, #6E76E5 90%)",
    transform: "scale(1.05)",
  },
  "&:disabled": {
    background: "gray",
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(2),
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    backgroundColor: "#fff",
    "& fieldset": {
      borderColor: "#ccc",
    },
    "&:hover fieldset": {
      borderColor: "#6E76E5",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#6E76E5",
    },
  },
}));

const ErrorText = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
  marginBottom: theme.spacing(2),
}));

const SuccessBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "300px",
  animation: `${pulse} 2s infinite`,
}));

const CancelBookingModal = ({
  open,
  handleClose,
  property_id, // Passed as prop
  wing_id, // Passed as prop
  flat_id, // Passed as prop
}) => {
  const [reason, setReason] = React.useState("");
  const [cancellationCharges, setCancellationCharges] = React.useState("");
  const [remarks, setRemarks] = React.useState("");
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false); // For API call loading state
  const [error, setError] = React.useState(null); // To capture any API errors

  const dispatch = useDispatch();

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleSubmit = async () => {
    // Basic Frontend Validation
    if (!reason.trim()) {
      setError("Please provide a reason for cancellation.");
      return;
    }
    if (!cancellationCharges.trim()) {
      setError("Please enter the cancellation charges.");
      return;
    }
    if (!remarks.trim()) {
      setError("Please enter your remarks.");
      return;
    }

    setError(null); // Reset any existing errors
    setIsLoading(true);

    // Prepare the payload
    const payload = {
      property_id: property_id.toString(),
      wing_id: wing_id.toString(),
      flat_id: flat_id.toString(),
      cancel_reason: reason.trim(),
      cancellation_charges: cancellationCharges.trim(),
      remarks: remarks.trim(),
    };

    try {
      const response = await axios.post(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/Practice/add_cancelBooking.php",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Assuming the API returns a status field to indicate success
      if (response.data.status === "success") {
        setIsSubmitted(true);
        // Optionally reset form fields
        setReason("");
        setCancellationCharges("");
        setRemarks("");
        // Dispatch a Redux action if needed
        dispatch({ type: "CANCEL_BOOKING_SUCCESS", payload: response.data });
      } else {
        // Handle API errors
        setError(
          response.data.message || "Failed to cancel booking. Please try again."
        );
      }
    } catch (err) {
      console.error("Error submitting cancellation:", err);
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
      // Close the modal after a delay if submission is successful
      if (isSubmitted) {
        setTimeout(() => {
          setIsSubmitted(false);
          handleClose();
        }, 3000); // Adjust the delay as needed
      }
    }
  };

  // Reset error when modal is reopened
  React.useEffect(() => {
    if (open) {
      setError(null);
    }
  }, [open]);

  return (
    <StyledDialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      aria-describedby="cancel-booking-dialog-description"
      fullScreen={fullScreen}
    >
      <StyledDialogTitle>
        <Typography
          variant="h5"
          component="div"
          sx={{ fontFamily: "'Roboto Slab', serif" }}
        >
          Cancel Booking
        </Typography>
        <IconButton
          onClick={handleClose}
          aria-label="close modal"
          sx={{ color: "#fff" }}
        >
          <ClearIcon />
        </IconButton>
      </StyledDialogTitle>

      {isSubmitted ? (
        <DialogContent>
          <SuccessBox>
            <BlockDotLottieComponent text="Booking Cancelled Successfully" />
            <Typography variant="h6" mt={2} color="#6E76E5">
              Thank you!
            </Typography>
          </SuccessBox>
        </DialogContent>
      ) : (
        <>
          <DialogContent>
            <Grid container spacing={2}>
              {/* Display error message if any */}
              {error && (
                <Grid item xs={12}>
                  <ErrorText variant="body2">{error}</ErrorText>
                </Grid>
              )}

              {/* Reason Field */}
              <Grid item xs={12}>
                <Tooltip title="Please provide a valid reason for cancellation.">
                  <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                    Reason
                  </Typography>
                </Tooltip>
                <StyledTextField
                  variant="outlined"
                  placeholder="Enter reason for cancellation"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  size="medium"
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <InfoIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Cancellation Charges Field */}
              <Grid item xs={12}>
                <Tooltip title="Enter the applicable cancellation charges.">
                  <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                    Cancellation Charges
                  </Typography>
                </Tooltip>
                <StyledTextField
                  variant="outlined"
                  placeholder="Enter amount"
                  required
                  value={cancellationCharges}
                  onChange={(e) => {
                    const reg = /^[0-9.,]*$/;
                    if (reg.test(e.target.value) || e.target.value === "") {
                      setCancellationCharges(e.target.value);
                    }
                  }}
                  size="medium"
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MoneyIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Remarks Field */}
              <Grid item xs={12}>
                <Tooltip title="Provide any additional remarks regarding the cancellation.">
                  <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                    Remark
                  </Typography>
                </Tooltip>
                <StyledTextField
                  variant="outlined"
                  multiline
                  minRows={4}
                  maxRows={8}
                  placeholder="Enter your remarks"
                  required
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  size="medium"
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CommentIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions
            sx={{
              justifyContent: "center",
              padding: theme.spacing(3, 2),
            }}
          >
            <CustomButton
              onClick={handleSubmit}
              variant="contained"
              disabled={isLoading}
              aria-label="submit cancellation"
            >
              {isLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Submit Cancellation"
              )}
            </CustomButton>
          </DialogActions>
        </>
      )}
    </StyledDialog>
  );
};

export default CancelBookingModal;
