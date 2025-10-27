import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Alert,
  IconButton,
  Snackbar,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import * as XLSX from "xlsx";
import API from "../../../../../call_api/BaseURL";

const AddBulkFlatsModal = ({ open, onClose, propertyId, onSuccess }) => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadedData, setUploadedData] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Snackbar states
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success", // 'success' | 'error' | 'warning' | 'info'
  });

  // Sample data structure matching AddFlatDetails
  const sampleData = [
    {
      wing_id: "1",
      wing_name: "A",
      flat_no: "101",
      floor: "1",
      carpet_area: "850",
      sales_area: "950",
      facing: "North",
      balcony: "Yes",
      balcony_area: "80",
      configuration: "2BHK",
      status: "Available",
      flat_costs: [
        { flat_cost_title: "Flat Value", flat_cost_type: "Agreement", amount: "5000000" },
      ]
    },
    {
      wing_id: "1",
      wing_name: "A",
      flat_no: "102",
      floor: "1",
      carpet_area: "1200",
      sales_area: "1350",
      facing: "East",
      balcony: "Yes",
      balcony_area: "100",
      configuration: "3BHK",
      status: "Available",
      flat_costs: [
        { flat_cost_title: "Flat Value", flat_cost_type: "Agreement", amount: "7500000" },
      ]
    },
    {
      wing_id: "2",
      wing_name: "B",
      flat_no: "201",
      floor: "2",
      carpet_area: "650",
      sales_area: "750",
      facing: "South",
      balcony: "No",
      balcony_area: "0",
      configuration: "1BHK",
      status: "Available",
      flat_costs: [
        { flat_cost_title: "Flat Value", flat_cost_type: "Agreement", amount: "3500000" }
      ]
    }
  ];

  // Flatten sample data for CSV/Excel
  const flattenDataForExport = (data) => {
    return data.map(flat => {
      const baseFlatData = {
        wing_id: flat.wing_id,
        wing_name: flat.wing_name,
        flat_no: flat.flat_no,
        floor: flat.floor,
        carpet_area: flat.carpet_area,
        sales_area: flat.sales_area,
        facing: flat.facing,
        balcony: flat.balcony,
        balcony_area: flat.balcony_area,
        configuration: flat.configuration,
        status: flat.status,
      };

      // Add flat costs as separate columns
      flat.flat_costs.forEach((cost, index) => {
        baseFlatData[`cost_${index + 1}_title`] = cost.flat_cost_title;
        baseFlatData[`cost_${index + 1}_type`] = cost.flat_cost_type;
        baseFlatData[`cost_${index + 1}_amount`] = cost.amount;
      });

      return baseFlatData;
    });
  };

  // Download sample file
  const handleDownloadSample = () => {
    const flattenedData = flattenDataForExport(sampleData);
    const ws = XLSX.utils.json_to_sheet(flattenedData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Bulk Flats Sample");
    
    // Add column widths for better readability
    const wscols = [
      { wch: 10 }, { wch: 12 }, { wch: 10 }, { wch: 8 },
      { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 10 },
      { wch: 12 }, { wch: 15 }, { wch: 12 },
      { wch: 20 }, { wch: 15 }, { wch: 15 },
      { wch: 20 }, { wch: 15 }, { wch: 15 }
    ];
    ws['!cols'] = wscols;

    XLSX.writeFile(wb, "bulk_flats_sample.xlsx");
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploadedFile(file);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        // Parse the uploaded data
        const parsedData = parseUploadedData(jsonData);
        setUploadedData(parsedData);
      } catch (error) {
        console.error("Error parsing file:", error);
        setSnackbar({
          open: true,
          message: "Error parsing file. Please check the file format.",
          severity: "error",
        });
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Parse uploaded data to match API structure
  const parseUploadedData = (jsonData) => {
    return jsonData.map(row => {
      // Extract flat costs from columns
      const flatCosts = [];
      let costIndex = 1;
      
      while (row[`cost_${costIndex}_title`]) {
        flatCosts.push({
          flat_cost_title: row[`cost_${costIndex}_title`],
          flat_cost_type: row[`cost_${costIndex}_type`],
          amount: row[`cost_${costIndex}_amount`]?.toString() || ""
        });
        costIndex++;
      }

      return {
        wing_id: row.wing_id?.toString() || "",
        wing_name: row.wing_name || "",
        flat_no: row.flat_no?.toString() || "",
        floor: row.floor?.toString() || "",
        carpet_area: row.carpet_area?.toString() || "",
        sales_area: row.sales_area?.toString() || "",
        facing: row.facing || "",
        balcony: row.balcony || "",
        balcony_area: row.balcony_area?.toString() || "0",
        configuration: row.configuration || "",
        status: row.status || "",
        flat_costs: flatCosts
      };
    });
  };

  // Handle save - API Integration
  const handleSave = async () => {
    if (!uploadedFile || uploadedData.length === 0) {
      setSnackbar({
        open: true,
        message: "Please upload a file with flat data.",
        severity: "warning",
      });
      return;
    }

    // Prepare request body matching API structure
    const requestBody = {
      property_id: propertyId,
      flats_data: uploadedData.map(flat => ({
        flat_details: {
          wing_id: parseInt(flat.wing_id),
          flat_no: flat.flat_no,
          floor: parseInt(flat.floor),
          carpet_area: flat.carpet_area,
          sales_area: flat.sales_area,
          facing: flat.facing,
          balcony: flat.balcony,
          balcony_area: flat.balcony === "Yes" ? parseInt(flat.balcony_area) || 0 : 0,
          configuration: flat.configuration,
          status: flat.status,
        },
        flat_cost_list: flat.flat_costs.map(cost => ({
          flat_cost_title: cost.flat_cost_title,
          flat_cost_type: cost.flat_cost_type,
          amount: cost.amount
        }))
      }))
    };

    console.log("Request Body for Bulk Flats:", JSON.stringify(requestBody, null, 2));

    try {
      setLoading(true);
      
      const response = await fetch(API.postBulkAddFlats,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        }
      );

      const result = await response.json();
      console.log("API Response:", result);

      if (!response.ok) {
        throw new Error(
          result.message || `Server responded with status ${response.status}`
        );
      }

      if (result.status && result.statusCode === 200) {
        // Show success message
        const successMessage = result.data.failure_count > 0
          ? `${result.data.success_count} flats added successfully, ${result.data.failure_count} failed.`
          : `Successfully added ${result.data.success_count} flat(s)!`;

        setSnackbar({
          open: true,
          message: successMessage,
          severity: "success",
        });

        // Log detailed results
        console.log("Bulk Upload Results:", result.data);
        
        // Call onSuccess callback if provided
        if (onSuccess) {
          onSuccess(result.data);
        }

        // Close modal after short delay
        setTimeout(() => {
          handleClose();
        }, 1500);
      } else {
        throw new Error(result.message || "Failed to add bulk flats.");
      }
    } catch (err) {
      console.error("Error:", err);
      setSnackbar({
        open: true,
        message: err.message || "Something went wrong while adding bulk flats.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setUploadedFile(null);
    setUploadedData([]);
    onClose();
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "16px",
            maxHeight: "90vh"
          }
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 2
          }}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <CloudUploadIcon />
            <Typography variant="h5" fontWeight="600">
              Add Bulk Flats
            </Typography>
          </Box>
          <IconButton onClick={handleClose} sx={{ color: "white" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ mt: 3 }}>
          <Alert severity="info" sx={{ mb: 3, borderRadius: "12px" }}>
            <Typography variant="body2">
              <strong>Instructions:</strong> Download the sample file, fill in your flat details following the same format, 
              then upload the completed file. All cost items should be excluding GST.
            </Typography>
          </Alert>

          {/* Download Sample Section */}
          <Box mb={4}>
            <Typography variant="h6" fontWeight="600" mb={2}>
              Step 1: Download Sample File
            </Typography>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleDownloadSample}
              sx={{
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                color: "white",
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: 600,
                "&:hover": {
                  background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
                }
              }}
            >
              Download Sample Excel File
            </Button>
          </Box>

          {/* Upload File Section */}
          <Box mb={3}>
            <Typography variant="h6" fontWeight="600" mb={2}>
              Step 2: Upload Your File
            </Typography>
            <Box
              sx={{
                border: "2px dashed #667eea",
                borderRadius: "12px",
                p: 3,
                textAlign: "center",
                bgcolor: "#f7fafc",
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": {
                  bgcolor: "#edf2f7",
                  borderColor: "#5a6fd8"
                }
              }}
            >
              <input
                accept=".xlsx,.xls,.csv"
                style={{ display: "none" }}
                id="bulk-upload-file"
                type="file"
                onChange={handleFileUpload}
              />
              <label htmlFor="bulk-upload-file" style={{ cursor: "pointer" }}>
                <UploadFileIcon sx={{ fontSize: 48, color: "#667eea", mb: 1 }} />
                <Typography variant="body1" fontWeight="600">
                  {uploadedFile ? uploadedFile.name : "Click to upload Excel file"}
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={1}>
                  Supported formats: .xlsx, .xls, .csv
                </Typography>
              </label>
            </Box>
            {uploadedData.length > 0 && (
              <Alert severity="success" sx={{ mt: 2, borderRadius: "12px" }}>
                Successfully parsed {uploadedData.length} flat(s) from the uploaded file.
              </Alert>
            )}
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button
            onClick={handleClose}
            variant="outlined"
            disabled={loading}
            sx={{
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: 600,
              color: "#667eea",
              borderColor: "#667eea"
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            disabled={!uploadedFile || uploadedData.length === 0 || loading}
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: 600,
              px: 4,
              "&:hover": {
                background: "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
              },
              "&:disabled": {
                background: "#cbd5e0",
                color: "#a0aec0"
              }
            }}
          >
            {loading ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1, color: "white" }} />
                Uploading...
              </>
            ) : (
              "Save Bulk Flats"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{
            width: "100%",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AddBulkFlatsModal;