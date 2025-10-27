import { memo, useEffect, useState, useCallback } from "react";
import {
  X,
  CheckCircle,
  AlertTriangle,
  Upload,
  Receipt,
  Shield,
  Zap,
  Monitor,
  FileEdit,
  Info,
  Sparkles,
  TrendingUp,
  User,
  Building2,
  Star,
  Clock,
  Eye,
  EyeOff,
  IndianRupee,
  Calculator,
  Edit3,
} from "lucide-react";

export const theme = {
  colors: {
    primary: "#6E76E5",
    primaryDark: "#6E76E5",
    secondary: "#0891b2",
    accent: "#059669",
    success: "#059669",
    warning: "#d97706",
    error: "#dc2626",
    background: "#ffffff",
    surface: "#ffffff",
    surfaceGray: "#f8fafc",
    surfaceElevated: "#fdfdfe",
    text: "#111827",
    textSecondary: "#6b7280",
    textMuted: "#9ca3af",
    border: "#e5e7eb",
    borderLight: "#f3f4f6",
  },
  gradients: {
    primary: "linear-gradient(135deg, #6E76E5 0%, #6E76E5 100%)",
    secondary: "linear-gradient(135deg, #0891b2 0%, #059669 100%)",
    accent: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    surface: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
    glass:
      "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.8) 100%)",
  },
  shadows: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    glass: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
  },
  radius: {
    sm: "0.25rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    "2xl": "1rem",
  },
};

export const ModernLoader = memo(
  ({ size = 32, color = theme.colors.primary }) => (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "12px",
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderTopColor: color,
          borderWidth: "3px",
          borderStyle: "solid",
          borderTopStyle: "solid",
          borderRightColor: "transparent",
          borderBottomColor: "transparent",
          borderLeftColor: "transparent",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />
      <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
    </div>
  )
);

// Enhanced Card Component
export const Card = memo(
  ({
    children,
    className = "",
    style = {},
    onClick,
    hover = false,
    glass = false,
  }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <div
        className={className}
        style={{
          borderRadius: theme.radius.xl,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: hover && isHovered ? "translateY(-4px)" : "translateY(0)",
          cursor: onClick ? "pointer" : "default",
          ...style,
        }}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {children}
      </div>
    );
  }
);

// Enhanced Professional Button Component
export const Button = memo(
  ({
    children,
    onClick,
    variant = "primary",
    disabled = false,
    size = "md",
    loading = false,
    style = {},
    ...props
  }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);

    const baseStyle = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 600,
      borderRadius: theme.radius.xl,
      border: "1px solid transparent",
      cursor: disabled || loading ? "not-allowed" : "pointer",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      transform: isPressed
        ? "scale(0.98)"
        : isHovered && !disabled
        ? "translateY(-2px)"
        : "translateY(0)",
      opacity: disabled || loading ? 0.6 : 1,
      gap: "8px",
      fontFamily: "inherit",
      position: "relative",
      overflow: "hidden",
    };

    const sizeStyles = {
      sm: { padding: "8px 16px", fontSize: "14px", minHeight: "36px" },
      md: { padding: "12px 24px", fontSize: "15px", minHeight: "44px" },
      lg: { padding: "16px 32px", fontSize: "16px", minHeight: "52px" },
    };

    const variantStyles = {
      primary: {
        background: theme.gradients.primary,
        color: "white",
        boxShadow: isHovered && !disabled ? theme.shadows.xl : theme.shadows.lg,
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)",
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.3s ease",
        },
      },
      secondary: {
        background: theme.gradients.secondary,
        color: "white",
        boxShadow: isHovered && !disabled ? theme.shadows.xl : theme.shadows.lg,
      },
      outline: {
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(10px)",
        color: theme.colors.textSecondary,
        borderColor: theme.colors.border,
        ...(isHovered &&
          !disabled && {
            borderColor: theme.colors.primary,
            color: theme.colors.primary,
            backgroundColor: `${theme.colors.primary}05`,
            boxShadow: theme.shadows.md,
          }),
      },
      warning: {
        background: theme.gradients.accent,
        color: "white",
        boxShadow: isHovered && !disabled ? theme.shadows.xl : theme.shadows.lg,
      },
    };

    return (
      <button
        style={{
          ...baseStyle,
          ...sizeStyles[size],
          ...variantStyles[variant],
          ...style,
        }}
        onClick={disabled || loading ? undefined : onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <ModernLoader size={16} color="white" /> : children}
      </button>
    );
  }
);

