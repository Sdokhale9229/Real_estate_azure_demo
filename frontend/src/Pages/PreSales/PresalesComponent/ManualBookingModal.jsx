import React, { useState, useCallback } from "react";
import {
  X,
  FileText,
  Download,
  Upload,
  CheckCircle,
  Clock,
  Calendar,
  Sparkles,
  FileEdit,
  TrendingUp,
  DollarSign,
  FileSpreadsheet,
  Calculator,
  ArrowRight,
} from "lucide-react";

// Mock theme
const theme = {
  colors: {
    primary: "#3b82f6",
    secondary: "#8b5cf6",
    accent: "#06b6d4",
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    text: "#1f2937",
    textSecondary: "#6b7280",
    textMuted: "#9ca3af",
    background: "#ffffff",
    backgroundSecondary: "#f9fafb",
    border: "#e5e7eb",
    borderLight: "#f3f4f6",
  },
  gradients: {
    primary: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    secondary: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
    accent: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
    success: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    surface:
      "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)",
  },
  shadows: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  },
  radius: {
    sm: "0.125rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    "2xl": "1rem",
    "3xl": "1.5rem",
  },
};

// Modal component with blur effect
const Modal = ({ isOpen, onClose, maxWidth = "600px", children }) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: theme.radius["2xl"],
          maxWidth,
          width: "100%",
          maxHeight: "90vh",
          overflow: "hidden",
          boxShadow: theme.shadows.xl,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Card = ({ children, style, hover, glass, onClick }) => (
  <div
    onClick={onClick}
    style={{
      backgroundColor: glass ? "rgba(255, 255, 255, 0.9)" : "white",
      borderRadius: theme.radius.xl,
      border: `1px solid ${theme.colors.borderLight}`,
      boxShadow: theme.shadows.md,
      transition: "all 0.2s ease",
      cursor: onClick ? "pointer" : "default",
      ...style,
    }}
  >
    {children}
  </div>
);

const Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  loading,
  disabled,
  style,
}) => {
  const variants = {
    primary: {
      background: theme.gradients.primary,
      color: "white",
      border: "none",
    },
    secondary: {
      background: theme.gradients.secondary,
      color: "white",
      border: "none",
    },
    outline: {
      background: "transparent",
      color: theme.colors.primary,
      border: `2px solid ${theme.colors.primary}`,
    },
  };

  const sizes = {
    sm: { padding: "8px 16px", fontSize: "14px" },
    md: { padding: "12px 24px", fontSize: "16px" },
    lg: { padding: "16px 32px", fontSize: "18px" },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        ...variants[variant],
        ...sizes[size],
        borderRadius: theme.radius.lg,
        fontWeight: 600,
        cursor: disabled || loading ? "not-allowed" : "pointer",
        opacity: disabled || loading ? 0.6 : 1,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        justifyContent: "center",
        transition: "all 0.2s ease",
        ...style,
      }}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};

const Switch = ({ checked, onChange, label, disabled }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      disabled={disabled}
      style={{ transform: "scale(1.2)" }}
    />
    <label style={{ fontSize: "16px", fontWeight: 500 }}>{label}</label>
  </div>
);

const Alert = ({ type, title, children }) => {
  const types = {
    info: { color: theme.colors.primary, bg: `${theme.colors.primary}08` },
    warning: { color: theme.colors.warning, bg: `${theme.colors.warning}08` },
    success: { color: theme.colors.success, bg: `${theme.colors.success}08` },
    error: { color: theme.colors.error, bg: `${theme.colors.error}08` },
  };

  return (
    <div
      style={{
        padding: "16px",
        borderRadius: theme.radius.lg,
        backgroundColor: types[type].bg,
        border: `1px solid ${types[type].color}20`,
      }}
    >
      <h4
        style={{
          margin: "0 0 8px 0",
          color: types[type].color,
          fontSize: "16px",
          fontWeight: 600,
        }}
      >
        {title}
      </h4>
      <p
        style={{
          margin: 0,
          color: theme.colors.textSecondary,
          fontSize: "14px",
          lineHeight: 1.5,
        }}
      >
        {children}
      </p>
    </div>
  );
};

