import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  Typography,
  Slide,
  IconButton,
  Box,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { PropagateLoader } from "react-spinners";
import API from "../../call_api/BaseURL";
import ChannelPartnerDeletedPage from "./ChannelPartnerDeletedPage";
import toast from "react-hot-toast";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const DeleteChannelPartnerModal = ({
  open,
  handleClose,
  partnerId,
  onSuccess,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Simulate initial loading for consistency
  useEffect(() => {
    if (open) {
      setInitialLoading(true);
      const timer = setTimeout(() => {
        setInitialLoading(false);
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [open]);

  const handleDelete = async () => {
    setLoading(true);

    try {
      const response = await fetch(API.deleteChannelPartner, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ partner_id: partnerId }),
      });

      const result = await response.json();
      if (result.status) {
        console.log("Broker deleted successfully:", result);
        setIsSubmitted(true);

        if (onSuccess) {
          onSuccess(result);
        }

        toast.success("Broker deleted successfully!");

        setTimeout(() => {
          handleModalClose();
          setIsSubmitted(false);
        }, 3000);
      } else {
        console.error("Failed to delete broker:", result.message);
        toast.error(result.message || "Failed to delete Broker.");
      }
    } catch (error) {
      console.error("Error deleting broker:", error);
      toast.error("An error occurred while deleting the broker.");
    } finally {
      setLoading(false);
    }
  };

  // Close handler with cleanup
  const handleModalClose = useCallback(() => {
    if (!loading) {
      handleClose();
      setIsSubmitted(false);
    }
  }, [loading, handleClose]);

  // Dialog paper props with modern styling
  const dialogProps = useMemo(
    () => ({
      sx: {
        border: "1px solid rgba(239, 68, 68, 0.3)",
        borderTop: "10px solid #EF4444",
        borderRadius: "16px",
        fontFamily: "Montserrat",
        width: isSubmitted ? "600px" : "500px",
        maxWidth: "600px",
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        boxShadow:
          "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(239, 68, 68, 0.1)",
      },
    }),
    [isSubmitted]
  );

  // Backdrop props for blur effect
  const backdropProps = useMemo(
    () => ({
      sx: {
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
      },
    }),
    []
  );

  // Modern title styles
  const titleStyles = {
    bgcolor: "rgba(254, 242, 242, 0.8)",
    backdropFilter: "blur(10px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid rgba(229, 231, 235, 0.5)",
    py: 2,
  };

  // Button styles
  const deleteButtonStyles = {
    minWidth: "120px",
    borderRadius: "12px",
    bgcolor: "#EF4444",
    py: 1.5,
    fontSize: "14px",
    fontWeight: 600,
    boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
    "&:hover": {
      bgcolor: "#DC2626",
      boxShadow: "0 6px 16px rgba(239, 68, 68, 0.4)",
    },
    "&:disabled": {
      bgcolor: "#C4C4C4",
    },
  };

  const cancelButtonStyles = {
    minWidth: "120px",
    borderRadius: "12px",
    borderColor: "#6B7280",
    color: "#6B7280",
    py: 1.5,
    fontSize: "14px",
    fontWeight: 600,
    "&:hover": {
      borderColor: "#4B5563",
      color: "#4B5563",
      bgcolor: "rgba(107, 114, 128, 0.05)",
    },
  };

  // Initial loading screen
  if (initialLoading) {
    return (
      <Dialog
        open={open}
        onClose={handleModalClose}
        TransitionComponent={Transition}
        PaperProps={dialogProps}
        BackdropProps={backdropProps}
      >
        <DialogTitle sx={titleStyles}>
          <Typography variant="h5" fontWeight={600} color="#EF4444">
            Delete Broker
          </Typography>
          <IconButton onClick={handleModalClose}>
            <ClearIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "200px",
              textAlign: "center",
            }}
          >
            {/* Animated loader */}
            <Box
              sx={{
                position: "relative",
                mb: 3,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "60px",
                  height: "60px",
                  border: "3px solid #FEE2E2",
                  borderTop: "3px solid #EF4444",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite",
                },
              }}
            >
              <Box
                sx={{
                  width: "60px",
                  height: "60px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                }}
              >
                🗑️
              </Box>
            </Box>

            {/* Loading text with animation */}
            <Typography
              variant="h6"
              sx={{
                mb: 1,
                color: "#EF4444",
                fontWeight: 600,
                animation: "pulse 2s ease-in-out infinite",
              }}
            >
              Preparing Deletion
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#6B7280",
                maxWidth: "250px",
                lineHeight: 1.5,
              }}
            >
              Loading confirmation dialog...
            </Typography>

            {/* Progress dots */}
            <Box
              sx={{
                display: "flex",
                gap: 1,
                mt: 3,
                "& > div": {
                  width: "6px",
                  height: "6px",
                  backgroundColor: "#EF4444",
                  borderRadius: "50%",
                  animation: "bounce 1.4s ease-in-out infinite both",
                },
                "& > div:nth-of-type(1)": { animationDelay: "-0.32s" },
                "& > div:nth-of-type(2)": { animationDelay: "-0.16s" },
              }}
            >
              <div></div>
              <div></div>
              <div></div>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog
      open={open}
      onClose={!isSubmitted ? handleModalClose : undefined}
      TransitionComponent={Transition}
      aria-describedby="alert-dialog-slide-delete-channel-partner"
      PaperProps={dialogProps}
      BackdropProps={backdropProps}
    >
      <DialogTitle sx={titleStyles}>
        <Typography
          variant="h5"
          fontWeight={600}
          color={isSubmitted ? "#10B981" : "#EF4444"}
        >
          {isSubmitted ? "Deleted Successfully" : "Confirm Deletion"}
        </Typography>
        {!isSubmitted && (
          <IconButton onClick={handleModalClose} disabled={loading}>
            <ClearIcon sx={{ cursor: "pointer" }} />
          </IconButton>
        )}
      </DialogTitle>

      {isSubmitted ? (
        <ChannelPartnerDeletedPage />
      ) : (
        <>
          <DialogContent sx={{ p: 4, textAlign: "center" }}>
            {/* Warning Icon */}
            <Box
              sx={{
                mb: 3,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  bgcolor: "rgba(239, 68, 68, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "32px",
                  animation: loading ? "pulse 1s ease-in-out infinite" : "none",
                }}
              >
                ⚠️
              </Box>
            </Box>

            <Typography
              variant="h6"
              fontWeight={600}
              mb={2}
              sx={{ color: "#374151" }}
            >
              Are you sure you want to delete this broker ?
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#6B7280",
                lineHeight: 1.6,
                mb: 1,
              }}
            >
              This action cannot be undone. The broker details will be
              permanently removed from the system.
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#9CA3AF",
                fontSize: "13px",
              }}
            >
              All associated data and records will be deleted.
            </Typography>
          </DialogContent>

          <DialogActions
            sx={{
              justifyContent: "center",
              p: 3,
              pt: 1,
              borderTop: "1px solid rgba(229, 231, 235, 0.5)",
              bgcolor: "rgba(250, 250, 250, 0.8)",
              backdropFilter: "blur(10px)",
              gap: 2,
            }}
          >
            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                <PropagateLoader color="#EF4444" size={8} />
              </Box>
            ) : (
              <>
                <Button
                  variant="contained"
                  onClick={handleDelete}
                  disabled={loading}
                  sx={deleteButtonStyles}
                >
                  Delete
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleModalClose}
                  disabled={loading}
                  sx={cancelButtonStyles}
                >
                  Cancel
                </Button>
              </>
            )}
          </DialogActions>
        </>
      )}
    </Dialog>
  );
};

// Add animations to the document head
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes spin {
      0% { transform: translate(-50%, -50%) rotate(0deg); }
      100% { transform: translate(-50%, -50%) rotate(360deg); }
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }
    
    @keyframes bounce {
      0%, 80%, 100% {
        transform: scale(0.6);
        opacity: 0.5;
      }
      40% {
        transform: scale(1);
        opacity: 1;
      }
    }
  `;

  if (
    !document.head.querySelector(
      "style[data-delete-channel-partner-modal-animations]"
    )
  ) {
    styleSheet.setAttribute(
      "data-delete-channel-partner-modal-animations",
      "true"
    );
    document.head.appendChild(styleSheet);
  }
}

export default DeleteChannelPartnerModal;
