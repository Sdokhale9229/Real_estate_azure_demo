import React, { useState, useMemo } from "react";
import Papa from "papaparse";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  IconButton,
  Grow,
  Divider,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";
import {
  SaveAlt as SaveAltIcon,
  Close as CloseIcon,
  Upload as UploadIcon,
  CloudUpload as CloudUploadIcon,
  CheckCircle as CheckCircleIcon,
  Description as DescriptionIcon,
  GroupWork as GroupWorkIcon,
  Person as PersonIcon,
  Assignment as AssignmentIcon,
  List as ListIcon,
} from "@mui/icons-material";
import * as XLSX from "xlsx";
import { useImportContext } from "./preSales_Context/ImportContext";
import DownloadSampleFile from "./DownloadSampleFile";
import useBulkImport from "./hooks/useBulkImportModal";
import { ProgressLoader } from "./ProgressLoader/ProgressLoader";

// Transition component for smooth dialog animation
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Grow in direction="up" ref={ref} {...props} />;
});

// Upload Type Selection Page
const UploadTypeSelection = ({ onSelectType }) => (
  <DialogContent sx={{ p: 4 }}>
    <Box sx={{ textAlign: "center", mb: 3 }}>
      <Typography
        variant="h6"
        sx={{ color: "#374151", mb: 1, fontWeight: 600 }}
      >
        Choose Import Method
      </Typography>
      <Typography variant="body2" sx={{ color: "#6B7280" }}>
        Select how you want to import and assign your leads
      </Typography>
    </Box>

    <Box
      sx={{
        display: "flex",
        gap: 3,
        flexDirection: { xs: "column", sm: "row" },
      }}
    >
      {/* Normal Upload Option */}
      <Card
        sx={{
          flex: 1,
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
          border: "2px solid #E5E7EB",
          "&:hover": {
            borderColor: "#6E76E5",
            boxShadow: "0 4px 12px rgba(110, 118, 229, 0.15)",
            transform: "translateY(-2px)",
          },
        }}
        onClick={() => onSelectType("normal")}
      >
        <CardContent sx={{ p: 3, textAlign: "center" }}>
          <Box
            sx={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #6E76E5, #5A63D1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <UploadIcon sx={{ color: "white", fontSize: "28px" }} />
          </Box>
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, mb: 1, color: "#374151" }}
          >
            Normal Upload
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#6B7280", lineHeight: 1.5 }}
          >
            Upload and import all leads with default assignment rules
          </Typography>
        </CardContent>
      </Card>

      {/* Batch Upload Option */}
      {/* <Card
        sx={{
          flex: 1,
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
          border: "2px solid #E5E7EB",
          "&:hover": {
            borderColor: "#6E76E5",
            boxShadow: "0 4px 12px rgba(110, 118, 229, 0.15)",
            transform: "translateY(-2px)",
          },
        }}
        onClick={() => onSelectType("batch")}
      >
        <CardContent sx={{ p: 3, textAlign: "center" }}>
          <Box
            sx={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #10B981, #059669)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <GroupWorkIcon sx={{ color: "white", fontSize: "28px" }} />
          </Box>
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, mb: 1, color: "#374151" }}
          >
            Batch Assignment
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#6B7280", lineHeight: 1.5 }}
          >
            Upload and assign leads in batches to specific team members
          </Typography>
        </CardContent>
      </Card> */}
    </Box>
  </DialogContent>
);

