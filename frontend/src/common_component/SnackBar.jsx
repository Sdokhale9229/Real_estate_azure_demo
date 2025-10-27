// CommonSnackBar.js
import { Alert, Snackbar } from "@mui/material";
import React from "react";

const CommonSnackBar = ({
  open,
  message,
  severity,
  onClose,
  autoHideDuration = 1000,
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={autoHideDuration}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Alert
        onClose={onClose}
        severity={severity || "info"} // Default severity is "info"
        variant="filled"
        sx={{ width: "100%" }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default CommonSnackBar;