// Enhanced Modal Component - More Explicit Version
export const Modal = memo(
  ({
    isOpen,
    onClose,
    children,
    maxWidth = "900px",
    closeOnOutsideClick = true,
  }) => {
    const backdropRef = useCallback((node) => {
      if (node) {
        node.dataset.backdrop = "true";
      }
    }, []);

    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "unset";
      }
      return () => {
        document.body.style.overflow = "unset";
      };
    }, [isOpen]);

    const handleClick = useCallback(
      (e) => {
        // Only close if clicking on the backdrop element itself
        if (e.target.dataset.backdrop === "true" && closeOnOutsideClick) {
          onClose();
        }
      },
      [closeOnOutsideClick, onClose]
    );

    if (!isOpen) return null;

    return (
      <>
        <div
          ref={backdropRef}
          data-backdrop="true"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "16px",
            backdropFilter: "blur(4px)",
          }}
          onClick={handleClick}
        >
          <div
            style={{
              backgroundColor: theme.colors.background,
              borderRadius: theme.radius["2xl"],
              maxWidth: maxWidth,
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto",
              position: "relative",
              boxShadow: theme.shadows.xl,
            }}
          >
            {children}
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            div[style*="maxWidth"] {
              margin: 8px;
              max-height: 95vh;
            }
          }
        `}</style>
      </>
    );
  }
);

// Enhanced Input Component with Fixed Token Amount Handling
export const Input = memo(
  ({
    label,
    icon: Icon,
    value,
    onChange,
    type = "text",
    placeholder,
    required = false,
    error,
    disabled = false,
    options = [],
    multiline = false,
    rows = 3,
    autoFormat = false,
    loading = false,
    ...props
  }) => {
    const [focused, setFocused] = useState(false);

    // FIXED: Token amount input handling
    const handleChange = (e) => {
      let newValue = e.target.value;

      if (autoFormat && type === "number") {
        // Only format if there's a value and it's not just being cleared
        if (newValue && newValue.trim() !== "") {
          // Remove existing commas first
          const cleanValue = newValue.replace(/,/g, "");
          const numValue = parseFloat(cleanValue);
          if (!isNaN(numValue) && numValue >= 0) {
            newValue = numValue.toLocaleString("en-IN");
          }
        }
        // If empty or invalid, keep the original value (including empty string)
      }

      const syntheticEvent = {
        ...e,
        target: {
          ...e.target,
          value: newValue,
          name: e.target.name,
        },
      };

      onChange(syntheticEvent);
    };

    const TagName =
      options.length > 0 ? "select" : multiline ? "textarea" : "input";

    return (
      <div
        style={{ minWidth: "280px", flex: "1 1 320px", marginBottom: "20px" }}
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "8px",
            fontSize: "15px",
            fontWeight: 600,
            color: theme.colors.text,
            letterSpacing: "0.025em",
          }}
        >
          {Icon && (
            <div
              style={{
                width: "24px",
                height: "24px",
                borderRadius: theme.radius.lg,
                background: focused
                  ? theme.gradients.primary
                  : `linear-gradient(135deg, ${theme.colors.primary}20 0%, ${theme.colors.secondary}20 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: focused ? "white" : theme.colors.primary,
                transition: "all 0.3s ease",
                boxShadow: focused ? theme.shadows.md : theme.shadows.sm,
              }}
            >
              <Icon size={14} />
            </div>
          )}
          {label}
          {required && <span style={{ color: theme.colors.error }}>*</span>}
        </label>
        <div style={{ position: "relative" }}>
          {TagName === "select" ? (
            <TagName
              style={{
                width: "100%",
                padding: "14px 16px",
                paddingRight: loading ? "48px" : "16px",
                border: `2px solid ${
                  error
                    ? theme.colors.error
                    : focused
                    ? theme.colors.primary
                    : theme.colors.border
                }`,
                borderRadius: theme.radius.xl,
                backgroundColor: theme.colors.surface,
                fontSize: "15px",
                fontFamily: "inherit",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                outline: "none",
                boxShadow: focused
                  ? `0 0 0 4px ${theme.colors.primary}15, ${theme.shadows.md}`
                  : theme.shadows.sm,
                backdropFilter: "blur(10px)",
              }}
              value={value || ""}
              onChange={handleChange}
              disabled={disabled || loading}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              {...props}
            >
              <option value="" disabled>
                {loading ? "Loading..." : `Select ${label}`}
              </option>
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </TagName>
          ) : (
            <TagName
              style={{
                width: "100%",
                padding: "14px 16px",
                paddingRight: loading ? "48px" : "16px",
                border: `2px solid ${
                  error
                    ? theme.colors.error
                    : focused
                    ? theme.colors.primary
                    : theme.colors.border
                }`,
                borderRadius: theme.radius.xl,
                backgroundColor: theme.colors.surface,
                fontSize: "15px",
                fontFamily: "inherit",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                outline: "none",
                resize: multiline ? "vertical" : "none",
                minHeight: multiline ? `${rows * 1.5}em` : "auto",
                boxShadow: focused
                  ? `0 0 0 4px ${theme.colors.primary}15, ${theme.shadows.md}`
                  : theme.shadows.sm,
                backdropFilter: "blur(10px)",
              }}
              type={TagName === "input" ? type : undefined}
              value={value || ""}
              onChange={handleChange}
              placeholder={placeholder}
              disabled={disabled || loading}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              {...props}
            />
          )}
          {loading && (
            <div
              style={{
                position: "absolute",
                right: "16px",
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              <ModernLoader size={20} />
            </div>
          )}
        </div>
        {error && (
          <div
            style={{
              color: theme.colors.error,
              fontSize: "13px",
              marginTop: "6px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <AlertTriangle size={16} />
            {error}
          </div>
        )}
      </div>
    );
  }
);

export const Switch = memo(({ checked, onChange, label, disabled = false }) => (
  <label
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "16px",
      cursor: disabled ? "not-allowed" : "pointer",
      userSelect: "none",
      opacity: disabled ? 0.6 : 1,
      padding: "8px 0",
    }}
    onClick={disabled ? undefined : () => onChange(!checked)}
  >
    <div
      style={{
        width: "52px",
        height: "28px",
        background: checked ? theme.gradients.secondary : theme.colors.border,
        borderRadius: "14px",
        position: "relative",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        boxShadow: checked
          ? `0 0 0 4px ${theme.colors.success}20, ${theme.shadows.md}`
          : theme.shadows.sm,
        border: `1px solid ${
          checked ? theme.colors.success : theme.colors.borderLight
        }`,
      }}
    >
      <div
        style={{
          width: "24px",
          height: "24px",
          backgroundColor: "white",
          borderRadius: "50%",
          position: "absolute",
          top: "2px",
          left: checked ? "26px" : "2px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: theme.shadows.md,
          border: `1px solid ${theme.colors.borderLight}`,
        }}
      />
    </div>
    <span
      style={{
        fontSize: "15px",
        fontWeight: 500,
        color: theme.colors.text,
        letterSpacing: "0.025em",
      }}
    >
      {label}
    </span>
  </label>
));