const Chip = ({ children, color = "primary" }) => {
  const colors = {
    primary: { bg: `${theme.colors.primary}15`, color: theme.colors.primary },
    success: { bg: `${theme.colors.success}15`, color: theme.colors.success },
    warning: { bg: `${theme.colors.warning}15`, color: theme.colors.warning },
  };

  return (
    <span
      style={{
        padding: "4px 12px",
        borderRadius: theme.radius.lg,
        fontSize: "12px",
        fontWeight: 600,
        backgroundColor: colors[color].bg,
        color: colors[color].color,
      }}
    >
      {children}
    </span>
  );
};

const FileUploadZone = ({ file, onFileSelect, accept, disabled }) => {
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && onFileSelect) {
      onFileSelect(selectedFile);
    }
  };

  return (
    <div
      style={{
        border: `2px dashed ${theme.colors.primary}`,
        borderRadius: theme.radius.xl,
        padding: "40px 20px",
        textAlign: "center",
        backgroundColor: `${theme.colors.primary}08`,
        transition: "all 0.2s ease",
      }}
    >
      <input
        type="file"
        accept={accept}
        onChange={handleFileChange}
        disabled={disabled}
        style={{ display: "none" }}
        id="file-upload"
      />
      <label
        htmlFor="file-upload"
        style={{
          cursor: disabled ? "not-allowed" : "pointer",
          display: "block",
        }}
      >
        <Upload
          size={48}
          color={theme.colors.primary}
          style={{ margin: "0 auto 16px" }}
        />
        <p
          style={{
            margin: "0 0 8px 0",
            fontSize: "18px",
            fontWeight: 600,
            color: theme.colors.text,
          }}
        >
          {file ? file.name : "Click to upload file"}
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "14px",
            color: theme.colors.textSecondary,
          }}
        >
          {accept ? `Supported formats: ${accept}` : "Upload your file"}
        </p>
      </label>
    </div>
  );
};

