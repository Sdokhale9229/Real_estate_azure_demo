import React, { useCallback, useEffect, useMemo, useState, memo } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  IconButton,
  Button,
  Box,
  Grow,
  TextField,
  Divider,
  Card,
  CardContent,
  Chip,
  Fab,
  Fade,
  Backdrop,
  Autocomplete,
  CircularProgress,
} from "@mui/material";
import {
  Close as CloseIcon,
  Person as PersonIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Public as PublicIcon,
  LocationCity as LocationCityIcon,
  LocationOn as LocationOnIcon,
  Home as HomeIcon,
  Flag as FlagIcon,
  Assignment as AssignmentIcon,
  Settings as SettingsIcon,
  Source as SourceIcon,
  Info as InfoIcon,
  QrCodeScanner as ScanIcon,
  Upload as UploadIcon,
  CameraAlt as CameraIcon,
  CloudUpload as CloudUploadIcon,
  CheckCircle as CheckCircleIcon,
  AutoAwesome as AutoAwesomeIcon,
  PhotoCamera as PhotoCameraIcon,
  Business as BusinessIcon,
} from "@mui/icons-material";
import { PropagateLoader } from "react-spinners";
import toast from "react-hot-toast";

import Selector from "./Selector";
import LeadAddedSuccessPage from "./LeadAddedSuccessPage";
import API from "../../../call_api/BaseURL";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext";
import { userInfo } from "../../../common_component/CurrentUserDetails";

// Transition component for smooth dialog animation
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Grow in direction="up" ref={ref} {...props} />;
});