// Enhanced Chip Component
export const Chip = memo(
  ({ children, variant = "default", color = "primary", icon: Icon }) => {
    const colors = {
      primary: theme.colors.primary,
      success: theme.colors.success,
      warning: theme.colors.warning,
      error: theme.colors.error,
      accent: theme.colors.accent,
    };

    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "6px 12px",
          borderRadius: theme.radius.xl,
          fontSize: "13px",
          fontWeight: 600,
          backgroundColor: `${colors[color]}15`,
          color: colors[color],
          border:
            variant === "outlined" ? `1px solid ${colors[color]}30` : "none",
          backdropFilter: "blur(10px)",
          letterSpacing: "0.025em",
          boxShadow: theme.shadows.sm,
        }}
      >
        {Icon && <Icon size={14} />}
        {children}
      </span>
    );
  }
);

// Enhanced Alert Component
export const Alert = memo(({ children, type = "info", title }) => {
  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertTriangle,
  };

  const colors = {
    info: theme.colors.accent,
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.error,
  };

  const Icon = icons[type];
  const color = colors[type];

  return (
    <div
      style={{
        padding: "16px 20px",
        borderRadius: theme.radius.xl,
        backgroundColor: `${color}10`,
        border: `1px solid ${color}20`,
        display: "flex",
        gap: "12px",
        marginBottom: "16px",
        backdropFilter: "blur(10px)",
        boxShadow: theme.shadows.md,
      }}
    >
      <div
        style={{
          width: "24px",
          height: "24px",
          borderRadius: theme.radius.lg,
          background: `linear-gradient(135deg, ${color} 0%, ${color}80 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          marginTop: "2px",
        }}
      >
        <Icon size={14} color="white" />
      </div>
      <div>
        {title && (
          <div
            style={{
              fontWeight: 700,
              color: color,
              marginBottom: "6px",
              fontSize: "15px",
              letterSpacing: "0.025em",
            }}
          >
            {title}
          </div>
        )}
        <div
          style={{
            color: theme.colors.text,
            fontSize: "14px",
            lineHeight: 1.6,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
});

// Enhanced File Upload Zone
export const FileUploadZone = memo(
  ({ onFileSelect, file, disabled = false }) => {
    const [dragOver, setDragOver] = useState(false);

    const handleFileChange = (event) => {
      const selectedFile = event.target.files[0];
      if (selectedFile) {
        onFileSelect(selectedFile);
      }
    };

    const handleDrop = (event) => {
      event.preventDefault();
      setDragOver(false);
      const files = event.dataTransfer.files;
      if (files[0]) {
        onFileSelect(files[0]);
      }
    };

    return (
      <div
        style={{
          border: dragOver
            ? `3px dashed ${theme.colors.primary}`
            : file
            ? `2px solid ${theme.colors.success}`
            : `2px dashed ${theme.colors.border}`,
          borderRadius: theme.radius["2xl"],
          padding: "32px",
          textAlign: "center",
          background: disabled
            ? theme.colors.borderLight
            : dragOver
            ? `linear-gradient(135deg, ${theme.colors.primary}08 0%, ${theme.colors.secondary}08 100%)`
            : file
            ? `linear-gradient(135deg, ${theme.colors.success}08 0%, ${theme.colors.accent}08 100%)`
            : theme.gradients.surface,
          cursor: disabled ? "not-allowed" : "pointer",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: dragOver ? "scale(1.02)" : "scale(1)",
          backdropFilter: "blur(10px)",
          boxShadow: dragOver ? theme.shadows.xl : theme.shadows.lg,
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() =>
          !disabled && document.getElementById("file-input").click()
        }
      >
        <input
          id="file-input"
          type="file"
          accept="image/*,.pdf"
          onChange={handleFileChange}
          style={{ display: "none" }}
          disabled={disabled}
        />
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: theme.radius["2xl"],
            background: file
              ? theme.gradients.secondary
              : theme.gradients.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
            color: "white",
            boxShadow: theme.shadows.xl,
            transform: dragOver ? "scale(1.1)" : "scale(1)",
            transition: "all 0.3s ease",
          }}
        >
          {file ? <CheckCircle size={36} /> : <Upload size={36} />}
        </div>
        <h4
          style={{
            margin: "0 0 8px 0",
            color: theme.colors.text,
            fontSize: "18px",
            fontWeight: 700,
            letterSpacing: "-0.025em",
          }}
        >
          {file ? file.name : "Upload Payment Receipt"}
        </h4>
        <p
          style={{
            margin: 0,
            color: theme.colors.textSecondary,
            fontSize: "15px",
            fontWeight: 500,
            letterSpacing: "0.025em",
          }}
        >
          {disabled
            ? "Upload disabled"
            : dragOver
            ? "Drop your file here"
            : "Drag & drop or click to browse"}
        </p>
      </div>
    );
  }
);

// Enhanced Step Progress
export const StepProgress = memo(({ steps, currentStep, completedSteps }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "24px",
      marginBottom: "24px",
      padding: "20px 24px",
    }}
  >
    {steps.map((step, index) => (
      <div
        key={index}
        style={{ display: "flex", alignItems: "center", gap: "24px" }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: completedSteps.has(index)
                ? theme.gradients.secondary
                : index === currentStep
                ? theme.gradients.primary
                : theme.colors.border,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color:
                completedSteps.has(index) || index === currentStep
                  ? "white"
                  : theme.colors.textSecondary,
              fontWeight: 700,
              fontSize: "16px",
              transition: "all 0.3s ease",
              boxShadow:
                completedSteps.has(index) || index === currentStep
                  ? theme.shadows.lg
                  : theme.shadows.sm,
              border: `2px solid ${
                completedSteps.has(index) || index === currentStep
                  ? "transparent"
                  : theme.colors.borderLight
              }`,
            }}
          >
            {completedSteps.has(index) ? <CheckCircle size={24} /> : index + 1}
          </div>
          <span
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color:
                completedSteps.has(index) || index === currentStep
                  ? theme.colors.text
                  : theme.colors.textSecondary,
              textAlign: "center",
              maxWidth: "120px",
              letterSpacing: "0.025em",
            }}
          >
            {step}
          </span>
        </div>
        {index < steps.length - 1 && (
          <div
            style={{
              width: "60px",
              height: "3px",
              background: completedSteps.has(index)
                ? theme.gradients.secondary
                : theme.colors.border,
              marginTop: "-24px",
              borderRadius: theme.radius.sm,
              transition: "all 0.3s ease",
            }}
          />
        )}
      </div>
    ))}
  </div>
));

// Enhanced Property Stats
export const PropertyStats = memo(
  ({ stats, selectedProperty, selectedWing }) => {
    if (!stats || !Array.isArray(stats)) return null;

    const getStatColor = (status) => {
      switch (status) {
        case "Available":
          return theme.colors.success;
        case "Booked":
          return theme.colors.error;
        case "Hold":
          return theme.colors.warning;
        default:
          return theme.colors.primary;
      }
    };

    return (
      <Card style={{ marginBottom: "16px" }} glass>
        <div style={{ padding: "20px" }}>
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
                borderRadius: theme.radius.xl,
                background: theme.gradients.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: theme.shadows.lg,
              }}
            >
              <TrendingUp color="white" size={20} />
            </div>
            <div>
              <h3
                style={{
                  margin: 0,
                  color: theme.colors.text,
                  fontSize: "16px",
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                }}
              >
                {selectedProperty?.title} - Wing {selectedWing?.name}
              </h3>
              <p
                style={{
                  margin: "4px 0 0 0",
                  color: theme.colors.textSecondary,
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                Real-time availability status
              </p>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "12px",
            }}
          >
            {stats.map((stat, index) => (
              <Card
                key={index}
                hover
                style={{
                  border: `2px solid ${getStatColor(stat.status)}25`,
                  background: `linear-gradient(135deg, ${getStatColor(
                    stat.status
                  )}12 0%, ${getStatColor(stat.status)}06 100%)`,
                  backdropFilter: "blur(10px)",
                }}
              >
                <div style={{ padding: "16px", textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: "28px",
                      fontWeight: 800,
                      color: getStatColor(stat.status),
                      marginBottom: "4px",
                      letterSpacing: "-0.025em",
                    }}
                  >
                    {stat.count}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      color: theme.colors.textMuted,
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    {stat.status}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Card>
    );
  }
);

// Enhanced Input Component for inline editing
export const InlineEditInput = memo(
  ({ value, onSave, onCancel, disabled = false }) => {
    const [editValue, setEditValue] = useState(value);
    const [focused, setFocused] = useState(false);

    useEffect(() => {
      setEditValue(value);
    }, [value]);

    const handleSave = () => {
      const numValue = parseFloat(editValue.toString().replace(/,/g, ""));
      if (!isNaN(numValue) && numValue >= 0) {
        onSave(numValue);
      } else {
        setEditValue(value);
        onCancel?.();
      }
    };

    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        handleSave();
      } else if (e.key === "Escape") {
        setEditValue(value);
        onCancel?.();
      }
    };

    return (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyPress}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          style={{
            padding: "8px 12px",
            border: `2px solid ${
              focused ? theme.colors.primary : theme.colors.border
            }`,
            borderRadius: theme.radius.lg,
            fontSize: "14px",
            fontWeight: 600,
            minWidth: "120px",
            backgroundColor: theme.colors.surface,
            transition: "all 0.3s ease",
            outline: "none",
            boxShadow: focused ? `0 0 0 4px ${theme.colors.primary}15` : "none",
          }}
          placeholder="Enter amount"
        />
        <Button
          size="sm"
          variant="primary"
          onClick={handleSave}
          disabled={disabled}
          style={{ minWidth: "32px", padding: "8px" }}
        >
          <CheckCircle size={16} />
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setEditValue(value);
            onCancel?.();
          }}
          disabled={disabled}
          style={{ minWidth: "32px", padding: "8px" }}
        >
          <X size={16} />
        </Button>
      </div>
    );
  }
);