// Payment Plan Options Modal Component
const PaymentPlanOptionsModal = ({
  isOpen,
  onClose,
  bookingData,
  onComplete,
}) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleOptionSelect = useCallback((option) => {
    setSelectedOption(option);
  }, []);

  const handleBackToOptions = useCallback(() => {
    setSelectedOption(null);
  }, []);

  const handlePlanComplete = useCallback(
    (planData) => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        onComplete(planData);
        onClose();
      }, 2000);
    },
    [onComplete, onClose]
  );

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="900px">
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(135deg, ${theme.colors.secondary}08 0%, ${theme.colors.accent}08 100%)`,
          padding: "20px 24px",
          borderBottom: `1px solid ${theme.colors.borderLight}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backdropFilter: "blur(20px)",
          borderTop: "10px solid " + theme.colors.secondary,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: theme.radius["2xl"],
              background: theme.gradients.secondary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: theme.shadows.lg,
            }}
          >
            <DollarSign color="white" size={24} />
          </div>
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "22px",
                fontWeight: 800,
                background: theme.gradients.secondary,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.025em",
              }}
            >
              {selectedOption
                ? selectedOption === "excel"
                  ? "Excel Upload Method"
                  : "Manual Setup Method"
                : "Create Payment Plan"}
            </h1>
            <p
              style={{
                margin: 0,
                color: theme.colors.textSecondary,
                fontSize: "14px",
                fontWeight: 500,
                letterSpacing: "0.025em",
              }}
            >
              {selectedOption
                ? "Configure your payment plan structure"
                : "Choose your preferred method to create payment plan"}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {selectedOption && (
            <Button
              variant="outline"
              onClick={handleBackToOptions}
              style={{
                width: "44px",
                height: "44px",
                padding: 0,
                backgroundColor: `${theme.colors.primary}08`,
                color: theme.colors.primary,
                border: `2px solid ${theme.colors.primary}20`,
              }}
            >
              <ArrowRight size={20} style={{ transform: "rotate(180deg)" }} />
            </Button>
          )}
          <Button
            variant="outline"
            onClick={onClose}
            style={{
              width: "44px",
              height: "44px",
              padding: 0,
              backgroundColor: `${theme.colors.error}08`,
              color: theme.colors.error,
              border: `2px solid ${theme.colors.error}20`,
            }}
          >
            <X size={20} />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          padding: "20px",
          maxHeight: "70vh",
          overflow: "auto",
          background: theme.colors.background,
        }}
      >
        {!selectedOption ? (
          // Option Selection Screen
          <div>
            <div
              style={{
                textAlign: "center",
                marginBottom: "32px",
              }}
            >
              <h3
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "24px",
                  fontWeight: 800,
                  color: theme.colors.text,
                  letterSpacing: "-0.025em",
                }}
              >
                Choose Payment Plan Method
              </h3>
              <p
                style={{
                  margin: 0,
                  color: theme.colors.textSecondary,
                  fontSize: "16px",
                  lineHeight: 1.6,
                }}
              >
                Select how you'd like to create your payment plan structure
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "24px",
                marginBottom: "24px",
              }}
            >
              {/* Excel Upload Option */}
              <Card
                onClick={() => handleOptionSelect("excel")}
                hover
                style={{
                  padding: "32px 24px",
                  textAlign: "center",
                  border: `2px solid ${theme.colors.borderLight}`,
                  background: "rgba(255, 255, 255, 0.8)",
                  backdropFilter: "blur(20px)",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    background: theme.gradients.success,
                    color: "white",
                    padding: "4px 8px",
                    borderRadius: theme.radius.md,
                    fontSize: "10px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  Fast
                </div>
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: theme.radius["3xl"],
                    background: theme.gradients.success,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    boxShadow: theme.shadows.xl,
                  }}
                >
                  <FileSpreadsheet color="white" size={40} />
                </div>
                <h4
                  style={{
                    margin: "0 0 12px 0",
                    fontSize: "20px",
                    fontWeight: 800,
                    color: theme.colors.text,
                    letterSpacing: "-0.025em",
                  }}
                >
                  Excel Upload
                </h4>
                <p
                  style={{
                    margin: "0 0 20px 0",
                    color: theme.colors.textSecondary,
                    fontSize: "15px",
                    lineHeight: 1.6,
                  }}
                >
                  Upload a pre-filled Excel file with your payment plan
                  structure, amounts, and due dates
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    justifyContent: "center",
                  }}
                >
                  <Chip color="success">Quick Setup</Chip>
                  <Chip color="primary">Bulk Import</Chip>
                  <Chip color="primary">Pre-calculated</Chip>
                </div>
              </Card>

              {/* Manual Setup Option */}
              <Card
                onClick={() => handleOptionSelect("manual")}
                hover
                style={{
                  padding: "32px 24px",
                  textAlign: "center",
                  border: `2px solid ${theme.colors.borderLight}`,
                  background: "rgba(255, 255, 255, 0.8)",
                  backdropFilter: "blur(20px)",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    background: theme.gradients.primary,
                    color: "white",
                    padding: "4px 8px",
                    borderRadius: theme.radius.md,
                    fontSize: "10px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  Flexible
                </div>
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: theme.radius["3xl"],
                    background: theme.gradients.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    boxShadow: theme.shadows.xl,
                  }}
                >
                  <Calculator color="white" size={40} />
                </div>
                <h4
                  style={{
                    margin: "0 0 12px 0",
                    fontSize: "20px",
                    fontWeight: 800,
                    color: theme.colors.text,
                    letterSpacing: "-0.025em",
                  }}
                >
                  Manual Setup
                </h4>
                <p
                  style={{
                    margin: "0 0 20px 0",
                    color: theme.colors.textSecondary,
                    fontSize: "15px",
                    lineHeight: 1.6,
                  }}
                >
                  Create payment slabs manually with a user-friendly interface
                  and real-time calculations
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    justifyContent: "center",
                  }}
                >
                  <Chip color="primary">Custom Slabs</Chip>
                  <Chip color="success">Live Preview</Chip>
                  <Chip color="primary">Interactive</Chip>
                </div>
              </Card>
            </div>

            <Alert type="info" title="Need Help Choosing?">
              Excel Upload is perfect if you already have your payment plan in a
              spreadsheet. Manual Setup gives you more control and guidance
              through the process.
            </Alert>
          </div>
        ) : selectedOption === "excel" ? (
          // Excel Upload Screen
          <div>
            <Alert type="info" title="Excel Upload Feature">
              Upload your Excel file with payment plan details. The system will
              automatically parse and validate your payment structure.
            </Alert>
            <div
              style={{
                marginTop: "24px",
                padding: "40px",
                textAlign: "center",
                backgroundColor: theme.colors.backgroundSecondary,
                borderRadius: theme.radius.xl,
              }}
            >
              <FileSpreadsheet
                size={64}
                color={theme.colors.success}
                style={{ marginBottom: "16px" }}
              />
              <h4
                style={{
                  margin: "0 0 8px 0",
                  fontSize: "18px",
                  fontWeight: 600,
                }}
              >
                Excel Upload Interface
              </h4>
              <p
                style={{
                  margin: "0 0 20px 0",
                  color: theme.colors.textSecondary,
                }}
              >
                Integration with Excel processing system
              </p>
              <Button
                variant="primary"
                onClick={() =>
                  handlePlanComplete({ method: "excel", status: "created" })
                }
                loading={loading}
              >
                Process Excel File
              </Button>
            </div>
          </div>
        ) : (
          // Manual Setup Screen
          <div>
            <Alert type="success" title="Manual Payment Plan Setup">
              Create your payment plan step by step with our guided interface.
              You can add multiple slabs and set custom amounts and due dates.
            </Alert>
            <div
              style={{
                marginTop: "24px",
                padding: "40px",
                textAlign: "center",
                backgroundColor: theme.colors.backgroundSecondary,
                borderRadius: theme.radius.xl,
              }}
            >
              <Calculator
                size={64}
                color={theme.colors.primary}
                style={{ marginBottom: "16px" }}
              />
              <h4
                style={{
                  margin: "0 0 8px 0",
                  fontSize: "18px",
                  fontWeight: 600,
                }}
              >
                Manual Setup Interface
              </h4>
              <p
                style={{
                  margin: "0 0 20px 0",
                  color: theme.colors.textSecondary,
                }}
              >
                Interactive payment plan creation with real-time validation
              </p>
              <Button
                variant="primary"
                onClick={() =>
                  handlePlanComplete({ method: "manual", status: "created" })
                }
                loading={loading}
              >
                Start Manual Setup
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

// Toast function
const toast = {
  success: (msg) => console.log("✅", msg),
  error: (msg) => console.log("❌", msg),
  info: (msg) => console.log("ℹ️", msg),
};

const ManualBookingModal = ({ isOpen, onClose, bookingData, onComplete }) => {
  // State management
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formFilled, setFormFilled] = useState(false);
  const [bookingForm, setBookingForm] = useState(null);
  const [wantPaymentPlan, setWantPaymentPlan] = useState("");
  const [showPaymentPlanOptions, setShowPaymentPlanOptions] = useState(false);
  const [paymentPlanCreated, setPaymentPlanCreated] = useState(false);

  // Steps for manual booking process
  const steps = [
    "Download Booking Form",
    "Upload Filled Form",
    "Payment Plan Setup",
  ];

  // Handle form download
  const handleDownloadForm = useCallback(() => {
    // Create a sample PDF download link
    const link = document.createElement("a");
    link.href = "#"; // Replace with actual form URL
    link.download = "booking-form.pdf";
    link.click();

    toast.success("Booking form downloaded successfully!");
    setCurrentStep(1);
  }, []);

  // Handle form filled confirmation
  const handleFormFilledChange = useCallback(
    (filled) => {
      setFormFilled(filled);
      if (!filled) {
        // If form is not filled, show message to fill later
        setTimeout(() => {
          toast.info("Please fill the form and return when ready");
          onClose();
        }, 1000);
      }
    },
    [onClose]
  );

  // Handle form upload
  const handleFormUpload = useCallback((file) => {
    setBookingForm(file);
    if (file) {
      toast.success("Booking form uploaded successfully!");
      setCurrentStep(2);
    }
  }, []);

  // Handle payment plan decision
  const handlePaymentPlanDecision = useCallback((decision) => {
    setWantPaymentPlan(decision);

    if (decision === "later") {
      handleFinalSubmit();
    }
  }, []);

  // Handle payment plan creation
  const handleCreatePaymentPlan = useCallback(() => {
    setShowPaymentPlanOptions(true);
  }, []);

  // Handle payment plan completion
  const handlePaymentPlanComplete = useCallback((planData) => {
    setPaymentPlanCreated(true);
    setShowPaymentPlanOptions(false);
    toast.success("Payment plan created successfully!");

    // Automatically proceed to final submission after payment plan is created
    setTimeout(() => {
      handleFinalSubmit();
    }, 1500);
  }, []);

  // Handle final submission
  const handleFinalSubmit = useCallback(() => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success("Manual booking process completed successfully!");

      // Call the completion callback
      if (onComplete) {
        onComplete({
          ...bookingData,
          manualBookingCompleted: true,
          bookingForm: bookingForm,
          paymentPlanScheduled: wantPaymentPlan === "now",
          paymentPlanCreated: paymentPlanCreated,
        });
      }

      onClose();
    }, 2000);
  }, [
    bookingData,
    bookingForm,
    wantPaymentPlan,
    paymentPlanCreated,
    onComplete,
    onClose,
  ]);

  if (!isOpen) return null;

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} maxWidth="700px">
        {/* Header */}
        <div
          style={{
            background: `linear-gradient(135deg, ${theme.colors.secondary}08 0%, ${theme.colors.accent}08 100%)`,
            padding: "20px 24px",
            borderBottom: `1px solid ${theme.colors.borderLight}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backdropFilter: "blur(20px)",
            borderTop: "10px solid " + theme.colors.secondary,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: theme.radius["2xl"],
                background: theme.gradients.secondary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: theme.shadows.lg,
              }}
            >
              <FileEdit color="white" size={24} />
            </div>
            <div>
              <h1
                style={{
                  margin: 0,
                  fontSize: "22px",
                  fontWeight: 800,
                  background: theme.gradients.secondary,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "-0.025em",
                }}
              >
                Manual Booking Process
              </h1>
              <p
                style={{
                  margin: 0,
                  color: theme.colors.textSecondary,
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "0.025em",
                }}
              >
                Traditional approach with physical documentation
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={onClose}
            style={{
              width: "44px",
              height: "44px",
              padding: 0,
              minHeight: "44px",
              backgroundColor: `${theme.colors.error}08`,
              color: theme.colors.error,
              border: `2px solid ${theme.colors.error}20`,
              backdropFilter: "blur(10px)",
            }}
          >
            <X size={20} />
          </Button>
        </div>

        {/* Content */}
        <div
          style={{
            padding: "20px",
            maxHeight: "60vh",
            overflow: "auto",
            background: theme.colors.background,
          }}
        >
          {/* Booking Summary */}
          <Card style={{ marginBottom: "20px", padding: "20px" }} glass>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: theme.radius["2xl"],
                  background: theme.gradients.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: theme.shadows.lg,
                }}
              >
                <Sparkles color="white" size={20} />
              </div>
              <div>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 800,
                    color: theme.colors.text,
                    letterSpacing: "-0.025em",
                  }}
                >
                  Booking Details Summary
                </h3>
                <p
                  style={{
                    margin: "4px 0 0 0",
                    color: theme.colors.textSecondary,
                    fontSize: "13px",
                    fontWeight: 500,
                  }}
                >
                  Review your selected configuration
                </p>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "12px",
                fontSize: "14px",
              }}
            >
              <div>
                <span
                  style={{ color: theme.colors.textMuted, fontWeight: 600 }}
                >
                  Property:
                </span>{" "}
                <span style={{ fontWeight: 700 }}>
                  {bookingData?.property?.title || "Sample Property"}
                </span>
              </div>
              <div>
                <span
                  style={{ color: theme.colors.textMuted, fontWeight: 600 }}
                >
                  Wing & Flat:
                </span>{" "}
                <span style={{ fontWeight: 700 }}>
                  Wing {bookingData?.wing?.name || "A"} - Flat{" "}
                  {bookingData?.flat?.name || "101"}
                </span>
              </div>
              <div>
                <span
                  style={{ color: theme.colors.textMuted, fontWeight: 600 }}
                >
                  Token Amount:
                </span>{" "}
                <span style={{ fontWeight: 700, color: theme.colors.success }}>
                  ₹
                  {parseInt(
                    bookingData?.tokenAmount?.replace(/,/g, "") || "500000"
                  ).toLocaleString()}
                </span>
              </div>
              <div>
                <span
                  style={{ color: theme.colors.textMuted, fontWeight: 600 }}
                >
                  Payment Status:
                </span>{" "}
                <Chip color={bookingData?.paymentPaid ? "success" : "warning"}>
                  {bookingData?.paymentPaid ? "Paid" : "Pending"}
                </Chip>
              </div>
            </div>
          </Card>

          {/* Step 1: Download Booking Form */}
          {currentStep === 0 && (
            <Card style={{ padding: "20px" }} glass>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: theme.radius["2xl"],
                    background: theme.gradients.secondary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: theme.shadows.lg,
                  }}
                >
                  <Download color="white" size={20} />
                </div>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 800,
                    color: theme.colors.text,
                    letterSpacing: "-0.025em",
                  }}
                >
                  Download Booking Form
                </h3>
              </div>

              <Alert type="info" title="Manual Process Started">
                Please download the booking form, fill it with accurate details,
                and return to upload the completed form.
              </Alert>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "20px",
                  marginTop: "20px",
                  padding: "30px",
                  background: `linear-gradient(135deg, ${theme.colors.primary}08 0%, ${theme.colors.secondary}05 100%)`,
                  borderRadius: theme.radius.xl,
                  border: `2px dashed ${theme.colors.primary}30`,
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: theme.radius["3xl"],
                    background: theme.gradients.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: theme.shadows.xl,
                  }}
                >
                  <FileText color="white" size={40} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <h4
                    style={{
                      margin: "0 0 8px 0",
                      fontSize: "20px",
                      fontWeight: 800,
                      color: theme.colors.text,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Property Booking Form
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      color: theme.colors.textSecondary,
                      fontSize: "15px",
                      fontWeight: 500,
                      lineHeight: 1.6,
                    }}
                  >
                    Official booking form with all necessary fields and legal
                    clauses
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleDownloadForm}
                  style={{ minWidth: "200px" }}
                >
                  <Download size={20} />
                  Download Form
                </Button>
              </div>
            </Card>
          )}

          {/* Step 2: Form Filled Confirmation and Upload */}
          {currentStep === 1 && (
            <Card style={{ padding: "20px" }} glass>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: theme.radius["2xl"],
                    background: theme.gradients.accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: theme.shadows.lg,
                  }}
                >
                  <Upload color="white" size={20} />
                </div>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 800,
                    color: theme.colors.text,
                    letterSpacing: "-0.025em",
                  }}
                >
                  Upload Filled Form
                </h3>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <CheckCircle size={20} color={theme.colors.success} />
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 600,
                      color: theme.colors.success,
                    }}
                  >
                    Form downloaded successfully!
                  </span>
                </div>

                <Alert type="warning" title="Important">
                  Please ensure all fields are filled accurately and the form is
                  signed before uploading.
                </Alert>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <Switch
                  checked={formFilled}
                  onChange={handleFormFilledChange}
                  label="I have filled the booking form completely"
                  disabled={loading}
                />
              </div>

              {formFilled && (
                <div style={{ marginTop: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "12px",
                    }}
                  >
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: theme.radius.lg,
                        background: theme.gradients.primary,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: theme.shadows.md,
                      }}
                    >
                      <Upload color="white" size={16} />
                    </div>
                    <h4
                      style={{
                        margin: 0,
                        fontSize: "16px",
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                      }}
                    >
                      Upload Completed Form
                    </h4>
                  </div>

                  <FileUploadZone
                    file={bookingForm}
                    onFileSelect={handleFormUpload}
                    disabled={loading}
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                </div>
              )}
            </Card>
          )}

          {/* Step 3: Payment Plan Setup */}
          {currentStep === 2 && (
            <Card style={{ padding: "20px" }} glass>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: theme.radius["2xl"],
                    background: theme.gradients.success,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: theme.shadows.lg,
                  }}
                >
                  <Calendar color="white" size={20} />
                </div>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 800,
                    color: theme.colors.text,
                    letterSpacing: "-0.025em",
                  }}
                >
                  Payment Plan Setup
                </h3>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <CheckCircle size={20} color={theme.colors.success} />
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 600,
                      color: theme.colors.success,
                    }}
                  >
                    Booking form uploaded successfully!
                  </span>
                </div>
                {paymentPlanCreated && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "12px",
                    }}
                  >
                    <CheckCircle size={20} color={theme.colors.success} />
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: 600,
                        color: theme.colors.success,
                      }}
                    >
                      Payment plan created successfully!
                    </span>
                  </div>
                )}
              </div>

              <Alert type="info" title="Payment Plan Options">
                You can create your payment plan now using our advanced tools,
                or set it up later from your dashboard.
              </Alert>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  marginTop: "20px",
                }}
              >
                {[
                  {
                    value: "now",
                    icon: TrendingUp,
                    title: "Create Payment Plan Now",
                    description:
                      "Set up your payment schedule immediately with Excel upload or manual setup options",
                    benefits: [
                      "Excel Upload",
                      "Manual Setup",
                      "Real-time Validation",
                    ],
                    recommended: true,
                  },
                  {
                    value: "later",
                    icon: Clock,
                    title: "Schedule Later",
                    description:
                      "Complete booking now and set up payment plan from dashboard later",
                    benefits: [
                      "Quick Completion",
                      "Dashboard Access",
                      "Flexible Timing",
                    ],
                  },
                ].map((option) => (
                  <Card
                    key={option.value}
                    onClick={() => handlePaymentPlanDecision(option.value)}
                    hover
                    style={{
                      padding: "20px",
                      border:
                        wantPaymentPlan === option.value
                          ? `3px solid ${theme.colors.primary}`
                          : `2px solid ${theme.colors.borderLight}`,
                      background:
                        wantPaymentPlan === option.value
                          ? `linear-gradient(135deg, ${theme.colors.primary}12 0%, ${theme.colors.secondary}08 100%)`
                          : "rgba(255, 255, 255, 0.8)",
                      position: "relative",
                      backdropFilter: "blur(20px)",
                    }}
                  >
                    {option.recommended && (
                      <div
                        style={{
                          position: "absolute",
                          top: "-2px",
                          right: "16px",
                          background: theme.gradients.secondary,
                          color: "white",
                          padding: "4px 12px",
                          borderRadius: theme.radius.lg,
                          fontSize: "12px",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          boxShadow: theme.shadows.md,
                        }}
                      >
                        Recommended
                      </div>
                    )}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                      }}
                    >
                      <input
                        type="radio"
                        name="paymentPlan"
                        value={option.value}
                        checked={wantPaymentPlan === option.value}
                        onChange={() => handlePaymentPlanDecision(option.value)}
                        style={{
                          accentColor: theme.colors.primary,
                          transform: "scale(1.2)",
                        }}
                      />
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: theme.radius["2xl"],
                          background: theme.gradients.primary,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                          boxShadow: theme.shadows.lg,
                        }}
                      >
                        <option.icon size={24} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4
                          style={{
                            margin: "0 0 6px 0",
                            fontSize: "18px",
                            fontWeight: 800,
                            letterSpacing: "-0.025em",
                          }}
                        >
                          {option.title}
                        </h4>
                        <p
                          style={{
                            margin: "0 0 12px 0",
                            color: theme.colors.textSecondary,
                            fontSize: "15px",
                            lineHeight: 1.6,
                          }}
                        >
                          {option.description}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            gap: "8px",
                            flexWrap: "wrap",
                          }}
                        >
                          {option.benefits.map((benefit, index) => (
                            <Chip key={index} color="primary">
                              {benefit}
                            </Chip>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {wantPaymentPlan === "now" && !paymentPlanCreated && (
                <div style={{ marginTop: "20px" }}>
                  <Alert type="success" title="Payment Plan Creation">
                    Ready to create your customized payment plan with Excel
                    upload or manual setup options.
                  </Alert>
                </div>
              )}
            </Card>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "16px 20px",
            borderTop: `1px solid ${theme.colors.borderLight}`,
            background: theme.gradients.surface,
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            backdropFilter: "blur(20px)",
          }}
        >
          {currentStep === 0 && (
            <Button variant="outline" size="lg" onClick={onClose}>
              Cancel Process
            </Button>
          )}

          {currentStep === 1 && !formFilled && (
            <Button variant="outline" size="lg" onClick={onClose}>
              I'll Fill Later
            </Button>
          )}

          {currentStep === 2 && wantPaymentPlan === "" && (
            <Button variant="outline" size="lg" onClick={onClose}>
              Cancel
            </Button>
          )}

          {currentStep === 2 && wantPaymentPlan === "later" && (
            <Button
              variant="secondary"
              size="lg"
              onClick={handleFinalSubmit}
              loading={loading}
            >
              Complete Booking
            </Button>
          )}

          {currentStep === 2 &&
            wantPaymentPlan === "now" &&
            !paymentPlanCreated && (
              <Button
                variant="primary"
                size="lg"
                onClick={handleCreatePaymentPlan}
                loading={loading}
              >
                Create Payment Plan
              </Button>
            )}

          {currentStep === 2 && paymentPlanCreated && (
            <Button
              variant="primary"
              size="lg"
              onClick={handleFinalSubmit}
              loading={loading}
            >
              Complete Booking
            </Button>
          )}
        </div>
      </Modal>

      {/* Payment Plan Options Modal */}
      <PaymentPlanOptionsModal
        isOpen={showPaymentPlanOptions}
        onClose={() => setShowPaymentPlanOptions(false)}
        bookingData={bookingData}
        onComplete={handlePaymentPlanComplete}
      />
    </>
  );
};

export default ManualBookingModal;