// Batch Assignment Configuration Page
const BatchAssignmentConfig = ({
  data,
  onAssignmentComplete,
  assigneeOptions = [], // This should come from your context/API
}) => {
  const [assignments, setAssignments] = useState([]);
  const [currentAssignment, setCurrentAssignment] = useState({
    fromIndex: 0,
    toIndex: data.length - 1,
    assignedTo: null,
  });
  const [assignmentType, setAssignmentType] = useState("range"); // "range" or "all"
  const [selectedUsers, setSelectedUsers] = useState([]);

  const addRangeAssignment = () => {
    if (
      currentAssignment.assignedTo &&
      currentAssignment.fromIndex <= currentAssignment.toIndex
    ) {
      const newAssignment = {
        ...currentAssignment,
        id: Date.now(),
        recordCount:
          currentAssignment.toIndex - currentAssignment.fromIndex + 1,
      };
      setAssignments([...assignments, newAssignment]);

      // Update next range start
      setCurrentAssignment({
        fromIndex: currentAssignment.toIndex + 1,
        toIndex: data.length - 1,
        assignedTo: null,
      });
    }
  };

  const removeAssignment = (id) => {
    setAssignments(assignments.filter((a) => a.id !== id));
  };

  const handleBulkAssignment = () => {
    if (selectedUsers.length > 0) {
      const recordsPerUser = Math.ceil(data.length / selectedUsers.length);
      const bulkAssignments = selectedUsers.map((user, index) => ({
        id: Date.now() + index,
        fromIndex: index * recordsPerUser,
        toIndex: Math.min((index + 1) * recordsPerUser - 1, data.length - 1),
        assignedTo: user,
        recordCount: Math.min(
          recordsPerUser,
          data.length - index * recordsPerUser
        ),
      }));
      setAssignments(bulkAssignments);
    }
  };

  const handleComplete = () => {
    const finalAssignments =
      assignmentType === "all"
        ? selectedUsers.map((user, index) => {
            const recordsPerUser = Math.ceil(
              data.length / selectedUsers.length
            );
            return {
              fromIndex: index * recordsPerUser,
              toIndex: Math.min(
                (index + 1) * recordsPerUser - 1,
                data.length - 1
              ),
              assignedTo: user,
            };
          })
        : assignments;

    onAssignmentComplete(finalAssignments);
  };

  return (
    <DialogContent sx={{ p: 4, maxHeight: "70vh", overflow: "auto" }}>
      <Typography
        variant="h6"
        sx={{ mb: 3, fontWeight: 600, color: "#374151" }}
      >
        Configure Batch Assignments ({data.length} records)
      </Typography>

      {/* Assignment Type Selection */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
          Assignment Method
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant={assignmentType === "range" ? "contained" : "outlined"}
            onClick={() => setAssignmentType("range")}
            startIcon={<ListIcon />}
            sx={{ borderRadius: "8px" }}
          >
            Range Assignment
          </Button>
          <Button
            variant={assignmentType === "all" ? "contained" : "outlined"}
            onClick={() => setAssignmentType("all")}
            startIcon={<GroupWorkIcon />}
            sx={{ borderRadius: "8px" }}
          >
            Distribute to All
          </Button>
        </Box>
      </Box>

      {assignmentType === "range" ? (
        <>
          {/* Range Assignment Interface */}
          <Box sx={{ mb: 3, p: 3, bgcolor: "#F9FAFB", borderRadius: "12px" }}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
              Add Range Assignment
            </Typography>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                alignItems: "end",
                flexWrap: "wrap",
              }}
            >
              <TextField
                label="From Index"
                type="number"
                value={currentAssignment.fromIndex}
                onChange={(e) =>
                  setCurrentAssignment({
                    ...currentAssignment,
                    fromIndex: parseInt(e.target.value) || 0,
                  })
                }
                size="small"
                sx={{ minWidth: "100px" }}
              />
              <TextField
                label="To Index"
                type="number"
                value={currentAssignment.toIndex}
                onChange={(e) =>
                  setCurrentAssignment({
                    ...currentAssignment,
                    toIndex: parseInt(e.target.value) || 0,
                  })
                }
                size="small"
                sx={{ minWidth: "100px" }}
              />
              <TextField
                select
                label="Assign To"
                value={currentAssignment.assignedTo?.id || ""}
                onChange={(e) => {
                  const user = assigneeOptions.find(
                    (u) => u.id === e.target.value
                  );
                  setCurrentAssignment({
                    ...currentAssignment,
                    assignedTo: user,
                  });
                }}
                size="small"
                sx={{ minWidth: "150px" }}
              >
                {assigneeOptions.map((user) => (
                  <MenuItem key={user.id} value={user.id}>
                    {user.name || user.ename}
                  </MenuItem>
                ))}
              </TextField>
              <Button
                variant="contained"
                onClick={addRangeAssignment}
                disabled={!currentAssignment.assignedTo}
                sx={{ bgcolor: "#6E76E5" }}
              >
                Add Assignment
              </Button>
            </Box>
          </Box>

          {/* Current Assignments Table */}
          {assignments.length > 0 && (
            <TableContainer component={Paper} sx={{ mb: 3 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Range</TableCell>
                    <TableCell>Assigned To</TableCell>
                    <TableCell>Records</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {assignments.map((assignment) => (
                    <TableRow key={assignment.id}>
                      <TableCell>
                        {assignment.fromIndex} - {assignment.toIndex}
                      </TableCell>
                      <TableCell>
                        {assignment.assignedTo?.name ||
                          assignment.assignedTo?.ename}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={assignment.recordCount}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => removeAssignment(assignment.id)}
                        >
                          Remove
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      ) : (
        <>
          {/* Bulk Assignment Interface */}
          <Box sx={{ mb: 3, p: 3, bgcolor: "#F9FAFB", borderRadius: "12px" }}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
              Select Users for Distribution
            </Typography>
            <TextField
              select
              label="Select Users"
              value=""
              onChange={(e) => {
                const user = assigneeOptions.find(
                  (u) => u.id === e.target.value
                );
                if (user && !selectedUsers.find((u) => u.id === user.id)) {
                  setSelectedUsers([...selectedUsers, user]);
                }
              }}
              fullWidth
              size="small"
              sx={{ mb: 2 }}
            >
              {assigneeOptions
                .filter((user) => !selectedUsers.find((u) => u.id === user.id))
                .map((user) => (
                  <MenuItem key={user.id} value={user.id}>
                    {user.name || user.ename}
                  </MenuItem>
                ))}
            </TextField>

            {/* Selected Users */}
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
              {selectedUsers.map((user) => (
                <Chip
                  key={user.id}
                  label={user.name || user.ename}
                  onDelete={() =>
                    setSelectedUsers(
                      selectedUsers.filter((u) => u.id !== user.id)
                    )
                  }
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>

            <Button
              variant="contained"
              onClick={handleBulkAssignment}
              disabled={selectedUsers.length === 0}
              sx={{ bgcolor: "#10B981" }}
            >
              Auto-Distribute (
              {Math.ceil(data.length / Math.max(selectedUsers.length, 1))}{" "}
              records per user)
            </Button>
          </Box>

          {/* Preview Distribution */}
          {assignments.length > 0 && (
            <TableContainer component={Paper} sx={{ mb: 3 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell>Range</TableCell>
                    <TableCell>Records</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {assignments.map((assignment, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        {assignment.assignedTo?.name ||
                          assignment.assignedTo?.ename}
                      </TableCell>
                      <TableCell>
                        {assignment.fromIndex} - {assignment.toIndex}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={assignment.recordCount}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      )}

      <Box sx={{ display: "flex", justifyContent: "end", mt: 3 }}>
        <Button
          variant="contained"
          onClick={handleComplete}
          disabled={assignments.length === 0}
          sx={{ bgcolor: "#6E76E5" }}
        >
          Process Batch Import (
          {assignments.reduce((acc, a) => acc + a.recordCount, 0)} records)
        </Button>
      </Box>
    </DialogContent>
  );
};

// Success Page Component
const ImportSuccessPage = ({
  fileName,
  recordCount,
  batchAssignments = [],
}) => (
  <DialogContent sx={{ p: 4, textAlign: "center" }}>
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        py: 2,
      }}
    >
      {/* Success Animation */}
      <Box
        sx={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #10B981, #059669)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 25px rgba(16, 185, 129, 0.3)",
            animation: "successPulse 2s ease-in-out infinite",
          }}
        >
          <CheckCircleIcon
            sx={{
              fontSize: "40px",
              color: "white",
              animation: "checkmark 0.6s ease-in-out",
            }}
          />
        </Box>

        {/* Ripple Effect */}
        <Box
          sx={{
            position: "absolute",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            border: "2px solid rgba(16, 185, 129, 0.3)",
            animation: "ripple 2s infinite",
          }}
        />
      </Box>

      {/* Success Message */}
      <Box>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: "#059669",
            mb: 1,
          }}
        >
          Import Completed Successfully!
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#6B7280",
            maxWidth: "350px",
            lineHeight: 1.6,
            mb: 2,
          }}
        >
          {batchAssignments.length > 0 ? (
            <>
              Your file has been imported with{" "}
              <strong>{recordCount} records</strong> distributed across{" "}
              <strong>{batchAssignments.length} assignees</strong>.
            </>
          ) : (
            <>
              Your file has been successfully imported with{" "}
              <strong style={{ color: "#374151" }}>
                {recordCount} records
              </strong>
              .
            </>
          )}
        </Typography>

        {fileName && (
          <Box
            sx={{
              mt: 2,
              p: 2,
              backgroundColor: "rgba(110, 118, 229, 0.05)",
              borderRadius: "8px",
              borderLeft: "4px solid #6E76E5",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: "#6B7280",
                fontStyle: "italic",
                fontSize: "14px",
              }}
            >
              File: "{fileName}"
            </Typography>
          </Box>
        )}
      </Box>

      {/* Floating Elements */}
      <Box
        sx={{
          position: "absolute",
          top: "20px",
          right: "20px",
          opacity: 0.6,
          animation: "float 3s ease-in-out infinite",
        }}
      >
        <CloudUploadIcon sx={{ fontSize: "24px", color: "#6E76E5" }} />
      </Box>
    </Box>
  </DialogContent>
);

// Progress Page Component
const ImportProgressPage = ({ progress }) => (
  <DialogContent sx={{ p: 4, textAlign: "center" }}>
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 3,
        py: 2,
        minHeight: "200px",
        justifyContent: "center",
      }}
    >
      {/* Progress Animation */}
      <Box
        sx={{
          position: "relative",
          mb: 2,
        }}
      >
        <Box
          sx={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6E76E5, #5A63D1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 25px rgba(110, 118, 229, 0.3)",
            animation: "progressPulse 2s ease-in-out infinite",
          }}
        >
          <CloudUploadIcon
            sx={{
              fontSize: "32px",
              color: "white",
            }}
          />
        </Box>
      </Box>

      {/* Progress Content */}
      <Box sx={{ width: "100%", maxWidth: "300px" }}>
        <Typography
          variant="h6"
          sx={{
            mb: 2,
            color: "#6E76E5",
            fontWeight: 600,
          }}
        >
          Bulk Import in Progress
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}
        >
          <ProgressLoader progress={progress} />
        </Box>

        <Typography
          variant="body2"
          sx={{
            mt: 2,
            color: "#6B7280",
            fontSize: "14px",
          }}
        >
          Processing your file... Please wait.
        </Typography>
      </Box>
    </Box>
  </DialogContent>
);

const ImportCSVModal = () => {
  const { excelData, setExcelData } = useImportContext();
  const [uploadType, setUploadType] = useState(null); // null, "normal", "batch"
  const [isSuccess, setIsSuccess] = useState(false);
  const [importedFile, setImportedFile] = useState(null);
  const [parsedData, setParsedData] = useState(null);
  const [batchAssignments, setBatchAssignments] = useState([]);
  const [step, setStep] = useState("type-selection"); // "type-selection", "file-upload", "batch-config", "progress", "success"

  const {
    fetchBulkImport,
    progress,
    setProgress,
    isFileChosen,
    setIsFileChosen,
    open,
    setOpen,
    handleOpen,
    handleClose,
  } = useBulkImport();

  // Mock assignee options - replace with your actual data source
  const assigneeOptions = [
    { id: 100001, name: "Cornerstone", ename: "Cornerstone" },
    { id: 111111, name: "Demo", ename: "Demo" },
    { id: 100010, name: "Demo Post Sales", ename: "Demo Post Sales" },
  ];

  const handleTypeSelection = (type) => {
    setUploadType(type);
    setStep("file-upload");
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        // Assuming first sheet for import
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Convert sheet to JSON with headers
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        setParsedData(jsonData);
        setImportedFile({
          name: file.name,
          recordCount: jsonData.length,
        });

        if (uploadType === "batch") {
          setStep("batch-config");
        } else {
          // Normal upload flow
          setExcelData(jsonData);
          setIsFileChosen(true);
          setStep("progress");

          fetchBulkImport(jsonData).then(() => {
            setTimeout(() => {
              setIsSuccess(true);
              setStep("success");

              // Auto close after showing success
              setTimeout(() => {
                handleModalClose();
              }, 3000);
            }, 1000);
          });
        }
      };

      reader.readAsArrayBuffer(file);
    }
  };

  const handleBatchAssignmentComplete = (assignments) => {
    setBatchAssignments(assignments);
    setStep("progress");
    setIsFileChosen(true);

    // Process batch import with assignments
    // You'll need to modify your fetchBulkImport to handle batch assignments
    const processedData = parsedData.map((record, index) => {
      const assignment = assignments.find(
        (a) => index >= a.fromIndex && index <= a.toIndex
      );
      return {
        ...record,
        assignedTo: assignment?.assignedTo,
      };
    });

    setExcelData(processedData);

    fetchBulkImport(processedData).then(() => {
      setTimeout(() => {
        setIsSuccess(true);
        setStep("success");

        // Auto close after showing success
        setTimeout(() => {
          handleModalClose();
        }, 3000);
      }, 1000);
    });
  };

  const handleModalClose = () => {
    handleClose();
    // Reset all states
    setUploadType(null);
    setIsSuccess(false);
    setImportedFile(null);
    setParsedData(null);
    setBatchAssignments([]);
    setStep("type-selection");
  };

  // Dialog paper props
  const dialogProps = useMemo(
    () => ({
      sx: {
        border: "1px solid rgba(110, 118, 229, 0.3)",
        borderTop: "10px solid #6E76E5",
        borderRadius: "20px",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        width: (() => {
          switch (step) {
            case "type-selection":
              return "700px";
            case "file-upload":
              return "650px";
            case "batch-config":
              return "900px";
            case "progress":
              return "500px";
            case "success":
              return "600px";
            default:
              return "650px";
          }
        })(),
        maxWidth: "95vw",
        maxHeight: "90vh",
        backdropFilter: "blur(20px)",
        backgroundColor: "rgba(255, 255, 255, 0.98)",
        boxShadow: `
          0 25px 50px -12px rgba(0, 0, 0, 0.25),
          0 0 0 1px rgba(110, 118, 229, 0.05),
          inset 0 1px 0 0 rgba(255, 255, 255, 0.1)
        `,
        "& .MuiDialogContent-root": {
          overflowX: "hidden",
          "&::-webkit-scrollbar": {
            width: "6px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#F1F5F9",
            borderRadius: "3px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#CBD5E1",
            borderRadius: "3px",
            "&:hover": {
              backgroundColor: "#94A3B8",
            },
          },
        },
      },
    }),
    [step]
  );

  // Backdrop props for blur effect
  const backdropProps = useMemo(
    () => ({
      sx: {
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
      },
    }),
    []
  );

  const getDialogTitle = () => {
    switch (step) {
      case "type-selection":
        return "🚀 Import Method";
      case "file-upload":
        return `📤 ${uploadType === "batch" ? "Smart " : ""}File Upload`;
      case "batch-config":
        return "⚡ Smart Assignment";
      case "progress":
        return "📊 Processing Import";
      case "success":
        return "✅ Import Complete";
      default:
        return "📥 Import Data";
    }
  };

  return (
    <div>
      {/* Import Trigger Button */}
      <Button
        sx={{
          bgcolor: "#F3F4FF",
          color: "#6E76E5",
          height: "40px",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "600",
          width: "auto",
          whiteSpace: "nowrap",
          borderRadius: "8px",
          border: "1px solid rgba(110, 118, 229, 0.2)",
          "&:hover": {
            bgcolor: "rgba(110, 118, 229, 0.1)",
            borderColor: "#6E76E5",
          },
        }}
        onClick={handleOpen}
      >
        Import
        <Box fontSize={"0.2rem"} pl={"12px"}>
          <SaveAltIcon />
        </Box>
      </Button>

      {/* Main Modal */}
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleModalClose}
        PaperProps={dialogProps}
        BackdropProps={backdropProps}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle sx={titleStyles}>
          <Typography variant="h5" fontWeight={600}>
            {getDialogTitle()}
          </Typography>
          <IconButton onClick={handleModalClose} disabled={step === "progress"}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        {step === "type-selection" && (
          <UploadTypeSelection onSelectType={handleTypeSelection} />
        )}

        {step === "file-upload" && (
          <>
            <DialogContent sx={{ p: 4 }}>
              <Box sx={formContainerStyles}>
                {/* File Upload Instructions */}
                <Box sx={{ mb: 3, textAlign: "center" }}>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#6B7280",
                      mb: 2,
                      lineHeight: 1.6,
                    }}
                  >
                    Upload your CSV or Excel file to import leads
                    {uploadType === "batch"
                      ? " with batch assignment options"
                      : ""}
                    .
                  </Typography>
                </Box>

                {/* Download Sample Section */}
                <Box
                  sx={{
                    mb: 3,
                    p: 3,
                    backgroundColor: "rgba(110, 118, 229, 0.05)",
                    borderRadius: "12px",
                    border: "1px solid rgba(110, 118, 229, 0.15)",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <DescriptionIcon
                      sx={{ color: "#6E76E5", fontSize: "20px" }}
                    />
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 600,
                        color: "#374151",
                      }}
                    >
                      Sample File Available
                    </Typography>
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#6B7280",
                      mb: 2,
                      fontSize: "14px",
                      lineHeight: 1.5,
                    }}
                  >
                    Download our sample file to ensure your data format matches
                    our requirements.
                  </Typography>

                  <DownloadSampleFile
                    isAssignedTo={uploadType === "batch" ? false : true}
                  />
                </Box>

                <Divider
                  sx={{ my: 3, borderColor: "rgba(110, 118, 229, 0.1)" }}
                />

                {/* File Upload Section */}
                <Box sx={{ textAlign: "center" }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    <UploadIcon sx={{ color: "#6E76E5", fontSize: "20px" }} />
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 600,
                        color: "#374151",
                      }}
                    >
                      Choose Your File
                    </Typography>
                  </Box>

                  {/* Custom File Input */}
                  <Box sx={{ position: "relative", display: "inline-block" }}>
                    <input
                      type="file"
                      accept=".csv, .xlsx, .xls"
                      id="csvFileInput"
                      onChange={handleFileChange}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        opacity: 0,
                        cursor: "pointer",
                        zIndex: 1,
                      }}
                    />
                    <Button
                      variant="outlined"
                      sx={{
                        ...uploadButtonStyles,
                        position: "relative",
                        zIndex: 0,
                      }}
                      startIcon={<CloudUploadIcon />}
                    >
                      Select File (.csv, .xlsx, .xls)
                    </Button>
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      mt: 2,
                      color: "#9CA3AF",
                      fontSize: "12px",
                    }}
                  >
                    Supported formats: CSV, Excel (.xlsx, .xls)
                  </Typography>
                </Box>
              </Box>
            </DialogContent>

            <DialogActions sx={actionStyles}>
              <Button
                onClick={() => setStep("type-selection")}
                variant="outlined"
                sx={cancelButtonStyles}
              >
                Back
              </Button>
            </DialogActions>
          </>
        )}

        {step === "batch-config" && (
          <BatchAssignmentConfig
            data={parsedData || []}
            onAssignmentComplete={handleBatchAssignmentComplete}
            assigneeOptions={assigneeOptions}
          />
        )}

        {step === "progress" && <ImportProgressPage progress={progress} />}

        {step === "success" && (
          <ImportSuccessPage
            fileName={importedFile?.name}
            recordCount={importedFile?.recordCount}
            batchAssignments={batchAssignments}
          />
        )}
      </Dialog>
    </div>
  );
};

