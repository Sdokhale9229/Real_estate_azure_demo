import {
  Alert,
  Card,
  CardContent,
  CircularProgress,
  MenuItem,
  Select,
  Snackbar,
  TextField,
  Typography,
  Divider,
  Chip,
  Paper,
  Grid,
  FormControl,
  Box,
  Stack,
  Button,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Collapse,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Tabs,
  Tab,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../../../../component/DashboardLayout";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useSelector } from "react-redux";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DownloadIcon from "@mui/icons-material/Download";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import HomeIcon from "@mui/icons-material/Home";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import ExploreIcon from "@mui/icons-material/Explore";
import BalconyIcon from "@mui/icons-material/Balcony";
import BusinessIcon from "@mui/icons-material/Business";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { getSelectedPropertyId } from "../../../../../redux/slices/property.slice";
import API from "../../../../../call_api/BaseURL";
import { styled } from "@mui/system";
import * as XLSX from "xlsx";

// Static options for Balcony
const balconyOptions = [
  { id: "yes", value: "Yes", label: "Yes" },
  { id: "no", value: "No", label: "No" },
];

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: "16px",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
  border: "1px solid #e3e8f0",
  overflow: "visible",
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  color: "white",
  padding: "20px 24px",
  borderRadius: "16px 16px 0 0",
  display: "flex",
  alignItems: "center",
  gap: "12px",
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#fafbfc",
    transition: "all 0.2s ease-in-out",
    "&:hover": {
      backgroundColor: "#f5f7fa",
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "#667eea",
      },
    },
    "&.Mui-focused": {
      backgroundColor: "white",
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "#667eea",
        borderWidth: "2px",
      },
    },
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  borderRadius: "12px",
  backgroundColor: "#fafbfc",
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    backgroundColor: "#f5f7fa",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#667eea",
    },
  },
  "&.Mui-focused": {
    backgroundColor: "white",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#667eea",
      borderWidth: "2px",
    },
  },
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  "& .MuiInputLabel-root": {
    color: "#4a5568",
    fontWeight: 500,
    "&.Mui-focused": {
      color: "#667eea",
    },
  },
}));

const ActionButton = styled(Button)(({ theme, variant: buttonVariant }) => ({
  borderRadius: "12px",
  textTransform: "none",
  fontWeight: 600,
  padding: "10px 20px",
  boxShadow:
    buttonVariant === "contained"
      ? "0 4px 12px rgba(102, 126, 234, 0.3)"
      : "none",
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow:
      buttonVariant === "contained"
        ? "0 6px 20px rgba(102, 126, 234, 0.4)"
        : "0 4px 12px rgba(0, 0, 0, 0.1)",
  },
}));

const PrimaryButton = styled(ActionButton)(({ theme }) => ({
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  color: "white",
  "&:hover": {
    background: "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
  },
}));

const SecondaryButton = styled(ActionButton)(({ theme }) => ({
  backgroundColor: "#10b981",
  color: "white",
  "&:hover": {
    backgroundColor: "#059669",
  },
}));

const DangerButton = styled(ActionButton)(({ theme }) => ({
  backgroundColor: "#ef4444",
  color: "white",
  "&:hover": {
    backgroundColor: "#dc2626",
  },
}));

const FlatCard = styled(Paper)(({ theme }) => ({
  padding: "20px",
  borderRadius: "16px",
  border: "1px solid #e3e8f0",
  backgroundColor: "#fafbfc",
  marginBottom: "16px",
  transition: "all 0.2s ease-in-out",
  "&:hover": {
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)",
    transform: "translateY(-2px)",
  },
}));

const FieldLabel = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  color: "#2d3748",
  marginBottom: "8px",
  fontSize: "14px",
  display: "flex",
  alignItems: "center",
  gap: "6px",
}));

const UploadArea = styled(Box)(({ theme, isDragOver }) => ({
  border: `2px dashed ${isDragOver ? "#667eea" : "#cbd5e0"}`,
  borderRadius: "16px",
  padding: "48px 24px",
  textAlign: "center",
  backgroundColor: isDragOver ? "#f7fafc" : "#fafbfc",
  transition: "all 0.2s ease-in-out",
  cursor: "pointer",
  "&:hover": {
    borderColor: "#667eea",
    backgroundColor: "#f7fafc",
  },
}));

const TabPanel = ({ children, value, index, ...other }) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`bulk-upload-tabpanel-${index}`}
    aria-labelledby={`bulk-upload-tab-${index}`}
    {...other}
  >
    {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
  </div>
);

