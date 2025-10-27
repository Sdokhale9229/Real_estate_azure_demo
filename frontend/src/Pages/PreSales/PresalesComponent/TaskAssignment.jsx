import React, { useEffect, useState, useMemo } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  TextField,
  Button,
  Typography,
  IconButton,
  Grow,
} from "@mui/material";
import {
  Close as CloseIcon,
  Comment as CommentIcon,
  CheckCircle as CheckCircleIcon,
  Assignment as AssignmentIcon,
} from "@mui/icons-material";
import LinearLoader from "./Loader.jsx";
import { useWidthContext } from "../../../context/widthContext.jsx";
import { useReassignContext } from "./preSales_Context/ReassignContext.jsx";
import Selector from "./Selector.jsx";
import toast from "react-hot-toast";

// Transition component for smooth dialog animation
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Grow in direction="up" ref={ref} {...props} />;
});

// Success Page Component
const TaskAssignmentSuccessPage = ({ comment }) => (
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
      {/* Success Animation */}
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

        {/* Ripple Effect */}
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

      {/* Success Message */}
      <Box>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: "#059669",
            mb: 1,
          }}
        >
          🎉 Task Assigned Successfully!
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#6B7280",
            maxWidth: "300px",
            lineHeight: 1.6,
            mb: 2,
          }}
        >
          The task has been successfully assigned with your comment.
        </Typography>

        {comment && (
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
              sx={{
                color: "#6B7280",
                fontStyle: "italic",
                fontSize: "14px",
              }}
            >
              Comment: "{comment}"
            </Typography>
          </Box>
        )}
      </Box>

      {/* Floating Elements */}
      <Box
        sx={{
          position: "absolute",
          top: "20px",
          right: "20px",
          opacity: 0.6,
          animation: "float 3s ease-in-out infinite",
        }}
      >
        <AssignmentIcon sx={{ fontSize: "24px", color: "#6E76E5" }} />
      </Box>
    </Box>
  </DialogContent>
);

const TaskAssignmentModal = ({ open, onClose, onSave }) => {
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { screenWidth } = useWidthContext();

  useEffect(() => {
    if (open) {
      // Reset states when modal opens
      setIsSuccess(false);
      setComment("");
    }
  }, [open]);

  const handleCommentChange = (e) => {
    setComment(e.target.value);
  };

  const handleSave = () => {
    if (comment.length === 0) {
      toast.error("Please enter a comment");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      onSave(comment);
      setLoading(false);
      setIsSuccess(true);

      // Auto close after 3 seconds
      setTimeout(() => {
        handleModalClose();
      }, 3000);
    }, 5000);
  };

  const handleModalClose = () => {
    if (!loading) {
      onClose();
      // Reset states
      setIsSuccess(false);
      setComment("");
    }
  };

  // Dialog paper props matching design system
  const dialogProps = useMemo(
    () => ({
      sx: {
        border: "1px solid rgba(110, 118, 229, 0.3)",
        borderTop: "10px solid #6E76E5",
        borderRadius: "16px",
        fontFamily: "Montserrat",
        width: isSuccess
          ? screenWidth > 480
            ? "500px"
            : "400px"
          : screenWidth > 480
          ? "400px"
          : "350px",
        maxWidth: "90vw",
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        boxShadow:
          "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(110, 118, 229, 0.1)",
      },
    }),
    [screenWidth, isSuccess]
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

  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleModalClose}
      PaperProps={dialogProps}
      BackdropProps={backdropProps}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={titleStyles}>
        <Typography variant="h5" fontWeight={600}>
          📋 Assign Task
        </Typography>
        <IconButton onClick={handleModalClose} disabled={loading}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {isSuccess ? (
        <TaskAssignmentSuccessPage comment={comment} />
      ) : (
        <>
          <DialogContent sx={{ p: 3 }}>
            <Box sx={formContainerStyles}>
              {/* Comment Field */}
              <Box sx={{ mb: 2 }}>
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
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      color: "#6E76E5",
                      fontSize: "18px",
                    }}
                  >
                    <CommentIcon />
                  </Box>
                  Comment
                  <sup style={{ color: "#EF4444" }}>*</sup>
                </Typography>
                <TextField
                  name="comment"
                  value={comment || ""}
                  onChange={handleCommentChange}
                  fullWidth
                  multiline
                  rows={4}
                  placeholder="Enter task details and instructions..."
                  size="small"
                  sx={textFieldStyles}
                  error={comment.length === 0 && comment !== ""}
                  helperText={
                    comment.length === 0 && comment !== ""
                      ? "Comment is required"
                      : ""
                  }
                />
              </Box>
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
                  Assigning task...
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
                  sx={{
                    ...submitButtonStyles,
                    minWidth: screenWidth > 480 ? "120px" : "100px",
                    fontSize: screenWidth > 480 ? "16px" : "14px",
                  }}
                  size={screenWidth > 480 ? "medium" : "small"}
                >
                  Assign
                </Button>
                <Button
                  onClick={handleModalClose}
                  variant="outlined"
                  disabled={loading}
                  sx={{
                    ...cancelButtonStyles,
                    minWidth: screenWidth > 480 ? "120px" : "100px",
                    fontSize: screenWidth > 480 ? "16px" : "14px",
                  }}
                  size={screenWidth > 480 ? "medium" : "small"}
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

