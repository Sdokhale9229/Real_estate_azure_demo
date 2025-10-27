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
} from "@mui/material";
import { Add, Delete, Visibility } from "@mui/icons-material";
import axios from "axios";
import API from "../../../../../call_api/BaseURL";

const DocumentUploadComponent = ({
  allowedDocumentTypes,
  minDocumentSize,
  maxDocumentSize,
  documents,
  setDocuments,
  documentFormData,
  setDocumentFormData,
  uploadedDocumentFileNames,
  setUploadedDocumentFileNames,
  previewFile,
  setPreviewFile,
}) => {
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
            switch (type) {
              case "application/pdf":
                return "PDF";
              case "application/msword":
                return ".doc";
              case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
                return ".docx";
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
      newDocuments.forEach((doc, index) => {
        if (doc.file) {
          const docSanitizedTitle = sanitizeFileName(doc.title.trim());
          const ext = `.${getExtension(doc.file.name)}`;
          const renamed = new File([doc.file], `${docSanitizedTitle}${ext}`, {
            type: doc.file.type,
          });
          newFormData.append(`document${index + 1}`, renamed);
        }
      });
      setDocumentFormData(newFormData);
    }
  };

  // Handle title change
  const handleTitleChange = (index, event) => {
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

      // Reconstruct FormData
      const newFormData = new FormData();
      newDocuments.forEach((doc) => {
        if (doc.file) {
          const docSanitizedTitle = sanitizeFileName(doc.title.trim());
          const ext = `.${getExtension(doc.file.name)}`;
          const renamed = new File([doc.file], `${docSanitizedTitle}${ext}`, {
            type: doc.file.type,
          });
          newFormData.append("documents", renamed);
        }
      });
      setDocumentFormData(newFormData);
    }
  };

  // Add new document row
  const handleAddRow = () => {
    setDocuments([...documents, { title: "", file: null, errors: [] }]);
    setUploadedDocumentFileNames([...uploadedDocumentFileNames, ""]);
  };

  // Delete a document row
  const handleDeleteRow = (index) => {
    const newDocuments = documents.filter((_, i) => i !== index);
    setDocuments(newDocuments);

    // Also remove from uploaded names
    const newUploadedFileNames = uploadedDocumentFileNames.filter(
      (_, i) => i !== index
    );
    setUploadedDocumentFileNames(newUploadedFileNames);

    // Reconstruct FormData
    const newFormData = new FormData();
    newDocuments.forEach((doc) => {
      if (doc.file) {
        const docSanitizedTitle = sanitizeFileName(doc.title.trim());
        const ext = `.${getExtension(doc.file.name)}`;
        const renamed = new File([doc.file], `${docSanitizedTitle}${ext}`, {
          type: doc.file.type,
        });
        newFormData.append("documents", renamed);
      }
    });
    setDocumentFormData(newFormData);
  };

  // Handle preview
  const handlePreview = (file) => {
    setPreviewFile(file);
  };

  const handleClosePreview = () => {
    setPreviewFile(null);
  };

  // Handle upload (Uncomment and adjust based on your backend)
  /*
  const uploadDocuments = async () => {
    // Ensure that all documents have titles and files
    const incompleteDocs = documents.filter(
      (doc) => !doc.title.trim() || !doc.file
    );

    if (incompleteDocs.length > 0) {
      alert("Please ensure all documents have titles and files selected.");
      return;
    }

    // Log the FormData for debugging
    for (let [key, value] of documentFormData.entries()) {
      console.log(`${key}: ${value}`);
    }

    try {
      const response = await axios.post(API.addProperty, documentFormData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      // Handle success (e.g., show a success message, reset state)
      console.log("Upload successful:", response.data);
      alert("Documents uploaded successfully!");
      // Optionally, reset the form
      setDocuments([{ title: "", file: null, errors: [] }]);
      setUploadedDocumentFileNames([]);
      setDocumentFormData(new FormData());
    } catch (error) {
      // Handle error (e.g., show an error message)
      console.error("Upload failed:", error);
      alert("Failed to upload documents. Please try again.");
    }
  };
  */

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          borderRadius: "5px",
          mt: "2rem",
          backgroundColor: "#f3f4ff",
          border: "1px solid #6E76E5",
        }}
      >
        <Typography
          sx={{
            fontWeight: "600",
            fontFamily: "poppins",
            color: "#000000",
            fontSize: "22px",
            pt: "1rem",
            pb: "1rem",
            px: "1rem",
          }}
        >
          ADD Documents
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddRow}
          sx={{ width: "150px", marginLeft: "auto", marginRight: "1rem" }}
        >
          Add
        </Button>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: "1rem",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          <TableContainer component={Paper}>
            <Table>
              <TableBody>
                {documents.map((doc, index) => (
                  <TableRow key={index}>
                    <TableCell sx={{ minWidth: "200px" }}>
                      <TextField
                        label="Document Title"
                        value={doc.title}
                        onChange={(e) => handleTitleChange(index, e)}
                        fullWidth
                        size="small"
                        error={doc.errors.length > 0 && !doc.title}
                        helperText={
                          doc.errors.length > 0 &&
                          (!doc.title ? "Title is required." : "")
                        }
                      />
                    </TableCell>
                    <TableCell sx={{ minWidth: "250px" }}>
                      <input
                        type="file"
                        accept={allowedDocumentTypes.join(",")}
                        onChange={(e) => handleDocumentFileUpload(index, e)}
                        disabled={doc.title.trim() === ""}
                        title={
                          doc.title.trim() === ""
                            ? "Please enter a document title first"
                            : "Select a file"
                        }
                      />
                      {doc.title.trim() === "" && (
                        <Typography color="textSecondary" variant="caption">
                          Enter title to enable file upload.
                        </Typography>
                      )}
                      {doc.errors.length > 0 && (
                        <Typography color="error" variant="body2">
                          {doc.errors.join(" ")}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <IconButton
                        sx={{
                          borderRadius: "10%",
                          border: "2px solid blue",
                          backgroundColor: "lightblue",
                        }}
                        color="primary"
                        onClick={() => handlePreview(doc.file)}
                        disabled={
                          !doc.file || doc.file.type !== "application/pdf"
                        }
                      >
                        <Visibility sx={{ fontSize: "25px" }} />
                        &nbsp;
                        <Typography sx={{ color: "blue", fontSize: "16px" }}>
                          Preview
                        </Typography>
                      </IconButton>
                      {/* Optionally, show a download link for Word documents */}
                      {doc.file &&
                        (doc.file.type === "application/msword" ||
                          doc.file.type ===
                            "application/vnd.openxmlformats-officedocument.wordprocessingml.document") && (
                          <a
                            href={URL.createObjectURL(doc.file)}
                            download={doc.file.name}
                            style={{ marginLeft: "10px" }}
                          >
                            <Button variant="outlined" size="small">
                              Download
                            </Button>
                          </a>
                        )}
                    </TableCell>
                    <TableCell>
                      <IconButton
                        sx={{
                          borderRadius: "10%",
                          border: "2px solid red",
                        }}
                        color="error"
                        onClick={() => handleDeleteRow(index)}
                      >
                        <Delete sx={{ fontSize: "25px" }} />
                        &nbsp;
                        <Typography sx={{ color: "red", fontSize: "16px" }}>
                          Delete
                        </Typography>
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {/* Upload Button */}
          {/* Uncomment the section below when you're ready to handle uploads */}
          {/* 
          <Box sx={{ marginTop: "1rem", textAlign: "right" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={uploadDocuments}
              disabled={
                documents.length === 0 ||
                documents.some((doc) => !doc.title.trim() || !doc.file)
              }
            >
              Upload Documents
            </Button>
          </Box>
          */}
          {/* Preview Dialog */}
          <Dialog
            open={Boolean(previewFile)}
            onClose={handleClosePreview}
            maxWidth="md"
            fullWidth
          >
            <DialogTitle>Document Preview</DialogTitle>
            <DialogContent>
              {previewFile && previewFile.type === "application/pdf" ? (
                <embed
                  src={URL.createObjectURL(previewFile)}
                  type="application/pdf"
                  width="100%"
                  height="500px"
                />
              ) : previewFile ? (
                <Typography>
                  No preview available for this file type.
                </Typography>
              ) : (
                <Typography>No preview available.</Typography>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClosePreview} color="primary">
                Close
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      </Box>
    </Box>
  );
};

export default DocumentUploadComponent;
