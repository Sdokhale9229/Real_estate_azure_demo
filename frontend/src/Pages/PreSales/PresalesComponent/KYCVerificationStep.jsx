import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Alert,
  AlertTitle,
  Paper,
  Stack,
  Fade,
  Collapse,
  IconButton,
  Tooltip,
  Badge,
  useTheme,
  alpha,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Grid,
  Zoom,
  Skeleton,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
} from "@mui/material";
import {
  CheckCircle,
  Warning,
  Info,
  CloudUpload,
  Description,
  VerifiedUser,
  Assignment,
  FolderOpen,
  TrendingUp,
  Security,
  HelpOutline,
  Delete,
  Visibility,
  Close,
  InsertDriveFile,
  PictureAsPdf,
  Image,
  Article,
  SwapHoriz,
  Download,
  ZoomIn,
  ZoomOut,
  RotateRight,
  Refresh,
  Error,
  Pending,
  TaskAlt,
  Cancel,
  Schedule,
  Person,
  Comment,
} from "@mui/icons-material";
import toast from "react-hot-toast";

// Document Upload Component with Preview (same as before)
const DocumentUpload = ({
  title,
  icon,
  description,
  required,
  uploadedFile,
  isUploading,
  onFileSelect,
  onDelete,
  onPreview,
}) => {
  const theme = useTheme();
  const fileInputRef = React.useRef(null);

  const getFileIcon = (file) => {
    if (!file) return <InsertDriveFile />;
    const fileType = file.type || "";
    if (fileType.includes("pdf"))
      return <PictureAsPdf sx={{ color: "#d32f2f" }} />;
    if (fileType.includes("image")) return <Image sx={{ color: "#1976d2" }} />;
    return <Article sx={{ color: "#757575" }} />;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const handleClick = () => {
    if (!uploadedFile) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileSelect(title, file);
    }
  };

  return (
    <Box>
      <input
        ref={fileInputRef}
        type="file"
        hidden
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileChange}
      />

      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar
          sx={{
            backgroundColor: uploadedFile
              ? alpha(theme.palette.success.main, 0.1)
              : alpha(theme.palette.grey[500], 0.1),
            color: uploadedFile
              ? theme.palette.success.main
              : theme.palette.grey[600],
            width: 48,
            height: 48,
          }}
        >
          {uploadedFile ? getFileIcon(uploadedFile) : icon}
        </Avatar>

        <Box sx={{ flex: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
            {required && (
              <Chip
                label="Required"
                size="small"
                color="error"
                sx={{ height: 20, fontSize: "0.7rem" }}
              />
            )}
          </Stack>

          {uploadedFile ? (
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="body2" color="text.secondary">
                {uploadedFile.name} • {formatFileSize(uploadedFile.size)}
              </Typography>
              <Chip
                icon={<CheckCircle />}
                label="Uploaded"
                size="small"
                color="success"
                sx={{ height: 20, fontSize: "0.7rem" }}
              />
            </Stack>
          ) : (
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          )}
        </Box>

        <Stack direction="row" spacing={1}>
          {uploadedFile ? (
            <>
              <Tooltip title="Preview">
                <IconButton
                  size="small"
                  onClick={() => onPreview(uploadedFile, title)}
                  sx={{
                    backgroundColor: alpha(theme.palette.info.main, 0.1),
                    "&:hover": {
                      backgroundColor: alpha(theme.palette.info.main, 0.2),
                    },
                  }}
                >
                  <Visibility fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Replace">
                <IconButton
                  size="small"
                  onClick={() => fileInputRef.current?.click()}
                  sx={{
                    backgroundColor: alpha(theme.palette.warning.main, 0.1),
                    "&:hover": {
                      backgroundColor: alpha(theme.palette.warning.main, 0.2),
                    },
                  }}
                >
                  <SwapHoriz fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton
                  size="small"
                  onClick={() => onDelete(title)}
                  sx={{
                    backgroundColor: alpha(theme.palette.error.main, 0.1),
                    "&:hover": {
                      backgroundColor: alpha(theme.palette.error.main, 0.2),
                    },
                  }}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <Button
              variant="outlined"
              size="small"
              startIcon={isUploading ? null : <CloudUpload />}
              onClick={handleClick}
              disabled={isUploading}
              sx={{
                borderRadius: 2,
                textTransform: "none",
                minWidth: 100,
              }}
            >
              {isUploading ? "Uploading..." : "Upload"}
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  );
};

// Document Preview Dialog (same as before)
const DocumentPreviewDialog = ({ open, onClose, file, title }) => {
  const theme = useTheme();
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [imageUrl, setImageUrl] = useState("");

  React.useEffect(() => {
    if (file && file.type?.includes("image")) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 25, 50));
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);

  const handleDownload = () => {
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          backgroundColor: alpha(theme.palette.primary.main, 0.05),
          borderBottom: `1px solid ${theme.palette.divider}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          py: 2,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
          <Chip
            label={file?.name}
            size="small"
            variant="outlined"
            sx={{ maxWidth: 300 }}
          />
        </Stack>
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 0, position: "relative", height: 500 }}>
        {file?.type?.includes("image") ? (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: alpha(theme.palette.grey[900], 0.05),
              overflow: "auto",
              p: 3,
            }}
          >
            <img
              src={imageUrl}
              alt={title}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                transition: "transform 0.3s ease",
                objectFit: "contain",
              }}
            />
          </Box>
        ) : file?.type?.includes("pdf") ? (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: alpha(theme.palette.grey[900], 0.05),
              flexDirection: "column",
              gap: 2,
            }}
          >
            <PictureAsPdf
              sx={{ fontSize: 100, color: theme.palette.error.main }}
            />
            <Typography variant="h6" color="text.secondary">
              PDF Preview
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {file.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Size: {(file.size / 1024 / 1024).toFixed(2)} MB
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <InsertDriveFile
              sx={{ fontSize: 100, color: theme.palette.grey[400] }}
            />
            <Typography variant="body1" color="text.secondary">
              Preview not available for this file type
            </Typography>
          </Box>
        )}

        {/* Preview Controls */}
        {file?.type?.includes("image") && (
          <Paper
            elevation={3}
            sx={{
              position: "absolute",
              bottom: 20,
              left: "50%",
              transform: "translateX(-50%)",
              borderRadius: 3,
              backgroundColor: alpha(theme.palette.background.paper, 0.95),
              backdropFilter: "blur(10px)",
            }}
          >
            <Stack direction="row" spacing={1} sx={{ p: 1 }}>
              <Tooltip title="Zoom Out">
                <IconButton
                  size="small"
                  onClick={handleZoomOut}
                  disabled={zoom <= 50}
                >
                  <ZoomOut />
                </IconButton>
              </Tooltip>
              <Chip
                label={`${zoom}%`}
                size="small"
                sx={{ alignSelf: "center" }}
              />
              <Tooltip title="Zoom In">
                <IconButton
                  size="small"
                  onClick={handleZoomIn}
                  disabled={zoom >= 200}
                >
                  <ZoomIn />
                </IconButton>
              </Tooltip>
              <Tooltip title="Rotate">
                <IconButton size="small" onClick={handleRotate}>
                  <RotateRight />
                </IconButton>
              </Tooltip>
            </Stack>
          </Paper>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          backgroundColor: alpha(theme.palette.grey[100], 0.5),
          borderTop: `1px solid ${theme.palette.divider}`,
          p: 2,
        }}
      >
        <Button
          startIcon={<Download />}
          onClick={handleDownload}
          variant="outlined"
          sx={{ borderRadius: 2, textTransform: "none" }}
        >
          Download
        </Button>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{ borderRadius: 2, textTransform: "none" }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// Existing KYC Information Display Component
const ExistingKYCInfo = ({ existingKyc, onResubmit }) => {
  const theme = useTheme();

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return { color: "success", icon: <TaskAlt /> };
      case "rejected":
        return { color: "error", icon: <Cancel /> };
      case "pending":
        return { color: "warning", icon: <Pending /> };
      default:
        return { color: "info", icon: <Schedule /> };
    }
  };

  const getDocumentStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "verified":
        return "success";
      case "issues found":
        return "error";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  const statusConfig = getStatusColor(existingKyc.kyc_data?.status);

  return (
    <Box sx={{ mt: 3 }}>
      {/* KYC Status Header */}
      <Card
        elevation={0}
        sx={{
          mb: 3,
          borderRadius: 2,
          border: `2px solid ${theme.palette[statusConfig.color].main}`,
          backgroundColor: alpha(theme.palette[statusConfig.color].main, 0.05),
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 2 }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: theme.palette.text.primary,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <VerifiedUser />
              KYC Application Status
            </Typography>
            <Chip
              icon={statusConfig.icon}
              label={existingKyc.kyc_data?.status}
              color={statusConfig.color}
              variant="filled"
              sx={{ fontWeight: 600, fontSize: "0.9rem" }}
            />
          </Stack>

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Stack spacing={1}>
                <Typography variant="body2" color="text.secondary">
                  <strong>Application ID:</strong> {existingKyc.kyc_data?.id}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Submitted:</strong>{" "}
                  {new Date(
                    existingKyc.kyc_data?.submitted_at
                  ).toLocaleDateString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Priority:</strong> {existingKyc.kyc_data?.priority}
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Stack spacing={1}>
                <Typography variant="body2" color="text.secondary">
                  <strong>Completion:</strong>{" "}
                  {existingKyc.kyc_data?.completion_percentage || 0}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Assigned To:</strong>{" "}
                  {existingKyc.kyc_data?.assigned_to_name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Risk Score:</strong>{" "}
                  {existingKyc.kyc_data?.risk_score || 0}
                </Typography>
              </Stack>
            </Grid>
          </Grid>

          {existingKyc.kyc_data?.status === "Rejected" && (
            <Box sx={{ mt: 3 }}>
              <Alert severity="error" sx={{ mb: 2 }}>
                <AlertTitle>Application Rejected</AlertTitle>
                Your KYC application has been rejected. You can resubmit with
                corrected documents.
              </Alert>
              <Button
                variant="contained"
                color="primary"
                startIcon={<Refresh />}
                onClick={onResubmit}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                Resubmit Application
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Documents Status */}
      <Card
        elevation={0}
        sx={{
          mb: 3,
          borderRadius: 2,
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: theme.palette.text.primary,
              mb: 2,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Description />
            Submitted Documents
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Document Type</TableCell>
                  <TableCell>File Name</TableCell>
                  <TableCell>File Size</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Uploaded Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {existingKyc.documents?.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {doc.document_type}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{doc.file_name}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{doc.file_size}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={doc.status}
                        size="small"
                        color={getDocumentStatusColor(doc.status)}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(doc.uploaded_at).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Comments History */}
      {existingKyc.comments && existingKyc.comments.length > 0 && (
        <Card
          elevation={0}
          sx={{
            borderRadius: 2,
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: theme.palette.text.primary,
                mb: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Comment />
              Comments & Updates
            </Typography>

            <Stack spacing={2}>
              {existingKyc.comments.map((comment) => (
                <Paper
                  key={comment.id}
                  elevation={0}
                  sx={{
                    p: 2,
                    backgroundColor: alpha(theme.palette.grey[100], 0.5),
                    borderRadius: 2,
                    borderLeft: `4px solid ${
                      comment.comment_type === "rejection"
                        ? theme.palette.error.main
                        : comment.comment_type === "system"
                        ? theme.palette.info.main
                        : theme.palette.primary.main
                    }`,
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    sx={{ mb: 1 }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {comment.user_name}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Chip
                        label={comment.comment_type}
                        size="small"
                        variant="outlined"
                        sx={{ height: 20, fontSize: "0.7rem" }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {new Date(comment.created_at).toLocaleString()}
                      </Typography>
                    </Stack>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {comment.message}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}

      {/* Document Statistics */}
      {existingKyc.document_statistics && (
        <Paper
          elevation={0}
          sx={{
            mt: 3,
            p: 3,
            borderRadius: 2,
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.info.main,
              0.05
            )} 0%, ${alpha(theme.palette.success.main, 0.05)} 100%)`,
            border: `1px solid ${alpha(theme.palette.info.main, 0.1)}`,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              color: theme.palette.text.primary,
              mb: 2,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <TrendingUp />
            Document Statistics
          </Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Chip
              icon={<Assignment />}
              label={`Total: ${existingKyc.document_statistics.total}`}
              color="info"
              sx={{ fontWeight: 600 }}
            />
            <Chip
              icon={<CheckCircle />}
              label={`Verified: ${existingKyc.document_statistics.verified}`}
              color="success"
              sx={{ fontWeight: 600 }}
            />
            <Chip
              icon={<Warning />}
              label={`Issues: ${existingKyc.document_statistics.issues}`}
              color="error"
              sx={{ fontWeight: 600 }}
            />
            <Chip
              icon={<Pending />}
              label={`Pending: ${existingKyc.document_statistics.pending}`}
              color="warning"
              sx={{ fontWeight: 600 }}
            />
          </Stack>
        </Paper>
      )}
    </Box>
  );
};