// ScanCardModal Component - Redesigned
const ScanCardModal = memo(({ open, handleClose, onScanComplete }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files[0]);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    handleFileUpload(file);
  };

  const handleFileUpload = (file) => {
    if (!file) return;

    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      toast.error("Please upload a valid image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size should be less than 5MB");
      return;
    }

    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = function (e) {
      const base64 = e.target.result.split(",")[1];

      fetch("https://uponlytech.duckdns.org/uponly_ocr/ocr_extractor.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          base64: base64,
          doc_type: "businesscard",
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          setIsProcessing(false);
          console.log("API Response:", data);

          const extracted = {};
          let count = 0;

          if (data.name) {
            extracted.name = data.name;
            count++;
          }

          if (data.phone) {
            let phone = data.phone.replace(/\D/g, "");
            if (phone.length === 12 && phone.startsWith("91")) {
              phone = phone.substring(2);
            }
            if (phone.length === 10) {
              extracted.contact = phone;
              count++;
            }
          }

          if (data.email) {
            extracted.email = data.email.toLowerCase();
            count++;
          }

          if (count > 0) {
            toast.success(`Extracted ${count} fields successfully!`);
            onScanComplete(extracted);
            handleClose();
          } else {
            toast.error("Could not extract information from card");
          }
        })
        .catch((error) => {
          setIsProcessing(false);
          console.error("Error:", error);
          toast.error("Failed to process image");
        });
    };

    reader.readAsDataURL(file);
  };

  const resetModal = () => {
    setUploadedFile(null);
    setIsProcessing(false);
    setIsDragging(false);
  };

  const handleModalClose = () => {
    if (!isProcessing) {
      handleClose();
      resetModal();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleModalClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "20px",
          border: "none",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          overflow: "hidden",
        },
      }}
      BackdropProps={{
        sx: {
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        },
      }}
    >
      {/* Header with gradient */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          p: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "12px",
              bgcolor: "rgba(255, 255, 255, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backdropFilter: "blur(10px)",
            }}
          >
            <ScanIcon />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Scan Business Card
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Auto-fill lead information instantly
            </Typography>
          </Box>
        </Box>
        <IconButton
          onClick={handleModalClose}
          disabled={isProcessing}
          sx={{
            color: "white",
            bgcolor: "rgba(255, 255, 255, 0.1)",
            "&:hover": { bgcolor: "rgba(255, 255, 255, 0.2)" },
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        {isProcessing ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              py: 6,
              px: 3,
            }}
          >
            <Box sx={{ position: "relative", mb: 3 }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: "linear-gradient(45deg, #667eea, #764ba2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              >
                <AutoAwesomeIcon sx={{ color: "white", fontSize: 32 }} />
              </Box>
            </Box>

            <Typography
              variant="h6"
              sx={{ color: "#667eea", fontWeight: 600, mb: 1 }}
            >
              Processing Card...
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#6B7280", textAlign: "center", mb: 3 }}
            >
              Extracting contact information using AI
            </Typography>

            <Box
              sx={{
                width: "100%",
                maxWidth: 200,
                height: 4,
                bgcolor: "#E5E7EB",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  height: "100%",
                  background: "linear-gradient(90deg, #667eea, #764ba2)",
                  borderRadius: 2,
                  animation: "progressBar 2.5s ease-in-out infinite",
                }}
              />
            </Box>
          </Box>
        ) : (
          <Box sx={{ p: 4 }}>
            {/* Upload Area */}
            <Box
              sx={{
                border: isDragging
                  ? "2px dashed #667eea"
                  : "2px dashed #E5E7EB",
                borderRadius: "16px",
                bgcolor: isDragging ? "rgba(102, 126, 234, 0.05)" : "#FAFBFC",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                p: 4,
                textAlign: "center",
                "&:hover": {
                  bgcolor: "rgba(102, 126, 234, 0.05)",
                  borderColor: "#667eea",
                  transform: "translateY(-2px)",
                },
              }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById("card-upload").click()}
            >
              <input
                type="file"
                id="card-upload"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileSelect}
              />

              <CloudUploadIcon
                sx={{
                  fontSize: 48,
                  color: "#667eea",
                  mb: 2,
                  animation: isDragging ? "bounce 1s infinite" : "none",
                }}
              />

              <Typography
                variant="h6"
                sx={{ mb: 1, fontWeight: 600, color: "#1F2937" }}
              >
                {isDragging ? "Drop your card here" : "Upload Business Card"}
              </Typography>

              <Typography
                variant="body2"
                sx={{ color: "#6B7280", mb: 3, lineHeight: 1.5 }}
              >
                Drag and drop an image here, or click to browse files
              </Typography>

              <Button
                variant="contained"
                startIcon={<PhotoCameraIcon />}
                sx={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  borderRadius: "12px",
                  px: 3,
                  py: 1,
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                  "&:hover": {
                    transform: "translateY(-1px)",
                    boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                  },
                }}
              >
                Choose File
              </Button>
            </Box>

            {/* Tips */}
            <Box
              sx={{
                mt: 3,
                p: 3,
                bgcolor: "#F8FAFC",
                borderRadius: "12px",
                border: "1px solid #E2E8F0",
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 600,
                  mb: 2,
                  color: "#475569",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <InfoIcon sx={{ fontSize: 18 }} />
                Tips for best results
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: 1,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "#64748B",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  • Clear, well-lit image
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#64748B",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  • Card fully visible
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#64748B",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  • No shadows or glare
                </Typography>
              </Box>
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
});

// FormField Component - Enhanced with subtle scan indicators
const FormField = memo(
  ({
    label,
    icon,
    required = false,
    error,
    validation,
    onChange,
    value,
    id,
    name,
    type = "text",
    placeholder,
    isCustomField = false,
    isScanned = false,
    ...props
  }) => {
    const fieldName = name || id;

    const handleChange = (e) => {
      onChange(e, isCustomField ? "customFields" : "basic");
    };

    const isError =
      value && validation?.pattern && !validation.pattern.test(value);

    return (
      <Box sx={{ minWidth: "280px", flex: "1 1 300px" }}>
        <Typography
          sx={{
            mb: 1,
            fontWeight: 600,
            color: "#374151",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {icon && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                color: isScanned ? "#667eea" : "#6E76E5",
                fontSize: "18px",
              }}
            >
              {icon}
            </Box>
          )}
          {label}
          {required && <sup style={{ color: "#EF4444" }}>*</sup>}
          {isScanned && (
            <AutoAwesomeIcon
              sx={{
                fontSize: 14,
                color: "#667eea",
                animation: "sparkle 2s ease-in-out infinite",
              }}
            />
          )}
        </Typography>
        <TextField
          id={id}
          name={fieldName}
          type={type}
          value={value || ""}
          onChange={handleChange}
          placeholder={placeholder}
          size="small"
          fullWidth
          error={isError || !!error}
          helperText={isError ? validation.message : error}
          sx={{
            ...textFieldStyles,
            ...(isScanned && {
              "& .MuiOutlinedInput-root": {
                ...textFieldStyles["& .MuiOutlinedInput-root"],
                position: "relative",
                background:
                  "linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(118, 75, 162, 0.03) 100%)",
                "& fieldset": {
                  borderColor: "#667eea",
                  borderWidth: "1.5px",
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 0,
                  height: 0,
                  borderLeft: "12px solid transparent",
                  borderTop: "12px solid #667eea",
                  borderTopRightRadius: "12px",
                },
              },
            }),
          }}
          {...props}
        />
      </Box>
    );
  }
);

