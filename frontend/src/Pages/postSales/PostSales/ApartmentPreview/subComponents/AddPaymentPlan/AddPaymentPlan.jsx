// AddPaymentPlan.js
import React, { useState, useMemo } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  FormControl,
  FormHelperText,
  IconButton,
  MenuItem,
  Select,
  Typography,
  TextField,
  Stack,
  Slide,
  Grid,
  Box,
  Tooltip,
  Paper,
  CircularProgress,
  Alert,
  LinearProgress,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import { styled } from "@mui/material/styles";
import API from "../../../../../../call_api/BaseURL";

// Transition for Dialog
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// Cost Type Menu Options
const costTypeMenu = [{ id: 1, name: "Agreement" }];

// Styled Components
const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    border: "1px solid #6E76E5",
    borderTop: "16px solid #6E76E5",
    borderRadius: "12px",
    fontFamily: "Montserrat, sans-serif",
    width: "100%",
    maxWidth: "1000px",
    padding: theme.spacing(2),
    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#F3F4FF",
  borderRadius: "8px 8px 0 0",
  padding: theme.spacing(2),
}));

const StyledDialogContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const StyledDialogActions = styled(Stack)(({ theme }) => ({
  justifyContent: "center",
  padding: theme.spacing(2),
  borderTop: "1px solid #e0e0e0",
}));

const SaveButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(45deg, #6E76E5 30%, #8E8EF5 90%)",
  color: "#fff",
  "&:hover": {
    background: "linear-gradient(45deg, #8E8EF5 30%, #6E76E5 90%)",
  },
  width: "100%",
  padding: "0.75rem",
  fontWeight: "600",
  borderRadius: "8px",
  transition: "background 0.3s ease",
}));

const AddSlabButton = styled(Button)(({ theme }) => ({
  py: "0.75rem",
  bgcolor: "#0FBB00",
  color: "#fff",
  "&:hover": {
    bgcolor: "#0bbd00",
  },
  transition: "background 0.3s ease",
}));

const DeleteSlabButton = styled(IconButton)(({ theme }) => ({
  color: "#E53E3E",
  "&:hover": {
    color: "#C53030",
  },
}));

const PercentageIndicator = styled(Box)(({ theme, isValid }) => ({
  padding: theme.spacing(2),
  borderRadius: "8px",
  backgroundColor: isValid ? "#E6F4EA" : "#FFF4E5",
  border: `2px solid ${isValid ? "#0FBB00" : "#FF9800"}`,
  marginBottom: theme.spacing(2),
}));

