// EditPaymentPlan.js
import React, { useState, useEffect, useMemo } from "react";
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
import axios from "axios";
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
    maxWidth: "800px",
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

const UpdateButton = styled(Button)(({ theme }) => ({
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

const EditPaymentPlan = ({
  open,
  handleClose,
  onSuccess,
  propertyId,
  existingPlan,
  fetchPaymentPlans,
}) => {
  // State Management for Form Fields
  const [planName, setPlanName] = useState("");
  const [slabs, setSlabs] = useState([
    { id: null, title: "", percent: "", costType: "" },
  ]);

  // Validation States
  const [errors, setErrors] = useState({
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

  // Initialize form with existing data when the dialog opens
  useEffect(() => {
    if (open && existingPlan) {
      setPlanName(existingPlan.plan_name || "");
      if (Array.isArray(existingPlan.slabs) && existingPlan.slabs.length > 0) {
        setSlabs(
          existingPlan.slabs.map((slab) => ({
            id: slab.pay_slab_id || null,
            title: slab.plan_title || "",
            percent: slab.percentage || "",
            costType: slab.cost_type || "",
          }))
        );
        setErrors({
          planName: "",
          slabs: existingPlan.slabs.map(() => ({
            title: "",
            percent: "",
            costType: "",
          })),
          percentageSum: "",
        });
      } else {
        setSlabs([{ id: null, title: "", percent: "", costType: "" }]);
        setErrors({
          planName: "",
          slabs: [{ title: "", percent: "", costType: "" }],
          percentageSum: "",
        });
      }
      setApiError("");
      setApiSuccess("");
    }
  }, [open, existingPlan]);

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
    setSlabs([...slabs, { id: null, title: "", percent: "", costType: "" }]);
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
  const handleUpdate = async () => {
    let valid = true;
    const newErrors = {
      planName: "",
      slabs: [],
      percentageSum: "",
    };

    // Client-side Validation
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
      return;
    }

    // Prepare Payload
    const payload = {
      plan_id: existingPlan.id,
      property_id: propertyId,
      planName: planName.trim(),
      slabs: slabs.map((slab) => ({
        id: slab.id,
        title: slab.title.trim(),
        percent: Number(slab.percent),
        costType: slab.costType,
      })),
    };

    try {
      setLoading(true);
      setApiError("");
      setApiSuccess("");

      const response = await axios.put(API.editBuilderPaymentPlan, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.data.status === "success") {
        setApiSuccess(
          response.data.message || "Payment plan updated successfully."
        );
        if (onSuccess) {
          onSuccess(response.data.data);
        }
        if (fetchPaymentPlans) {
          fetchPaymentPlans();
        }
        setTimeout(() => {
          handleClose();
          setApiSuccess("");
        }, 1500);
      } else {
        setApiError(
          response.data.message ||
            "An error occurred while updating the payment plan."
        );
        if (response.data.data && Array.isArray(response.data.data)) {
          setErrors({
            ...errors,
            slabs: response.data.data.map((errorMsg, idx) => ({
              ...errors.slabs[idx],
              general: errorMsg,
            })),
          });
        }
      }
    } catch (error) {
      if (error.response) {
        setApiError(
          error.response.data.message ||
            "An error occurred while updating the payment plan."
        );
        if (
          error.response.data.data &&
          Array.isArray(error.response.data.data)
        ) {
          setErrors({
            ...errors,
            slabs: error.response.data.data.map((errorMsg, idx) => ({
              ...errors.slabs[idx],
              general: errorMsg,
            })),
          });
        }
      } else if (error.request) {
        setApiError("No response received from the server.");
      } else {
        setApiError("An unexpected error occurred.");
      }
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledDialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={() => {
        setErrors({
          planName: "",
          slabs: slabs.map(() => ({ title: "", percent: "", costType: "" })),
          percentageSum: "",
        });
        setApiError("");
        setApiSuccess("");
        handleClose();
      }}
      aria-labelledby="edit-payment-plan-title"
    >
      <StyledDialogTitle id="edit-payment-plan-title">
        <Typography variant="h6" fontWeight="900" fontSize="25px">
          ✏️ Edit Payment Plan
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
            <Typography fontSize="16px" fontWeight="500" mb="0.5rem" mt="1rem">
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
                key={slab.id !== null ? slab.id : index}
                variant="outlined"
                sx={{
                  padding: "16px",
                  marginBottom: "16px",
                  position: "relative",
                }}
              >
                <Grid container spacing={2} alignItems="center">
                  {/* Title */}
                  <Grid item xs={12} sm={3}>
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
                  <Grid item xs={12} sm={3}>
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
                  <Grid item xs={12} sm={4}>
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
        <UpdateButton
          onClick={handleUpdate}
          variant="contained"
          startIcon={<AddIcon />}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Update"}
        </UpdateButton>
      </StyledDialogActions>
    </StyledDialog>
  );
};

export default EditPaymentPlan;