const BulkAddFlats = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResults, setUploadResults] = useState(null);
  const [expandedErrors, setExpandedErrors] = useState({});
  const [parsedExcelData, setParsedExcelData] = useState([]);

  // Manual entry state
  const [flatsData, setFlatsData] = useState([
    {
      id: Date.now(),
      flat_details: {
        wing: "",
        floor: "",
        flatNumber: "",
        configuration: "",
        salesArea: "",
        carpetArea: "",
        balcony: "",
        balconyArea: "",
        facing: "",
        status: "",
      },
      flat_cost_list: [{ id: Date.now(), title: "", amount: "", type: "" }],
    },
  ]);

  // Dropdown options
  const [configurationOptions, setConfigurationOptions] = useState([]);
  const [wingOptions, setWingOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [facingOptions, setFacingOptions] = useState([]);
  const [floorOptions, setFloorOptions] = useState({});
  const [titleOptions, setTitleOptions] = useState([]);
  const [typeOptions, setTypeOptions] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitError, setSubmitError] = useState(null);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const navigate = useNavigate();
  const propertyId = useSelector(getSelectedPropertyId);

  // Handle file upload and parsing
  const handleFileUpload = async (file) => {
    if (!file) return;

    const allowedTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "text/csv",
    ];

    if (!allowedTypes.includes(file.type)) {
      setSubmitError("Only Excel files (.xls, .xlsx) or CSV files are allowed");
      setOpenSnackbar(true);
      return;
    }

    setSelectedFile(file);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      // Convert Excel data to our required format
      const convertedData = convertExcelToJson(jsonData);
      setParsedExcelData(convertedData);
    } catch (error) {
      console.error("Error parsing Excel file:", error);
      setSubmitError("Error parsing Excel file. Please check the format.");
      setOpenSnackbar(true);
    }
  };

  // Convert Excel data to required JSON format
  const convertExcelToJson = (excelData) => {
    return excelData.map((row) => ({
      flat_details: {
        wing_id: row["Wing ID"] || row["wing_id"] || "",
        flat_no: row["Flat No"] || row["flat_no"] || "",
        floor: row["Floor"] || row["floor"] || "",
        carpet_area: row["Carpet Area"] || row["carpet_area"] || "",
        sales_area: row["Sales Area"] || row["sales_area"] || "",
        facing: row["Facing"] || row["facing"] || "",
        balcony: row["Balcony"] || row["balcony"] || "",
        balcony_area: row["Balcony Area"] || row["balcony_area"] || 0,
        configuration: row["Configuration"] || row["configuration"] || "",
        status: row["Status"] || row["status"] || "",
      },
      flat_cost_list: [
        {
          flat_cost_title: row["Cost Title"] || row["cost_title"] || "",
          flat_cost_type: row["Cost Type"] || row["cost_type"] || "",
          amount: row["Cost Amount"] || row["cost_amount"] || 0,
        },
      ],
    }));
  };

  // Handle drag and drop
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  // Handle Excel upload submission
  const handleExcelUpload = async () => {
    if (!selectedFile || parsedExcelData.length === 0) {
      setSubmitError("Please select and parse a valid Excel file first");
      setOpenSnackbar(true);
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    setUploadResults(null);

    try {
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + 10, 90));
      }, 500);

      const response = await fetch(API.postBulkAddFlats, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          property_id: propertyId,
          flats_data: parsedExcelData,
        }),
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      const result = await response.json();

      if (result.status && result.statusCode === 200) {
        setUploadResults(result.data);
        // Reset file upload state
        setSelectedFile(null);
        setParsedExcelData([]);
      } else {
        throw new Error(result.message || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      setSubmitError(err.message || "Upload failed");
      setOpenSnackbar(true);
    } finally {
      setUploading(false);
    }
  };

  // Download template with dropdown reference sheets
  const downloadTemplate = () => {
    // Main template data
    const templateData = [
      {
        "Wing ID": "1",
        "Flat No": "101",
        Floor: "1",
        "Carpet Area": "1000",
        "Sales Area": "1200",
        Facing: "North",
        Balcony: "Yes",
        "Balcony Area": "100",
        Configuration: "2BHK",
        Status: "Available",
        "Cost Title": "Flat Value",
        "Cost Type": "Agreement",
        "Cost Amount": "5000000",
      },
      {
        "Wing ID": "1",
        "Flat No": "102",
        Floor: "1",
        "Carpet Area": "1000",
        "Sales Area": "1200",
        Facing: "South",
        Balcony: "No",
        "Balcony Area": "0",
        Configuration: "2BHK",
        Status: "Available",
        "Cost Title": "Flat Value",
        "Cost Type": "Agreement",
        "Cost Amount": "4800000",
      },
    ];

    // Wing options reference
    const wingReference = wingOptions.map((wing) => ({
      "Wing ID": wing.wing_id,
      "Wing Name": wing.wing,
    }));

    // Configuration options reference
    const configurationReference = configurationOptions.map((config) => ({
      Configuration: config.value,
    }));

    // Status options reference
    const statusReference = statusOptions.map((status) => ({
      Status: status.value,
    }));

    // Facing options reference
    const facingReference = facingOptions.map((facing) => ({
      Facing: facing.value,
    }));

    // Cost title options reference
    const costTitleReference = titleOptions.map((title) => ({
      "Cost Title": title.value,
    }));

    // Cost type options reference
    const costTypeReference = typeOptions.map((type) => ({
      "Cost Type": type.value,
    }));

    // Balcony options reference
    const balconyReference = [{ Balcony: "Yes" }, { Balcony: "No" }];

    // Instructions sheet
    const instructions = [
      {
        Field: "Wing ID",
        Description:
          "Select from Wings sheet. Use the Wing ID number, not the name.",
        Required: "Yes",
        Example: "1",
      },
      {
        Field: "Flat No",
        Description: "Unique flat number within the wing",
        Required: "Yes",
        Example: "101",
      },
      {
        Field: "Floor",
        Description: "Floor number (0 for ground floor)",
        Required: "Yes",
        Example: "1",
      },
      {
        Field: "Carpet Area",
        Description: "Carpet area in square feet",
        Required: "Yes",
        Example: "1000",
      },
      {
        Field: "Sales Area",
        Description: "Sales area in square feet",
        Required: "Yes",
        Example: "1200",
      },
      {
        Field: "Facing",
        Description: "Select from Facing sheet",
        Required: "Yes",
        Example: "North",
      },
      {
        Field: "Balcony",
        Description: "Select Yes or No from Balcony sheet",
        Required: "Yes",
        Example: "Yes",
      },
      {
        Field: "Balcony Area",
        Description: "Required if Balcony is Yes, otherwise use 0",
        Required: "Conditional",
        Example: "100",
      },
      {
        Field: "Configuration",
        Description: "Select from Configuration sheet",
        Required: "Yes",
        Example: "2BHK",
      },
      {
        Field: "Status",
        Description: "Select from Status sheet",
        Required: "Yes",
        Example: "Available",
      },
      {
        Field: "Cost Title",
        Description: "Select from Cost Titles sheet",
        Required: "Yes",
        Example: "Flat Value",
      },
      {
        Field: "Cost Type",
        Description: "Select from Cost Types sheet",
        Required: "Yes",
        Example: "Agreement",
      },
      {
        Field: "Cost Amount",
        Description: "Amount in rupees (numbers only)",
        Required: "Yes",
        Example: "5000000",
      },
    ];

    // Create workbook
    const workbook = XLSX.utils.book_new();

    // Add Instructions sheet
    const instructionsWS = XLSX.utils.json_to_sheet(instructions);
    XLSX.utils.book_append_sheet(workbook, instructionsWS, "Instructions");

    // Add main template sheet
    const templateWS = XLSX.utils.json_to_sheet(templateData);
    XLSX.utils.book_append_sheet(workbook, templateWS, "Flats Template");

    // Add reference sheets
    if (wingReference.length > 0) {
      const wingWS = XLSX.utils.json_to_sheet(wingReference);
      XLSX.utils.book_append_sheet(workbook, wingWS, "Wings");
    }

    if (configurationReference.length > 0) {
      const configWS = XLSX.utils.json_to_sheet(configurationReference);
      XLSX.utils.book_append_sheet(workbook, configWS, "Configuration");
    }

    if (statusReference.length > 0) {
      const statusWS = XLSX.utils.json_to_sheet(statusReference);
      XLSX.utils.book_append_sheet(workbook, statusWS, "Status");
    }

    if (facingReference.length > 0) {
      const facingWS = XLSX.utils.json_to_sheet(facingReference);
      XLSX.utils.book_append_sheet(workbook, facingWS, "Facing");
    }

    const balconyWS = XLSX.utils.json_to_sheet(balconyReference);
    XLSX.utils.book_append_sheet(workbook, balconyWS, "Balcony");

    if (costTitleReference.length > 0) {
      const costTitleWS = XLSX.utils.json_to_sheet(costTitleReference);
      XLSX.utils.book_append_sheet(workbook, costTitleWS, "Cost Titles");
    }

    if (costTypeReference.length > 0) {
      const costTypeWS = XLSX.utils.json_to_sheet(costTypeReference);
      XLSX.utils.book_append_sheet(workbook, costTypeWS, "Cost Types");
    }

    // Download the file
    XLSX.writeFile(workbook, "bulk_flats_template_with_references.xlsx");
  };

  // Fetch dropdown data
  useEffect(() => {
    const fetchDropdownData = async () => {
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
          const {
            configuration,
            wing,
            status,
            facing,
            flat_cost_title,
            flat_cost_type,
          } = result.data;

          const transformedConfiguration = configuration.map((item, index) => ({
            id: index + 1,
            value: item.configuration,
            label: item.configuration,
          }));

          const transformedStatus = status.map((item, index) => ({
            id: index + 1,
            value: item,
            label: item,
          }));

          const transformedFacing = facing.map((item, index) => ({
            id: index + 1,
            value: item,
            label: item,
          }));

          const transformedTitle = flat_cost_title.map((item, index) => ({
            id: index + 1,
            value: item,
            label: item,
          }));

          const transformedType = flat_cost_type.map((item, index) => ({
            id: index + 1,
            value: item,
            label: item,
          }));

          setConfigurationOptions(transformedConfiguration);
          setWingOptions(wing);
          setStatusOptions(transformedStatus);
          setFacingOptions(transformedFacing);
          setTitleOptions(transformedTitle);
          setTypeOptions(transformedType);
        } else {
          throw new Error(result.message || "Failed to fetch dropdown data");
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDropdownData();
  }, [propertyId]);

  // Handle manual entry
  const addFlatRow = () => {
    setFlatsData([
      ...flatsData,
      {
        id: Date.now(),
        flat_details: {
          wing: "",
          floor: "",
          flatNumber: "",
          configuration: "",
          salesArea: "",
          carpetArea: "",
          balcony: "",
          balconyArea: "",
          facing: "",
          status: "",
        },
        flat_cost_list: [{ id: Date.now(), title: "", amount: "", type: "" }],
      },
    ]);
  };

  const removeFlatRow = (flatId) => {
    if (flatsData.length > 1) {
      setFlatsData(flatsData.filter((flat) => flat.id !== flatId));
    }
  };

  const updateFlatData = (flatId, field, value) => {
    setFlatsData(
      flatsData.map((flat) =>
        flat.id === flatId
          ? { ...flat, flat_details: { ...flat.flat_details, [field]: value } }
          : flat
      )
    );
  };

  const addCostRow = (flatId) => {
    setFlatsData(
      flatsData.map((flat) =>
        flat.id === flatId
          ? {
              ...flat,
              flat_cost_list: [
                ...flat.flat_cost_list,
                { id: Date.now(), title: "", amount: "", type: "" },
              ],
            }
          : flat
      )
    );
  };

  const removeCostRow = (flatId, costId) => {
    setFlatsData(
      flatsData.map((flat) =>
        flat.id === flatId
          ? {
              ...flat,
              flat_cost_list:
                flat.flat_cost_list.length > 1
                  ? flat.flat_cost_list.filter((cost) => cost.id !== costId)
                  : flat.flat_cost_list,
            }
          : flat
      )
    );
  };

  const updateCostData = (flatId, costId, field, value) => {
    setFlatsData(
      flatsData.map((flat) =>
        flat.id === flatId
          ? {
              ...flat,
              flat_cost_list: flat.flat_cost_list.map((cost) =>
                cost.id === costId ? { ...cost, [field]: value } : cost
              ),
            }
          : flat
      )
    );
  };

  // Handle manual submission
  const handleSubmit = async () => {
    setUploading(true);
    setUploadProgress(0);
    setUploadResults(null);

    try {
      // Transform data for API
      const transformedData = flatsData.map((flat) => ({
        flat_details: {
          wing_id: flat.flat_details.wing,
          flat_no: flat.flat_details.flatNumber,
          floor: flat.flat_details.floor,
          carpet_area: flat.flat_details.carpetArea,
          sales_area: flat.flat_details.salesArea,
          facing: flat.flat_details.facing,
          balcony: flat.flat_details.balcony,
          balcony_area:
            flat.flat_details.balcony === "Yes"
              ? parseInt(flat.flat_details.balconyArea) || 0
              : 0,
          configuration: flat.flat_details.configuration,
          status: flat.flat_details.status,
        },
        flat_cost_list: flat.flat_cost_list.map((cost) => ({
          flat_cost_title: cost.title,
          flat_cost_type: cost.type,
          amount: cost.amount,
        })),
      }));

      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + 15, 90));
      }, 300);

      const response = await fetch(API.postBulkAddFlats, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          property_id: propertyId,
          flats_data: transformedData,
        }),
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      const result = await response.json();

      if (result.status && result.statusCode === 200) {
        setUploadResults(result.data);
        // Reset form after successful submission
        setFlatsData([
          {
            id: Date.now(),
            flat_details: {
              wing: "",
              floor: "",
              flatNumber: "",
              configuration: "",
              salesArea: "",
              carpetArea: "",
              balcony: "",
              balconyArea: "",
              facing: "",
              status: "",
            },
            flat_cost_list: [
              { id: Date.now(), title: "", amount: "", type: "" },
            ],
          },
        ]);
      } else {
        throw new Error(result.message || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      setSubmitError(err.message || "Upload failed");
      setOpenSnackbar(true);
    } finally {
      setUploading(false);
    }
  };

  const toggleErrorExpansion = (index) => {
    setExpandedErrors((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  if (loading) {
    return (
      <DashboardLayout>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="60vh"
        >
          <CircularProgress size={60} sx={{ color: "#667eea" }} />
        </Box>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Alert severity="error" sx={{ mt: 4 }}>
          {error}
        </Alert>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="error"
          sx={{ width: "100%" }}
        >
          {submitError}
        </Alert>
      </Snackbar>

      <Box sx={{ maxWidth: "1400px", margin: "0 auto", p: 3 }}>
        <ActionButton
          onClick={() => navigate(-1)}
          startIcon={<ArrowBackIcon />}
          variant="outlined"
          sx={{
            mb: 3,
            color: "#667eea",
            borderColor: "#667eea",
            "&:hover": {
              borderColor: "#5a6fd8",
              backgroundColor: "#f7fafc",
            },
          }}
        >
          Back to Inventory
        </ActionButton>

        <StyledCard>
          <SectionHeader>
            <HomeIcon />
            <Typography variant="h5" fontWeight="600">
              Bulk Add Flats
            </Typography>
          </SectionHeader>

          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={currentTab}
              onChange={(e, newValue) => setCurrentTab(newValue)}
              sx={{ px: 3 }}
            >
              <Tab label="Excel Upload" />
              <Tab label="Manual Entry" />
            </Tabs>
          </Box>

          {/* Excel Upload Tab */}
          <TabPanel value={currentTab} index={0}>
            <CardContent sx={{ p: 4 }}>
              <Stack spacing={3}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="h6" fontWeight="600">
                    Upload Excel File
                  </Typography>
                  <ActionButton
                    onClick={downloadTemplate}
                    startIcon={<DownloadIcon />}
                    variant="outlined"
                    sx={{ color: "#667eea", borderColor: "#667eea" }}
                  >
                    Download Template
                  </ActionButton>
                </Box>

                <Alert severity="info" sx={{ borderRadius: "12px" }}>
                  <Typography variant="body2" fontWeight="500">
                    <strong>Note:</strong> All cost items mentioned in the Excel
                    file are excluding GST. GST will be applicable as per
                    government norms and current tax regulations.
                  </Typography>
                </Alert>

                <UploadArea
                  isDragOver={isDragOver}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById("file-input").click()}
                >
                  <CloudUploadIcon
                    sx={{ fontSize: 48, color: "#667eea", mb: 2 }}
                  />
                  <Typography variant="h6" color="#4a5568" mb={1}>
                    Drop your Excel file here or click to browse
                  </Typography>
                  <Typography variant="body2" color="#718096">
                    Supported formats: .xlsx, .xls, .csv
                  </Typography>
                  <input
                    id="file-input"
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    style={{ display: "none" }}
                    onChange={(e) => handleFileUpload(e.target.files[0])}
                  />
                </UploadArea>

                {selectedFile && (
                  <Alert severity="success" sx={{ borderRadius: "12px" }}>
                    <Typography variant="body2" mb={1}>
                      Selected file: <strong>{selectedFile.name}</strong>
                    </Typography>
                    {parsedExcelData.length > 0 && (
                      <Typography variant="body2" color="#15803d">
                        Successfully parsed {parsedExcelData.length} flat
                        records
                      </Typography>
                    )}
                  </Alert>
                )}

                {parsedExcelData.length > 0 && (
                  <Paper
                    sx={{
                      p: 2,
                      borderRadius: "12px",
                      backgroundColor: "#f8fafc",
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight="600" mb={2}>
                      Preview of Parsed Data:
                    </Typography>
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Flat No</TableCell>
                            <TableCell>Wing ID</TableCell>
                            <TableCell>Floor</TableCell>
                            <TableCell>Configuration</TableCell>
                            <TableCell>Status</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {parsedExcelData.slice(0, 5).map((flat, index) => (
                            <TableRow key={index}>
                              <TableCell>{flat.flat_details.flat_no}</TableCell>
                              <TableCell>{flat.flat_details.wing_id}</TableCell>
                              <TableCell>{flat.flat_details.floor}</TableCell>
                              <TableCell>
                                {flat.flat_details.configuration}
                              </TableCell>
                              <TableCell>{flat.flat_details.status}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                    {parsedExcelData.length > 5 && (
                      <Typography
                        variant="caption"
                        sx={{ mt: 1, display: "block" }}
                      >
                        Showing first 5 records of {parsedExcelData.length}{" "}
                        total records
                      </Typography>
                    )}
                  </Paper>
                )}

                {uploading && (
                  <Box>
                    <Typography variant="body2" color="#4a5568" mb={1}>
                      Upload Progress: {uploadProgress}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={uploadProgress}
                      sx={{ borderRadius: "4px", height: "8px" }}
                    />
                  </Box>
                )}

                <Box display="flex" justifyContent="center">
                  <PrimaryButton
                    onClick={handleExcelUpload}
                    disabled={
                      !selectedFile || parsedExcelData.length === 0 || uploading
                    }
                    size="large"
                    sx={{ minWidth: "200px" }}
                  >
                    {uploading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      "Upload Excel Data"
                    )}
                  </PrimaryButton>
                </Box>
              </Stack>
            </CardContent>
          </TabPanel>

          {/* Manual Entry Tab */}
          <TabPanel value={currentTab} index={1}>
            <CardContent sx={{ p: 4 }}>
              <Stack spacing={3}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="h6" fontWeight="600">
                    Add Flats Manually
                  </Typography>
                  <Chip
                    label={`${flatsData.length} Flat${
                      flatsData.length > 1 ? "s" : ""
                    }`}
                    sx={{
                      backgroundColor: "#667eea",
                      color: "white",
                    }}
                  />
                </Box>

                <Alert severity="info" sx={{ borderRadius: "12px" }}>
                  <Typography variant="body2" fontWeight="500">
                    <strong>Note:</strong> All cost items mentioned below are
                    excluding GST. GST will be applicable as per government
                    norms and current tax regulations.
                  </Typography>
                </Alert>

                {flatsData.map((flat, flatIndex) => (
                  <FlatCard key={flat.id}>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={3}
                    >
                      <Typography variant="h6" fontWeight="600" color="#4a5568">
                        Flat {flatIndex + 1}
                      </Typography>
                      <Box display="flex" gap={1}>
                        <SecondaryButton
                          size="small"
                          onClick={addFlatRow}
                          startIcon={<AddIcon />}
                        >
                          Add Flat
                        </SecondaryButton>
                        {flatsData.length > 1 && (
                          <DangerButton
                            size="small"
                            onClick={() => removeFlatRow(flat.id)}
                            startIcon={<RemoveIcon />}
                          >
                            Remove
                          </DangerButton>
                        )}
                      </Box>
                    </Box>

                    {/* Flat Details */}
                    <Typography
                      variant="subtitle1"
                      fontWeight="600"
                      mb={2}
                      color="#667eea"
                    >
                      Flat Details
                    </Typography>
                    <Grid container spacing={2} mb={3}>
                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          <BusinessIcon fontSize="small" />
                          Wing <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledSelect
                          fullWidth
                          size="small"
                          value={flat.flat_details.wing}
                          onChange={(e) =>
                            updateFlatData(flat.id, "wing", e.target.value)
                          }
                          displayEmpty
                        >
                          <MenuItem value="">
                            <em>Select Wing</em>
                          </MenuItem>
                          {wingOptions.map((option) => (
                            <MenuItem
                              key={option.wing_id}
                              value={option.wing_id}
                            >
                              {option.wing}
                            </MenuItem>
                          ))}
                        </StyledSelect>
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          Floor <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledTextField
                          fullWidth
                          size="small"
                          placeholder="Enter Floor"
                          value={flat.flat_details.floor}
                          onChange={(e) =>
                            updateFlatData(flat.id, "floor", e.target.value)
                          }
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          Flat Number{" "}
                          <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledTextField
                          fullWidth
                          size="small"
                          placeholder="Enter Flat Number"
                          value={flat.flat_details.flatNumber}
                          onChange={(e) =>
                            updateFlatData(
                              flat.id,
                              "flatNumber",
                              e.target.value
                            )
                          }
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          Configuration{" "}
                          <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledSelect
                          fullWidth
                          size="small"
                          value={flat.flat_details.configuration}
                          onChange={(e) =>
                            updateFlatData(
                              flat.id,
                              "configuration",
                              e.target.value
                            )
                          }
                          displayEmpty
                        >
                          <MenuItem value="">
                            <em>Select Configuration</em>
                          </MenuItem>
                          {configurationOptions.map((option) => (
                            <MenuItem key={option.id} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </StyledSelect>
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          <SquareFootIcon fontSize="small" />
                          Carpet Area{" "}
                          <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledTextField
                          fullWidth
                          size="small"
                          placeholder="Enter Carpet Area"
                          value={flat.flat_details.carpetArea}
                          onChange={(e) =>
                            updateFlatData(
                              flat.id,
                              "carpetArea",
                              e.target.value
                            )
                          }
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          <SquareFootIcon fontSize="small" />
                          Sales Area <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledTextField
                          fullWidth
                          size="small"
                          placeholder="Enter Sales Area"
                          value={flat.flat_details.salesArea}
                          onChange={(e) =>
                            updateFlatData(flat.id, "salesArea", e.target.value)
                          }
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          <ExploreIcon fontSize="small" />
                          Facing <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledSelect
                          fullWidth
                          size="small"
                          value={flat.flat_details.facing}
                          onChange={(e) =>
                            updateFlatData(flat.id, "facing", e.target.value)
                          }
                          displayEmpty
                        >
                          <MenuItem value="">
                            <em>Select Facing</em>
                          </MenuItem>
                          {facingOptions.map((option) => (
                            <MenuItem key={option.id} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </StyledSelect>
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          <BalconyIcon fontSize="small" />
                          Balcony <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledSelect
                          fullWidth
                          size="small"
                          value={flat.flat_details.balcony}
                          onChange={(e) =>
                            updateFlatData(flat.id, "balcony", e.target.value)
                          }
                          displayEmpty
                        >
                          <MenuItem value="">
                            <em>Select Balcony</em>
                          </MenuItem>
                          {balconyOptions.map((option) => (
                            <MenuItem key={option.id} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </StyledSelect>
                      </Grid>

                      {flat.flat_details.balcony === "Yes" && (
                        <Grid item xs={12} md={6}>
                          <FieldLabel>
                            <SquareFootIcon fontSize="small" />
                            Balcony Area{" "}
                            <span style={{ color: "#ef4444" }}>*</span>
                          </FieldLabel>
                          <StyledTextField
                            fullWidth
                            size="small"
                            placeholder="Enter Balcony Area"
                            value={flat.flat_details.balconyArea}
                            onChange={(e) =>
                              updateFlatData(
                                flat.id,
                                "balconyArea",
                                e.target.value
                              )
                            }
                          />
                        </Grid>
                      )}

                      <Grid item xs={12} md={6}>
                        <FieldLabel>
                          Status <span style={{ color: "#ef4444" }}>*</span>
                        </FieldLabel>
                        <StyledSelect
                          fullWidth
                          size="small"
                          value={flat.flat_details.status}
                          onChange={(e) =>
                            updateFlatData(flat.id, "status", e.target.value)
                          }
                          displayEmpty
                        >
                          <MenuItem value="">
                            <em>Select Status</em>
                          </MenuItem>
                          {statusOptions.map((option) => (
                            <MenuItem key={option.id} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </StyledSelect>
                      </Grid>
                    </Grid>

                    {/* Cost Details */}
                    <Divider sx={{ my: 2 }} />
                    <Typography
                      variant="subtitle1"
                      fontWeight="600"
                      mb={2}
                      color="#667eea"
                    >
                      <CurrencyRupeeIcon fontSize="small" sx={{ mr: 1 }} />
                      Cost Details
                    </Typography>

                    {flat.flat_cost_list.map((cost, costIndex) => (
                      <Grid container spacing={2} key={cost.id} mb={2}>
                        <Grid item xs={12} md={3}>
                          <FieldLabel>Title</FieldLabel>
                          <StyledSelect
                            fullWidth
                            size="small"
                            value={cost.title}
                            onChange={(e) =>
                              updateCostData(
                                flat.id,
                                cost.id,
                                "title",
                                e.target.value
                              )
                            }
                            displayEmpty
                          >
                            <MenuItem value="">
                              <em>Select Title</em>
                            </MenuItem>
                            {titleOptions.map((option) => (
                              <MenuItem key={option.id} value={option.value}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </StyledSelect>
                        </Grid>

                        <Grid item xs={12} md={3}>
                          <FieldLabel>Amount</FieldLabel>
                          <StyledTextField
                            fullWidth
                            size="small"
                            placeholder="Enter Amount"
                            value={cost.amount}
                            onChange={(e) =>
                              updateCostData(
                                flat.id,
                                cost.id,
                                "amount",
                                e.target.value
                              )
                            }
                          />
                        </Grid>

                        <Grid item xs={12} md={3}>
                          <FieldLabel>Type</FieldLabel>
                          <StyledSelect
                            fullWidth
                            size="small"
                            value={cost.type}
                            onChange={(e) =>
                              updateCostData(
                                flat.id,
                                cost.id,
                                "type",
                                e.target.value
                              )
                            }
                            displayEmpty
                          >
                            <MenuItem value="">
                              <em>Select Type</em>
                            </MenuItem>
                            {typeOptions.map((option) => (
                              <MenuItem key={option.id} value={option.value}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </StyledSelect>
                        </Grid>

                        <Grid
                          item
                          xs={12}
                          md={3}
                          display="flex"
                          gap={1}
                          alignItems="end"
                        >
                          <SecondaryButton
                            size="small"
                            onClick={() => addCostRow(flat.id)}
                            startIcon={<AddIcon />}
                          >
                            Add
                          </SecondaryButton>
                          {flat.flat_cost_list.length > 1 && (
                            <DangerButton
                              size="small"
                              onClick={() => removeCostRow(flat.id, cost.id)}
                              startIcon={<RemoveIcon />}
                            >
                              Remove
                            </DangerButton>
                          )}
                        </Grid>
                      </Grid>
                    ))}
                  </FlatCard>
                ))}

                {uploading && (
                  <Box>
                    <Typography variant="body2" color="#4a5568" mb={1}>
                      Upload Progress: {uploadProgress}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={uploadProgress}
                      sx={{ borderRadius: "4px", height: "8px" }}
                    />
                  </Box>
                )}

                <Box display="flex" justifyContent="center">
                  <PrimaryButton
                    onClick={handleSubmit}
                    disabled={uploading}
                    size="large"
                    sx={{ minWidth: "200px" }}
                  >
                    {uploading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      "Add All Flats"
                    )}
                  </PrimaryButton>
                </Box>
              </Stack>
            </CardContent>
          </TabPanel>
        </StyledCard>

        {/* Upload Results */}
        {uploadResults && (
          <StyledCard sx={{ mt: 3 }}>
            <SectionHeader>
              <CheckCircleIcon />
              <Typography variant="h5" fontWeight="600">
                Upload Results
              </Typography>
            </SectionHeader>

            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3} mb={3}>
                <Grid item xs={12} md={4}>
                  <Paper
                    sx={{
                      p: 3,
                      backgroundColor: "#f0f9ff",
                      border: "1px solid #0ea5e9",
                      borderRadius: "12px",
                      textAlign: "center",
                    }}
                  >
                    <Typography variant="h4" fontWeight="600" color="#0369a1">
                      {uploadResults.total_processed}
                    </Typography>
                    <Typography variant="body1" color="#0284c7">
                      Total Processed
                    </Typography>
                  </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Paper
                    sx={{
                      p: 3,
                      backgroundColor: "#f0fdf4",
                      border: "1px solid #22c55e",
                      borderRadius: "12px",
                      textAlign: "center",
                    }}
                  >
                    <Typography variant="h4" fontWeight="600" color="#15803d">
                      {uploadResults.success_count}
                    </Typography>
                    <Typography variant="body1" color="#16a34a">
                      Successfully Added
                    </Typography>
                  </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Paper
                    sx={{
                      p: 3,
                      backgroundColor: "#fef2f2",
                      border: "1px solid #ef4444",
                      borderRadius: "12px",
                      textAlign: "center",
                    }}
                  >
                    <Typography variant="h4" fontWeight="600" color="#dc2626">
                      {uploadResults.failure_count}
                    </Typography>
                    <Typography variant="body1" color="#ef4444">
                      Failed
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>

              {uploadResults.successful_flats &&
                uploadResults.successful_flats.length > 0 && (
                  <Box mb={3}>
                    <Typography
                      variant="h6"
                      fontWeight="600"
                      mb={2}
                      color="#15803d"
                    >
                      Successfully Added Flats
                    </Typography>
                    <TableContainer
                      component={Paper}
                      sx={{ borderRadius: "12px" }}
                    >
                      <Table>
                        <TableHead sx={{ backgroundColor: "#f8fafc" }}>
                          <TableRow>
                            <TableCell>Row</TableCell>
                            <TableCell>Flat Number</TableCell>
                            <TableCell>Flat ID</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {uploadResults.successful_flats.map((flat) => (
                            <TableRow key={flat.flat_id}>
                              <TableCell>{flat.row}</TableCell>
                              <TableCell>{flat.flat_no}</TableCell>
                              <TableCell>{flat.flat_id}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Box>
                )}

              {uploadResults.errors && uploadResults.errors.length > 0 && (
                <Box>
                  <Typography
                    variant="h6"
                    fontWeight="600"
                    mb={2}
                    color="#dc2626"
                  >
                    Failed Flats
                  </Typography>
                  <Stack spacing={2}>
                    {uploadResults.errors.map((error, index) => (
                      <Paper
                        key={index}
                        sx={{
                          border: "1px solid #fecaca",
                          borderRadius: "12px",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            p: 2,
                            backgroundColor: "#fef2f2",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => toggleErrorExpansion(index)}
                        >
                          <Box display="flex" alignItems="center" gap={2}>
                            <ErrorIcon color="error" />
                            <Typography fontWeight="600">
                              Row {error.row} - Flat {error.flat_no}
                            </Typography>
                          </Box>
                          <IconButton size="small">
                            {expandedErrors[index] ? (
                              <ExpandLessIcon />
                            ) : (
                              <ExpandMoreIcon />
                            )}
                          </IconButton>
                        </Box>
                        <Collapse in={expandedErrors[index]}>
                          <Box sx={{ p: 2 }}>
                            <List dense>
                              {error.errors.map((errorMsg, errorIndex) => (
                                <ListItem key={errorIndex}>
                                  <ListItemText
                                    primary={errorMsg}
                                    sx={{ color: "#dc2626" }}
                                  />
                                </ListItem>
                              ))}
                            </List>
                          </Box>
                        </Collapse>
                      </Paper>
                    ))}
                  </Stack>
                </Box>
              )}
            </CardContent>
          </StyledCard>
        )}
      </Box>
    </DashboardLayout>
  );
};

export default BulkAddFlats;
