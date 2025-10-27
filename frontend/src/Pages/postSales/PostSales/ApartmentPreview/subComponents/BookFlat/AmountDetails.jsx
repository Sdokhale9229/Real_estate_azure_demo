// AmountDetails.jsx
import React, { useState } from "react";
import {
  Grid,
  Card,
  Typography,
  Box,
  Avatar,
  useTheme,
  Tooltip,
  IconButton,
  TextField,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import PropTypes from "prop-types";
import { user } from "../../../../../../common_component/CurrentUserDetails";

// Configuration for the two amount types with gradient details
const amountConfig = [
  {
    key: "agreementAmount",
    label: "Agreement Amount",
    color: "success",
    gradient: {
      light: `linear-gradient(135deg, rgb(81, 158, 83) 30%, #66bb6a 90%)`,
      dark: `linear-gradient(135deg, #388e3c 30%, #2e7d32 90%)`,
    },
    editable: true,
  },
];

const AmountDetails = ({
  agreementAmount,
  nonAgreementAmount,
  setTotalAgreementAmount,
  setTotalNonAgreementAmount,
  totalAgreementAmountWithoutGST,
  setTotalAgreementAmountWithoutGST,
  property_id,
  wing_id,
  flat_id,
}) => {
  const theme = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editedAmount, setEditedAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Map the received props to the configuration
  const amounts = {
    agreementAmount: totalAgreementAmountWithoutGST,
    nonAgreementAmount,
  };

  const handleEdit = () => {
    setEditedAmount(totalAgreementAmountWithoutGST || "");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedAmount("");
  };

  const handleSave = async () => {
    // Validate the input
    const amountValue = Number(editedAmount);
    if (!editedAmount || isNaN(amountValue) || amountValue <= 0) {
      setSnackbar({
        open: true,
        message: "Please enter a valid amount",
        severity: "error",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://uponlytech.com/uponly_one_realestate_uat_backend/api/customer/adjust_flat_value.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            property_id: property_id,
            wing_id: wing_id,
            flat_id: flat_id,
            total_agreement_amount: amountValue,
          }),
        }
      );

      const data = await response.json();

      if (response.ok && data.status === 200) {
        // Update the parent component's state if setter functions are provided
        if (setTotalAgreementAmountWithoutGST) {
          setTotalAgreementAmountWithoutGST(amountValue);
        }

        setSnackbar({
          open: true,
          message: "Agreement amount updated successfully!",
          severity: "success",
        });
        setIsEditing(false);
      } else {
        throw new Error(data.message || "Failed to update amount");
      }
    } catch (error) {
      console.error("Error updating amount:", error);
      setSnackbar({
        open: true,
        message: error.message || "Failed to update agreement amount",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <>
      <Grid container justifyContent="center" spacing={3} sm={8}>
        {amountConfig.map((detail) => (
          <Grid item xs={12} sm={6} key={detail.key}>
            <Card
              sx={{
                display: "flex",
                alignItems: "center",
                padding: 2,
                borderRadius: "16px",
                background:
                  theme.palette.mode === "dark"
                    ? detail.gradient.dark
                    : detail.gradient.light,
                color: "#fff",
                boxShadow:
                  theme.palette.mode === "dark"
                    ? `0 4px 20px rgba(0,0,0,0.5)`
                    : `0 4px 20px rgba(0,0,0,0.1)`,
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow:
                    theme.palette.mode === "dark"
                      ? `0 8px 30px rgba(0,0,0,0.7)`
                      : `0 8px 30px rgba(0,0,0,0.2)`,
                },
                cursor: "default",
              }}
            >
              {/* Icon with Avatar and Tooltip */}
              <Tooltip title={detail.label} arrow>
                <Avatar
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.3)",
                    color: "#fff",
                    marginRight: 2,
                    width: 64,
                    height: 64,
                    transition:
                      "transform 0.3s ease, background-color 0.3s ease",
                    "&:hover": {
                      transform: "scale(1.1)",
                      bgcolor: "rgba(255, 255, 255, 0.5)",
                    },
                  }}
                >
                  <CurrencyRupeeIcon fontSize="large" aria-label="Rupee Icon" />
                </Avatar>
              </Tooltip>

              {/* Detail Content */}
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 500, textTransform: "uppercase", mb: 0.5 }}
                >
                  {detail.label}
                </Typography>

                {isEditing && detail.editable ? (
                  <TextField
                    value={editedAmount}
                    onChange={(e) => setEditedAmount(e.target.value)}
                    type="number"
                    size="small"
                    placeholder="Enter amount"
                    disabled={loading}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        color: "#fff",
                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                        "& fieldset": {
                          borderColor: "rgba(255, 255, 255, 0.3)",
                        },
                        "&:hover fieldset": {
                          borderColor: "rgba(255, 255, 255, 0.5)",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "rgba(255, 255, 255, 0.7)",
                        },
                      },
                      "& .MuiInputBase-input": {
                        color: "#fff",
                      },
                    }}
                  />
                ) : (
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "1.2rem", sm: "1.5rem" },
                      lineHeight: 1.2,
                    }}
                  >
                    {user.department === "Admin" ? (
                      amounts[detail.key] !== null &&
                      amounts[detail.key] !== undefined ? (
                        `₹${Number(amounts[detail.key]).toLocaleString()}`
                      ) : (
                        <Typography
                          component="span"
                          sx={{
                            color: "rgba(255, 255, 255, 0.8)",
                            fontStyle: "italic",
                          }}
                        >
                          N/A
                        </Typography>
                      )
                    ) : (
                      "xxxxxxxxx"
                    )}
                  </Typography>
                )}
              </Box>

              {/* Edit/Save/Cancel Buttons */}
              {user.department === "Admin" && detail.editable && (
                <Box sx={{ display: "flex", gap: 1 }}>
                  {isEditing ? (
                    <>
                      <Tooltip title="Save">
                        <IconButton
                          onClick={handleSave}
                          disabled={loading}
                          sx={{
                            color: "#fff",
                            backgroundColor: "rgba(255, 255, 255, 0.2)",
                            "&:hover": {
                              backgroundColor: "rgba(255, 255, 255, 0.3)",
                            },
                          }}
                        >
                          {loading ? (
                            <CircularProgress
                              size={24}
                              sx={{ color: "#fff" }}
                            />
                          ) : (
                            <SaveIcon />
                          )}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Cancel">
                        <IconButton
                          onClick={handleCancel}
                          disabled={loading}
                          sx={{
                            color: "#fff",
                            backgroundColor: "rgba(255, 255, 255, 0.2)",
                            "&:hover": {
                              backgroundColor: "rgba(255, 255, 255, 0.3)",
                            },
                          }}
                        >
                          <CloseIcon />
                        </IconButton>
                      </Tooltip>
                    </>
                  ) : (
                    <Tooltip title="Edit">
                      <IconButton
                        onClick={handleEdit}
                        sx={{
                          color: "#fff",
                          backgroundColor: "rgba(255, 255, 255, 0.2)",
                          "&:hover": {
                            backgroundColor: "rgba(255, 255, 255, 0.3)",
                          },
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                </Box>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Success/Error Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

// PropTypes for type checking
AmountDetails.propTypes = {
  agreementAmount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  nonAgreementAmount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  setTotalAgreementAmount: PropTypes.func,
  setTotalNonAgreementAmount: PropTypes.func,
  totalAgreementAmountWithoutGST: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  setTotalAgreementAmountWithoutGST: PropTypes.func,
  property_id: PropTypes.number.isRequired,
  wing_id: PropTypes.number.isRequired,
  flat_id: PropTypes.number.isRequired,
};

// Default props (optional)
AmountDetails.defaultProps = {
  agreementAmount: null,
  nonAgreementAmount: null,
};

// Use React.memo for performance optimization
export default React.memo(AmountDetails);