// Styles matching design system
const titleStyles = {
  bgcolor: "rgba(248, 249, 255, 0.8)",
  backdropFilter: "blur(10px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: "1px solid rgba(229, 231, 235, 0.5)",
  py: 2,
};

const formContainerStyles = {
  mt: 1,
};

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
  fontWeight: 600,
  boxShadow: "0 4px 12px rgba(110, 118, 229, 0.3)",
  "&:hover": {
    bgcolor: "#5A63D1",
    boxShadow: "0 6px 16px rgba(110, 118, 229, 0.4)",
  },
  "&:disabled": {
    bgcolor: "#C4C4C4",
    boxShadow: "none",
  },
};

const cancelButtonStyles = {
  borderRadius: "12px",
  borderColor: "#D1D5DB",
  color: "#374151",
  py: 1.5,
  fontWeight: 600,
  backgroundColor: "rgba(255, 255, 255, 0.8)",
  "&:hover": {
    borderColor: "#6E76E5",
    backgroundColor: "rgba(110, 118, 229, 0.05)",
  },
  "&:disabled": {
    borderColor: "#E5E7EB",
    color: "#9CA3AF",
  },
};

const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#FFFFFF",
    transition: "all 0.2s ease-in-out",
    "& fieldset": {
      borderColor: "#D1D5DB",
      borderWidth: "1.5px",
    },
    "&:hover fieldset": {
      borderColor: "#6E76E5",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#6E76E5",
      borderWidth: "2px",
    },
    "&.Mui-error fieldset": {
      borderColor: "#EF4444",
    },
  },
  "& .MuiInputBase-input": {
    padding: "12px 14px",
  },
  "& .MuiInputBase-inputMultiline": {
    padding: "12px 14px",
    lineHeight: "1.5",
  },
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
    
    @keyframes successPulse {
      0%, 100% {
        transform: scale(1);
        box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
      }
      50% {
        transform: scale(1.05);
        box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4);
      }
    }
    
    @keyframes checkmark {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      50% {
        transform: scale(1.2);
        opacity: 1;
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    @keyframes ripple {
      0% {
        transform: scale(1);
        opacity: 1;
      }
      100% {
        transform: scale(1.8);
        opacity: 0;
      }
    }
    
    @keyframes float {
      0%, 100% {
        transform: translateY(0px);
        opacity: 0.6;
      }
      50% {
        transform: translateY(-10px);
        opacity: 1;
      }
    }
  `;

  if (
    !document.head.querySelector("style[data-task-assignment-modal-animations]")
  ) {
    styleSheet.setAttribute("data-task-assignment-modal-animations", "true");
    document.head.appendChild(styleSheet);
  }
}

export default TaskAssignmentModal;
