import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Snackbar,
  Alert,
  IconButton,
  Chip,
  CircularProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from "@mui/icons-material/Download";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import * as XLSX from "xlsx";
import API from "../../../../../../../call_api/BaseURL";

const BulkParkingUpload = ({ open, handleClose, propertyId }) => {
  const [wingData, setWingData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const sampleData = [
    {
      wing_id: 92,
      parking_name: "Bulk-A-01",
      status: "Unbooked",
      location: "P5",
      amount: 5000,
      dimension: "8ft x 15ft",
      area: 120,
      parking_amenities: "CCTV",
    },
    {
      wing_id: 92,
      parking_name: "Bulk-A-02",
      status: "Booked",
      location: "P5",
      amount: "",
      dimension: "8ft x 15ft",
      area: 120,
      parking_amenities: "CCTV",
    },
    {
      wing_id: 93,
      parking_name: "Bulk-B-01",
      status: "Unbooked",
      location: "P6",
      amount: "",
      dimension: "10ft x 18ft",
      area: 180,
      parking_amenities: "EV Charging, Covered",
    },
  ];

  useEffect(() => {
    if (open && propertyId) {
      fetchWingData();
    }
  }, [open, propertyId]);

  const fetchWingData = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.postAddFlatDropdown, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ property_id: propertyId }),
      });

      const result = await response.json();
      if (result.status && result.statusCode === 200) {
        setWingData(result.data.wing || []);
      } else {
        throw new Error(result.message || "Failed to fetch wing data");
      }
    } catch (error) {
      console.error(error);
      showSnackbar("Failed to fetch wing data", "error");
    } finally {
      setLoading(false);
    }
  };

  const downloadSampleFile = () => {
    const worksheet = XLSX.utils.json_to_sheet(sampleData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Parking Data");

    const colWidths = [
      { wch: 10 },
      { wch: 15 },
      { wch: 12 },
      { wch: 10 },
      { wch: 10 },
      { wch: 15 },
      { wch: 8 },
      { wch: 25 },
    ];
    worksheet["!cols"] = colWidths;

    XLSX.writeFile(workbook, "Parking_Bulk_Upload_Sample.xlsx");
    showSnackbar("Sample file downloaded successfully!", "success");
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      showSnackbar(`File "${file.name}" uploaded successfully!`, "success");
    }
  };

  const handleSave = async () => {
    if (!uploadedFile) {
      showSnackbar("Please upload a file first", "warning");
      return;
    }

    setLoading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet);

        const parkingData = jsonData.map((row) => ({
          wing_id: Number(row.wing_id),
          parking_name: String(row.parking_name),
          status: String(row.status),
          location: String(row.location),
          amount: row.amount ? Number(row.amount) : 0,
          dimension: String(row.dimension),
          area: Number(row.area),
          parking_amenities: String(row.parking_amenities),
        }));
        const response = await fetch(API.bulkParkingUpload, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            property_id: propertyId,
            parking_data: parkingData,
          }),
        });

        const result = await response.json();
        if (result.status && result.statusCode === 200) {
          handleClose(true);
          setUploadedFile(null);
          showSnackbar("Parking slots uploaded successfully!", "success");
        } else {
          throw new Error(result.message || "Failed to upload parking data");
        }
      };
      reader.readAsArrayBuffer(uploadedFile);
    } catch (error) {
      console.error(error);
      showSnackbar("Failed to upload parking data", "error");
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleModalClose = () => {
    setUploadedFile(null);
    handleClose(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleModalClose}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "16px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            padding: "4px",
          },
        }}
      >
        <Box sx={{ background: "#fff", borderRadius: "14px" }}>
          <DialogTitle
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 24px",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <CloudUploadIcon sx={{ fontSize: 32 }} />
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Bulk Parking Slots Upload
              </Typography>
            </Box>
            <IconButton onClick={handleModalClose} sx={{ color: "#fff" }}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ padding: "32px 24px" }}>
            {loading ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: "300px",
                }}
              >
                <CircularProgress size={60} />
              </Box>
            ) : (
              <>
                {/* Wing Information Section */}
                <Box
                  sx={{
                    mb: 4,
                    p: 3,
                    background:
                      "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ mb: 2, fontWeight: 700, color: "#333" }}
                  >
                    Available Wings
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                    {wingData.map((wing) => (
                      <Chip
                        key={wing.wing_id}
                        label={`${wing.wing} (ID: ${wing.wing_id})`}
                        sx={{
                          background:
                            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          color: "#fff",
                          fontWeight: 600,
                          fontSize: "14px",
                          padding: "20px 12px",
                          boxShadow: "0 2px 8px rgba(102, 126, 234, 0.3)",
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                {/* Sample Data Table */}
                <Box sx={{ mb: 4 }}>
                  <Typography
                    variant="h6"
                    sx={{ mb: 2, fontWeight: 700, color: "#333" }}
                  >
                    Sample Data Format
                  </Typography>
                  <TableContainer
                    component={Paper}
                    sx={{
                      borderRadius: "12px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      maxHeight: "300px",
                    }}
                  >
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          {[
                            "Wing ID",
                            "Parking Name",
                            "Status",
                            "Location",
                            "Amount",
                            "Dimension",
                            "Area",
                            "Amenities",
                          ].map((header) => (
                            <TableCell
                              key={header}
                              sx={{
                                background:
                                  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                color: "#fff",
                                fontWeight: 700,
                                fontSize: "14px",
                              }}
                            >
                              {header}
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {sampleData.map((row, index) => (
                          <TableRow
                            key={index}
                            sx={{
                              "&:nth-of-type(odd)": {
                                backgroundColor: "#f8f9fa",
                              },
                              "&:hover": {
                                backgroundColor: "#e9ecef",
                              },
                            }}
                          >
                            <TableCell>{row.wing_id}</TableCell>
                            <TableCell sx={{ fontWeight: 600 }}>
                              {row.parking_name}
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={row.status}
                                size="small"
                                color={
                                  row.status === "Booked" ? "error" : "success"
                                }
                              />
                            </TableCell>
                            <TableCell>{row.location}</TableCell>
                            <TableCell>₹{row.amount}</TableCell>
                            <TableCell>{row.dimension}</TableCell>
                            <TableCell>{row.area} sq.ft</TableCell>
                            <TableCell>{row.parking_amenities}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>

                {/* Download & Upload Section */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 3,
                    flexDirection: { xs: "column", md: "row" },
                  }}
                >
                  <Button
                    variant="contained"
                    startIcon={<DownloadIcon />}
                    onClick={downloadSampleFile}
                    sx={{
                      flex: 1,
                      padding: "12px 24px",
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      fontSize: "16px",
                      fontWeight: 600,
                      boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 6px 16px rgba(102, 126, 234, 0.5)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Download Sample File
                  </Button>

                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={
                      uploadedFile ? <CheckCircleIcon /> : <CloudUploadIcon />
                    }
                    sx={{
                      flex: 1,
                      padding: "12px 24px",
                      borderWidth: "2px",
                      borderColor: uploadedFile ? "#4caf50" : "#667eea",
                      color: uploadedFile ? "#4caf50" : "#667eea",
                      fontSize: "16px",
                      fontWeight: 600,
                      "&:hover": {
                        borderWidth: "2px",
                        borderColor: uploadedFile ? "#45a049" : "#764ba2",
                        background: uploadedFile
                          ? "rgba(76, 175, 80, 0.1)"
                          : "rgba(102, 126, 234, 0.1)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    {uploadedFile
                      ? `Uploaded: ${uploadedFile.name}`
                      : "Upload File"}
                    <input
                      type="file"
                      hidden
                      accept=".xlsx,.xls"
                      onChange={handleFileUpload}
                    />
                  </Button>
                </Box>
              </>
            )}
          </DialogContent>

          <DialogActions
            sx={{
              padding: "16px 24px",
              background: "#f8f9fa",
              borderTop: "1px solid #e9ecef",
            }}
          >
            <Button
              onClick={handleModalClose}
              sx={{
                color: "#6c757d",
                fontWeight: 600,
                "&:hover": { background: "#e9ecef" },
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              variant="contained"
              disabled={!uploadedFile || loading}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                fontWeight: 600,
                paddingX: 4,
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                },
                "&:disabled": {
                  background: "#ccc",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Save"
              )}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{
            width: "100%",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            fontWeight: 600,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default BulkParkingUpload;