// Styles matching design system
const titleStyles = {
  bgcolor: "rgba(248, 249, 255, 0.8)",
  backdropFilter: "blur(10px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: "1px solid rgba(229, 231, 235, 0.5)",
  py: 2,
};

const formContainerStyles = {
  mt: 1,
};

const actionStyles = {
  justifyContent: "center",
  p: 3,
  borderTop: "1px solid rgba(229, 231, 235, 0.5)",
  bgcolor: "rgba(250, 250, 250, 0.8)",
  backdropFilter: "blur(10px)",
};

const cancelButtonStyles = {
  borderRadius: "12px",
  borderColor: "#D1D5DB",
  color: "#374151",
  py: 1.5,
  px: 3,
  fontWeight: 600,
  backgroundColor: "rgba(255, 255, 255, 0.8)",
  "&:hover": {
    borderColor: "#6E76E5",
    backgroundColor: "rgba(110, 118, 229, 0.05)",
  },
};

const uploadButtonStyles = {
  borderRadius: "12px",
  borderColor: "#6E76E5",
  color: "#6E76E5",
  py: 1.5,
  px: 4,
  fontWeight: 600,
  backgroundColor: "rgba(110, 118, 229, 0.05)",
  borderWidth: "2px",
  borderStyle: "dashed",
  "&:hover": {
    borderColor: "#5A63D1",
    backgroundColor: "rgba(110, 118, 229, 0.1)",
  },
};

// Add animations to the document head
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes successPulse {
      0%, 100% {
        transform: scale(1);
        box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
      }
      50% {
        transform: scale(1.05);
        box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4);
      }
    }
    
    @keyframes progressPulse {
      0%, 100% {
        transform: scale(1);
        box-shadow: 0 10px 25px rgba(110, 118, 229, 0.3);
      }
      50% {
        transform: scale(1.05);
        box-shadow: 0 15px 35px rgba(110, 118, 229, 0.4);
      }
    }
    
    @keyframes checkmark {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      50% {
        transform: scale(1.2);
        opacity: 1;
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    @keyframes ripple {
      0% {
        transform: scale(1);
        opacity: 1;
      }
      100% {
        transform: scale(1.8);
        opacity: 0;
      }
    }
    
    @keyframes float {
      0%, 100% {
        transform: translateY(0px);
        opacity: 0.6;
      }
      50% {
        transform: translateY(-10px);
        opacity: 1;
      }
    }
  `;

  if (!document.head.querySelector("style[data-import-csv-modal-animations]")) {
    styleSheet.setAttribute("data-import-csv-modal-animations", "true");
    document.head.appendChild(styleSheet);
  }
}

export default ImportCSVModal;
