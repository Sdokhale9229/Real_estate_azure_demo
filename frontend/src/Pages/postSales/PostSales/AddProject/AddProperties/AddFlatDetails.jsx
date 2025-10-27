import {
  Alert,
  Card,
  CardContent,
  CircularProgress,
  Input,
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
  InputLabel,
  FormHelperText,
} from "@mui/material";
import { Box, Stack, Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../../../../component/DashboardLayout";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useSelector } from "react-redux";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import BusinessIcon from "@mui/icons-material/Business";
import HomeIcon from "@mui/icons-material/Home";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ExploreIcon from "@mui/icons-material/Explore";
import BalconyIcon from "@mui/icons-material/Balcony";
import {
  getSelectedPropertyId,
  getSelectedWingId,
} from "../../../../../redux/slices/property.slice";
import API from "../../../../../call_api/BaseURL";
import { styled } from "@mui/system";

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

const CostCard = styled(Paper)(({ theme }) => ({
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

const AddFlatDetails = () => {
  const [flatData, setFlatData] = useState({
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
  });

  // State for dropdown options
  const [configurationOptions, setConfigurationOptions] = useState([]);
  const [wingOptions, setWingOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [facingOptions, setFacingOptions] = useState([]);
  const [floorOptions, setFloorOptions] = useState([]);
  const [titleOptions, setTitleOptions] = useState([]);
  const [typeOptions, setTypeOptions] = useState([]);
  const [costs, setCosts] = useState([
    { id: Date.now(), title: "", amount: "", type: "" },
  ]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [floorLoading, setFloorLoading] = useState(false);
  const [floorError, setFloorError] = useState(null);

  // Submission states
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Snackbar state
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const navigate = useNavigate();
  const propertyId = useSelector(getSelectedPropertyId);

  const handleAddRow = () => {
    setCosts([...costs, { id: Date.now(), title: "", amount: "", type: "" }]);
  };

  const handleRemoveRow = (id) => {
    if (costs.length > 1) {
      setCosts(costs.filter((cost) => cost.id !== id));
    }
  };

  const handleCostChange = (id, field, value) => {
    setCosts(
      costs.map((cost) => (cost.id === id ? { ...cost, [field]: value } : cost))
    );
  };

  // Fetch initial dropdown data on component mount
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

          // Transform configuration data
          const transformedConfiguration = configuration.map((item, index) => ({
            id: index + 1,
            value: item.configuration,
            label: item.configuration,
          }));

          // Transform status data
          const transformedStatus = status.map((item, index) => ({
            id: index + 1,
            value: item,
            label: item,
          }));

          // Transform facing data
          const transformedFacing = facing.map((item, index) => ({
            id: index + 1,
            value: item,
            label: item,
          }));

          // Transform title data
          const transformedTitle = flat_cost_title.map((item, index) => ({
            id: index + 1,
            value: item,
            label: item,
          }));

          // Transform type data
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

  useEffect(() => {
    const fetchFloorOptions = async () => {
      if (flatData.wing) {
        setFloorLoading(true);
        setFloorError(null);

        try {
          const selectedWing = wingOptions.find(
            (option) => option.wing_id === flatData.wing
          );
          const wingname = selectedWing ? selectedWing.wing : "";

          const response = await fetch(API.postFloorByWings, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              property_id: propertyId,
              wing_id: flatData.wing,
              wing: wingname,
            }),
          });

          const result = await response.json();

          if (result.status && result.statusCode === 200) {
            const { floors } = result.data;

            const transformedFloors = floors.map((item, index) => ({
              id: index + 1,
              value: item.num,
              label: `Floor ${item.num}`,
            }));

            setFloorOptions(transformedFloors);
          } else {
            throw new Error(result.message || "Failed to fetch floor data");
          }
        } catch (err) {
          console.error(err);
          setFloorError(
            err.message || "Something went wrong while fetching floors"
          );
          setFloorOptions([]);
        } finally {
          setFloorLoading(false);
        }
      } else {
        setFloorOptions([]);
      }
    };

    fetchFloorOptions();
  }, [flatData.wing, propertyId, wingOptions]);

  // Handle input changes for text fields
  const handleFlatData = (e) => {
    const { id, value } = e.target;
    setFlatData({ ...flatData, [id]: value });
  };

  // Handle dropdown changes
  const handleDropDown = (e) => {
    const { name, value } = e.target;

    if (name === "wing") {
      setFlatData((prevData) => ({
        ...prevData,
        [name]: value,
        floor: "",
      }));
    } else {
      setFlatData({ ...flatData, [name]: value });
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = [
      "wing",
      "flatNumber",
      "configuration",
      "salesArea",
      "carpetArea",
      "balcony",
      "facing",
      "status",
    ];

    for (let field of requiredFields) {
      if (!flatData[field]) {
        setSubmitError(`Please fill in the ${field} field.`);
        setOpenSnackbar(true);
        return;
      }
    }

    if (flatData.floor === "") {
      setSubmitError(`Please fill in the floor field.`);
      setOpenSnackbar(true);
      return;
    }

    if (flatData.balcony === "Yes" && !flatData.balconyArea) {
      setSubmitError(`Please fill in the balcony area field.`);
      setOpenSnackbar(true);
      return;
    }

    setSubmitLoading(true);
    setSubmitError(null);

    const requestBody = {
      property_id: propertyId,
      flat_details: {
        wing_id: flatData.wing,
        flat_no: flatData.flatNumber,
        floor: flatData.floor,
        carpet_area: flatData.carpetArea,
        sales_area: flatData.salesArea,
        facing: flatData.facing,
        balcony: flatData.balcony,
        balcony_area:
          flatData.balcony === "Yes" ? parseInt(flatData.balconyArea) : 0,
        configuration: flatData.configuration,
        status: flatData.status,
      },
      flat_cost_list: costs.map((cost) => ({
        flat_cost_title: cost.title,
        flat_cost_type: cost.type,
        amount: cost.amount,
      })),
    };

    try {
      const response = await fetch(API.postAddFlat, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Server responded with status ${response.status}: ${errorText}`
        );
      }

      const result = await response.json();

      if (result.status && result.statusCode === 200) {
        setSubmitSuccess(true);
        setOpenSnackbar(true);
        setFlatData({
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
        });
        setCosts([{ id: Date.now(), title: "", amount: "", type: "" }]);
        setFloorOptions([]);
        navigate(API.routerLink + "/inventory/building");
      } else {
        throw new Error(result.message || "Failed to add flat details.");
      }
    } catch (err) {
      console.error("Error:", err);
      setSubmitError(err.message || "Something went wrong while adding flat.");
      setOpenSnackbar(true);
    } finally {
      setSubmitLoading(false);
    }
  };

  // Handle Snackbar close
  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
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
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        {submitSuccess ? (
          <Alert
            onClose={handleCloseSnackbar}
            severity="success"
            sx={{ width: "100%" }}
          >
            Flat added successfully!
          </Alert>
        ) : submitError ? (
          <Alert
            onClose={handleCloseSnackbar}
            severity="error"
            sx={{ width: "100%" }}
          >
            {submitError}
          </Alert>
        ) : null}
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

        <form onSubmit={handleSubmit}>
          {/* Main Flat Details Section */}
          <StyledCard sx={{ mb: 3 }}>
            <SectionHeader>
              <HomeIcon />
              <Typography variant="h5" fontWeight="600">
                Flat Details
              </Typography>
            </SectionHeader>

            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3}>
                {/* Wing Field */}
                <Grid item xs={12} md={6}>
                  <StyledFormControl fullWidth size="small">
                    <FieldLabel>
                      <BusinessIcon fontSize="small" />
                      Wing <span style={{ color: "#ef4444" }}>*</span>
                    </FieldLabel>
                    <StyledSelect
                      value={flatData.wing}
                      required
                      onChange={handleDropDown}
                      name="wing"
                      displayEmpty
                    >
                      <MenuItem value="">
                        <em>Select Wing</em>
                      </MenuItem>
                      {wingOptions.map((option) => (
                        <MenuItem key={option.wing_id} value={option.wing_id}>
                          {option.wing}
                        </MenuItem>
                      ))}
                    </StyledSelect>
                  </StyledFormControl>
                </Grid>

                {/* Floor Field */}
                <Grid item xs={12} md={6}>
                  <StyledFormControl fullWidth size="small">
                    <FieldLabel>
                      Floor <span style={{ color: "#ef4444" }}>*</span>
                    </FieldLabel>
                    <StyledSelect
                      value={flatData.floor}
                      required
                      onChange={handleDropDown}
                      name="floor"
                      displayEmpty
                      disabled={
                        !flatData.wing ||
                        floorLoading ||
                        floorOptions.length === 0
                      }
                    >
                      <MenuItem value="">
                        <em>
                          {flatData.wing
                            ? floorLoading
                              ? "Loading Floors..."
                              : floorError
                              ? "Error Loading Floors"
                              : "Select Floor"
                            : "Select Wing First"}
                        </em>
                      </MenuItem>
                      {floorOptions.map((option) => (
                        <MenuItem key={option.id} value={option.value}>
                          {option.label === "Floor 0"
                            ? "Ground Floor"
                            : option.label}
                        </MenuItem>
                      ))}
                    </StyledSelect>
                    {floorError && (
                      <FormHelperText error>{floorError}</FormHelperText>
                    )}
                  </StyledFormControl>
                </Grid>

                {/* Flat Number Field */}
                <Grid item xs={12} md={6}>
                  <FieldLabel>
                    Flat Number <span style={{ color: "#ef4444" }}>*</span>
                  </FieldLabel>
                  <StyledTextField
                    fullWidth
                    size="small"
                    placeholder="Enter Flat Number"
                    id="flatNumber"
                    value={flatData.flatNumber}
                    onChange={handleFlatData}
                    required
                  />
                </Grid>

                {/* Configuration Field */}
                <Grid item xs={12} md={6}>
                  <StyledFormControl fullWidth size="small">
                    <FieldLabel>
                      Configuration <span style={{ color: "#ef4444" }}>*</span>
                    </FieldLabel>
                    <StyledSelect
                      value={flatData.configuration}
                      required
                      onChange={handleDropDown}
                      name="configuration"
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
                  </StyledFormControl>
                </Grid>

                {/* Carpet Area Field */}
                <Grid item xs={12} md={6}>
                  <FieldLabel>
                    <SquareFootIcon fontSize="small" />
                    Carpet Area <span style={{ color: "#ef4444" }}>*</span>
                  </FieldLabel>
                  <StyledTextField
                    fullWidth
                    size="small"
                    placeholder="Enter Carpet Area"
                    id="carpetArea"
                    value={flatData.carpetArea}
                    onChange={handleFlatData}
                    required
                  />
                </Grid>

                {/* Sales Area Field */}
                <Grid item xs={12} md={6}>
                  <FieldLabel>
                    <SquareFootIcon fontSize="small" />
                    Sales Area <span style={{ color: "#ef4444" }}>*</span>
                  </FieldLabel>
                  <StyledTextField
                    fullWidth
                    size="small"
                    placeholder="Enter Sales Area"
                    id="salesArea"
                    value={flatData.salesArea}
                    onChange={handleFlatData}
                    required
                  />
                </Grid>

                {/* Facing Field */}
                <Grid item xs={12} md={6}>
                  <StyledFormControl fullWidth size="small">
                    <FieldLabel>
                      <ExploreIcon fontSize="small" />
                      Facing <span style={{ color: "#ef4444" }}>*</span>
                    </FieldLabel>
                    <StyledSelect
                      value={flatData.facing}
                      required
                      onChange={handleDropDown}
                      name="facing"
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
                  </StyledFormControl>
                </Grid>

                {/* Balcony Field */}
                <Grid item xs={12} md={6}>
                  <StyledFormControl fullWidth size="small">
                    <FieldLabel>
                      <BalconyIcon fontSize="small" />
                      Balcony Available{" "}
                      <span style={{ color: "#ef4444" }}>*</span>
                    </FieldLabel>
                    <StyledSelect
                      value={flatData.balcony}
                      required
                      onChange={handleDropDown}
                      name="balcony"
                      displayEmpty
                    >
                      <MenuItem value="">
                        <em>Select Balcony Availability</em>
                      </MenuItem>
                      {balconyOptions.map((option) => (
                        <MenuItem key={option.id} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </StyledSelect>
                  </StyledFormControl>
                </Grid>

                {/* Balcony Area Field - Conditional */}
                {flatData.balcony === "Yes" && (
                  <Grid item xs={12} md={6}>
                    <FieldLabel>
                      <SquareFootIcon fontSize="small" />
                      Balcony Area <span style={{ color: "#ef4444" }}>*</span>
                    </FieldLabel>
                    <StyledTextField
                      fullWidth
                      size="small"
                      placeholder="Enter Balcony Area"
                      id="balconyArea"
                      value={flatData.balconyArea}
                      onChange={handleFlatData}
                      required
                    />
                  </Grid>
                )}

                {/* Status Field */}
                <Grid item xs={12} md={6}>
                  <StyledFormControl fullWidth size="small">
                    <FieldLabel>
                      Status <span style={{ color: "#ef4444" }}>*</span>
                    </FieldLabel>
                    <StyledSelect
                      value={flatData.status}
                      required
                      onChange={handleDropDown}
                      name="status"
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
                  </StyledFormControl>
                </Grid>
              </Grid>
            </CardContent>
          </StyledCard>

          {/* Flat Cost Section */}
          <StyledCard>
            <SectionHeader>
              <CurrencyRupeeIcon />
              <Typography variant="h5" fontWeight="600">
                Flat Cost Details
              </Typography>
              <Chip
                label={`${costs.length} Cost${costs.length > 1 ? "s" : ""}`}
                sx={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  color: "white",
                  ml: "auto",
                }}
              />
            </SectionHeader>

            <CardContent sx={{ p: 4 }}>
              <Alert
                severity="info"
                sx={{
                  mb: 3,
                  backgroundColor: "#e3f2fd",
                  border: "1px solid #90caf9",
                  borderRadius: "12px",
                  "& .MuiAlert-icon": {
                    color: "#1976d2",
                  },
                }}
              >
                <Typography variant="body2" fontWeight="500">
                  <strong>Note:</strong> All cost items mentioned below are
                  excluding GST. GST will be applicable as per government norms
                  and current tax regulations.
                </Typography>
              </Alert>
              <Stack spacing={3}>
                {costs.map((cost, index) => (
                  <CostCard key={cost.id} elevation={0}>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={2}
                    >
                      <Typography variant="h6" fontWeight="600" color="#4a5568">
                        Cost Item {index + 1}
                      </Typography>
                      <Box display="flex" gap={1}>
                        {/* <SecondaryButton
                          size="small"
                          onClick={handleAddRow}
                          startIcon={<AddIcon />}
                        >
                          Add
                        </SecondaryButton> */}
                        {costs.length > 1 && (
                          <DangerButton
                            size="small"
                            onClick={() => handleRemoveRow(cost.id)}
                            startIcon={<RemoveIcon />}
                          >
                            Remove
                          </DangerButton>
                        )}
                      </Box>
                    </Box>

                    <Grid container spacing={3}>
                      <Grid item xs={12} md={4}>
                        <StyledFormControl fullWidth size="small">
                          <FieldLabel>Title</FieldLabel>
                          <StyledSelect
                            value={cost.title}
                            required
                            onChange={(e) =>
                              handleCostChange(cost.id, "title", e.target.value)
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
                        </StyledFormControl>
                      </Grid>

                      <Grid item xs={12} md={4}>
                        <FieldLabel>Amount</FieldLabel>
                        <StyledTextField
                          fullWidth
                          size="small"
                          placeholder="Enter Amount"
                          value={cost.amount}
                          required
                          onChange={(e) =>
                            handleCostChange(cost.id, "amount", e.target.value)
                          }
                        />
                      </Grid>

                      <Grid item xs={12} md={4}>
                        <StyledFormControl fullWidth size="small">
                          <FieldLabel>Type</FieldLabel>
                          <StyledSelect
                            value={cost.type}
                            required
                            onChange={(e) =>
                              handleCostChange(cost.id, "type", e.target.value)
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
                        </StyledFormControl>
                      </Grid>
                    </Grid>
                  </CostCard>
                ))}
              </Stack>
            </CardContent>

            <Divider />

            <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
              <PrimaryButton
                type="submit"
                size="large"
                disabled={submitLoading}
                sx={{ minWidth: "200px", py: 1.5 }}
              >
                {submitLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Save Flat Details"
                )}
              </PrimaryButton>
            </Box>
          </StyledCard>
        </form>
      </Box>
    </DashboardLayout>
  );
};

export default AddFlatDetails;
