import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  CircularProgress,
  IconButton,
  Box,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";

const API_BASE_URL = "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/gst/tax_rates.php";

export default function EditGSTDetails({ open, onClose, recordId, onUpdateSuccess }) {
  const [gstinNumber, setGstinNumber] = useState("");
  const [gstPercentage, setGstPercentage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  // Fetch GST record details when modal opens
  useEffect(() => {
    if (open && recordId) {
      fetchGSTDetails();
    }
  }, [open, recordId]);

  const fetchGSTDetails = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}?id=${recordId}`, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch GST details");
      }

      const data = await response.json();
      setGstinNumber(data.gstin);
      setGstPercentage(data.gst_percentage);
    } catch (error) {
      console.error("Error fetching GST details:", error);
      setError("Failed to load GST details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdate = async () => {
    setIsSaving(true);
    setError(null);

    const payload = {
      gstin: gstinNumber,
      gst_percentage: gstPercentage,
    };

    try {
      const response = await fetch(`${API_BASE_URL}?id=${recordId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to update GST details");
      }

      const data = await response.json();
      console.log("Update Response:", data);

      // Call success callback
      onUpdateSuccess();
      
      // Close modal
      handleClose();
    } catch (error) {
      console.error("Error updating GST details:", error);
      setError("Failed to update GST details. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    setGstinNumber("");
    setGstPercentage("");
    setError(null);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <DialogTitle
        sx={{
          bgcolor: "#6E76E5",
          color: "#fff",
          fontWeight: 600,
          fontSize: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        Edit GST Details
        <IconButton
          onClick={handleClose}
          sx={{
            color: "#fff",
            "&:hover": {
              bgcolor: "rgba(255, 255, 255, 0.1)",
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ mt: 3 }}>
        {isLoading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "200px",
            }}
          >
            <CircularProgress />
          </Box>
        ) : error ? (
          <Box sx={{ textAlign: "center", py: 3 }}>
            <Typography color="error">{error}</Typography>
            <Button
              variant="outlined"
              onClick={fetchGSTDetails}
              sx={{ mt: 2 }}
            >
              Retry
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                label="GSTIN Number"
                variant="outlined"
                fullWidth
                value={gstinNumber}
                onChange={(e) => setGstinNumber(e.target.value)}
                placeholder="Enter GSTIN"
                inputProps={{ maxLength: 15 }}
                disabled={isSaving}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="GST Percentage (%)"
                variant="outlined"
                fullWidth
                type="number"
                value={gstPercentage}
                onChange={(e) => setGstPercentage(e.target.value)}
                placeholder="Enter GST %"
                inputProps={{ min: 0, max: 100, step: 0.01 }}
                disabled={isSaving}
              />
            </Grid>
          </Grid>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{
            color: "#6E76E5",
            borderColor: "#6E76E5",
            "&:hover": {
              borderColor: "#5a5fc7",
              bgcolor: "rgba(110, 118, 229, 0.04)",
            },
          }}
          disabled={isSaving}
        >
          Cancel
        </Button>
        <Button
          onClick={handleUpdate}
          variant="contained"
          sx={{
            bgcolor: "#6E76E5",
            color: "#fff",
            minWidth: "100px",
            "&:hover": {
              bgcolor: "#5a5fc7",
            },
            "&:disabled": {
              bgcolor: "#ccc",
            },
          }}
          disabled={!gstinNumber || !gstPercentage || isSaving || isLoading}
        >
          {isSaving ? <CircularProgress size={24} color="inherit" /> : "Update"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}