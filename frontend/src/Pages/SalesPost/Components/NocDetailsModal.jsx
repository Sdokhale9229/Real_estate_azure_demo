import React, { useState, useEffect } from "react";
import {
  Modal,
  Box,
  Typography,
  Button,
  IconButton,
  CircularProgress,
  Alert,
  Snackbar,
  Paper,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DescriptionIcon from "@mui/icons-material/Description";
import CancelIcon from "@mui/icons-material/Cancel";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import SaveIcon from "@mui/icons-material/Save";
import VisibilityIcon from "@mui/icons-material/Visibility";

const NocDetailsModal = ({ isOpen, onClose, customerId, customerData }) => {
  const [loading, setLoading] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [activeNoc, setActiveNoc] = useState(null);
  const [hasActiveNoc, setHasActiveNoc] = useState(false);
  const [showCancelUpload, setShowCancelUpload] = useState(false);
  const [fetchingNoc, setFetchingNoc] = useState(false);
  
  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success", // success, error, warning, info
  });

  const BASE_URL = "https://uponlytech.com/uponly_one_realestate_uat_backend/api/noc";

  // Show snackbar message
  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Convert file to base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        // Remove the data:*/*;base64, prefix
        const base64String = reader.result.split(",")[1];
        resolve(base64String);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  // Fetch Active NOC when modal opens
  useEffect(() => {
    if (isOpen && customerId) {
      fetchActiveNoc();
    }
    // Reset states when modal closes
    if (!isOpen) {
      resetModalState();
    }
  }, [isOpen, customerId]);

  // Reset modal state
  const resetModalState = () => {
    setActiveNoc(null);
    setHasActiveNoc(false);
    setShowCancelUpload(false);
    setUploadFile(null);
  };

  // Fetch Active NOC
  const fetchActiveNoc = async () => {
    setFetchingNoc(true);
    try {
      const response = await fetch(
        `${BASE_URL}/update_noc.php?customer_id=${customerId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (data.status && data.statusCode === 200) {
        setActiveNoc(data.data);
        setHasActiveNoc(true);
        showSnackbar(data.message, "success");
      } else if (data.statusCode === 404) {
        setHasActiveNoc(false);
        showSnackbar(data.message, "info");
      } else {
        throw new Error(data.message || "Failed to fetch NOC");
      }
    } catch (error) {
      console.error("Error fetching active NOC:", error);
      showSnackbar(
        error.message || "Failed to fetch active NOC. Please try again.",
        "error"
      );
      setHasActiveNoc(false);
    } finally {
      setFetchingNoc(false);
    }
  };

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type (optional)
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "image/jpeg",
        "image/jpg",
        "image/png",
        "text/plain",
      ];
      
      if (allowedTypes.includes(file.type)) {
        setUploadFile(file);
        showSnackbar(`File "${file.name}" selected successfully`, "success");
      } else {
        showSnackbar(
          "Invalid file type. Please upload PDF, DOC, DOCX, JPG, PNG, or TXT files.",
          "error"
        );
      }
    }
  };

  // Handle Cancel Active NOC button click
  const handleShowCancelUpload = () => {
    setShowCancelUpload(true);
  };

  // Handle Cancel Active NOC and Upload New NOC
  const handleCancelAndUploadNoc = async () => {
    if (!uploadFile) {
      showSnackbar("Please select a file to upload", "warning");
      return;
    }

    setLoading(true);
    try {
      // Convert file to base64
      const base64File = await convertToBase64(uploadFile);

      // Prepare form data
      const formData = new URLSearchParams();
      formData.append("customer_id", customerId.toString());
      formData.append("file_name", uploadFile.name);
      formData.append("base64_file", base64File);

      const response = await fetch(`${BASE_URL}/update_noc.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      const data = await response.json();

      if (data.status) {
        showSnackbar(
          data.message || "NOC cancelled and new NOC uploaded successfully!",
          "success"
        );
        setUploadFile(null);
        setShowCancelUpload(false);
        // Refresh the NOC data
        await fetchActiveNoc();
      } else {
        throw new Error(data.message || "Failed to update NOC");
      }
    } catch (error) {
      console.error("Error updating NOC:", error);
      showSnackbar(
        error.message || "Failed to cancel and upload new NOC. Please try again.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle Add New NOC (when no active NOC exists)
  const handleAddNewNoc = async () => {
    if (!uploadFile) {
      showSnackbar("Please select a file to upload", "warning");
      return;
    }

    setLoading(true);
    try {
      // Convert file to base64
      const base64File = await convertToBase64(uploadFile);

      // Prepare form data
      const formData = new URLSearchParams();
      formData.append("customer_id", customerId.toString());
      formData.append("file_name", uploadFile.name);
      formData.append("base64_file", base64File);

      const response = await fetch(`${BASE_URL}/noc.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      const data = await response.json();

      if (data.status) {
        showSnackbar(
          data.message || "New NOC uploaded successfully!",
          "success"
        );
        setUploadFile(null);
        // Refresh the NOC data
        await fetchActiveNoc();
      } else {
        throw new Error(data.message || "Failed to add NOC");
      }
    } catch (error) {
      console.error("Error adding new NOC:", error);
      showSnackbar(
        error.message || "Failed to add new NOC. Please try again.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle preview/download NOC
  const handlePreviewNoc = () => {
    if (activeNoc?.doc_path) {
      const fullUrl = `https://uponlytech.com/uponly_one_realestate_uat_backend/api/noc/${activeNoc.doc_path}`;
      window.open(fullUrl, "_blank");
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <Modal
        open={isOpen}
        onClose={onClose}
        aria-labelledby="noc-details-modal"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "90%", sm: "80%", md: "700px" },
            maxHeight: "90vh",
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              backgroundColor: "#6E76E5",
              color: "white",
              padding: "20px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                NOC Management
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Customer ID: {customerId}
              </Typography>
              {customerData?.clientName && (
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Client: {customerData.clientName}
                </Typography>
              )}
            </Box>
            <IconButton
              onClick={onClose}
              sx={{
                color: "white",
                "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.1)" },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Content */}
          <Box
            sx={{
              padding: "24px",
              overflowY: "auto",
              maxHeight: "calc(90vh - 100px)",
            }}
          >
            {/* Loading State */}
            {fetchingNoc && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 6,
                }}
              >
                <CircularProgress size={48} sx={{ color: "#6E76E5", mb: 2 }} />
                <Typography variant="body1" color="text.secondary">
                  Fetching NOC details...
                </Typography>
              </Box>
            )}

            {/* Active NOC Exists */}
            {!fetchingNoc && hasActiveNoc && activeNoc && (
              <Box>
                <Paper
                  elevation={2}
                  sx={{
                    p: 3,
                    mb: 3,
                    borderRadius: "12px",
                    border: "2px solid #10b981",
                    backgroundColor: "#f0fdf4",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <DescriptionIcon
                      sx={{ fontSize: 40, color: "#10b981", mr: 2 }}
                    />
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, color: "#111827" }}
                      >
                        Active NOC Found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Status: <strong>{activeNoc.status}</strong>
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Document:</strong> {activeNoc.doc_path.split("/").pop()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Created:</strong>{" "}
                      {new Date(activeNoc.created_at).toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Updated:</strong>{" "}
                      {new Date(activeNoc.updated_at).toLocaleString()}
                    </Typography>
                  </Box>

                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<VisibilityIcon />}
                    onClick={handlePreviewNoc}
                    sx={{
                      borderColor: "#10b981",
                      color: "#10b981",
                      fontWeight: 600,
                      py: 1.2,
                      borderRadius: "8px",
                      textTransform: "none",
                      "&:hover": {
                        borderColor: "#059669",
                        backgroundColor: "#10b98110",
                      },
                    }}
                  >
                    Preview Document
                  </Button>
                </Paper>

                {/* Cancel Active NOC Section */}
                {!showCancelUpload ? (
                  <Button
                    variant="contained"
                    fullWidth
                    startIcon={<CancelIcon />}
                    onClick={handleShowCancelUpload}
                    sx={{
                      backgroundColor: "#ef4444",
                      color: "white",
                      py: 1.5,
                      fontWeight: 600,
                      textTransform: "none",
                      borderRadius: "8px",
                      "&:hover": {
                        backgroundColor: "#dc2626",
                      },
                    }}
                  >
                    Cancel Active NOC
                  </Button>
                ) : (
                  <Paper
                    elevation={2}
                    sx={{
                      p: 3,
                      borderRadius: "12px",
                      border: "2px solid #ef4444",
                      backgroundColor: "#fef2f2",
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        color: "#111827",
                        mb: 2,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <CancelIcon sx={{ mr: 1, color: "#ef4444" }} />
                      Cancel Active NOC and Upload New
                    </Typography>

                    {/* File Upload */}
                    <Box sx={{ mb: 2 }}>
                      <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                        sx={{
                          borderColor: "#6E76E5",
                          color: "#6E76E5",
                          py: 1.2,
                          textTransform: "none",
                          borderRadius: "8px",
                          fontWeight: 600,
                          "&:hover": {
                            borderColor: "#5a67d8",
                            backgroundColor: "#6E76E510",
                          },
                        }}
                      >
                        Choose File
                        <input
                          type="file"
                          hidden
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                          onChange={handleFileChange}
                        />
                      </Button>
                      {uploadFile && (
                        <Alert
                          severity="success"
                          sx={{ mt: 2 }}
                          icon={<DescriptionIcon />}
                        >
                          <strong>Selected:</strong> {uploadFile.name}
                        </Alert>
                      )}
                    </Box>

                    <Button
                      variant="contained"
                      fullWidth
                      onClick={handleCancelAndUploadNoc}
                      disabled={!uploadFile || loading}
                      startIcon={
                        loading ? (
                          <CircularProgress size={20} color="inherit" />
                        ) : (
                          <UploadFileIcon />
                        )
                      }
                      sx={{
                        backgroundColor: "#ef4444",
                        color: "white",
                        py: 1.5,
                        fontWeight: 600,
                        textTransform: "none",
                        borderRadius: "8px",
                        "&:hover": {
                          backgroundColor: "#dc2626",
                        },
                        "&:disabled": {
                          backgroundColor: "#9ca3af",
                        },
                      }}
                    >
                      {loading
                        ? "Processing..."
                        : "Cancel Active NOC and Upload New"}
                    </Button>
                  </Paper>
                )}
              </Box>
            )}

            {/* No Active NOC */}
            {!fetchingNoc && !hasActiveNoc && (
              <Box>
                <Paper
                  elevation={2}
                  sx={{
                    p: 4,
                    borderRadius: "12px",
                    border: "2px dashed #9ca3af",
                    backgroundColor: "#f9fafb",
                    textAlign: "center",
                    mb: 3,
                  }}
                >
                  <DescriptionIcon
                    sx={{ fontSize: 60, color: "#9ca3af", mb: 2 }}
                  />
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, color: "#374151", mb: 1 }}
                  >
                    No NOC is present for the selected customer
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Upload a new NOC document to get started
                  </Typography>
                </Paper>

                {/* Upload New NOC Section */}
                <Paper
                  elevation={2}
                  sx={{
                    p: 3,
                    borderRadius: "12px",
                    border: "2px solid #6E76E5",
                    backgroundColor: "#f5f7ff",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      color: "#111827",
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <UploadFileIcon sx={{ mr: 1, color: "#6E76E5" }} />
                    Upload New NOC
                  </Typography>

                  {/* File Upload */}
                  <Box sx={{ mb: 2 }}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      sx={{
                        borderColor: "#6E76E5",
                        color: "#6E76E5",
                        py: 1.2,
                        textTransform: "none",
                        borderRadius: "8px",
                        fontWeight: 600,
                        "&:hover": {
                          borderColor: "#5a67d8",
                          backgroundColor: "#6E76E510",
                        },
                      }}
                    >
                      Choose File
                      <input
                        type="file"
                        hidden
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                        onChange={handleFileChange}
                      />
                    </Button>
                    {uploadFile && (
                      <Alert
                        severity="success"
                        sx={{ mt: 2 }}
                        icon={<DescriptionIcon />}
                      >
                        <strong>Selected:</strong> {uploadFile.name}
                      </Alert>
                    )}
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    onClick={handleAddNewNoc}
                    disabled={!uploadFile || loading}
                    startIcon={
                      loading ? (
                        <CircularProgress size={20} color="inherit" />
                      ) : (
                        <SaveIcon />
                      )
                    }
                    sx={{
                      backgroundColor: "#6E76E5",
                      color: "white",
                      py: 1.5,
                      fontWeight: 600,
                      textTransform: "none",
                      borderRadius: "8px",
                      "&:hover": {
                        backgroundColor: "#5a67d8",
                      },
                      "&:disabled": {
                        backgroundColor: "#9ca3af",
                      },
                    }}
                  >
                    {loading ? "Saving..." : "Save NOC"}
                  </Button>
                </Paper>
              </Box>
            )}
          </Box>
        </Box>
      </Modal>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default NocDetailsModal;