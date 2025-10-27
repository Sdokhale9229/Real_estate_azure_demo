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

const AddNewChannelPartnerModal = ({ open, handleClose, onSuccess }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const [error, setError] = useState({
    name: "",
    firmName: "",
    city: "",
    state: "",
    country: "",
    contact: "",
    pincode: "",
    brokerage: "", // Added brokerage error field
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
    brokerage: "", // Added brokerage field
  });

  // Validation functions
  const validateTextField = (value) => /^[A-Za-z\s]*$/.test(value);
  const validateContact = (value) => /^[0-9]{10}$/.test(value);
  const validatePincode = (value) => /^[0-9]{6}$/.test(value);
  // Added validation for decimal percentage (0-100 with up to 2 decimal places)
  const validateBrokerage = (value) => {
    if (value === "") return true; // Allow empty value
    const regex = /^\d+(\.\d{0,2})?$/; // Matches numbers with up to 2 decimal places
    if (!regex.test(value)) return false;
    const numValue = parseFloat(value);
    return numValue >= 0 && numValue <= 100;
  };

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
      brokerage: "", // Added brokerage to reset
    });
    setError({
      name: "",
      firmName: "",
      city: "",
      state: "",
      country: "",
      contact: "",
      pincode: "",
      brokerage: "", // Added brokerage error reset
    });
  }, []);

  const handleSubmit = async () => {
    const { name, firmName, city, state, country, contact, pincode, brokerage } = formData;

    // Validation for each required field
    if (
      !validateTextField(name) ||
      !validateTextField(firmName) ||
      !validateTextField(city) ||
      !validateTextField(state) ||
      !validateTextField(country) ||
      !validateContact(contact) ||
      (brokerage && !validateBrokerage(brokerage)) // Validate brokerage if provided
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
        contact: !validateContact(contact)
          ? "Contact number should be 10 digits without any alphabets or symbols."
          : "",
        brokerage: brokerage && !validateBrokerage(brokerage)
          ? "Brokerage should be a decimal number between 0 and 100."
          : "",
      }));
      return;
    }

    if (!name || !firmName || !contact) {
      toast.error("Name, Firm Name and Contact Number are required");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API.fetchChannelPartnerData, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        const result = await response.json();

        setIsSubmitted(true);
        if (onSuccess) {
          onSuccess(result);
        }

        toast.success("Broker added successfully!");

        resetForm();

        setTimeout(() => {
          handleClose();
          setIsSubmitted(false);
        }, 3000);
      } else {
        console.error("Error:", response.statusText);
        toast.error("Failed to add broker. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = useCallback(() => {
    if (!loading) {
      handleClose();
      resetForm();
      setIsSubmitted(false);
    }
  }, [loading, handleClose, resetForm]);

  useEffect(() => {
    if (open) {
      setInitialLoading(true);
      const timer = setTimeout(() => {
        setInitialLoading(false);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [open]);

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

  const backdropProps = useMemo(
    () => ({
      sx: {
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
      },
    }),
    []
  );

  const titleStyles = {
    bgcolor: "rgba(248, 249, 255, 0.8)",
    backdropFilter: "blur(10px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid rgba(229, 231, 235, 0.5)",
    py: 2,
  };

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
            Add New Broker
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
                🤝
              </Box>
            </Box>

            <Typography
              variant="h6"
              sx={{
                mb: 1,
                color: "#6E76E5",
                fontWeight: 600,
                animation: "pulse 2s ease-in-out infinite",
              }}
            >
              Preparing Form
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#6B7280",
                maxWidth: "300px",
                lineHeight: 1.5,
              }}
            >
              Setting up the broker registration form...
            </Typography>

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
        aria-describedby="alert-dialog-slide-description"
        PaperProps={dialogProps}
        BackdropProps={backdropProps}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={titleStyles}>
          <Typography variant="h5" fontWeight={600}>
            Add New Broker
          </Typography>
          <IconButton onClick={handleModalClose} disabled={loading}>
            <CloseTwoToneIcon sx={{ color: "black" }} />
          </IconButton>
        </DialogTitle>

        {isSubmitted ? (
          <ChannelPartnerAddedPage />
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
                    error={!!error.contact}
                    helperText={error.contact}
                    sx={textFieldStyles}
                  />
                </Stack>

                {/* NEW BROKERAGE FIELD */}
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
                    error={!!error.brokerage}
                    helperText={error.brokerage}
                    sx={textFieldStyles}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Typography sx={{ color: "#6B7280", fontWeight: 600 }}>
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
                  Add Broker +
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
};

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
    !document.head.querySelector("style[data-channel-partner-modal-animations]")
  ) {
    styleSheet.setAttribute("data-channel-partner-modal-animations", "true");
    document.head.appendChild(styleSheet);
  }
}

export default AddNewChannelPartnerModal;