// Main KYC Component
const KYCVerificationStep = ({
  kycData,
  setKycData,
  lead,
  onKycStatusUpdate,
  initialKycStatus,
}) => {
  const theme = useTheme();
  const [uploadingDocuments, setUploadingDocuments] = useState({});
  const [showHelp, setShowHelp] = useState(false);
  const [previewDialog, setPreviewDialog] = useState({
    open: false,
    file: null,
    title: "",
  });
  const [thumbnailsLoading, setThumbnailsLoading] = useState({});

  // New states for API integration
  const [loadingKycData, setLoadingKycData] = useState(true);
  const [existingKyc, setExistingKyc] = useState(null);
  const [showResubmissionForm, setShowResubmissionForm] = useState(false);
  const [apiError, setApiError] = useState(null);

  console.log("KYC Data: ", lead);

  const requiredDocuments = [
    {
      name: "Aadhaar Card",
      icon: <VerifiedUser />,
      description: "Government ID verification",
    },
    {
      name: "PAN Card",
      icon: <Assignment />,
      description: "Tax identification",
    },
   
  ];

  const optionalDocuments = [
     {
      name: "Income Proof",
      icon: <TrendingUp />,
      description: "Salary slip or bank statement",
    },
    {
      name: "Address Proof",
      icon: <Description />,
      description: "Utility bill or rental agreement",
    },
    {
      name: "Bank Statement",
      icon: <Description />,
      description: "Last 6 months",
    },
    {
      name: "ITR Documents",
      icon: <Assignment />,
      description: "Income tax returns",
    },
    {
      name: "Property Documents",
      icon: <FolderOpen />,
      description: "If applicable",
    },
    {
      name: "Other Documents",
      icon: <CloudUpload />,
      description: "Supporting documents",
    },
  ];

  // API call to check existing KYC application
  useEffect(() => {
    const checkExistingKyc = async () => {
      if (!lead?.LeadID) {
        setLoadingKycData(false);
        return;
      }

      try {
        setLoadingKycData(true);
        setApiError(null);

        const response = await fetch(
          `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/kyc/kyc_details_lead_id.php?lead_id=${lead.LeadID}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          }
        );

        const data = await response.json();

        if (response.ok && data.status) {
          // KYC application exists
          setExistingKyc(data.data);
          console.log("Existing KYC found:", data.data);
          onKycStatusUpdate({
            hasExistingKyc: true,
            existingKycData: data.data,
            kycApplicationStatus: data.data?.kyc_data?.status,
            isResubmitting: false,
          });
        } else if (response.status === 404 || data.statusCode === 404) {
          // No KYC application found - this is normal for new applications
          setExistingKyc(null);
          console.log("No existing KYC application found");
        } else {
          // Other error
          console.error("API Error:", data);
          setApiError(data.message || "Failed to check KYC status");
        }
      } catch (error) {
        console.error("Network Error:", error);
        setApiError("Network error. Please check your connection.");
      } finally {
        setLoadingKycData(false);
      }
    };

    checkExistingKyc();
  }, [lead?.LeadID]);

  // Handle resubmission for rejected applications
  const handleResubmission = () => {
    setShowResubmissionForm(true);
    setExistingKyc(null); // Hide existing data to show upload form
    toast.success("You can now resubmit your KYC documents");
  };

  // File size validation
  const validateFileSize = (file, maxSizeMB = 5) => {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      toast.error(
        `File size exceeds ${maxSizeMB}MB limit. Please upload a smaller file.`
      );
      return false;
    }
    return true;
  };

  const handleFileSelect = (docType, file) => {
    if (!file) return;

    // Validate file size
    if (!validateFileSize(file)) return;

    // Set uploading state for this document
    setUploadingDocuments((prev) => ({ ...prev, [docType]: true }));
    setThumbnailsLoading((prev) => ({ ...prev, [docType]: true }));

    // Add a small delay to simulate file validation/processing
    setTimeout(() => {
      setKycData((prev) => ({
        ...prev,
        documents: { ...prev.documents, [docType]: file },
      }));

      // Clear uploading state
      setUploadingDocuments((prev) => ({ ...prev, [docType]: false }));

      // Simulate thumbnail generation
      setTimeout(() => {
        setThumbnailsLoading((prev) => ({ ...prev, [docType]: false }));
      }, 500);
    }, 1000);
  };

  const handleFileDelete = (docType) => {
    setKycData((prev) => {
      const newDocuments = { ...prev.documents };
      delete newDocuments[docType];
      return { ...prev, documents: newDocuments };
    });
  };

  const handlePreview = (file, title) => {
    setPreviewDialog({ open: true, file, title });
  };

  const isAllRequiredUploaded = () => {
    return requiredDocuments.every((doc) => kycData.documents[doc.name]);
  };

  const uploadedRequiredCount = requiredDocuments.filter(
    (doc) => kycData.documents[doc.name]
  ).length;

  const uploadedOptionalCount = optionalDocuments.filter(
    (doc) => kycData.documents[doc.name]
  ).length;

  const totalProgress =
    (uploadedRequiredCount / requiredDocuments.length) * 70 +
    (uploadedOptionalCount / optionalDocuments.length) * 30;

  // Generate thumbnail for uploaded documents
  const DocumentThumbnail = ({ file, title }) => {
    const [thumbnail, setThumbnail] = useState(null);

    React.useEffect(() => {
      if (file && file.type?.includes("image")) {
        const url = URL.createObjectURL(file);
        setThumbnail(url);
        return () => URL.revokeObjectURL(url);
      }
    }, [file]);

    const getFileIcon = () => {
      const fileType = file?.type || "";
      if (fileType.includes("pdf"))
        return <PictureAsPdf sx={{ fontSize: 40, color: "#d32f2f" }} />;
      if (fileType.includes("image") && !thumbnail)
        return <Image sx={{ fontSize: 40, color: "#1976d2" }} />;
      if (!fileType)
        return <InsertDriveFile sx={{ fontSize: 40, color: "#757575" }} />;
      return <Article sx={{ fontSize: 40, color: "#757575" }} />;
    };

    return (
      <Paper
        elevation={1}
        sx={{
          width: 100,
          height: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 2,
          overflow: "hidden",
          cursor: "pointer",
          transition: "all 0.3s ease",
          border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
          "&:hover": {
            transform: "scale(1.05)",
            boxShadow: theme.shadows[4],
            borderColor: theme.palette.primary.main,
          },
        }}
        onClick={() => handlePreview(file, title)}
      >
        {thumbnailsLoading[title] ? (
          <Skeleton variant="rectangular" width="100%" height="100%" />
        ) : thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          getFileIcon()
        )}
      </Paper>
    );
  };

  // Loading state
  if (loadingKycData) {
    return (
      <Box
        sx={{
          mt: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          py: 8,
        }}
      >
        <CircularProgress size={60} sx={{ mb: 2 }} />
        <Typography variant="h6" color="text.secondary">
          Checking KYC Application Status...
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Please wait while we verify your existing documents
        </Typography>
      </Box>
    );
  }

  // Error state
  if (apiError) {
    return (
      <Box sx={{ mt: 3 }}>
        <Alert
          severity="error"
          sx={{ borderRadius: 2 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => window.location.reload()}
              startIcon={<Refresh />}
            >
              Retry
            </Button>
          }
        >
          <AlertTitle>Error Loading KYC Status</AlertTitle>
          {apiError}
        </Alert>
      </Box>
    );
  }

  // Show existing KYC data if application exists and not showing resubmission form
  if (existingKyc && !showResubmissionForm) {
    return (
      <ExistingKYCInfo
        existingKyc={existingKyc}
        onResubmit={handleResubmission}
      />
    );
  }

  // Show upload form (for new applications or resubmissions)
  return (
    <Box sx={{ mt: 3 }}>
      {/* Resubmission Notice */}
      {showResubmissionForm && (
        <Alert
          severity="info"
          sx={{ mb: 3, borderRadius: 2 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => {
                setShowResubmissionForm(false);
                setExistingKyc(existingKyc);

                // Update parent to cancel resubmission
                if (onKycStatusUpdate) {
                  onKycStatusUpdate({
                    hasExistingKyc: true,
                    existingKycData: existingKyc,
                    kycApplicationStatus: existingKyc?.kyc_data?.status,
                    isResubmitting: false,
                  });
                }
              }}
            >
              Cancel
            </Button>
          }
        >
          <AlertTitle>KYC Resubmission</AlertTitle>
          You are resubmitting your KYC application. Please upload corrected
          documents.
        </Alert>
      )}

      {/* Help Section */}
      <Collapse in={showHelp}>
        <Alert
          severity="info"
          sx={{
            mb: 3,
            borderRadius: 2,
            "& .MuiAlert-icon": {
              fontSize: 28,
            },
          }}
        >
          <AlertTitle sx={{ fontWeight: 600 }}>
            Document Upload Guidelines
          </AlertTitle>
          <Box component="ul" sx={{ pl: 2, mb: 0 }}>
            <li>Files should be in PDF, JPG, or PNG format</li>
            <li>Maximum file size: 5MB per document</li>
            <li>Ensure documents are clear and readable</li>
            <li>All pages of multi-page documents should be included</li>
          </Box>
        </Alert>
      </Collapse>

      {/* Document Thumbnails Gallery */}
      {uploadedRequiredCount + uploadedOptionalCount > 0 && (
        <Card
          elevation={0}
          sx={{
            mb: 3,
            borderRadius: 2,
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: alpha(theme.palette.primary.main, 0.02),
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: theme.palette.text.primary,
                mb: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Visibility />
              Uploaded Documents Preview
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              {[...requiredDocuments, ...optionalDocuments].map(
                (doc) =>
                  kycData.documents[doc.name] && (
                    <Zoom in={true} key={doc.name}>
                      <Box>
                        <DocumentThumbnail
                          file={kycData.documents[doc.name]}
                          title={doc.name}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            display: "block",
                            textAlign: "center",
                            mt: 1,
                            color: theme.palette.text.secondary,
                          }}
                        >
                          {doc.name.length > 12
                            ? `${doc.name.substring(0, 12)}...`
                            : doc.name}
                        </Typography>
                      </Box>
                    </Zoom>
                  )
              )}
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Required Documents Section */}
      <Card
        elevation={0}
        sx={{
          mb: 3,
          borderRadius: 2,
          border: `1px solid ${theme.palette.divider}`,
          overflow: "visible",
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 3 }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: theme.palette.text.primary,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Badge
                badgeContent={uploadedRequiredCount}
                color="primary"
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: isAllRequiredUploaded()
                      ? theme.palette.success.main
                      : theme.palette.warning.main,
                  },
                }}
              >
                <Assignment />
              </Badge>
              Required Documents
            </Typography>
            <Chip
              icon={isAllRequiredUploaded() ? <CheckCircle /> : <Warning />}
              label={
                isAllRequiredUploaded()
                  ? "Complete"
                  : `${uploadedRequiredCount}/${requiredDocuments.length} Uploaded`
              }
              color={isAllRequiredUploaded() ? "success" : "warning"}
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Stack>

          <Stack spacing={2}>
            {requiredDocuments.map((doc, index) => (
              <Fade in={true} timeout={300 * (index + 1)} key={doc.name}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: kycData.documents[doc.name]
                      ? alpha(theme.palette.success.main, 0.05)
                      : alpha(theme.palette.grey[500], 0.05),
                    border: `1px solid ${
                      kycData.documents[doc.name]
                        ? alpha(theme.palette.success.main, 0.2)
                        : theme.palette.divider
                    }`,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: theme.shadows[2],
                    },
                  }}
                >
                  <DocumentUpload
                    title={doc.name}
                    icon={doc.icon}
                    description={doc.description}
                    required
                    uploadedFile={kycData.documents[doc.name]}
                    isUploading={uploadingDocuments[doc.name]}
                    onFileSelect={handleFileSelect}
                    onDelete={handleFileDelete}
                    onPreview={handlePreview}
                  />
                </Paper>
              </Fade>
            ))}
          </Stack>
        </CardContent>
      </Card>

      {/* Optional Documents Section */}
      <Card
        elevation={0}
        sx={{
          mb: 3,
          borderRadius: 2,
          border: `1px solid ${theme.palette.divider}`,
          backgroundColor: alpha(theme.palette.grey[50], 0.5),
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 3 }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: theme.palette.text.primary,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Badge badgeContent={uploadedOptionalCount} color="info">
                <FolderOpen />
              </Badge>
              Additional Documents
            </Typography>
            <Chip
              icon={<Info />}
              label="Optional"
              color="info"
              variant="outlined"
              size="small"
              sx={{ fontWeight: 600 }}
            />
          </Stack>

          <Stack spacing={2}>
            {optionalDocuments.map((doc, index) => (
              <Fade in={true} timeout={300 * (index + 1)} key={doc.name}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: kycData.documents[doc.name]
                      ? alpha(theme.palette.info.main, 0.05)
                      : "transparent",
                    border: `1px solid ${
                      kycData.documents[doc.name]
                        ? alpha(theme.palette.info.main, 0.2)
                        : theme.palette.divider
                    }`,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: alpha(theme.palette.grey[100], 0.5),
                      transform: "translateY(-2px)",
                      boxShadow: theme.shadows[1],
                    },
                  }}
                >
                  <DocumentUpload
                    title={doc.name}
                    icon={doc.icon}
                    description={doc.description}
                    uploadedFile={kycData.documents[doc.name]}
                    isUploading={uploadingDocuments[doc.name]}
                    onFileSelect={handleFileSelect}
                    onDelete={handleFileDelete}
                    onPreview={handlePreview}
                  />
                </Paper>
              </Fade>
            ))}
          </Stack>
        </CardContent>
      </Card>

      {/* Status Summary */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 2,
          background: `linear-gradient(135deg, ${alpha(
            theme.palette.success.main,
            0.05
          )} 0%, ${alpha(theme.palette.info.main, 0.05)} 100%)`,
          border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            color: theme.palette.text.primary,
            mb: 2,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <TrendingUp />
          Verification Status
        </Typography>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Chip
            icon={<CheckCircle />}
            label={`Required: ${uploadedRequiredCount}/${requiredDocuments.length}`}
            color={isAllRequiredUploaded() ? "success" : "warning"}
            sx={{
              fontWeight: 600,
              "& .MuiChip-icon": {
                fontSize: 18,
              },
            }}
          />
          <Chip
            icon={<Info />}
            label={`Optional: ${uploadedOptionalCount}/${optionalDocuments.length}`}
            color="info"
            sx={{
              fontWeight: 600,
              "& .MuiChip-icon": {
                fontSize: 18,
              },
            }}
          />
          {isAllRequiredUploaded() && (
            <Chip
              icon={<VerifiedUser />}
              label="Ready for Verification"
              color="success"
              variant="outlined"
              sx={{
                fontWeight: 600,
                borderWidth: 2,
                "& .MuiChip-icon": {
                  fontSize: 18,
                },
              }}
            />
          )}
        </Stack>
      </Paper>

      {/* Document Preview Dialog */}
      <DocumentPreviewDialog
        open={previewDialog.open}
        onClose={() => setPreviewDialog({ open: false, file: null, title: "" })}
        file={previewDialog.file}
        title={previewDialog.title}
      />
    </Box>
  );
};

export default KYCVerificationStep;
