import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const DeleteParkingSlot = ({ open, handleClose, parkingId, onDeleteSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleDeleteSlot = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/inventory/parking/parking_api.php?id=${parkingId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (response.ok && result.message === "Parking detail deleted successfully.") {
        setSnackbar({
          open: true,
          message: "Slot deleted successfully.",
          severity: "success",
        });
        
        // Close the modal after a short delay
        setTimeout(() => {
          handleClose();
          if (onDeleteSuccess) {
            onDeleteSuccess();
          }
        }, 500);
      } else {
        throw new Error(result.message || "Failed to delete parking slot");
      }
    } catch (error) {
      console.error("Error deleting parking slot:", error);
      setSnackbar({
        open: true,
        message: error.message || "Failed to delete slot. Please try again.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleNoClick = () => {
    handleClose();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={!loading ? handleClose : undefined}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "16px",
            padding: "8px",
          },
        }}
      >
        <DialogTitle>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <WarningAmberIcon
              sx={{
                fontSize: "40px",
                color: "#f5576c",
              }}
            />
            <Typography
              sx={{
                fontSize: "24px",
                fontWeight: "600",
                color: "#333",
              }}
            >
              Delete Parking Slot
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Typography
            sx={{
              fontSize: "16px",
              color: "#666",
              marginTop: "8px",
            }}
          >
            Are you sure you want to delete this slot?
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              color: "#999",
              marginTop: "8px",
              fontStyle: "italic",
            }}
          >
            This action cannot be undone.
          </Typography>
        </DialogContent>

        <DialogActions
          sx={{
            padding: "16px 24px",
            gap: 2,
          }}
        >
          <Button
            onClick={handleNoClick}
            disabled={loading}
            variant="outlined"
            sx={{
              minWidth: "100px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: "600",
              borderColor: "#999",
              color: "#666",
              "&:hover": {
                borderColor: "#666",
                backgroundColor: "#f5f5f5",
              },
            }}
          >
            No
          </Button>
          <Button
            onClick={handleDeleteSlot}
            disabled={loading}
            variant="contained"
            sx={{
              minWidth: "100px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: "600",
              backgroundColor: "#f5576c",
              "&:hover": {
                backgroundColor: "#d9455a",
              },
            }}
          >
            {loading ? (
              <CircularProgress size={24} sx={{ color: "white" }} />
            ) : (
              "Yes"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default DeleteParkingSlot;