// FormSection Component
const FormSection = ({ title, children }) => (
  <Box sx={{ mb: 3 }}>
    <Typography variant="h6" sx={{ mb: 2, color: "#333", fontWeight: 600 }}>
      {title}
    </Typography>
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>{children}</Box>
  </Box>
);

// SelectorField Component
const SelectorField = ({
  label,
  icon,
  required,
  onSelect,
  isScanned = false,
  ...props
}) => (
  <Box sx={{ minWidth: "280px", flex: "1 1 300px" }}>
    <Typography
      sx={{
        mb: 1,
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      {icon && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            color: isScanned ? "#667eea" : "#6E76E5",
            fontSize: "18px",
          }}
        >
          {icon}
        </Box>
      )}
      {label}
      {required && <sup style={{ color: "red" }}>*</sup>}
      {isScanned && (
        <AutoAwesomeIcon
          sx={{
            fontSize: 14,
            color: "#667eea",
            animation: "sparkle 2s ease-in-out infinite",
          }}
        />
      )}
    </Typography>
    <Selector {...props} setSelected={onSelect} />
  </Box>
);

// Broker Selector Component - Searchable
const BrokerSelectorField = ({ label, icon, required, selected, onSelect }) => {
  const [brokerOptions, setBrokerOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");

  // Fetch brokers from API
  const fetchBrokers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(API.fetchChannelPartnerData, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();

      if (result.status && result.data?.partners) {
        setBrokerOptions(result.data.partners);
      } else {
        toast.error("Failed to load broker list");
      }
    } catch (error) {
      console.error("Error fetching brokers:", error);
      toast.error("Failed to load broker list");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch brokers on component mount
  useEffect(() => {
    fetchBrokers();
  }, [fetchBrokers]);

  // Filter options based on input (search by name or firmName)
  const filteredOptions = useMemo(() => {
    if (!inputValue) {
      return brokerOptions; // Show all options when no input
    }
    const searchTerm = inputValue.toLowerCase();
    return brokerOptions.filter(
      (broker) =>
        broker.name.toLowerCase().includes(searchTerm) ||
        broker.firmName.toLowerCase().includes(searchTerm)
    );
  }, [inputValue, brokerOptions]);

  return (
    <Box sx={{ minWidth: "280px", flex: "1 1 300px" }}>
      <Typography
        sx={{
          mb: 1,
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          gap: 1,
          color: "#374151",
        }}
      >
        {icon && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              color: "#6E76E5",
              fontSize: "18px",
            }}
          >
            {icon}
          </Box>
        )}
        {label}
        {required && <sup style={{ color: "#EF4444" }}>*</sup>}
      </Typography>
      <Autocomplete
        value={selected}
        onChange={(event, newValue) => {
          onSelect(newValue);
        }}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue);
        }}
        options={filteredOptions}
        getOptionLabel={(option) =>
          option ? `${option.name} - ${option.firmName}` : ""
        }
        loading={loading}
        loadingText="Loading brokers..."
        noOptionsText="No brokers found"
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder="Search by name or firm name"
            size="small"
            sx={textFieldStyles}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {loading ? (
                    <CircularProgress color="inherit" size={20} />
                  ) : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
        renderOption={(props, option) => (
          <Box component="li" {...props} key={option.id}>
            <Box
              sx={{ display: "flex", flexDirection: "column", width: "100%" }}
            >
              <Typography variant="body2" fontWeight={600}>
                {option.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {option.firmName} • {option.contact}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {option.city}, {option.state}
              </Typography>
            </Box>
          </Box>
        )}
        sx={{
          "& .MuiAutocomplete-inputRoot": {
            borderRadius: "12px",
          },
        }}
      />
    </Box>
  );
};

