import { useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const API_BASE_URL = "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/gst/tax_rates.php";

export default function DeleteGSTDetails({ open, onClose, recordId, onDeleteSuccess }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      const response = await fetch(`${API_BASE_URL}?id=${recordId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete GST details");
      }

      const data = await response.json();
      console.log("Delete Response:", data);

      // Call success callback
      onDeleteSuccess();
      
      // Close modal
      onClose();
    } catch (error) {
      console.error("Error deleting GST details:", error);
      alert("Failed to delete GST details. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <DialogContent sx={{ textAlign: "center", pt: 4, pb: 3 }}>
        <Box
          sx={{
            bgcolor: "#FFF3E0",
            width: 80,
            height: 80,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto",
            mb: 3,
          }}
        >
          <WarningAmberIcon sx={{ fontSize: 50, color: "#FF9800" }} />
        </Box>
        
        <Typography
          fontSize={"22px"}
          fontWeight={"600"}
          color={"#000"}
          mb={2}
        >
          Delete GST Details?
        </Typography>
        
        <Typography
          fontSize={"14px"}
          color={"#666"}
          mb={1}
        >
          Are you sure you want to delete this GST detail?
        </Typography>
        
        <Typography
          fontSize={"13px"}
          color={"#999"}
        >
          This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, justifyContent: "center", gap: 2 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            color: "#666",
            borderColor: "#ddd",
            minWidth: "100px",
            "&:hover": {
              borderColor: "#999",
              bgcolor: "#f5f5f5",
            },
          }}
          disabled={isDeleting}
        >
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          variant="contained"
          sx={{
            bgcolor: "#ff4444",
            color: "#fff",
            minWidth: "100px",
            "&:hover": {
              bgcolor: "#cc0000",
            },
            "&:disabled": {
              bgcolor: "#ffcccc",
            },
          }}
          disabled={isDeleting}
        >
          {isDeleting ? <CircularProgress size={24} color="inherit" /> : "Yes, Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
