import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grow,
  IconButton,
  Stack,
  TextField,
  Typography,
  Button,
  InputAdornment,
} from "@mui/material";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import ChannelPartnerAddedPage from "./ChannelPartnerAddedPage";
import CloseTwoToneIcon from "@mui/icons-material/CloseTwoTone";
import { PropagateLoader } from "react-spinners";
import API from "../../call_api/BaseURL";
import toast from "react-hot-toast";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Grow in="true" direction="up" ref={ref} {...props} />;
});

const EditChannelPartnerModal = ({
  open,
  handleClose,
  partnerId,
  onSuccess,
  selectedUpdateChannelPartner,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [fetchLoading, setFetchLoading] = useState(false);

  const [error, setError] = useState({
    name: "",
    firmName: "",
    city: "",
    state: "",
    country: "",
    contact: "",
    pincode: "",
    brokerage: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    firmName: "",
    contact: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    brokerage: "",
  });

  // Validation functions
  const validateTextField = (value) => /^[A-Za-z\s]*$/.test(value);
  const validateContact = (value) => /^[0-9]{10}$/.test(value);
  const validatePincode = (value) => /^[0-9]{6}$/.test(value);
  const validateBrokerage = (value) => {
    if (value === "") return true; // Allow empty value
    const regex = /^\d+(\.\d{0,2})?$/; // Matches numbers with up to 2 decimal places
    if (!regex.test(value)) return false;
    const numValue = parseFloat(value);
    return numValue >= 0 && numValue <= 100;
  };

  // Function to fetch existing partner details
  const fetchPartnerDetails = useCallback(async () => {
    if (selectedUpdateChannelPartner) {
      setFormData({
        name: selectedUpdateChannelPartner.name || "",
        firmName: selectedUpdateChannelPartner.firmName || "",
        contact: selectedUpdateChannelPartner.contact || "",
        address: selectedUpdateChannelPartner.address || "",
        city: selectedUpdateChannelPartner.city || "",
        state: selectedUpdateChannelPartner.state || "",
        country: selectedUpdateChannelPartner.country || "",
        pincode: selectedUpdateChannelPartner.pincode || "",
        brokerage: selectedUpdateChannelPartner.brokerage || "", // Add this line
      });
    }
  }, [selectedUpdateChannelPartner]);

  const resetForm = useCallback(() => {
    setFormData({
      name: "",
      firmName: "",
      contact: "",
      address: "",
      city: "",
      state: "",
      country: "",
      pincode: "",
      brokerage: "",
    });
    setError({
      name: "",
      firmName: "",
      city: "",
      state: "",
      country: "",
      contact: "",
      pincode: "",
      brokerage: "",
    });
  }, []);

  // Initialize form data and simulate loading
  useEffect(() => {
    if (open && partnerId) {
      setInitialLoading(true);

      // Simulate loading time and fetch data
      const timer = setTimeout(() => {
        fetchPartnerDetails();
        setInitialLoading(false);
      }, 1500);

      return () => clearTimeout(timer);
    } else {
      resetForm();
    }
  }, [open, partnerId, fetchPartnerDetails, resetForm]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;

    // Validate fields that require alphabetic values
    if (
      id === "name" ||
      id === "firmName" ||
      id === "city" ||
      id === "state" ||
      id === "country"
    ) {
      if (!validateTextField(value)) {
        setError((prev) => ({
          ...prev,
          [id]: `${id
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (str) => str.toUpperCase())
            .toLowerCase()} should only contain alphabets.`,
        }));
      } else {
        setError((prev) => ({ ...prev, [id]: "" }));
      }
    }

    // Validate contact field
    if (id === "contact") {
      if (!validateContact(value)) {
        setError((prev) => ({
          ...prev,
          contact:
            "Contact number should be 10 digits without any alphabets or symbols.",
        }));
      } else {
        setError((prev) => ({ ...prev, contact: "" }));
      }
    }

    // Validate pincode field
    if (id === "pincode") {
      if (!validatePincode(value)) {
        setError((prev) => ({
          ...prev,
          pincode:
            "Pincode should be exactly 6 digits without any alphabets or symbols.",
        }));
      } else {
        setError((prev) => ({ ...prev, pincode: "" }));
      }
    }

    // Validate brokerage field
    if (id === "brokerage") {
      if (!validateBrokerage(value)) {
        setError((prev) => ({
          ...prev,
          brokerage:
            "Brokerage should be a decimal number between 0 and 100 (e.g., 2.5, 10.75)",
        }));
      } else {
        setError((prev) => ({ ...prev, brokerage: "" }));
      }
    }

    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    const {
      name,
      firmName,
      city,
      state,
      country,
      contact,
      pincode,
      brokerage,
    } = formData; // Add brokerage here

    // Validation for each required field
    if (
      !validateTextField(name) ||
      !validateTextField(firmName) ||
      !validateTextField(city) ||
      !validateTextField(state) ||
      !validateTextField(country) ||
      !validateContact(contact) ||
      (brokerage && !validateBrokerage(brokerage)) // Add this line
    ) {
      setError((prev) => ({
        ...prev,
        name: !validateTextField(name)
          ? "Name should only contain alphabets."
          : "",
        firmName: !validateTextField(firmName)
          ? "Firm Name should only contain alphabets."
          : "",
        city: !validateTextField(city)
          ? "City should only contain alphabets."
          : "",
        state: !validateTextField(state)
          ? "State should only contain alphabets."
          : "",
        country: !validateTextField(country)
          ? "Country should only contain alphabets."
          : "",
        brokerage:
          brokerage && !validateBrokerage(brokerage) // Add this validation
            ? "Brokerage should be a decimal number between 0 and 100."
            : "",
      }));
      toast.error("Please fix the errors in the form.");
      return;
    }

    if (!name || !firmName || !contact) {
      toast.error("Name, Firm Name and Contact Number are required");
      return;
    }

    setLoading(true);
    setError({
      name: "",
      firmName: "",
      city: "",
      state: "",
      country: "",
      contact: "",
      pincode: "",
    });

    // Mapping formData to match API's expected format
    const requestBody = {
      partner_id: partnerId,
      name: formData.name,
      firm_name: formData.firmName,
      contact: formData.contact,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      country: formData.country,
      pincode: formData.pincode,
      brokerage: formData.brokerage,
    };

    try {
      const response = await fetch(API.getEditChannelPartner, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        const result = await response.json();

        if (result.status && result.statusCode === 200) {
          setIsSubmitted(true);
          if (onSuccess) {
            onSuccess(result);
          }

          toast.success(
            result.message || "Channel partner updated successfully!"
          );

          // Close the modal after a brief delay
          setTimeout(() => {
            handleModalClose();
            setIsSubmitted(false);
          }, 3000);
        } else {
          setError((prev) => ({
            ...prev,
            name: result.message || "Failed to update channel partner.",
          }));
          toast.error(result.message || "Failed to update channel partner.");
        }
      } else {
        const errorText = await response.text();
        throw new Error(
          `Server responded with status ${response.status}: ${errorText}`
        );
      }
    } catch (error) {
      console.error("Error updating channel partner:", error);
      toast.error("Something went wrong while updating channel partner.");
    } finally {
      setLoading(false);
    }
  };

  // Close handler with cleanup
  const handleModalClose = useCallback(() => {
    if (!loading) {
      handleClose();
      resetForm();
      setIsSubmitted(false);
    }
  }, [loading, handleClose, resetForm]);

  // Dialog paper props with modern styling
  const dialogProps = useMemo(
    () => ({
      sx: {
        border: "1px solid rgba(110, 118, 229, 0.3)",
        borderTop: "10px solid #6E76E5",
        borderRadius: "16px",
        fontFamily: "Montserrat",
        width: isSubmitted ? "670px" : "80vw",
        maxWidth: "900px",
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        boxShadow:
          "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(110, 118, 229, 0.1)",
      },
    }),
    [isSubmitted]
  );

  // Backdrop props for blur effect
  const backdropProps = useMemo(
    () => ({
      sx: {
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
      },
    }),
    []
  );

  // Modern title styles
  const titleStyles = {
    bgcolor: "rgba(248, 249, 255, 0.8)",
    backdropFilter: "blur(10px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid rgba(229, 231, 235, 0.5)",
    py: 2,
  };

  // Modern text field styles
  const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      backgroundColor: "#FFFFFF",
      transition: "all 0.2s ease-in-out",
      "& fieldset": {
        borderColor: "#D1D5DB",
        borderWidth: "1.5px",
      },
      "&:hover fieldset": {
        borderColor: "#6E76E5",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#6E76E5",
        borderWidth: "2px",
      },
      "&.Mui-error fieldset": {
        borderColor: "#EF4444",
      },
    },
    "& .MuiInputBase-input": {
      padding: "12px 14px",
    },
  };

  // Modern submit button styles
  const submitButtonStyles = {
    minWidth: "200px",
    borderRadius: "12px",
    bgcolor: "#6E76E5",
    py: 1.5,
    fontSize: "16px",
    fontWeight: 600,
    boxShadow: "0 4px 12px rgba(110, 118, 229, 0.3)",
    "&:hover": {
      bgcolor: "#5A63D1",
      boxShadow: "0 6px 16px rgba(110, 118, 229, 0.4)",
    },
    "&:disabled": {
      bgcolor: "#C4C4C4",
    },
  };

  // Initial loading screen
  if (initialLoading) {
    return (
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleModalClose}
        PaperProps={dialogProps}
        BackdropProps={backdropProps}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={titleStyles}>
          <Typography variant="h5" fontWeight={600}>
            Edit Channel Partner
          </Typography>
          <IconButton onClick={handleModalClose}>
            <CloseTwoToneIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "400px",
              textAlign: "center",
            }}
          >
            {/* Animated loader */}
            <Box
              sx={{
                position: "relative",
                mb: 3,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "80px",
                  height: "80px",
                  border: "3px solid #E5E7FF",
                  borderTop: "3px solid #6E76E5",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite",
                },
              }}
            >
              <Box
                sx={{
                  width: "80px",
                  height: "80px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                }}
              >
                ✏️
              </Box>
            </Box>

            {/* Loading text with animation */}
            <Typography
              variant="h6"
              sx={{
                mb: 1,
                color: "#6E76E5",
                fontWeight: 600,
                animation: "pulse 2s ease-in-out infinite",
              }}
            >
              Loading Partner Details
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#6B7280",
                maxWidth: "300px",
                lineHeight: 1.5,
              }}
            >
              Fetching current channel partner information...
            </Typography>

            {/* Progress dots */}
            <Box
              sx={{
                display: "flex",
                gap: 1,
                mt: 3,
                "& > div": {
                  width: "8px",
                  height: "8px",
                  backgroundColor: "#6E76E5",
                  borderRadius: "50%",
                  animation: "bounce 1.4s ease-in-out infinite both",
                },
                "& > div:nth-of-type(1)": { animationDelay: "-0.32s" },
                "& > div:nth-of-type(2)": { animationDelay: "-0.16s" },
              }}
            >
              <div></div>
              <div></div>
              <div></div>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleModalClose}
        aria-describedby="edit-channel-partner-dialog-description"
        PaperProps={dialogProps}
        BackdropProps={backdropProps}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={titleStyles}>
          <Typography variant="h5" fontWeight={600}>
            Edit Channel Partner
          </Typography>
          <IconButton onClick={handleModalClose} disabled={loading}>
            <CloseTwoToneIcon sx={{ color: "black" }} />
          </IconButton>
        </DialogTitle>

        {isSubmitted ? (
          <ChannelPartnerAddedPage />
        ) : fetchLoading ? (
          <DialogContent
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "200px",
            }}
          >
            <PropagateLoader color="#6E76E5" size={15} />
          </DialogContent>
        ) : (
          <>
            <DialogContent sx={{ p: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 2,
                  pt: "1rem",
                }}
              >
                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    👤 Name<sup style={{ color: "red" }}>*</sup>
                  </Typography>
                  <TextField
                    id="name"
                    variant="outlined"
                    placeholder="Enter Name"
                    required
                    onChange={handleInputChange}
                    size="small"
                    value={formData.name}
                    error={!!error.name}
                    helperText={error.name}
                    sx={textFieldStyles}
                  />
                </Stack>

                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    🏢 Firm Name<sup style={{ color: "red" }}>*</sup>
                  </Typography>
                  <TextField
                    id="firmName"
                    variant="outlined"
                    placeholder="Enter Firm Name"
                    required
                    onChange={handleInputChange}
                    size="small"
                    value={formData.firmName}
                    error={!!error.firmName}
                    helperText={error.firmName}
                    sx={textFieldStyles}
                  />
                </Stack>

                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    📞 Contact Number<sup style={{ color: "red" }}>*</sup>
                  </Typography>
                  <TextField
                    id="contact"
                    variant="outlined"
                    placeholder="Enter Contact Number"
                    onChange={handleInputChange}
                    size="small"
                    required
                    value={formData.contact}
                    error={!!error.contact}
                    helperText={error.contact}
                    sx={textFieldStyles}
                  />
                </Stack>

                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    💰 Brokerage
                  </Typography>
                  <TextField
                    id="brokerage"
                    variant="outlined"
                    placeholder="Enter Brokerage (e.g., 2.5)"
                    onChange={handleInputChange}
                    size="small"
                    value={formData.brokerage}
                    error={!!error.brokerage}
                    helperText={error.brokerage}
                    sx={textFieldStyles}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Typography
                            sx={{ color: "#6B7280", fontWeight: 600 }}
                          >
                            %
                          </Typography>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>

                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    🏠 Address
                  </Typography>
                  <TextField
                    id="address"
                    variant="outlined"
                    placeholder="Enter Address"
                    onChange={handleInputChange}
                    size="small"
                    required
                    value={formData.address}
                    sx={textFieldStyles}
                  />
                </Stack>

                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    🏙️ City
                  </Typography>
                  <TextField
                    id="city"
                    variant="outlined"
                    placeholder="Enter City"
                    onChange={handleInputChange}
                    size="small"
                    required
                    value={formData.city}
                    error={!!error.city}
                    helperText={error.city}
                    sx={textFieldStyles}
                  />
                </Stack>

                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    🗺️ State
                  </Typography>
                  <TextField
                    id="state"
                    variant="outlined"
                    placeholder="Enter State"
                    onChange={handleInputChange}
                    size="small"
                    required
                    value={formData.state}
                    error={!!error.state}
                    helperText={error.state}
                    sx={textFieldStyles}
                  />
                </Stack>

                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    🌍 Country
                  </Typography>
                  <TextField
                    id="country"
                    variant="outlined"
                    placeholder="Enter Country"
                    onChange={handleInputChange}
                    size="small"
                    required
                    value={formData.country}
                    error={!!error.country}
                    helperText={error.country}
                    sx={textFieldStyles}
                  />
                </Stack>

                <Stack sx={{ minWidth: "280px", flex: "1 1 300px" }}>
                  <Typography
                    fontWeight={600}
                    mb="0.5rem"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#374151",
                    }}
                  >
                    📮 Pin Code
                  </Typography>
                  <TextField
                    id="pincode"
                    variant="outlined"
                    placeholder="Enter PinCode"
                    onChange={handleInputChange}
                    size="small"
                    required
                    value={formData.pincode}
                    error={!!error.pincode}
                    helperText={error.pincode}
                    sx={textFieldStyles}
                  />
                </Stack>
              </Box>
            </DialogContent>

            <DialogActions
              sx={{
                justifyContent: "center",
                p: 3,
                borderTop: "1px solid rgba(229, 231, 235, 0.5)",
                bgcolor: "rgba(250, 250, 250, 0.8)",
                backdropFilter: "blur(10px)",
              }}
            >
              {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                  <PropagateLoader color="#6E76E5" />
                </Box>
              ) : (
                <Button
                  onClick={handleSubmit}
                  variant="contained"
                  sx={submitButtonStyles}
                  disabled={loading}
                  size="large"
                >
                  Update Partner
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
};

// Add animations to the document head
if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @keyframes spin {
      0% { transform: translate(-50%, -50%) rotate(0deg); }
      100% { transform: translate(-50%, -50%) rotate(360deg); }
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }
    
    @keyframes bounce {
      0%, 80%, 100% {
        transform: scale(0.6);
        opacity: 0.5;
      }
      40% {
        transform: scale(1);
        opacity: 1;
      }
    }
  `;

  if (
    !document.head.querySelector(
      "style[data-edit-channel-partner-modal-animations]"
    )
  ) {
    styleSheet.setAttribute(
      "data-edit-channel-partner-modal-animations",
      "true"
    );
    document.head.appendChild(styleSheet);
  }
}

export default EditChannelPartnerModal;