const AddPaymentPlan = ({
  open,
  handleClose,
  onSuccess,
  propertyId,
  fetchPaymentPlans,
}) => {
  // State Management for Form Fields
  const [selectType, setSelectType] = useState("");
  const [planName, setPlanName] = useState("");
  const [slabs, setSlabs] = useState([
    { title: "", percent: "", costType: "" },
  ]);

  // Validation States
  const [errors, setErrors] = useState({
    selectType: "",
    planName: "",
    slabs: [{ title: "", percent: "", costType: "" }],
    percentageSum: "",
  });

  // API Interaction States
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [apiSuccess, setApiSuccess] = useState("");

  // Calculate total percentage using useMemo
  const totalPercentage = useMemo(() => {
    return slabs.reduce((sum, slab) => {
      const percent = parseFloat(slab.percent) || 0;
      return sum + percent;
    }, 0);
  }, [slabs]);

  const isPercentageValid = totalPercentage === 100;
  const remainingPercentage = 100 - totalPercentage;

  // Handle Slab Field Changes
  const handleSlabChange = (index, field, value) => {
    const updatedSlabs = [...slabs];
    updatedSlabs[index][field] = value;
    setSlabs(updatedSlabs);

    // Clear errors as user types
    const updatedErrors = { ...errors };
    if (updatedErrors.slabs[index]) {
      updatedErrors.slabs[index][field] = "";
    }
    // Clear percentage sum error when user makes changes
    updatedErrors.percentageSum = "";
    setErrors(updatedErrors);
  };

  // Add a new Slab Row
  const handleAddSlab = () => {
    setSlabs([...slabs, { title: "", percent: "", costType: "" }]);
    setErrors({
      ...errors,
      slabs: [...errors.slabs, { title: "", percent: "", costType: "" }],
    });
  };

  // Delete a Slab Row
  const handleDeleteSlab = (index) => {
    const updatedSlabs = slabs.filter((_, i) => i !== index);
    setSlabs(updatedSlabs);

    const updatedErrors = errors.slabs.filter((_, i) => i !== index);
    setErrors({
      ...errors,
      slabs: updatedErrors,
    });
  };

  // Handle Form Submission
  const handleSave = async () => {
    console.log("Save button clicked!");

    let valid = true;
    const newErrors = {
      selectType: "",
      planName: "",
      slabs: [],
      percentageSum: "",
    };

    if (!planName.trim()) {
      newErrors.planName = "Plan Name is required.";
      valid = false;
    }

    const slabErrors = slabs.map((slab) => {
      const slabError = { title: "", percent: "", costType: "" };
      if (!slab.title.trim()) {
        slabError.title = "Title is required.";
        valid = false;
      }
      if (slab.percent === "") {
        slabError.percent = "Percent is required.";
        valid = false;
      } else if (
        isNaN(slab.percent) ||
        Number(slab.percent) < 0 ||
        Number(slab.percent) > 100
      ) {
        slabError.percent = "Percent must be a number between 0 and 100.";
        valid = false;
      }
      if (!slab.costType) {
        slabError.costType = "Cost Type is required.";
        valid = false;
      }
      return slabError;
    });

    // Validate total percentage equals 100
    if (totalPercentage !== 100) {
      newErrors.percentageSum = `Total percentage must equal 100%. Current total: ${totalPercentage.toFixed(
        1
      )}%`;
      valid = false;
    }

    newErrors.slabs = slabErrors;
    setErrors(newErrors);

    if (!valid) {
      console.log("Validation failed:", newErrors);
      return;
    }

    // Prepare Payload
    const payload = {
      property_id: propertyId,
      planName: planName.trim(),
      slabs: slabs.map((slab) => ({
        title: slab.title.trim(),
        percent: Number(slab.percent),
        costType: slab.costType,
      })),
    };

    console.log("Payload to be sent:", payload);

    try {
      setLoading(true);
      setApiError("");
      setApiSuccess("");

      console.log("API URL:", `${API.addBuilderPaymentPlan}`);

      const response = await fetch(`${API.addBuilderPaymentPlan}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log("API Response:", data);

      if (!response.ok) {
        console.log("API Error:", data);
        if (data.errors) {
          setErrors((prevErrors) => ({
            ...prevErrors,
            ...data.errors,
          }));
        }
        setApiError(
          data.message || "An error occurred while saving the payment plan."
        );
      } else {
        console.log("Success! Data saved:", data.data);
        setApiSuccess(data.message || "Payment plan created successfully.");
        if (onSuccess) {
          onSuccess(data.data);
        }
        // Reset Form
        setSelectType("");
        setPlanName("");
        setSlabs([{ title: "", percent: "", costType: "" }]);
        setErrors({
          selectType: "",
          planName: "",
          slabs: [{ title: "", percent: "", costType: "" }],
          percentageSum: "",
        });
        setTimeout(() => {
          handleClose();
          setApiSuccess("");
        }, 1500);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setApiError("Failed to connect to the server. Please try again later.");
    } finally {
      setLoading(false);
      fetchPaymentPlans();
      console.log("Save operation completed");
    }
  };

  return (
    <StyledDialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={() => {
        // Reset Errors and Form Fields on Close
        setErrors({
          selectType: "",
          planName: "",
          slabs: slabs.map(() => ({ title: "", percent: "", costType: "" })),
          percentageSum: "",
        });
        setSelectType("");
        setPlanName("");
        setSlabs([{ title: "", percent: "", costType: "" }]);
        setApiError("");
        setApiSuccess("");
        handleClose();
      }}
      aria-labelledby="add-payment-plan-title"
    >
      <StyledDialogTitle id="add-payment-plan-title">
        <Typography variant="h6" fontWeight="900" fontSize="25px">
          ➕ Add Payment Plan
        </Typography>
        <IconButton onClick={handleClose} aria-label="close">
          <ClearIcon sx={{ cursor: "pointer", color: "#555" }} />
        </IconButton>
      </StyledDialogTitle>
      <StyledDialogContent dividers>
        {/* Display API Success Message */}
        {apiSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {apiSuccess}
          </Alert>
        )}

        {/* Display API Error Message */}
        {apiError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {apiError}
          </Alert>
        )}

        <Grid container spacing={3}>
          {/* Plan Name */}
          <Grid item xs={12}>
            <Typography fontSize="16px" fontWeight="500" mb="0.5rem">
              Plan Name
            </Typography>
            <TextField
              variant="outlined"
              size="small"
              placeholder="Enter Plan Name"
              fullWidth
              value={planName}
              onChange={(e) => {
                setPlanName(e.target.value);
                if (errors.planName) {
                  setErrors({ ...errors, planName: "" });
                }
              }}
              error={Boolean(errors.planName)}
              helperText={errors.planName}
            />
          </Grid>

          {/* Slab Details */}
          <Grid item xs={12}>
            <Typography fontSize="16px" fontWeight="500" mb="0.5rem">
              Slab Details
            </Typography>

            {/* Percentage Progress Indicator */}
            <PercentageIndicator isValid={isPercentageValid}>
              <Stack spacing={1}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body1" fontWeight="600">
                    Total Percentage: {totalPercentage.toFixed(1)}%
                  </Typography>
                  <Typography
                    variant="body2"
                    fontWeight="600"
                    color={remainingPercentage === 0 ? "#0FBB00" : "#FF9800"}
                  >
                    {remainingPercentage > 0
                      ? `${remainingPercentage.toFixed(1)}% remaining`
                      : remainingPercentage < 0
                      ? `${Math.abs(remainingPercentage).toFixed(
                          1
                        )}% over limit`
                      : "✓ Complete"}
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={Math.min(totalPercentage, 100)}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "#E0E0E0",
                    "& .MuiLinearProgress-bar": {
                      backgroundColor:
                        totalPercentage === 100
                          ? "#0FBB00"
                          : totalPercentage > 100
                          ? "#E53E3E"
                          : "#FF9800",
                    },
                  }}
                />
                {errors.percentageSum && (
                  <Typography variant="caption" color="error">
                    {errors.percentageSum}
                  </Typography>
                )}
              </Stack>
            </PercentageIndicator>

            {slabs.map((slab, index) => (
              <Paper
                key={index}
                variant="outlined"
                sx={{
                  padding: "16px",
                  marginBottom: "16px",
                  position: "relative",
                }}
              >
                <Grid container spacing={2} alignItems="center">
                  {/* Title */}
                  <Grid item xs={12} sm={5}>
                    <FormControl fullWidth>
                      <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Title"
                        value={slab.title}
                        onChange={(e) =>
                          handleSlabChange(index, "title", e.target.value)
                        }
                        error={Boolean(errors.slabs[index]?.title)}
                        helperText={errors.slabs[index]?.title}
                        InputProps={{
                          startAdornment: (
                            <Tooltip title="Title of the payment slab">
                              <Typography sx={{ marginRight: "8px" }}>
                                📄
                              </Typography>
                            </Tooltip>
                          ),
                        }}
                      />
                    </FormControl>
                  </Grid>

                  {/* Percent */}
                  <Grid item xs={12} sm={2}>
                    <FormControl fullWidth>
                      <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Percent (%)"
                        value={slab.percent}
                        onChange={(e) =>
                          handleSlabChange(index, "percent", e.target.value)
                        }
                        error={Boolean(errors.slabs[index]?.percent)}
                        helperText={errors.slabs[index]?.percent}
                        type="number"
                        inputProps={{ min: 0, max: 100, step: 0.1 }}
                        InputProps={{
                          startAdornment: (
                            <Tooltip title="Percentage of the payment">
                              <Typography sx={{ marginRight: "8px" }}>
                                💯
                              </Typography>
                            </Tooltip>
                          ),
                        }}
                      />
                    </FormControl>
                  </Grid>

                  {/* Cost Type */}
                  <Grid item xs={12} sm={3}>
                    <FormControl
                      fullWidth
                      variant="outlined"
                      size="small"
                      error={Boolean(errors.slabs[index]?.costType)}
                    >
                      <Select
                        value={slab.costType}
                        onChange={(e) =>
                          handleSlabChange(index, "costType", e.target.value)
                        }
                        displayEmpty
                        placeholder="Select Cost Type"
                        renderValue={
                          slab.costType !== ""
                            ? undefined
                            : () => <em>Select Cost Type</em>
                        }
                        IconComponent={() => (
                          <Tooltip title="Select Cost Type">
                            <Typography>💰</Typography>
                          </Tooltip>
                        )}
                      >
                        <MenuItem value="">
                          <em>Select Cost Type</em>
                        </MenuItem>
                        {costTypeMenu.map((item) => (
                          <MenuItem key={item.id} value={item.name}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.slabs[index]?.costType && (
                        <FormHelperText>
                          {errors.slabs[index].costType}
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>

                  {/* Delete Button */}
                  <Grid item xs={12} sm={2}>
                    <DeleteSlabButton
                      aria-label="delete slab"
                      onClick={() => handleDeleteSlab(index)}
                      disabled={slabs.length === 1}
                    >
                      <DeleteIcon />
                    </DeleteSlabButton>
                  </Grid>
                </Grid>
              </Paper>
            ))}

            {/* Add Slab Button */}
            <AddSlabButton
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddSlab}
            >
              Add Slab
            </AddSlabButton>
          </Grid>
        </Grid>
      </StyledDialogContent>
      <StyledDialogActions>
        <SaveButton
          onClick={handleSave}
          variant="contained"
          startIcon={<AddIcon />}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Save"}
        </SaveButton>
      </StyledDialogActions>
    </StyledDialog>
  );
};

export default AddPaymentPlan;
