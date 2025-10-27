import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function ConfirmDeleteModal({
  open,
  handleClose,
  handleConfirm,
}) {
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          position: "absolute",
          top: "20px", // Adjust the top positioning
          right: "20px", // Adjust the right positioning
          margin: 0,
        },
      }}
    >
      <DialogTitle>
        Are you sure to delete visit?
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Typography variant="body2" color="textSecondary">
          Are you sure to delete visit?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button
          variant="contained"
          sx={{ backgroundColor: "#686DFF", color: "white" }}
          onClick={handleConfirm}
        >
          Yes, Sure
        </Button>
        <Button variant="outlined" onClick={handleClose}>
          No
        </Button>
      </DialogActions>
    </Dialog>
  );
}
