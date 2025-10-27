import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Tooltip,
  Snackbar,
  Alert,
  Container,
} from "@mui/material";
import {
  Add,
  Delete,
  Visibility,
  CloudUpload,
  Close as CloseIcon,
} from "@mui/icons-material";
import axios from "axios";
import PropTypes from "prop-types"; // Import PropTypes for type checking
import API from "../../../../../../call_api/BaseURL";

const DocumentUploadComponent = ({ customer_id }) => {
  // Define allowed document types (PDF and common image types)
  const allowedDocumentTypes = [
    "application/pdf",
    "image/png",
    "image/jpeg",
    "image/gif",
    "image/bmp",
    "image/webp",
    "image/svg+xml",
    // Add more image MIME types if necessary
  ];

  // Define size constraints (in bytes)
  const minDocumentSize = 1024; // 1KB
  const maxDocumentSize = 5 * 1024 * 1024; // 5MB

  // State Definitions
  const [documents, setDocuments] = useState([
    { title: "Aadhaar Card", file: null, errors: [], isMandatory: true },
    { title: "PAN Card", file: null, errors: [], isMandatory: true },
  ]);
  const [uploadedDocumentFileNames, setUploadedDocumentFileNames] = useState([
    "",
    "",
  ]);
  const [documentFormData, setDocumentFormData] = useState(new FormData());
  const [previewFile, setPreviewFile] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [isSaved, setIsSaved] = useState(false); // State to track save status

  // Helper function to get file extension
  const getExtension = (filename) => {
    return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
  };

  // Helper function to sanitize file name
  const sanitizeFileName = (title) => {
    // Remove any characters that are not letters, numbers, underscores, or hyphens
    return title.replace(/[^a-zA-Z0-9-_]/g, "_");
  };

  // Handle file upload
  const handleDocumentFileUpload = async (index, event) => {
    if (isSaved) return; // Prevent changes if already saved
    const file = event.target.files[0];
    const newDocuments = [...documents];
    const errors = [];

    // Validate file presence
    if (!file) {
      errors.push("No file selected.");
    } else {
      // Validate file type
      if (!allowedDocumentTypes.includes(file.type)) {
        const allowedTypesNames = allowedDocumentTypes
          .map((type) => {
            if (type.startsWith("image/")) {
              return type.replace("image/", "").toUpperCase();
            }
            switch (type) {
              case "application/pdf":
                return "PDF";
              default:
                return type;
            }
          })
          .join(", ");
        errors.push(`Invalid file type. Allowed types: ${allowedTypesNames}.`);
      }

      // Validate file size
      if (minDocumentSize && file.size < minDocumentSize) {
        errors.push(
          `File is too small. Minimum size is ${minDocumentSize / 1024}KB.`
        );
      }
      if (file.size > maxDocumentSize) {
        errors.push(
          `File is too large. Maximum size is ${
            maxDocumentSize / (1024 * 1024)
          }MB.`
        );
      }
    }

    if (errors.length > 0) {
      newDocuments[index].errors = errors;
      newDocuments[index].file = null;
    } else {
      // If valid, set the file and clear errors
      newDocuments[index].file = file;
      newDocuments[index].errors = [];
    }

    setDocuments(newDocuments);

    // If the file is valid, proceed to rename and append to FormData
    if (errors.length === 0 && file) {
      const sanitizedTitle = sanitizeFileName(newDocuments[index].title.trim());
      const fileExtension = `.${getExtension(file.name)}`; // Ensure dot in extension
      const newFileName = `${sanitizedTitle}${fileExtension}`;
      const renamedFile = new File([file], newFileName, {
        type: file.type,
      });

      // Update the file in the documents array
      newDocuments[index].file = renamedFile;
      setDocuments(newDocuments);

      // Update uploaded file names
      const newUploadedFileNames = [...uploadedDocumentFileNames];
      newUploadedFileNames[index] = newFileName;
      setUploadedDocumentFileNames(newUploadedFileNames);

      // Append to FormData
      const newFormData = new FormData();
      newFormData.append("customer_id", customer_id); // Append customer_id

      newDocuments.forEach((doc, idx) => {
        if (doc.file) {
          // API expects document1, document2, etc.
          newFormData.append(`document${idx + 1}`, doc.file);
        }
      });

      setDocumentFormData(newFormData);
    }
  };

  // Handle title change
  const handleTitleChange = (index, event) => {
    if (isSaved) return; // Prevent changes if already saved
    const newDocuments = [...documents];
    newDocuments[index].title = event.target.value;
    setDocuments(newDocuments);

    // If the file is already selected, rename it based on the new title
    if (newDocuments[index].file) {
      const file = newDocuments[index].file;
      const sanitizedTitle = sanitizeFileName(event.target.value.trim());
      const fileExtension = `.${getExtension(file.name)}`;
      const newFileName = `${sanitizedTitle}${fileExtension}`;
      const renamedFile = new File([file], newFileName, {
        type: file.type,
      });
      newDocuments[index].file = renamedFile;
      setDocuments(newDocuments);

      // Update uploaded file names
      const newUploadedFileNames = [...uploadedDocumentFileNames];
      newUploadedFileNames[index] = newFileName;
      setUploadedDocumentFileNames(newUploadedFileNames);

      // Reconstruct FormData with updated file names
      const newFormData = new FormData();
      newFormData.append("customer_id", customer_id); // Append customer_id

      newDocuments.forEach((doc, idx) => {
        if (doc.file) {
          newFormData.append(`document${idx + 1}`, doc.file);
        }
      });
      setDocumentFormData(newFormData);
    }
  };

  // Add new document row (optional documents)
  const handleAddRow = () => {
    if (isSaved) return; // Prevent adding if already saved
    setDocuments([
      ...documents,
      { title: "", file: null, errors: [], isMandatory: false },
    ]);
    setUploadedDocumentFileNames([...uploadedDocumentFileNames, ""]);
  };

  // Delete a document row (only if not mandatory)
  const handleDeleteRow = (index) => {
    if (isSaved) return; // Prevent deletion if already saved
    if (documents[index].isMandatory) {
      setSnackbar({
        open: true,
        message: "This document is mandatory and cannot be deleted.",
        severity: "warning",
      });
      return;
    }

    const newDocuments = documents.filter((_, i) => i !== index);
    setDocuments(newDocuments);

    // Also remove from uploaded names
    const newUploadedFileNames = uploadedDocumentFileNames.filter(
      (_, i) => i !== index
    );
    setUploadedDocumentFileNames(newUploadedFileNames);

    // Reconstruct FormData without the deleted document
    const newFormData = new FormData();
    newFormData.append("customer_id", customer_id); // Append customer_id

    newDocuments.forEach((doc, idx) => {
      if (doc.file) {
        newFormData.append(`document${idx + 1}`, doc.file);
      }
    });
    setDocumentFormData(newFormData);
  };

  // Handle preview
  const handlePreview = (file) => {
    if (isSaved) return; // Prevent preview if already saved (optional)
    setPreviewFile(file);
  };

  const handleClosePreview = () => {
    setPreviewFile(null);
  };

  // Handle upload (Save)
  const uploadDocuments = async () => {
    // Ensure customer_id is available
    if (!customer_id) {
      setSnackbar({
        open: true,
        message: "Customer ID is missing. Please contact support.",
        severity: "error",
      });
      return;
    }

    // Ensure that all mandatory documents have titles and files
    const incompleteMandatoryDocs = documents.filter(
      (doc) => doc.isMandatory && (!doc.title.trim() || !doc.file)
    );

    if (incompleteMandatoryDocs.length > 0) {
      setSnackbar({
        open: true,
        message:
          "Please ensure that all mandatory documents (Aadhaar Card and PAN Card) have titles and files uploaded.",
        severity: "error",
      });
      return;
    }

    // Optionally, validate other documents if needed

    try {
      // Define the API endpoint
      const apiEndpoint = API.uploadDocument;

      // Check if FormData has been initialized with files
      if (![...documentFormData.keys()].includes("customer_id")) {
        documentFormData.append("customer_id", customer_id);
      }

      // Make the POST request
      const response = await axios.post(apiEndpoint, documentFormData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      // Handle success (e.g., show a success message, reset state)
      console.log("Upload successful:", response.data);
      setSnackbar({
        open: true,
        message: "Documents uploaded successfully!",
        severity: "success",
      });
      setIsSaved(true); // Set to true to disable fields

      // Optionally, reset the form (excluding mandatory documents)
      const resetDocuments = documents
        .map((doc) =>
          doc.isMandatory ? { ...doc, file: null, errors: [] } : null
        )
        .filter((doc) => doc !== null);
      setDocuments(resetDocuments);
      setUploadedDocumentFileNames(resetDocuments.map(() => ""));
      setDocumentFormData(new FormData());
    } catch (error) {
      // Handle error (e.g., show an error message)
      console.error("Upload failed:", error);
      setSnackbar({
        open: true,
        message:
          "Failed to upload documents. Please check your connection and try again.",
        severity: "error",
      });
    }
  };

  // Handle Edit Action
  const handleEdit = () => {
    setIsSaved(false); // Enable fields for editing
    setSnackbar({
      open: true,
      message: "Editing enabled. You can modify your documents.",
      severity: "info",
    });
  };

  // Handle Snackbar Close
  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        padding: { xs: 2, sm: 4, md: 0 },
        backgroundColor: "#f9fafb",
        // minHeight: "100vh",
        borderRadius: "15px",
        mt: 3,
      }}
    >
      {/* Header Section */}
      <Paper
        elevation={3}
        sx={{
          padding: { xs: 2, sm: 3, md: 4 },
          background: "linear-gradient(135deg, #6E76E5 30%, #8A9CF9 90%)",
          borderRadius: "15px",
          mb: 4,
          width: "100%",
        }}
      >
        <Grid container alignItems="center" spacing={2}>
          <Grid item xs={12} sm="auto">
            <CloudUpload
              sx={{
                fontSize: { xs: 40, sm: 50 },
                color: "#ffffff",
              }}
            />
          </Grid>
          <Grid item xs>
            <Typography
              variant="h5" // Changed from h4 to h5 for smaller text
              sx={{ color: "#ffffff", fontWeight: "bold" }}
            >
              Upload Your Documents
            </Typography>
            <Typography variant="subtitle2" sx={{ color: "#e0e0e0" }}>
              Add PDF and image files for your records.{" "}
              <span style={{ color: "#FFB800" }}>*</span> indicates mandatory
              documents.
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      {/* Documents Table */}
      <Paper
        elevation={3}
        sx={{
          padding: { xs: 2, sm: 3, md: 4 },
          borderRadius: "15px",
          backgroundColor: "#ffffff",
          width: "100%",
        }}
      >
        <Grid
          container
          spacing={2}
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 2 }}
        >
          <Grid item xs={12} sm={6}>
            <Typography
              variant="h6" // Changed from h5 to h6 for smaller text
              sx={{ fontWeight: "bold", color: "#333333" }}
            >
              Document List
            </Typography>
          </Grid>
          <Grid
            item
            xs={12}
            sm={6}
            sx={{ textAlign: { xs: "left", sm: "right" } }}
          >
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddRow}
              disabled={isSaved} // Disable adding new documents when saved
              sx={{
                background: "linear-gradient(45deg, #6E76E5 30%, #8A9CF9 90%)",
                borderRadius: "25px",
                padding: "10px 25px",
                textTransform: "none",
                fontWeight: "bold",
                fontSize: "0.875rem", // Adjusted font size
                "&:hover": {
                  background:
                    "linear-gradient(45deg, #5a63d2 30%, #788aff 90%)",
                },
              }}
            >
              Add Document
            </Button>
          </Grid>
        </Grid>

        <TableContainer sx={{ maxWidth: "100%", overflowX: "auto" }}>
          <Table>
            <TableBody>
              {documents.map((doc, index) => (
                <TableRow
                  key={index}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  {/* Document Title */}
                  <TableCell sx={{ minWidth: { xs: "100px", sm: "200px" } }}>
                    {doc.isMandatory ? (
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Typography
                          variant="body1"
                          sx={{
                            fontWeight: "bold",
                            color: "#333333",
                            marginRight: "5px",
                            fontSize: "0.95rem", // Adjusted font size
                          }}
                        >
                          {doc.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "#FFB800", fontSize: "0.9rem" }} // Adjusted font size
                        >
                          *
                        </Typography>
                      </Box>
                    ) : (
                      <TextField
                        label="Document Title"
                        value={doc.title}
                        onChange={(e) => handleTitleChange(index, e)}
                        variant="outlined"
                        size="small"
                        fullWidth
                        required={!doc.isMandatory}
                        error={doc.errors.length > 0 && !doc.title}
                        helperText={
                          doc.errors.length > 0 &&
                          (!doc.title ? "Title is required." : "")
                        }
                        disabled={isSaved} // Disable when saved
                        sx={{
                          backgroundColor: "#f5f5f5",
                          borderRadius: "8px",
                        }}
                      />
                    )}
                  </TableCell>

                  {/* File Upload */}
                  <TableCell sx={{ minWidth: { xs: "100px", sm: "250px" } }}>
                    <Button
                      variant="outlined"
                      component="label"
                      startIcon={<CloudUpload />}
                      sx={{
                        textTransform: "none",
                        color: doc.file ? "#4caf50" : "#1976d2",
                        borderColor: doc.file ? "#4caf50" : "#1976d2",
                        "&:hover": {
                          borderColor: doc.file ? "#388e3c" : "#115293",
                          backgroundColor: doc.file ? "#e8f5e9" : "#e3f2fd",
                        },
                        width: "100%",
                        fontSize: "0.875rem", // Adjusted font size
                      }}
                      disabled={
                        isSaved || (!doc.isMandatory && !doc.title.trim())
                      } // Disable based on save status and title
                    >
                      {doc.file ? "Change File" : "Upload File"}
                      <input
                        type="file"
                        hidden
                        accept="image/*,application/pdf"
                        onChange={(e) => handleDocumentFileUpload(index, e)}
                      />
                    </Button>
                    {!doc.isMandatory && doc.title.trim() === "" && (
                      <Typography
                        color="textSecondary"
                        variant="caption"
                        sx={{
                          display: "block",
                          mt: 0.5,
                          fontSize: "0.75rem", // Adjusted font size
                        }}
                      >
                        Enter title to enable file upload.
                      </Typography>
                    )}
                    {doc.errors.length > 0 && (
                      <Typography color="error" variant="body2">
                        {doc.errors.join(" ")}
                      </Typography>
                    )}
                    {uploadedDocumentFileNames[index] && (
                      <Typography
                        variant="body2"
                        sx={{
                          mt: 1,
                          color: "#555555",
                          fontSize: "0.85rem", // Adjusted font size
                        }}
                      >
                        Uploaded: {uploadedDocumentFileNames[index]}
                      </Typography>
                    )}
                  </TableCell>

                  {/* Preview */}
                  <TableCell sx={{ minWidth: { xs: "100px", sm: "150px" } }}>
                    <Grid container spacing={1}>
                      <Grid item>
                        <Tooltip
                          title={
                            doc.file ? "Preview Document" : "No file to preview"
                          }
                        >
                          <span>
                            <IconButton
                              aria-label="Preview Document"
                              sx={{
                                backgroundColor: "#f0f4ff",
                                color: "#6E76E5",
                                "&:hover": {
                                  backgroundColor: "#e0e4ff",
                                },
                                padding: "6px", // Adjusted padding
                              }}
                              onClick={() => handlePreview(doc.file)}
                              disabled={!doc.file || isSaved}
                            >
                              <Visibility />
                            </IconButton>
                          </span>
                        </Tooltip>
                      </Grid>
                      <Grid item>
                        {doc.file && (
                          <Tooltip title="Download File">
                            <IconButton
                              aria-label="Download File"
                              sx={{
                                backgroundColor: "#f0f4ff",
                                color: "#6E76E5",
                                "&:hover": {
                                  backgroundColor: "#e0e4ff",
                                },
                                ml: 1,
                                padding: "6px", // Adjusted padding
                              }}
                              component="a"
                              href={URL.createObjectURL(doc.file)}
                              download={doc.file.name}
                              target="_blank" // Open in new tab
                              rel="noopener noreferrer"
                              disabled={isSaved}
                            >
                              <CloudUpload />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Grid>
                    </Grid>
                  </TableCell>

                  {/* Delete Row */}
                  <TableCell sx={{ minWidth: { xs: "50px", sm: "50px" } }}>
                    <Tooltip
                      title={
                        doc.isMandatory
                          ? "This document is mandatory and cannot be deleted."
                          : isSaved
                          ? "Deletion disabled after saving."
                          : "Delete Document"
                      }
                    >
                      <span>
                        <IconButton
                          aria-label="Delete Document"
                          sx={{
                            backgroundColor: doc.isMandatory
                              ? "#e0e0e0"
                              : "#ffe6e6",
                            color: doc.isMandatory ? "#9e9e9e" : "#ff1744",
                            "&:hover": {
                              backgroundColor: doc.isMandatory
                                ? "#e0e0e0"
                                : "#ffcccc",
                            },
                            padding: "6px", // Adjusted padding
                          }}
                          onClick={() => handleDeleteRow(index)}
                          disabled={doc.isMandatory || isSaved}
                        >
                          <Delete />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Action Buttons */}
        <Box sx={{ marginTop: 3, textAlign: "right" }}>
          {!isSaved && (
            <Button
              variant="contained"
              startIcon={<CloudUpload />}
              onClick={uploadDocuments}
              disabled={documents.some((doc) => doc.isMandatory && !doc.file)}
              sx={{
                background: "linear-gradient(45deg, #6E76E5 30%, #8A9CF9 90%)",
                color: "#ffffff",
                padding: "10px 30px", // Adjusted padding
                borderRadius: "25px",
                textTransform: "none",
                fontWeight: "bold",
                fontSize: "0.875rem", // Adjusted font size
                "&:hover": {
                  background:
                    "linear-gradient(45deg, #5a63d2 30%, #788aff 90%)",
                },
              }}
            >
              Save Documents
            </Button>
          )}
        </Box>
      </Paper>

      {/* Preview Dialog */}
      <Dialog
        open={Boolean(previewFile)}
        onClose={handleClosePreview}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "15px",
          },
        }}
      >
        <DialogTitle>
          Document Preview
          <IconButton
            aria-label="close"
            onClick={handleClosePreview}
            sx={{
              position: "absolute",
              right: 16,
              top: 16,
              color: (theme) => theme.palette.grey[500],
            }}
            disabled={isSaved} // Optionally disable if needed
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {previewFile ? (
            previewFile.type === "application/pdf" ? (
              <embed
                src={URL.createObjectURL(previewFile)}
                type="application/pdf"
                width="100%"
                height="600px"
              />
            ) : previewFile.type.startsWith("image/") ? (
              <img
                src={URL.createObjectURL(previewFile)}
                alt="Preview"
                style={{ width: "100%", height: "auto", borderRadius: "10px" }}
              />
            ) : (
              <Typography>No preview available for this file type.</Typography>
            )
          ) : (
            <Typography>No preview available.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClosePreview}
            variant="contained"
            sx={{
              background: "linear-gradient(45deg, #6E76E5 30%, #8A9CF9 90%)",
              color: "#ffffff",
              textTransform: "none",
              fontWeight: "bold",
              "&:hover": {
                background: "linear-gradient(45deg, #5a63d2 30%, #788aff 90%)",
              },
            }}
            disabled={isSaved} // Disable if needed
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for Alerts */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{
            width: "100%",
            borderRadius: "10px",
            fontSize: "0.9rem", // Adjusted font size
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

// Define PropTypes for the component
DocumentUploadComponent.propTypes = {
  customer_id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
};

export default DocumentUploadComponent;