// Validation schemas
const validationRules = {
  name: {
    required: true,
    pattern: /^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/,
    message: "Please enter a valid name",
  },
  contact: {
    required: true,
    pattern: /^[6-9]\d{9}$/,
    message: "Please enter a valid 10-digit number starting with 6-9",
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address",
  },
  location: {
    pattern: /^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/,
    message: "Please enter a valid location",
  },
};

// Main component
const AddNewLeadModal = ({ open, handleClose }) => {
  const { changePage } = useFinalDataContext();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [scannedFields, setScannedFields] = useState(new Set());

  // Form Data State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    country: "",
    state: "",
    city: "",
    otherDetails: "",
    customFields: {},
  });

  const [errors, setErrors] = useState({});

  // Form Options State
  const [options, setOptions] = useState({
    statusOptions: [],
    propertyOptions: [],
    assignedOptions: [],
    sourceOptions: [],
    configurationOptions: [],
    newFieldOptions: [],
  });

  const [selections, setSelections] = useState({
    status: null,
    property: null,
    assigned: null,
    source: null,
    configuration: null,
    broker: null, // Add broker selection
  });

  const [optionsLoading, setOptionsLoading] = useState(true);

  // Parse user info once
  const currentUser = useMemo(() => JSON.parse(userInfo), []);
  const isAdmin = currentUser.department === "Admin";

  // Handle scan complete
  const handleScanComplete = useCallback(
    (extractedData) => {
      const newScannedFields = new Set();

      // Update form data with extracted information
      setFormData((prev) => {
        const updatedData = { ...prev };

        if (extractedData.name) {
          updatedData.name = extractedData.name;
          newScannedFields.add("name");
        }

        if (extractedData.contact) {
          updatedData.contact = extractedData.contact;
          newScannedFields.add("contact");
        }

        if (extractedData.email) {
          updatedData.email = extractedData.email;
          newScannedFields.add("email");
        }

        return updatedData;
      });

      // Auto-assign based on user role or extracted data
      if (extractedData.assignedTo) {
        setSelections((prev) => ({
          ...prev,
          assigned: extractedData.assignedTo,
        }));
        newScannedFields.add("assigned");
      } else if (!isAdmin) {
        // Auto-assign to current user for non-admin
        const currentAssignedTo = options.assignedOptions?.find(
          (item) => parseInt(item.id) === parseInt(currentUser.emp_id)
        );
        if (currentAssignedTo) {
          setSelections((prev) => ({
            ...prev,
            assigned: currentAssignedTo,
          }));
        }
      }

      setScannedFields(newScannedFields);

      // Clear any existing errors for scanned fields
      setErrors((prev) => {
        const newErrors = { ...prev };
        newScannedFields.forEach((field) => {
          delete newErrors[field];
        });
        return newErrors;
      });

      // Show success message with details
      const extractedCount = newScannedFields.size;
      toast.success(
        `🎉 Extracted ${extractedCount} field${
          extractedCount > 1 ? "s" : ""
        } from business card!`
      );
    },
    [options.assignedOptions, currentUser.emp_id, isAdmin]
  );

  // Form management functions
  const updateField = useCallback(
    (e, fieldType = "basic") => {
      const { id, name, value } = e.target;
      const fieldName = name || id;

      setFormData((prev) => {
        if (fieldType === "customFields") {
          return {
            ...prev,
            customFields: {
              ...prev.customFields,
              [fieldName]: value,
            },
          };
        }
        return {
          ...prev,
          [fieldName]: value,
        };
      });

      // Clear error when user starts typing
      if (errors[fieldName]) {
        setErrors((prev) => ({
          ...prev,
          [fieldName]: null,
        }));
      }

      // Remove scanned indicator if user modifies the field
      if (scannedFields.has(fieldName)) {
        setScannedFields((prev) => {
          const newSet = new Set(prev);
          newSet.delete(fieldName);
          return newSet;
        });
      }
    },
    [errors, scannedFields]
  );

  const updateSelection = useCallback(
    (field, value) => {
      setSelections((prev) => ({
        ...prev,
        [field]: value,
      }));

      // Clear broker selection if source changes from Broker
      if (field === "source" && value?.name !== "Broker") {
        setSelections((prev) => ({
          ...prev,
          broker: null,
        }));
      }

      // Remove scanned indicator if user modifies the selection
      if (scannedFields.has(field)) {
        setScannedFields((prev) => {
          const newSet = new Set(prev);
          newSet.delete(field);
          return newSet;
        });
      }
    },
    [scannedFields]
  );

  const validateForm = useCallback(
    (validationRules) => {
      const newErrors = {};
      let isValid = true;

      // Validate required fields
      Object.entries(validationRules).forEach(([field, rules]) => {
        const value = formData[field];

        if (rules.required && !value?.trim()) {
          newErrors[field] = `${
            field.charAt(0).toUpperCase() + field.slice(1)
          } is required`;
          isValid = false;
        } else if (value && rules.pattern && !rules.pattern.test(value)) {
          newErrors[field] = rules.message;
          isValid = false;
        }
      });

      // Check required selections
      if (!selections.assigned) {
        toast.error("Please assign this lead to someone");
        isValid = false;
      }

      // Check broker selection if source is Broker
      if (selections.source?.name === "Broker" && !selections.broker) {
        toast.error("Please select broker details");
        isValid = false;
      }

      setErrors(newErrors);
      return isValid;
    },
    [formData, selections.assigned, selections.source, selections.broker]
  );

  const resetForm = useCallback(() => {
    setFormData({
      name: "",
      email: "",
      contact: "",
      country: "",
      state: "",
      city: "",
      otherDetails: "",
      customFields: {},
    });
    setSelections({
      status: null,
      property: null,
      assigned: null,
      source: null,
      configuration: null,
      broker: null,
    });
    setErrors({});
    setScannedFields(new Set());
  }, []);

  // API Functions
  const validateMobileNumber = (contact) => {
    const mobileRegex = /^[6-9]\d{9}$/;
    return mobileRegex.test(contact);
  };

  const prepareFormData = ({ formData, selections, currentUser }) => {
    const payload = {};

    // Required field validation with user-friendly messages
    if (!formData.name?.trim()) {
      throw new Error("Name is required");
    }
    payload.name = formData.name.trim();

    if (!formData.contact?.trim()) {
      throw new Error("Contact number is required");
    }
    if (!validateMobileNumber(formData.contact)) {
      throw new Error(
        "Please enter a valid 10-digit mobile number starting with 6-9"
      );
    }
    payload.contact = formData.contact;

    if (!selections.assigned) {
      throw new Error("Please assign this lead to someone");
    }
    payload.assigned_to_id = selections.assigned.id;

    // Optional fields
    if (formData.email?.trim()) {
      payload.email = formData.email.trim();
    }

    if (formData.country?.trim()) {
      payload.country = formData.country.trim();
    }

    if (formData.state?.trim()) {
      payload.state = formData.state.trim();
    }

    if (formData.city?.trim()) {
      payload.city = formData.city.trim();
    }

    if (selections.status) {
      payload.status = selections.status.name;
    } else {
      payload.status = "New Lead";
    }

    if (selections.property) {
      payload.property = selections.property.name;
    }

    if (selections.source) {
      payload.source = selections.source.name;
    }

    if (selections.configuration) {
      payload.configuration = selections.configuration.name;
    }

    if (formData.otherDetails?.trim()) {
      payload.otherDetails = formData.otherDetails.trim();
    }

    // Add broker details if source is Broker
    if (selections.source?.name === "Broker" && selections.broker) {
      payload.brokerDetails = {
        id: selections.broker.id,
        name: selections.broker.name,
        firmName: selections.broker.firmName,
        contact: selections.broker.contact,
      };
    }

    // Add custom fields
    if (
      formData.customFields &&
      Object.keys(formData.customFields).length > 0
    ) {
      Object.assign(payload, formData.customFields);
    }

    return payload;
  };

  const submitLeadForm = async ({ formData, selections, currentUser }) => {
    try {
      const payload = prepareFormData({ formData, selections, currentUser });

      console.log("Submitting lead data:", payload);

      const response = await fetch(API.addLead, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("API Response:", result);

      if (result.status === false) {
        const errorMessage =
          result.data?.errors?.[0] || "Failed to add lead. Please try again.";
        throw new Error(errorMessage);
      }

      return true;
    } catch (error) {
      console.error("Error submitting lead form:", error);
      throw error;
    }
  };

  // Handle form submission
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (!validateForm(validationRules)) {
        return;
      }

      setLoading(true);

      try {
        const success = await submitLeadForm({
          formData,
          selections,
          currentUser,
        });

        if (success) {
          setIsSubmitted(true);
          toast.success("Lead added successfully!");

          setTimeout(() => {
            handleClose();
            resetForm();
            setIsSubmitted(false);
          }, 3000);

          changePage(1);
        }
      } catch (error) {
        toast.error(error.message || "An error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [
      formData,
      selections,
      currentUser,
      validateForm,
      handleClose,
      resetForm,
      changePage,
    ]
  );

  // Close handler with cleanup
  const handleModalClose = useCallback(() => {
    if (!loading) {
      handleClose();
      resetForm();
      setIsSubmitted(false);
    }
  }, [loading, handleClose, resetForm]);

  // Fetch form options
  useEffect(() => {
    const fetchFormOptions = async () => {
      try {
        setOptionsLoading(true);
        const response = await fetch(API.getLeadFormFeilds, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        const data = result.data;

        setOptions({
          assignedOptions: data.assignedOptions || [],
          propertyOptions: data.propertyOptions || [],
          statusOptions: data.statusOptions || [],
          configurationOptions: data.configurationOptions || [],
          sourceOptions: data.sourceOptions || [],
          newFieldOptions: data.newFields || [],
        });

        // Auto-assign for non-admin users
        if (currentUser.department !== "Admin" && data.assignedOptions) {
          const currentAssignedTo = data.assignedOptions.find(
            (item) => parseInt(item.id) === parseInt(currentUser.emp_id)
          );
          if (currentAssignedTo) {
            setSelections((prev) => ({
              ...prev,
              assigned: currentAssignedTo,
            }));
          }
        }
      } catch (error) {
        console.error("Error fetching form options:", error);
        toast.error("Failed to load form options");
      } finally {
        setOptionsLoading(false);
      }
    };

    if (open) {
      fetchFormOptions();
    }
  }, [open, currentUser.department, currentUser.emp_id]);

  // Dialog paper props
  const dialogProps = useMemo(
    () => ({
      sx: {
        border: "1px solid rgba(110, 118, 229, 0.3)",
        borderTop: "10px solid #6E76E5",
        borderRadius: "16px",
        fontFamily: "Montserrat",
        width: isSubmitted ? "670px" : "85vw",
        maxWidth: "1200px",
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        boxShadow:
          "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(110, 118, 229, 0.1)",
      },
    }),
    [isSubmitted]
  );

  // Backdrop props for additional blur effect
  const backdropProps = useMemo(
    () => ({
      sx: {
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(0, 0, 0, 0.4)",
      },
    }),
    []
  );

  if (optionsLoading) {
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
            Add New Lead
          </Typography>
          <IconButton onClick={handleModalClose}>
            <CloseIcon />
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
                📊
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
              Loading Form Options
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#6B7280",
                maxWidth: "300px",
                lineHeight: 1.5,
              }}
            >
              Fetching properties, status options, and team members...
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
        PaperProps={dialogProps}
        BackdropProps={backdropProps}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={titleStyles}>
          <Typography variant="h5" fontWeight={600}>
            Add New Lead
          </Typography>
          <IconButton onClick={handleModalClose} disabled={loading}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        {isSubmitted ? (
          <LeadAddedSuccessPage />
        ) : (
          <>
            <DialogContent sx={{ p: 3, position: "relative" }}>
              {/* Floating Action Button for Scan */}
              {/* <Fade in={!scannedFields.size}>
                <Fab
                  sx={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    zIndex: 10,
                    boxShadow: "0 8px 25px rgba(102, 126, 234, 0.4)",
                    "&:hover": {
                      transform: "scale(1.05)",
                      boxShadow: "0 12px 30px rgba(102, 126, 234, 0.6)",
                    },
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  onClick={() => setShowScanModal(true)}
                >
                  <ScanIcon />
                </Fab>
              </Fade> */}

              {/* Scan Success Banner */}
              {scannedFields.size > 0 && (
                <Fade in={scannedFields.size > 0}>
                  <Box
                    sx={{
                      mb: 3,
                      p: 2.5,
                      background:
                        "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
                      borderRadius: "12px",
                      border: "1px solid rgba(102, 126, 234, 0.2)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "3px",
                        background: "linear-gradient(90deg, #667eea, #764ba2)",
                      }}
                    />

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        mb: 1,
                      }}
                    >
                      <CheckCircleIcon
                        sx={{ color: "#667eea", fontSize: 22 }}
                      />
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 600, color: "#1F2937" }}
                      >
                        Business Card Processed Successfully
                      </Typography>
                    </Box>

                    <Typography
                      variant="body2"
                      sx={{ color: "#6B7280", mb: 2 }}
                    >
                      {scannedFields.size} field
                      {scannedFields.size > 1 ? "s" : ""} extracted and
                      pre-filled. Fields with the ✨ icon contain scanned data.
                    </Typography>

                    <Button
                      size="small"
                      startIcon={<ScanIcon />}
                      onClick={() => setShowScanModal(true)}
                      sx={{
                        color: "#667eea",
                        textTransform: "none",
                        fontWeight: 600,
                        "&:hover": { bgcolor: "rgba(102, 126, 234, 0.1)" },
                      }}
                    >
                      Scan Another Card
                    </Button>
                  </Box>
                </Fade>
              )}

              <Box sx={formContainerStyles}>
                {/* Basic Information Section */}
                <FormSection title="👤 Basic Information">
                  <FormField
                    label="Name"
                    icon={<PersonIcon />}
                    required
                    id="name"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={updateField}
                    error={errors.name}
                    validation={validationRules.name}
                    isScanned={scannedFields.has("name")}
                  />

                  <FormField
                    label="Contact Number"
                    icon={<PhoneIcon />}
                    required
                    id="contact"
                    placeholder="Enter 10-digit contact number"
                    value={formData.contact}
                    onChange={updateField}
                    error={errors.contact}
                    validation={validationRules.contact}
                    isScanned={scannedFields.has("contact")}
                  />

                  <FormField
                    label="Email"
                    icon={<EmailIcon />}
                    id="email"
                    type="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={updateField}
                    error={errors.email}
                    validation={validationRules.email}
                    isScanned={scannedFields.has("email")}
                  />
                </FormSection>

                {/* Location Section */}
                <FormSection title="📍 Location">
                  <FormField
                    label="Country"
                    icon={<PublicIcon />}
                    id="country"
                    placeholder="Enter country"
                    value={formData.country}
                    onChange={updateField}
                    validation={validationRules.location}
                  />

                  <FormField
                    label="State"
                    icon={<LocationCityIcon />}
                    id="state"
                    placeholder="Enter state"
                    value={formData.state}
                    onChange={updateField}
                    validation={validationRules.location}
                  />

                  <FormField
                    label="City"
                    icon={<LocationOnIcon />}
                    id="city"
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={updateField}
                    validation={validationRules.location}
                  />
                </FormSection>

                {/* Lead Details Section */}
                <FormSection title="🏢 Lead Details">
                  <SelectorField
                    label="Property"
                    icon={<HomeIcon />}
                    data={options.propertyOptions}
                    selected={selections.property}
                    onSelect={(value) => updateSelection("property", value)}
                    placeholder="Select property"
                  />

                  <SelectorField
                    label="Status"
                    icon={<FlagIcon />}
                    data={options.statusOptions}
                    selected={selections.status}
                    onSelect={(value) => updateSelection("status", value)}
                    placeholder="Select status"
                  />

                  <SelectorField
                    label="Assigned To"
                    icon={<AssignmentIcon />}
                    required
                    data={options.assignedOptions}
                    selected={selections.assigned}
                    onSelect={(value) => updateSelection("assigned", value)}
                    placeholder={
                      isAdmin ? "Select assigned person" : currentUser.ename
                    }
                    disabled={!isAdmin}
                    isScanned={scannedFields.has("assigned")}
                  />
                </FormSection>

                {/* Additional Details Section */}
                <FormSection title="⚙️ Additional Details">
                  <SelectorField
                    label="Configuration"
                    icon={<SettingsIcon />}
                    data={options.configurationOptions}
                    selected={selections.configuration}
                    onSelect={(value) =>
                      updateSelection("configuration", value)
                    }
                    placeholder="Select configuration"
                  />

                  <SelectorField
                    label="Source"
                    icon={<SourceIcon />}
                    data={options.sourceOptions}
                    selected={selections.source}
                    onSelect={(value) => updateSelection("source", value)}
                    placeholder="Select source"
                  />

                  {/* Conditional Broker Selector Field */}
                  {selections.source?.name === "Broker" && (
                    <BrokerSelectorField
                      label="Select Broker Details"
                      icon={<BusinessIcon />}
                      required
                      selected={selections.broker}
                      onSelect={(value) => updateSelection("broker", value)}
                    />
                  )}

                  {/* Conditional Other Source Field */}
                  {selections.source?.name === "Other" && (
                    <FormField
                      label="Other Source"
                      icon={<InfoIcon />}
                      id="otherDetails"
                      placeholder="Enter source details"
                      value={formData.otherDetails}
                      onChange={updateField}
                    />
                  )}
                </FormSection>

                {/* Dynamic Fields */}
                {options.newFieldOptions?.length > 0 && (
                  <FormSection title="📋 Additional Information">
                    {options.newFieldOptions.map((field) => (
                      <FormField
                        key={field.name}
                        label={field.name}
                        icon={<InfoIcon />}
                        required={field.required}
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        placeholder={`Enter ${field.name.toLowerCase()}`}
                        value={formData.customFields?.[field.name] || ""}
                        onChange={updateField}
                        isCustomField={true}
                      />
                    ))}
                  </FormSection>
                )}
              </Box>
            </DialogContent>

            <DialogActions sx={actionStyles}>
              {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                  <PropagateLoader color="#6E76E5" />
                </Box>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={loading}
                  sx={submitButtonStyles}
                  size="large"
                >
                  Add Lead
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Scan Card Modal */}
      <ScanCardModal
        open={showScanModal}
        handleClose={() => setShowScanModal(false)}
        onScanComplete={handleScanComplete}
      />
    </>
  );
};

// Styles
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
  mt: 2,
};

const actionStyles = {
  justifyContent: "center",
  p: 3,
  borderTop: "1px solid rgba(229, 231, 235, 0.5)",
  bgcolor: "rgba(250, 250, 250, 0.8)",
  backdropFilter: "blur(10px)",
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

    @keyframes sparkle {
      0%, 100% { opacity: 1; transform: rotate(0deg) scale(1); }
      25% { opacity: 0.7; transform: rotate(90deg) scale(1.1); }
      50% { opacity: 1; transform: rotate(180deg) scale(0.9); }
      75% { opacity: 0.8; transform: rotate(270deg) scale(1.05); }
    }

    @keyframes progressBar {
      0% { width: 0%; }
      100% { width: 100%; }
    }
  `;

  if (!document.head.querySelector("style[data-lead-modal-animations]")) {
    styleSheet.setAttribute("data-lead-modal-animations", "true");
    document.head.appendChild(styleSheet);
  }
}

export default AddNewLeadModal;
