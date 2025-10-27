import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  OutlinedInput,
  Chip,
  IconButton,
  Grid,
  CircularProgress,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import PercentIcon from "@mui/icons-material/Percent";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CancelIcon from "@mui/icons-material/Cancel";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useRef, useState } from "react";
import EditGSTDetails from "./EditGSTDetails";
import DeleteGSTDetails from "./DeleteGSTDetails";

// Dummy bank data
const BANK_OPTIONS = [
  { id: 1, name: "HDFC Bank" },
  { id: 2, name: "ICICI Bank" },
  { id: 3, name: "SBI" },
  { id: 4, name: "Axis Bank" },
  { id: 5, name: "Kotak Mahindra Bank" },
  { id: 6, name: "Punjab National Bank" },
  { id: 7, name: "Bank of Baroda" },
  { id: 8, name: "Yes Bank" },
];

const API_BASE_URL = "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/gst/tax_rates.php";

export default function CompanyDetails() {
  // State for showing/hiding sections
  const [showGSTSection, setShowGSTSection] = useState(false);
  const [showDocumentSection, setShowDocumentSection] = useState(false);
  const [showBankSection, setShowBankSection] = useState(false);

  // GST Section States
  const [gstinNumber, setGstinNumber] = useState("");
  const [gstPercentage, setGstPercentage] = useState("");
  const [gstRecords, setGstRecords] = useState([]);
  const [isLoadingGST, setIsLoadingGST] = useState(false);
  const [isSavingGST, setIsSavingGST] = useState(false);
  const [gstError, setGstError] = useState(null);
  const [gstSuccess, setGstSuccess] = useState(null);

  // Modal States
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedRecordId, setSelectedRecordId] = useState(null);

  // Snackbar States
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");

  // Required Documents States (Company Logo and Signature)
  const [requiredDocuments, setRequiredDocuments] = useState([
    { id: 1, documentName: "Company Logo", file: null, filePreview: null, isRequired: true },
    { id: 2, documentName: "Signature", file: null, filePreview: null, isRequired: true }
  ]);

  // Additional Documents States
  const [documentRows, setDocumentRows] = useState([
    { id: Date.now(), documentName: "", file: null, filePreview: null }
  ]);
  const [uploadedDocuments, setUploadedDocuments] = useState([]);
  const [isLoadingDocuments, setIsLoadingDocuments] = useState(false);
  const [previewDocument, setPreviewDocument] = useState(null);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  // Bank Partners States
  const [selectedBanks, setSelectedBanks] = useState([]);

  // Refs for smooth scrolling
  const gstSectionRef = useRef(null);
  const documentSectionRef = useRef(null);
  const bankSectionRef = useRef(null);

  // Fetch GST records on component mount
  useEffect(() => {
    fetchGSTRecords();
    fetchUploadedDocuments();
  }, []);

  // Fetch GST Records
  const fetchGSTRecords = async () => {
    setIsLoadingGST(true);
    setGstError(null);
    try {
      const response = await fetch(API_BASE_URL, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch GST records");
      }

      const data = await response.json();
      setGstRecords(data);
    } catch (error) {
      console.error("Error fetching GST records:", error);
      setGstError("Failed to load GST records. Please try again.");
    } finally {
      setIsLoadingGST(false);
    }
  };

  // Fetch Uploaded Documents
  const fetchUploadedDocuments = async () => {
    setIsLoadingDocuments(true);
    try {
      const response = await fetch(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/company/company_document.php?company_id=1",
        {
          method: "GET",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch documents");
      }

      const result = await response.json();
      if (result.status && result.data) {
        setUploadedDocuments(result.data);
      }
    } catch (error) {
      console.error("Error fetching documents:", error);
    } finally {
      setIsLoadingDocuments(false);
    }
  };

  // Smooth scroll when sections are toggled
  useEffect(() => {
    if (showGSTSection && gstSectionRef.current) {
      gstSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showGSTSection]);

  useEffect(() => {
    if (showDocumentSection && documentSectionRef.current) {
      documentSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showDocumentSection]);

  useEffect(() => {
    if (showBankSection && bankSectionRef.current) {
      bankSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showBankSection]);

  // Card Click Handlers
  const handleGSTCard = () => {
    setShowGSTSection(!showGSTSection);
    setShowDocumentSection(false);
    setShowBankSection(false);
  };

  const handleDocumentCard = () => {
    setShowDocumentSection(!showDocumentSection);
    setShowGSTSection(false);
    setShowBankSection(false);
  };

  const handleBankCard = () => {
    setShowBankSection(!showBankSection);
    setShowGSTSection(false);
    setShowDocumentSection(false);
  };

  // GST Save Handler
  const handleSaveGST = async () => {
    setIsSavingGST(true);
    setGstError(null);
    setGstSuccess(null);

    const payload = {
      gstin: gstinNumber,
      gst_percentage: gstPercentage,
    };

    console.log("GST Payload:", payload);

    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to save GST details");
      }

      const data = await response.json();
      console.log("GST API Response:", data);
      
      setGstSuccess(data.message || "GST details saved successfully!");

      // Reset form
      setGstinNumber("");
      setGstPercentage("");

      // Refresh GST records
      await fetchGSTRecords();

      // Clear success message after 3 seconds
      setTimeout(() => {
        setGstSuccess(null);
      }, 3000);
    } catch (error) {
      console.error("Error saving GST details:", error);
      setGstError("Failed to save GST details. Please try again.");
    } finally {
      setIsSavingGST(false);
    }
  };

  // Edit Modal Handlers
  const handleEditClick = (recordId) => {
    setSelectedRecordId(recordId);
    setEditModalOpen(true);
  };

  const handleEditModalClose = () => {
    setEditModalOpen(false);
    setSelectedRecordId(null);
  };

  const handleUpdateSuccess = async () => {
    setSnackbarMessage("👉 GST details updated successfully.");
    setSnackbarSeverity("success");
    setSnackbarOpen(true);
    await fetchGSTRecords();
  };

  // Delete Modal Handlers
  const handleDeleteClick = (recordId) => {
    setSelectedRecordId(recordId);
    setDeleteModalOpen(true);
  };

  const handleDeleteModalClose = () => {
    setDeleteModalOpen(false);
    setSelectedRecordId(null);
  };

  const handleDeleteSuccess = async () => {
    setSnackbarMessage("👉 GST details deleted successfully.");
    setSnackbarSeverity("success");
    setSnackbarOpen(true);
    await fetchGSTRecords();
  };

  // Snackbar Handler
  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  // Bank Partners Save Handler
  const handleSaveBankPartners = async () => {
    const payload = {
      bank_partners: selectedBanks,
    };

    console.log("Bank Partners Payload:", payload);

    try {
      const response = await fetch(
        "https://dummyapi.io/company/saveBankPartners",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      console.log("Bank Partners API Response:", response);
      alert("Bank partners saved successfully!");

      setSelectedBanks([]);
    } catch (error) {
      console.error("Error saving bank partners:", error);
      alert("Bank partners logged to console (dummy API)");
    }
  };

  // Handle required document file upload
  const handleRequiredDocumentFileUpload = (id, event) => {
    const file = event.target.files[0];
    if (file) {
      setRequiredDocuments(requiredDocuments.map(doc => 
        doc.id === id ? { ...doc, file: file, filePreview: URL.createObjectURL(file) } : doc
      ));
    }
  };

  // Add new document row
  const handleAddDocumentRow = () => {
    setDocumentRows([
      ...documentRows,
      { id: Date.now(), documentName: "", file: null, filePreview: null }
    ]);
  };

  // Remove document row
  const handleRemoveDocumentRow = (id) => {
    if (documentRows.length > 1) {
      setDocumentRows(documentRows.filter(row => row.id !== id));
    }
  };

  // Update document name
  const handleDocumentNameChange = (id, name) => {
    setDocumentRows(documentRows.map(row => 
      row.id === id ? { ...row, documentName: name } : row
    ));
  };

  // Handle document file upload
  const handleDocumentFileUpload = (id, event) => {
    const file = event.target.files[0];
    if (file) {
      setDocumentRows(documentRows.map(row => 
        row.id === id ? { ...row, file: file, filePreview: URL.createObjectURL(file) } : row
      ));
    }
  };

  // Convert file to Base64
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  // Upload required document (Company Logo or Signature)
  const handleUploadRequiredDocument = async (doc) => {
    if (!doc.file) {
      setSnackbarMessage(`Please select a file for ${doc.documentName}`);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    try {
      const base64File = await fileToBase64(doc.file);
      
      const payload = {
        company_id: 1,
        document_name: doc.documentName,
        base64_file: base64File
      };

      const response = await fetch(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/company/company_document.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (result.statusCode === 201 || result.status === false) {
        setSnackbarMessage(`Document "${doc.documentName}" uploaded successfully`);
        setSnackbarSeverity("success");
        setSnackbarOpen(true);

        // Clear the file from the required document
        setRequiredDocuments(requiredDocuments.map(d => 
          d.id === doc.id ? { ...d, file: null, filePreview: null } : d
        ));

        // Refresh uploaded documents list
        await fetchUploadedDocuments();
      } else {
        throw new Error(result.message || "Upload failed");
      }
    } catch (error) {
      console.error("Error uploading document:", error);
      setSnackbarMessage("Failed to upload document. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  // Upload individual document
  const handleUploadDocument = async (row) => {
    if (!row.documentName || !row.file) {
      setSnackbarMessage("Please provide document name and file");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    try {
      const base64File = await fileToBase64(row.file);
      
      const payload = {
        company_id: 1,
        document_name: row.documentName,
        base64_file: base64File
      };

      const response = await fetch(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/company/company_document.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (result.statusCode === 201 || result.status === false) {
        setSnackbarMessage(`Document "${row.documentName}" uploaded successfully`);
        setSnackbarSeverity("success");
        setSnackbarOpen(true);

        // Remove the uploaded row
        setDocumentRows(documentRows.filter(r => r.id !== row.id));

        // Add a new empty row if this was the last one
        if (documentRows.length === 1) {
          setDocumentRows([
            { id: Date.now(), documentName: "", file: null, filePreview: null }
          ]);
        }

        // Refresh uploaded documents list
        await fetchUploadedDocuments();
      } else {
        throw new Error(result.message || "Upload failed");
      }
    } catch (error) {
      console.error("Error uploading document:", error);
      setSnackbarMessage("Failed to upload document. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  // Preview document
  const handlePreviewDocument = (doc) => {
    setPreviewDocument(doc);
    setPreviewModalOpen(true);
  };

  const handleClosePreviewModal = () => {
    setPreviewModalOpen(false);
    setPreviewDocument(null);
  };

  // Multi-select handler
  const handleBankChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedBanks(typeof value === "string" ? value.split(",") : value);
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <Box
        borderRadius={2}
        bgcolor={"#fff"}
        mt={"10px"}
        padding={"2rem"}
        sx={{
          overflowX: "auto",
          maxWidth: "100%",
        }}
      >
        <Stack
          sx={{
            display: "flex",
            justifyContent: "start",
            flexDirection: "row",
            flexWrap: "nowrap",
            width: "100%",
            gap: "3.5rem",
            whiteSpace: "nowrap",
          }}
        >
          {/* Card 1: Add GST % */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              width: "300px",
              minWidth: "300px",
              height: "160px",
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
            }}
            onClick={handleGSTCard}
          >
            <CardActionArea>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <PercentIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Add GST(%) Details
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Configure GST Details
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>

          {/* Card 2: Upload Company Documents */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              width: "300px",
              minWidth: "300px",
              height: "160px",
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
            }}
            onClick={handleDocumentCard}
          >
            <CardActionArea>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <UploadFileIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Upload Company Documents
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Upload Logo & Signature
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>

          {/* Card 3: Enter Bank Partners */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              width: "300px",
              minWidth: "300px",
              height: "160px",
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
            }}
            onClick={handleBankCard}
          >
            <CardActionArea>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AccountBalanceIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Enter Bank Partners
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Manage Bank Partnerships
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Stack>
      </Box>

      {/* GST Section */}
      {showGSTSection && (
        <Box
          ref={gstSectionRef}
          borderRadius={2}
          bgcolor={"#fff"}
          mt={"20px"}
          padding={"2rem"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px"}
        >
          <Typography
            fontSize={"24px"}
            fontWeight={"600"}
            color={"#000"}
            mb={3}
          >
            Add GST Details
          </Typography>

          {gstError && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setGstError(null)}>
              {gstError}
            </Alert>
          )}

          {gstSuccess && (
            <Alert severity="success" sx={{ mb: 2 }} onClose={() => setGstSuccess(null)}>
              {gstSuccess}
            </Alert>
          )}

          <Stack spacing={3}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="GSTIN Number"
                  variant="outlined"
                  fullWidth
                  value={gstinNumber}
                  onChange={(e) => setGstinNumber(e.target.value)}
                  placeholder="Enter GSTIN (e.g.,  )"
                  inputProps={{ maxLength: 15 }}
                  disabled={isSavingGST}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="GST Percentage"
                  variant="outlined"
                  fullWidth
                  type="number"
                  value={gstPercentage}
                  onChange={(e) => setGstPercentage(e.target.value)}
                  placeholder="Enter GST % (e.g., 18)"
                  inputProps={{ min: 0, max: 100, step: 0.01 }}
                  disabled={isSavingGST}
                />
              </Grid>
            </Grid>

            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#6E76E5",
                  color: "#fff",
                  padding: "10px 30px",
                  fontWeight: "600",
                  width: "200px",
                  "&:hover": {
                    bgcolor: "#5a5fc7",
                  },
                  "&:disabled": {
                    bgcolor: "#ccc",
                  },
                }}
                onClick={handleSaveGST}
                disabled={!gstinNumber || !gstPercentage || isSavingGST}
              >
                {isSavingGST ? <CircularProgress size={24} color="inherit" /> : "Save"}
              </Button>
            </Box>
          </Stack>
        </Box>
      )}

      {/* GST Records Display Section */}
      {showGSTSection && (
        <Box
          borderRadius={2}
          bgcolor={"#fff"}
          mt={"20px"}
          padding={"2rem"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px"}
        >
          <Typography
            fontSize={"24px"}
            fontWeight={"600"}
            color={"#000"}
            mb={3}
          >
            Saved GST Details
          </Typography>

          {isLoadingGST ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : gstRecords.length === 0 ? (
            <Box
              sx={{
                textAlign: "center",
                py: 4,
                bgcolor: "#F3F4FF",
                borderRadius: 2,
              }}
            >
              <PercentIcon sx={{ fontSize: 60, color: "#6E76E5", mb: 2 }} />
              <Typography fontSize={"16px"} color={"#858585"}>
                No GST records found. Add your first GST detail above.
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {gstRecords.map((record) => (
                <Grid item xs={12} sm={6} md={4} key={record.id}>
                  <Card
                    sx={{
                      borderLeft: "6px solid #6E76E5",
                      boxShadow: 2,
                      borderRadius: 2,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        boxShadow: 4,
                        transform: "translateY(-4px)",
                      },
                    }}
                  >
                    <CardContent>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "start",
                          mb: 2,
                        }}
                      >
                        <Box
                          sx={{
                            bgcolor: "#6E76E5",
                            color: "#fff",
                            borderRadius: "50%",
                            width: 48,
                            height: 48,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <PercentIcon />
                        </Box>
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <IconButton
                            size="small"
                            sx={{
                              bgcolor: "#E3F2FD",
                              color: "#2196F3",
                              "&:hover": {
                                bgcolor: "#2196F3",
                                color: "#fff",
                              },
                            }}
                            onClick={() => handleEditClick(record.id)}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            sx={{
                              bgcolor: "#FFEBEE",
                              color: "#F44336",
                              "&:hover": {
                                bgcolor: "#F44336",
                                color: "#fff",
                              },
                            }}
                            onClick={() => handleDeleteClick(record.id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>

                      <Typography
                        fontSize={"12px"}
                        fontWeight={"500"}
                        color={"#858585"}
                        mb={0.5}
                      >
                        GSTIN Number
                      </Typography>
                      <Typography
                        fontSize={"18px"}
                        fontWeight={"700"}
                        color={"#000"}
                        mb={2}
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {record.gstin}
                      </Typography>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 2,
                        }}
                      >
                        <Box>
                          <Typography
                            fontSize={"12px"}
                            fontWeight={"500"}
                            color={"#858585"}
                          >
                            GST Rate
                          </Typography>
                          <Typography
                            fontSize={"24px"}
                            fontWeight={"700"}
                            color={"#6E76E5"}
                          >
                            {record.gst_percentage}%
                          </Typography>
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          pt: 2,
                          borderTop: "1px solid #E0E0E0",
                        }}
                      >
                        <Typography
                          fontSize={"11px"}
                          fontWeight={"500"}
                          color={"#858585"}
                        >
                          Created: {formatDate(record.created_at)}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      )}

      {/* Document Upload Section */}
      {showDocumentSection && (
        <Box
          ref={documentSectionRef}
          borderRadius={2}
          bgcolor={"#fff"}
          mt={"20px"}
          padding={"2rem"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px"}
        >
          <Typography
            fontSize={"24px"}
            fontWeight={"600"}
            color={"#000"}
            mb={3}
          >
            Upload Company Documents
          </Typography>

          {/* Required Documents Section */}
          <Box sx={{ mb: 4 }}>
            <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"} mb={3}>
              Required Documents
            </Typography>

            {requiredDocuments.map((doc) => (
              <Box
                key={doc.id}
                sx={{
                  border: "1px solid #E0E0E0",
                  borderRadius: 2,
                  padding: 2,
                  mb: 2,
                  bgcolor: "#F3F4FF",
                }}
              >
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={3}>
                    <TextField
                      label="Document Name"
                      variant="outlined"
                      fullWidth
                      size="small"
                      value={doc.documentName}
                      disabled
                      sx={{
                        "& .MuiInputBase-input.Mui-disabled": {
                          WebkitTextFillColor: "#000",
                          fontWeight: 600,
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      startIcon={<CloudUploadIcon />}
                      sx={{
                        borderColor: "#6E76E5",
                        color: "#6E76E5",
                        height: "40px",
                        "&:hover": {
                          borderColor: "#5a5fc7",
                          bgcolor: "#E8EAFF",
                        },
                      }}
                    >
                      {doc.file ? doc.file.name : "Choose File"}
                      <input
                        type="file"
                        hidden
                        accept="*/*"
                        onChange={(e) => handleRequiredDocumentFileUpload(doc.id, e)}
                      />
                    </Button>
                  </Grid>
                  <Grid item xs={12} md={5}>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button
                        variant="contained"
                        disabled={!doc.file}
                        sx={{
                          bgcolor: "#6E76E5",
                          color: "#fff",
                          flex: 1,
                          "&:hover": {
                            bgcolor: "#5a5fc7",
                          },
                          "&:disabled": {
                            bgcolor: "#ccc",
                          },
                        }}
                        onClick={() => handleUploadRequiredDocument(doc)}
                      >
                        Upload
                      </Button>
                      {doc.file && (
                        <IconButton
                          sx={{
                            border: "1px solid #6E76E5",
                            color: "#6E76E5",
                            "&:hover": {
                              bgcolor: "#E8EAFF",
                            },
                          }}
                          onClick={() => window.open(doc.filePreview, "_blank")}
                        >
                          <Box component="span" sx={{ fontSize: "18px" }}>👁️</Box>
                        </IconButton>
                      )}
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            ))}
          </Box>

          {/* Additional Documents Section */}
          <Box sx={{ pt: 4, borderTop: "2px solid #E0E0E0" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
              <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                Additional Documents
              </Typography>
              <Button
                variant="outlined"
                startIcon={<Box component="span" sx={{ fontSize: "20px", fontWeight: "bold" }}>+</Box>}
                sx={{
                  borderColor: "#6E76E5",
                  color: "#6E76E5",
                  "&:hover": {
                    borderColor: "#5a5fc7",
                    bgcolor: "#F3F4FF",
                  },
                }}
                onClick={handleAddDocumentRow}
              >
                Add Document
              </Button>
            </Box>

            {documentRows.map((row, index) => (
              <Box
                key={row.id}
                sx={{
                  border: "1px solid #E0E0E0",
                  borderRadius: 2,
                  padding: 2,
                  mb: 2,
                  bgcolor: "#FAFAFA",
                }}
              >
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={3}>
                    <TextField
                      label="Document Name"
                      variant="outlined"
                      fullWidth
                      size="small"
                      value={row.documentName}
                      onChange={(e) => handleDocumentNameChange(row.id, e.target.value)}
                      placeholder="Enter document name"
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      startIcon={<CloudUploadIcon />}
                      sx={{
                        borderColor: "#6E76E5",
                        color: "#6E76E5",
                        height: "40px",
                        "&:hover": {
                          borderColor: "#5a5fc7",
                          bgcolor: "#F3F4FF",
                        },
                      }}
                    >
                      {row.file ? row.file.name : "Choose File"}
                      <input
                        type="file"
                        hidden
                        accept="*/*"
                        onChange={(e) => handleDocumentFileUpload(row.id, e)}
                      />
                    </Button>
                  </Grid>
                  <Grid item xs={12} md={5}>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button
                        variant="contained"
                        disabled={!row.documentName || !row.file}
                        sx={{
                          bgcolor: "#6E76E5",
                          color: "#fff",
                          flex: 1,
                          "&:hover": {
                            bgcolor: "#5a5fc7",
                          },
                          "&:disabled": {
                            bgcolor: "#ccc",
                          },
                        }}
                        onClick={() => handleUploadDocument(row)}
                      >
                        Upload
                      </Button>
                      {row.file && (
                        <IconButton
                          sx={{
                            border: "1px solid #6E76E5",
                            color: "#6E76E5",
                            "&:hover": {
                              bgcolor: "#F3F4FF",
                            },
                          }}
                          onClick={() => window.open(row.filePreview, "_blank")}
                        >
                          <Box component="span" sx={{ fontSize: "18px" }}>👁️</Box>
                        </IconButton>
                      )}
                      {documentRows.length > 1 && (
                        <IconButton
                          sx={{
                            color: "#F44336",
                            "&:hover": {
                              bgcolor: "#FFEBEE",
                            },
                          }}
                          onClick={() => handleRemoveDocumentRow(row.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      )}
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            ))}
          </Box>

          {/* Uploaded Documents Display */}
          {uploadedDocuments.length > 0 && (
            <Box sx={{ mt: 5, pt: 4, borderTop: "2px solid #E0E0E0" }}>
              <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"} mb={3}>
                Uploaded Documents
              </Typography>

              {isLoadingDocuments ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                  <CircularProgress />
                </Box>
              ) : (
                <Grid container spacing={3}>
                  {uploadedDocuments.map((doc) => (
                    <Grid item xs={12} sm={6} md={4} key={doc.document_id}>
                      <Card
                        sx={{
                          borderLeft: "6px solid #6E76E5",
                          boxShadow: 2,
                          borderRadius: 2,
                          transition: "all 0.3s ease",
                          "&:hover": {
                            boxShadow: 4,
                            transform: "translateY(-4px)",
                          },
                        }}
                      >
                        <CardContent>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "start",
                              mb: 2,
                            }}
                          >
                            <Box
                              sx={{
                                bgcolor: "#6E76E5",
                                color: "#fff",
                                borderRadius: "50%",
                                width: 48,
                                height: 48,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <UploadFileIcon />
                            </Box>
                            <IconButton
                              size="small"
                              sx={{
                                bgcolor: "#E3F2FD",
                                color: "#2196F3",
                                "&:hover": {
                                  bgcolor: "#2196F3",
                                  color: "#fff",
                                },
                              }}
                              onClick={() => handlePreviewDocument(doc)}
                            >
                              <Box component="span" sx={{ fontSize: "18px" }}>👁️</Box>
                            </IconButton>
                          </Box>

                          <Typography
                            fontSize={"12px"}
                            fontWeight={"500"}
                            color={"#858585"}
                            mb={0.5}
                          >
                            Document Name
                          </Typography>
                          <Typography
                            fontSize={"16px"}
                            fontWeight={"700"}
                            color={"#000"}
                            mb={2}
                            sx={{
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {doc.document_name}
                          </Typography>

                          <Box
                            sx={{
                              pt: 2,
                              borderTop: "1px solid #E0E0E0",
                            }}
                          >
                            <Typography
                              fontSize={"11px"}
                              fontWeight={"500"}
                              color={"#858585"}
                            >
                              Uploaded: {formatDate(doc.uploaded_at)}
                            </Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          )}
        </Box>
      )}

      {/* Bank Partners Section */}
      {showBankSection && (
        <Box
          ref={bankSectionRef}
          borderRadius={2}
          bgcolor={"#fff"}
          mt={"20px"}
          padding={"2rem"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px"}
        >
          <Typography
            fontSize={"24px"}
            fontWeight={"600"}
            color={"#000"}
            mb={3}
          >
            Select Bank Partners
          </Typography>

          <Stack spacing={3}>
            <FormControl fullWidth>
              <InputLabel id="bank-partners-label">Bank Partners</InputLabel>
              <Select
                labelId="bank-partners-label"
                id="bank-partners-select"
                multiple
                value={selectedBanks}
                onChange={handleBankChange}
                input={<OutlinedInput label="Bank Partners" />}
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.map((value) => (
                      <Chip key={value} label={value} />
                    ))}
                  </Box>
                )}
              >
                {BANK_OPTIONS.map((bank) => (
                  <MenuItem key={bank.id} value={bank.name}>
                    {bank.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#6E76E5",
                  color: "#fff",
                  padding: "10px 30px",
                  fontWeight: "600",
                  width: "200px",
                  "&:hover": {
                    bgcolor: "#5a5fc7",
                  },
                }}
                onClick={handleSaveBankPartners}
                disabled={selectedBanks.length === 0}
              >
                Save
              </Button>
            </Box>
          </Stack>
        </Box>
      )}

      {/* Edit GST Modal */}
      <EditGSTDetails
        open={editModalOpen}
        onClose={handleEditModalClose}
        recordId={selectedRecordId}
        onUpdateSuccess={handleUpdateSuccess}
      />

      {/* Delete GST Modal */}
      <DeleteGSTDetails
        open={deleteModalOpen}
        onClose={handleDeleteModalClose}
        recordId={selectedRecordId}
        onDeleteSuccess={handleDeleteSuccess}
      />

      {/* Snackbar for Success Messages */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
          sx={{
            width: "100%",
            fontSize: "16px",
            fontWeight: 600,
            boxShadow: 3,
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Document Preview Modal */}
      <Dialog
        open={previewModalOpen}
        onClose={handleClosePreviewModal}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ bgcolor: "#6E76E5", color: "#fff", fontWeight: 600 }}>
          Document Preview
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          {previewDocument && (
            <Box>
              <Typography fontSize={"16px"} fontWeight={"600"} mb={2}>
                {previewDocument.document_name}
              </Typography>
              <Box
                sx={{
                  border: "1px solid #E0E0E0",
                  borderRadius: 2,
                  p: 2,
                  bgcolor: "#F5F5F5",
                  textAlign: "center",
                }}
              >
                <Typography fontSize={"14px"} color={"#858585"} mb={2}>
                  Document Path: {previewDocument.document_path}
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#6E76E5",
                    "&:hover": {
                      bgcolor: "#5a5fc7",
                    },
                  }}
                  onClick={() => window.open(`https://uponlytech.com/uponly_one_realestate_uat_backend/api/company/${previewDocument.document_path}`, "_blank")}
                >
                  Open Document
                </Button>
              </Box>
              <Typography fontSize={"12px"} color={"#858585"} mt={2}>
                Uploaded: {formatDate(previewDocument.uploaded_at)}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClosePreviewModal}
            sx={{ color: "#6E76E5" }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}