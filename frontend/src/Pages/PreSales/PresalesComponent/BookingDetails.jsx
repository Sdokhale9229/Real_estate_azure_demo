import React, { useCallback, useEffect, useMemo, useState, memo } from "react";
import { useNavigate } from "react-router-dom"; // Add these imports
import {
  X,
  Home,
  Building,
  MapPin,
  DollarSign,
  FileText,
  Phone,
  Mail,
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
import {
  Alert,
  Button,
  Card,
  Chip,
  FileUploadZone,
  InlineEditInput,
  Input,
  Modal,
  ModernLoader,
  PropertyStats,
  StepProgress,
  Switch,
  theme,
} from "./BookingHelper";
import { Box } from "@mui/material";
import ManualBookingModal from "./ManualBookingModal";
import { user } from "../../../common_component/CurrentUserDetails";
import API from "../../../call_api/BaseURL";
import useLeadPagination from "./hooks/useLeadPagination";
import { useDispatch } from "react-redux";
import { propertyActions } from "../../../redux/slices/property.slice";
// Add import for propertyActions - adjust the path as needed

// Enhanced Professional Design System

// Toast function
const toast = {
  success: (msg) => console.log("✅", msg),
  error: (msg) => console.log("❌", msg),
  info: (msg) => console.log("ℹ️", msg),
};

// API Base URL
const API_BASE_URL =
  "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api";

// Enhanced Switch Component

// Flat Cost Details Component (Inline)
const FlatCostDetails = memo(
  ({
    propertyId,
    wingId,
    flatId,
    onCostChange,
    onEditAgreement,
    setFlatDetails,
    refreshKey = 0,
    style = {},
    ...props
  }) => {
    const [flatCostData, setFlatCostData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [editingItems, setEditingItems] = useState(new Set());
    const [hasChanges, setHasChanges] = useState(false);
    const [savingItems, setSavingItems] = useState(new Set());

    // Fetch flat cost details
    const fetchFlatCostDetails = async () => {
      if (!propertyId || !wingId || !flatId) {
        setError("Missing required property, wing, or flat ID");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/customer/flatBookingDetails.php`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "*/*",
            },
            body: JSON.stringify({
              property_id: propertyId,
              wing_id: wingId,
              flat_id: flatId,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log("Flat Cost Details API Response:", result);

        if (result.status === 200 && result.data) {
          setFlatCostData(result.data);
          setFlatDetails(result.data.flat_details || null); // Pass flat details to parent
          // Notify parent component about the cost data
          if (onCostChange && result.data.flat_cost_details) {
            onCostChange(result.data.flat_cost_details);
          }
        } else {
          throw new Error(
            result.message || "Failed to fetch flat cost details"
          );
        }
      } catch (err) {
        console.error("Error fetching flat cost details:", err);
        setError(err.message || "Failed to load flat cost details");
      } finally {
        setLoading(false);
      }
    };

    // Initialize data fetch
    useEffect(() => {
      fetchFlatCostDetails();
    }, [propertyId, wingId, flatId, refreshKey]); // Add refreshKey here

    // Handle editing state
    const handleEditToggle = (costId) => {
      setEditingItems((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(costId)) {
          newSet.delete(costId);
        } else {
          newSet.add(costId);
        }
        return newSet;
      });
    };

    // Handle amount save
    const handleAmountSave = async (costId, newAmount) => {
      setSavingItems((prev) => new Set([...prev, costId]));

      try {
        // Update local state immediately for better UX
        setFlatCostData((prevData) => ({
          ...prevData,
          flat_cost_details: prevData.flat_cost_details.map((item) =>
            item.flatc_id === costId
              ? { ...item, amount: newAmount.toString() }
              : item
          ),
        }));

        // Remove from editing state
        setEditingItems((prev) => {
          const newSet = new Set(prev);
          newSet.delete(costId);
          return newSet;
        });

        setHasChanges(true);

        // Notify parent component about the change
        if (onCostChange && flatCostData?.flat_cost_details) {
          const updatedCosts = flatCostData.flat_cost_details.map((item) =>
            item.flatc_id === costId
              ? { ...item, amount: newAmount.toString() }
              : item
          );
          onCostChange(updatedCosts);
        }

        // Here you would typically make an API call to save the changes
        // For now, we'll just simulate a successful save
        setTimeout(() => {
          setSavingItems((prev) => {
            const newSet = new Set(prev);
            newSet.delete(costId);
            return newSet;
          });
          console.log(`Saved cost item ${costId} with amount ${newAmount}`);
        }, 1000);
      } catch (err) {
        console.error("Error saving amount:", err);
        // Revert the change on error
        setSavingItems((prev) => {
          const newSet = new Set(prev);
          newSet.delete(costId);
          return newSet;
        });
      }
    };

    // Handle cancel edit
    const handleCancelEdit = (costId) => {
      setEditingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(costId);
        return newSet;
      });
    };

    // Calculate total amount
    const totalAmount =
      flatCostData?.flat_cost_details?.reduce(
        (sum, item) => sum + parseFloat(item.amount || 0),
        0
      ) || 0;

    // Loading state
    if (loading) {
      return (
        <Card style={style} glass>
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <ModernLoader size={48} />
            <h3
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: 700,
                color: theme.colors.text,
              }}
            >
              Loading Agreement Details
            </h3>
            <p
              style={{
                margin: 0,
                color: theme.colors.textSecondary,
                fontSize: "14px",
              }}
            >
              Fetching flat cost breakdown and agreement values...
            </p>
          </div>
        </Card>
      );
    }

    // Error state
    if (error) {
      return (
        <Card style={style} glass>
          <div style={{ padding: "20px" }}>
            <Alert type="error" title="Failed to Load Cost Details">
              {error}
            </Alert>
            <div style={{ textAlign: "center", marginTop: "16px" }}>
              <Button variant="primary" onClick={fetchFlatCostDetails}>
                Retry Loading
              </Button>
            </div>
          </div>
        </Card>
      );
    }

    // No data state
    if (
      !flatCostData?.flat_cost_details ||
      flatCostData.flat_cost_details.length === 0
    ) {
      return (
        <Card style={style} glass>
          <div style={{ padding: "20px" }}>
            <Alert type="info" title="No Cost Details Available">
              No flat cost details found for the selected property
              configuration.
            </Alert>
          </div>
        </Card>
      );
    }

    return (
      <Card style={style} glass>
        <div style={{ padding: "20px" }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "20px",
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
              <Calculator color="white" size={20} />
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
                Agreement Cost Breakdown
              </h3>
              <p
                style={{
                  margin: "4px 0 0 0",
                  color: theme.colors.textSecondary,
                  fontSize: "13px",
                  fontWeight: 500,
                }}
              >
                Editable agreement values and charges
              </p>
            </div>
          </div>

          {hasChanges && (
            <Alert type="warning" title="Unsaved Changes">
              You have made changes to the cost breakdown. Changes are
              automatically saved when you confirm each item.
            </Alert>
          )}

          {/* Property Details Summary */}
          {flatCostData.flat_details && (
            <Card style={{ marginBottom: "20px", padding: "16px" }} hover glass>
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
                  <FileText color="white" size={16} />
                </div>
                <h4
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    fontWeight: 700,
                    letterSpacing: "-0.025em",
                  }}
                >
                  Property Configuration
                </h4>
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
                    {flatCostData.flat_details.property_name}
                  </span>
                </div>
                <div>
                  <span
                    style={{ color: theme.colors.textMuted, fontWeight: 600 }}
                  >
                    Wing & Flat:
                  </span>{" "}
                  <span style={{ fontWeight: 700 }}>
                    {flatCostData.flat_details.wing_name} -{" "}
                    {flatCostData.flat_details.flat_no}
                  </span>
                </div>
                <div>
                  <span
                    style={{ color: theme.colors.textMuted, fontWeight: 600 }}
                  >
                    Configuration:
                  </span>{" "}
                  <span style={{ fontWeight: 700 }}>
                    {flatCostData.flat_details.configuration}
                  </span>
                </div>
                <div>
                  <span
                    style={{ color: theme.colors.textMuted, fontWeight: 600 }}
                  >
                    Carpet Area:
                  </span>{" "}
                  <span style={{ fontWeight: 700 }}>
                    {flatCostData.flat_details.carpet_area} sq ft
                  </span>
                </div>
              </div>
            </Card>
          )}

          {/* Cost Items */}
          {/* <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {flatCostData.flat_cost_details.map((costItem, index) => (
                <Card
                  key={costItem.flatc_id}
                  hover
                  style={{
                    padding: "16px",
                    border: editingItems.has(costItem.flatc_id)
                      ? `2px solid ${theme.colors.primary}`
                      : `1px solid ${theme.colors.borderLight}`,
                    background: editingItems.has(costItem.flatc_id)
                      ? `linear-gradient(135deg, ${theme.colors.primary}08 0%, ${theme.colors.secondary}05 100%)`
                      : "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          marginBottom: "8px",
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
                            color: "white",
                            fontSize: "14px",
                            fontWeight: 700,
                            boxShadow: theme.shadows.md,
                          }}
                        >
                          {index + 1}
                        </div>
                        <div>
                          <h4
                            style={{
                              margin: 0,
                              fontSize: "16px",
                              fontWeight: 700,
                              color: theme.colors.text,
                              letterSpacing: "-0.025em",
                            }}
                          >
                            {costItem.flat_cost_title}
                          </h4>
                          <p
                            style={{
                              margin: "2px 0 0 0",
                              fontSize: "12px",
                              color: theme.colors.textMuted,
                              fontWeight: 600,
                              textTransform: "uppercase",
                              letterSpacing: "1px",
                            }}
                          >
                            {costItem.flat_cost_type}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "8px 16px",
                          background: `linear-gradient(135deg, ${theme.colors.success}15 0%, ${theme.colors.accent}10 100%)`,
                          borderRadius: theme.radius.xl,
                          border: `1px solid ${theme.colors.success}25`,
                        }}
                      >
                        <IndianRupee size={16} color={theme.colors.success} />
                        <span
                          style={{
                            fontSize: "16px",
                            fontWeight: 800,
                            color: theme.colors.success,
                            letterSpacing: "-0.025em",
                          }}
                        >
                          {parseFloat(costItem.amount || 0).toLocaleString(
                            "en-IN"
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div> */}

          {/* Total Amount Summary */}
          <Card
            style={{
              padding: "20px",
              background: `linear-gradient(135deg, ${theme.colors.primary}12 0%, ${theme.colors.secondary}08 100%)`,
              border: `2px solid ${theme.colors.primary}25`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: theme.radius["2xl"],
                    background: theme.gradients.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: theme.shadows.lg,
                  }}
                >
                  <IndianRupee color="white" size={24} />
                </div>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "20px",
                      fontWeight: 800,
                      color: theme.colors.text,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Total Agreement Value
                  </h3>
                  <p
                    style={{
                      margin: "4px 0 0 0",
                      color: theme.colors.textSecondary,
                      fontSize: "13px",
                      fontWeight: 500,
                    }}
                  >
                    Sum of all agreement charges
                  </p>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "12px 20px",
                    background: `linear-gradient(135deg, ${theme.colors.success}20 0%, ${theme.colors.accent}15 100%)`,
                    borderRadius: theme.radius.xl,
                    border: `1px solid ${theme.colors.success}30`,
                  }}
                >
                  <IndianRupee size={20} color={theme.colors.success} />
                  <span
                    style={{
                      fontSize: "24px",
                      fontWeight: 800,
                      color: theme.colors.success,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    {user.department === "Admin"
                      ? totalAmount.toLocaleString("en-IN")
                      : "xxxxxxxxx"}
                  </span>
                </div>
                {user.department === "Admin" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      onEditAgreement && onEditAgreement(totalAmount)
                    }
                    style={{
                      minWidth: "40px",
                      padding: "8px",
                    }}
                  >
                    <Edit3 size={16} />
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Action Message */}
          {editingItems.size > 0 && (
            <Alert type="info" title="Edit Mode Active">
              You are currently editing cost items. Make sure to save your
              changes by clicking the checkmark button.
            </Alert>
          )}
        </div>
      </Card>
    );
  }
);

// Main Booking Component
const BookingDetails = ({ onClose, lead, onNavigate, leadPostData }) => {
  console.log("Lead Post Data : ", leadPostData);

  // Add Redux dispatch and navigation hooks
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Step management
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [currentLeadData, setCurrentLeadData] = useState({
    name: leadPostData?.leadData.Name || "",
    email: leadPostData?.leadData.Email || "",
    phone: leadPostData?.leadData.Mobile || "",
    kycStatus: leadPostData?.kyc.kycApplicationStatus === "Approved" || false,
    leadId: leadPostData?.leadData.LeadID || "",
    source: leadPostData?.leadData.Source || "",
  });

  // Form data
  const [formData, setFormData] = useState({
    tokenAmount: "",
    remark: "",
  });

  // Selections
  const [selections, setSelections] = useState({
    property: "",
    wing: "",
    flat: "",
  });

  console.log("Selections State: ", selections);

  // Options from API
  const [options, setOptions] = useState({
    properties: [],
    wings: [],
    flats: [],
  });

  // Additional data
  const [selectedPropertyData, setSelectedPropertyData] = useState(null);
  const [selectedWingData, setSelectedWingData] = useState(null);
  const [selectedFlatData, setSelectedFlatData] = useState(null);
  const [flatStats, setFlatStats] = useState(null);

  // NEW STATE: Flat cost details from the child component
  const [flatCostDetails, setFlatCostDetails] = useState(null);
  const [flatDetails, setFlatDetails] = useState(null);

  // Payment flow
  const [paymentPaid, setPaymentPaid] = useState(false);
  const [receiptFile, setReceiptFile] = useState(null);
  const [uploadLater, setUploadLater] = useState(false);
  const { changePage, currentPage } = useLeadPagination();

  // Booking method
  const [bookingMethod, setBookingMethod] = useState("");

  console.log("Booking Method Selected: ", bookingMethod);

  // Manual booking modal
  const [manualBookingModal, setManualBookingModal] = useState(false);

  const [editAgreementModal, setEditAgreementModal] = useState(false);
  const [tempAgreementValue, setTempAgreementValue] = useState("");
  const [savingAgreementValue, setSavingAgreementValue] = useState(false);
  // Add this state variable to track refresh of FlatCostDetails
  const [flatCostRefreshKey, setFlatCostRefreshKey] = useState(0);

  // Loading states
  const [loading, setLoading] = useState({
    submit: false,
    properties: true,
    wings: false,
    flats: false,
    addingToCrm: false,
    updatingLead: false,
  });

  // Validation errors
  const [errors, setErrors] = useState({});

  // KYC Dialog
  const [kycDialog, setKycDialog] = useState(false);

  const steps = [
    "Property Selection",
    "Payment Details",
    "Confirmation & Booking",
  ];

  // API Functions
  const fetchProperties = useCallback(async () => {
    setLoading((prev) => ({ ...prev, properties: true }));
    try {
      const response = await fetch(
        `${API_BASE_URL}/inventory/get_inventory_list.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "*/*" },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Properties API Response:", result);

      if (result.status && result.data?.propertyList) {
        setOptions((prev) => ({
          ...prev,
          properties: result.data.propertyList,
        }));
      } else {
        throw new Error(result.message || "Failed to fetch properties");
      }
    } catch (error) {
      console.error("Error fetching properties:", error);
      toast.error("Failed to load properties");
    } finally {
      setLoading((prev) => ({ ...prev, properties: false }));
    }
  }, []);

  const fetchWings = useCallback(async (propertyId) => {
    setLoading((prev) => ({ ...prev, wings: true }));
    try {
      const response = await fetch(
        `${API_BASE_URL}/inventory/flat/add_flat_dropdown.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "*/*" },
          body: JSON.stringify({ property_id: propertyId }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Wings API Response:", result);

      if (result.status && result.data?.wing) {
        const wingsData = result.data.wing.map((wing) => ({
          id: wing.wing_id,
          name: wing.wing,
        }));
        setOptions((prev) => ({ ...prev, wings: wingsData }));
        console.log("Wings data set:", wingsData);
      } else {
        throw new Error(result.message || "Failed to fetch wings");
      }
    } catch (error) {
      console.error("Error fetching wings:", error);
      toast.error("Failed to load wings");
      setOptions((prev) => ({ ...prev, wings: [] }));
    } finally {
      setLoading((prev) => ({ ...prev, wings: false }));
    }
  }, []);

  const fetchFlats = useCallback(async (propertyId, wingId) => {
    setLoading((prev) => ({ ...prev, flats: true }));
    try {
      const response = await fetch(
        `${API_BASE_URL}/inventory/flat/grid_view.php`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "*/*" },
          body: JSON.stringify({ property_id: propertyId, wing_id: wingId }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Flats API Response:", result);

      if (result.status && result.data?.gridData) {
        const availableFlats = [];
        result.data.gridData.forEach((wing) => {
          wing.floors.forEach((floor) => {
            floor.flats.forEach((flat) => {
              if (flat.status === "Available") {
                availableFlats.push({
                  id: flat.id,
                  name: flat.flatNumber,
                  floor: floor.floorNumber,
                });
              }
            });
          });
        });

        setOptions((prev) => ({ ...prev, flats: availableFlats }));
        setFlatStats(result.data.cardsData);
        console.log("Flats data set:", availableFlats);
      } else {
        throw new Error(result.message || "Failed to fetch flats");
      }
    } catch (error) {
      console.error("Error fetching flats:", error);
      toast.error("Failed to load flats");
      setOptions((prev) => ({ ...prev, flats: [] }));
      setFlatStats(null);
    } finally {
      setLoading((prev) => ({ ...prev, flats: false }));
    }
  }, []);

  // NEW CALLBACK: Handle flat cost details changes from child component
  const handleFlatCostChange = useCallback((costDetails) => {
    console.log("Flat cost details updated:", costDetails);
    setFlatCostDetails(costDetails);
  }, []);

  console.log("Form Data State: ", formData);

  // API function to add customer to CRM
  const addCustomerToCrm = useCallback(async () => {
    setLoading((prev) => ({ ...prev, addingToCrm: true }));

    try {
      // Calculate agreement amount from flat cost details
      const agreementAmount =
        flatCostDetails?.reduce(
          (sum, item) => sum + parseFloat(item.amount || 0),
          0
        ) || 0;

      // Create FormData object for multipart form submission
      const newFormData = new FormData();

      // Add all the required fields to FormData
      newFormData.append("lead_id", currentLeadData.leadId);
      newFormData.append("flat", selections.flat);
      newFormData.append("wing_id", selections.wing);
      newFormData.append("property_id", selections.property);
      newFormData.append("token_amount", parseFloat(formData.tokenAmount) || 0);
      newFormData.append("is_paid", paymentPaid);
      newFormData.append("is_receipt_upload", receiptFile ? true : false);
      newFormData.append("agreement_amount", agreementAmount);
      newFormData.append("method", bookingMethod); // Use the selected booking method
      newFormData.append("emp_id", user.emp_id);

      // Add remarks if provided
      if (formData.remark && formData.remark.trim()) {
        newFormData.append("remark", formData.remark.trim());
      }

      // Add the actual receipt file (not just filename)
      if (receiptFile) {
        newFormData.append("token_receipt", receiptFile, receiptFile.name);
      }

      // Add flat cost details as JSON string if available
      if (flatCostDetails && flatCostDetails.length > 0) {
        newFormData.append(
          "flat_cost_details",
          JSON.stringify(flatCostDetails)
        );
      }

      console.log("Adding customer to CRM with newFormData:");
      // Log newFormData contents for debugging
      for (let [key, value] of newFormData.entries()) {
        if (value instanceof File) {
          console.log(
            `${key}: File - ${value.name} (${value.size} bytes, ${value.type})`
          );
        } else {
          console.log(`${key}: ${value}`);
        }
      }

      const response = await fetch(`${API_BASE_URL}/customer/add.php`, {
        method: "POST",
        headers: {
          // Don't set Content-Type header - let browser set it with boundary for multipart/form-data
          Accept: "*/*",
        },
        body: newFormData, // Send FormData instead of JSON
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("CRM API Response:", result);

      if (result.statusCode !== 200) {
        throw new Error(result.message || "Failed to add customer to CRM");
      }

      return result;
    } catch (error) {
      console.error("Error adding customer to CRM:", error);
      throw error;
    } finally {
      setLoading((prev) => ({ ...prev, addingToCrm: false }));
    }
  }, [
    currentLeadData.leadId,
    selections,
    formData.tokenAmount,
    formData.remark,
    paymentPaid,
    receiptFile,
    flatCostDetails,
    bookingMethod, // Add bookingMethod to dependencies
  ]);

  // API function to update lead status
  const updateLeadStatus = useCallback(async () => {
    setLoading((prev) => ({ ...prev, updatingLead: true }));

    try {
      // Use the provided API.updateLead endpoint
      const leadUpdateData = {
        ...leadPostData,
        status: "Booked", // or whatever status indicates booking
      };

      console.log("Updating lead status with data:", leadUpdateData);

      const response = await fetch(API.updateLead, {
        // Replace with actual endpoint
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadUpdateData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      console.log("Lead update response:", data);
      return data;
    } catch (error) {
      console.error("Error updating lead status:", error);
      throw error;
    } finally {
      setLoading((prev) => ({ ...prev, updatingLead: false }));
      changePage(currentPage);
    }
  }, [leadPostData]);

  // API function to adjust flat value (Total Agreement Amount)
  const adjustFlatValue = useCallback(
    async (newTotalAmount) => {
      setSavingAgreementValue(true);

      try {
        const response = await fetch(
          `${API_BASE_URL}/customer/adjust_flat_value.php`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "*/*",
            },
            body: JSON.stringify({
              property_id: selections.property,
              wing_id: selections.wing,
              flat_id: selections.flat,
              total_agreement_amount: parseFloat(newTotalAmount),
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log("Adjust Flat Value API Response:", result);

        if (result.status !== 200 && result.statusCode !== 200) {
          throw new Error(result.message || "Failed to adjust agreement value");
        }

        // Force refresh of FlatCostDetails component by incrementing the refresh key
        setFlatCostRefreshKey((prev) => prev + 1);

        toast.success("Agreement value updated successfully!");
        setEditAgreementModal(false);

        return result;
      } catch (error) {
        console.error("Error adjusting flat value:", error);
        toast.error(error.message || "Failed to update agreement value");
        throw error;
      } finally {
        setSavingAgreementValue(false);
      }
    },
    [selections]
  );

  // Handler for opening edit agreement modal
  const handleEditAgreementValue = useCallback((currentTotal) => {
    setTempAgreementValue(currentTotal.toString());
    setEditAgreementModal(true);
  }, []);

  // Handler for saving agreement value
  const handleSaveAgreementValue = useCallback(async () => {
    const newAmount = parseFloat(tempAgreementValue.replace(/,/g, ""));
    const tokenAmount = parseFloat(
      formData.tokenAmount.replace(/,/g, "") || "0"
    );

    // Validation: token amount should be less than total agreement amount
    if (tokenAmount >= newAmount) {
      toast.error("Token amount must be less than total agreement amount");
      return;
    }

    if (!newAmount || newAmount <= 0) {
      toast.error("Please enter a valid agreement amount");
      return;
    }

    try {
      await adjustFlatValue(newAmount);
      // Refresh is handled inside adjustFlatValue by updating flatCostRefreshKey
    } catch (error) {
      // Error already handled in adjustFlatValue
      console.error("Failed to save agreement value:", error);
    }
  }, [tempAgreementValue, formData.tokenAmount, adjustFlatValue]);

  // Event handlers
  const handleInputChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: null }));
      }
    },
    [errors]
  );

  const handleSelectionChange = useCallback(
    (field, value) => {
      console.log(`Selection changed: ${field} = ${value}`);
      setSelections((prev) => ({ ...prev, [field]: value }));

      if (field === "property" && value) {
        const propertyData = options.properties.find((p) => p.id === value);
        setSelectedPropertyData(propertyData);
        setSelections((prev) => ({ ...prev, wing: "", flat: "" }));
        setOptions((prev) => ({ ...prev, wings: [], flats: [] }));
        setSelectedWingData(null);
        setSelectedFlatData(null);
        setFlatStats(null);
        // Clear flat cost details when property changes
        setFlatCostDetails(null);
        setFlatDetails(null);
        fetchWings(value);
      } else if (field === "wing" && value) {
        const wingData = options.wings.find((w) => w.id === value);
        setSelectedWingData(wingData);
        setSelections((prev) => ({ ...prev, flat: "" }));
        setOptions((prev) => ({ ...prev, flats: [] }));
        setSelectedFlatData(null);
        setFlatStats(null);
        // Clear flat cost details when wing changes
        setFlatCostDetails(null);
        if (selections.property) {
          fetchFlats(selections.property, value);
        }
      } else if (field === "flat" && value) {
        const flatData = options.flats.find((f) => f.id === value);
        setSelectedFlatData(flatData);
        // Clear flat cost details when flat changes - will be refreshed by child component
        setFlatCostDetails(null);
        setFlatDetails(null);
      }
    },
    [
      options.properties,
      options.wings,
      options.flats,
      selections.property,
      fetchWings,
      fetchFlats,
    ]
  );

  const handleNextStep = useCallback(() => {
    if (currentStep === 0) {
      if (!selections.property || !selections.wing || !selections.flat) {
        toast.error("Please complete property selection");
        return;
      }
    } else if (currentStep === 1) {
      const tokenAmount = parseFloat(
        formData.tokenAmount.replace(/,/g, "") || "0"
      );
      const agreementAmount =
        flatCostDetails?.reduce(
          (sum, item) => sum + parseFloat(item.amount || 0),
          0
        ) || 0;

      if (!formData.tokenAmount || tokenAmount <= 0) {
        toast.error("Please enter token amount");
        return;
      }

      // Add validation: token amount must be less than total agreement amount
      if (tokenAmount >= agreementAmount) {
        toast.error("Token amount must be less than total agreement amount");
        return;
      }

      if (!paymentPaid) {
        toast.error("Please confirm if token amount is paid");
        return;
      }
      if (paymentPaid && !uploadLater && !receiptFile) {
        toast.error("Please upload receipt or choose to upload later");
        return;
      }
    }

    setCompletedSteps((prev) => new Set([...prev, currentStep]));
    setCurrentStep((prev) => prev + 1);
  }, [
    currentStep,
    selections,
    formData,
    paymentPaid,
    uploadLater,
    receiptFile,
  ]);

  // Enhanced booking method change handler with debugging
  const handleBookingMethodChange = useCallback((methodValue) => {
    console.log("Setting booking method to:", methodValue);
    setBookingMethod(methodValue);
  }, []);

  // Enhanced handleFinalSubmit with unified flow for both digital and manual
  const handleFinalSubmit = useCallback(async () => {
    console.log("handleFinalSubmit called with bookingMethod:", bookingMethod);

    if (!bookingMethod) {
      console.error("No booking method selected");
      toast.error("Please select booking method");
      return;
    }

    setLoading((prev) => ({ ...prev, submit: true }));

    try {
      // Step 1: Add customer to CRM (for both digital and manual)
      console.log("Step 1: Adding customer to CRM...");
      await addCustomerToCrm();
      console.log("Customer added to CRM successfully");
      toast.success("Customer added to CRM successfully!");

      // Step 2: Update lead status (for both digital and manual)
      console.log("Step 2: Updating lead status...");
      await updateLeadStatus();
      console.log("Lead status updated successfully");
      toast.success("Lead status updated successfully!");

      // Step 3: Handle booking method specific flow
      if (bookingMethod === "manual") {
        console.log("Step 3: Opening manual booking modal...");
        setManualBookingModal(true);
        console.log("Manual booking modal should be open now");
      } else if (bookingMethod === "digital") {
        console.log("Step 3: Processing digital booking flow...");

        // Dispatch Redux action to set selected booking flat
        dispatch(
          propertyActions.setSelectedBookingFlat({
            propertyId: selections.property,
            wingId: selections.wing,
            flatId: selections.flat,
          })
        );

        console.log("Dispatched setSelectedBookingFlat action");
        toast.success("Digital booking initiated successfully!");

        // Navigate to book-flat route and close modal
        setTimeout(() => {
          navigate(API.routerLink + "/postSales/book-flat");
          onClose();
        }, 1500);
      }
    } catch (error) {
      console.error("Error in booking process:", error);
      toast.error(`Booking failed: ${error.message}`);
    } finally {
      setLoading((prev) => ({ ...prev, submit: false }));
    }
  }, [
    bookingMethod,
    addCustomerToCrm,
    updateLeadStatus,
    dispatch,
    selections,
    navigate,
    onClose,
  ]);

  // Fixed handleProceedBooking with proper dependencies
  const handleProceedBooking = useCallback(() => {
    console.log("Booking Method : ", bookingMethod);
    if (!currentLeadData.kycStatus) {
      setKycDialog(true);
    } else {
      handleFinalSubmit();
    }
  }, [bookingMethod, currentLeadData.kycStatus, handleFinalSubmit]);

  const handleKycProceed = useCallback(() => {
    setKycDialog(false);
    handleFinalSubmit();
  }, [handleFinalSubmit]);

  // Handle manual booking completion
  const handleManualBookingComplete = useCallback(
    (completedData) => {
      console.log("Manual booking completed:", completedData);
      toast.success("Manual booking process completed successfully!");

      setTimeout(() => {
        onNavigate?.("/manual-booking", completedData);
        onClose();
      }, 1500);
    },
    [onNavigate, onClose]
  );

  // Initialize
  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  // Debug logging
  useEffect(() => {
    console.log("Current selections:", selections);
    console.log("Current options:", options);
    console.log("Loading states:", loading);
    console.log("Flat cost details:", flatCostDetails);
  }, [selections, options, loading, flatCostDetails]);

  // Add debug logging to ManualBookingModal state
  useEffect(() => {
    console.log("ManualBookingModal state changed:", manualBookingModal);
  }, [manualBookingModal]);

  // Loading state
  if (loading.properties) {
    return (
      <Modal isOpen={true} onClose={onClose} maxWidth="600px">
        <div
          style={{
            padding: "48px",
            textAlign: "center",
            minHeight: "320px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: theme.gradients.surface,
          }}
        >
          <ModernLoader size={60} />
          <h2
            style={{
              margin: "24px 0 12px 0",
              background: theme.gradients.primary,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "-0.025em",
            }}
          >
            Loading Portal
          </h2>
          <p
            style={{
              color: theme.colors.textSecondary,
              fontSize: "16px",
              fontWeight: 500,
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            Fetching available properties and inventory details...
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <>
      <Modal isOpen={true}>
        {/* Enhanced Header */}
        <div
          style={{
            background: `linear-gradient(135deg, ${theme.colors.primary}08 0%, ${theme.colors.secondary}08 100%)`,
            padding: "20px 24px",
            borderBottom: `1px solid ${theme.colors.borderLight}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backdropFilter: "blur(20px)",
            borderTop: "10px solid " + theme.colors.primary,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: theme.radius["2xl"],
                background: theme.gradients.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: theme.shadows.lg,
              }}
            >
              <Sparkles color="white" size={24} />
            </div>
            <div>
              <h1
                style={{
                  margin: 0,
                  fontSize: "22px",
                  fontWeight: 800,
                  background: theme.gradients.primary,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "-0.025em",
                }}
              >
                Booking Portal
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
                Your intelligent property booking companion
              </p>
            </div>
          </div>
          {/* <Button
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
          </Button> */}
        </div>

        {/* Enhanced Content */}
        <div
          style={{
            padding: "20px",
            maxHeight: "55vh",
            overflow: "auto",
            background: theme.colors.background,
          }}
        >
          {/* Enhanced Lead Information */}
          <Card
            style={{
              marginBottom: "20px",
              padding: "20px",
            }}
            glass
          >
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: theme.gradients.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "24px",
                    fontWeight: 800,
                    boxShadow: theme.shadows.xl,
                    border: `3px solid ${theme.colors.surface}`,
                  }}
                >
                  {currentLeadData.name.charAt(0)}
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "-2px",
                    right: "-2px",
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    backgroundColor: currentLeadData.kycStatus
                      ? theme.colors.success
                      : theme.colors.warning,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `3px solid ${theme.colors.surface}`,
                    boxShadow: theme.shadows.md,
                  }}
                >
                  {currentLeadData.kycStatus ? (
                    <CheckCircle size={14} color="white" />
                  ) : (
                    <AlertTriangle size={14} color="white" />
                  )}
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <h2
                  style={{
                    margin: "0 0 8px 0",
                    fontSize: "20px",
                    fontWeight: 800,
                    color: theme.colors.text,
                    letterSpacing: "-0.025em",
                  }}
                >
                  {currentLeadData.name}
                </h2>
                <div
                  style={{
                    display: "flex",
                    gap: "20px",
                    flexWrap: "wrap",
                    marginBottom: "12px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <Phone size={16} color={theme.colors.primary} />
                    <span style={{ fontWeight: 500, fontSize: "14px" }}>
                      {currentLeadData.phone}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <Mail size={16} color={theme.colors.primary} />
                    <span style={{ fontWeight: 500, fontSize: "14px" }}>
                      {currentLeadData.email}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <Chip
                    color={currentLeadData.kycStatus ? "success" : "warning"}
                    icon={
                      currentLeadData.kycStatus ? CheckCircle : AlertTriangle
                    }
                  >
                    KYC {currentLeadData.kycStatus ? "Completed" : "Pending"}
                  </Chip>
                  <Chip color="primary">ID: {currentLeadData.leadId}</Chip>
                  <Chip color="accent">{currentLeadData.source}</Chip>
                </div>
              </div>
            </div>
          </Card>

          {/* Enhanced Step Progress */}
          <StepProgress
            steps={steps}
            currentStep={currentStep}
            completedSteps={completedSteps}
          />

          {/* Enhanced Step Content */}
          {currentStep === 0 && (
            <Card style={{ padding: "20px" }} glass>
              <div style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "8px",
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
                    <Home color="white" size={20} />
                  </div>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "20px",
                      fontWeight: 800,
                      color: theme.colors.text,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Select Your Dream Property
                  </h2>
                </div>
                <p
                  style={{
                    margin: 0,
                    color: theme.colors.textSecondary,
                    fontSize: "15px",
                    fontWeight: 500,
                    lineHeight: 1.6,
                  }}
                >
                  Choose from our premium collection of properties, wings and
                  available units
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "16px",
                  marginBottom: "20px",
                }}
              >
                <Input
                  label="Property"
                  icon={Home}
                  required
                  value={selections.property}
                  onChange={(e) =>
                    handleSelectionChange("property", e.target.value)
                  }
                  options={options.properties.map((p) => ({
                    value: p.id,
                    label: `${p.title} - ${p.location}`,
                  }))}
                />

                {(selections.property || loading.wings) && (
                  <Input
                    label="Wing"
                    icon={Building}
                    required
                    value={selections.wing}
                    onChange={(e) =>
                      handleSelectionChange("wing", e.target.value)
                    }
                    loading={loading.wings}
                    disabled={!selections.property || loading.wings}
                    options={options.wings.map((w) => ({
                      value: w.id,
                      label: `Wing ${w.name}`,
                    }))}
                  />
                )}

                {(selections.wing || loading.flats) && (
                  <Input
                    label="Flat"
                    icon={Building2}
                    required
                    value={selections.flat}
                    onChange={(e) =>
                      handleSelectionChange("flat", e.target.value)
                    }
                    loading={loading.flats}
                    disabled={!selections.wing || loading.flats}
                    options={options.flats.map((f) => ({
                      value: f.id,
                      label: `Flat ${f.name} (Floor ${f.floor})`,
                    }))}
                  />
                )}
              </div>

              {selectedPropertyData && (
                <Card
                  style={{ marginBottom: "16px", padding: "16px" }}
                  hover
                  glass
                >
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
                      <Info color="white" size={16} />
                    </div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "16px",
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                      }}
                    >
                      {selectedPropertyData.title} Details
                    </h3>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      flexWrap: "wrap",
                      marginBottom: "12px",
                    }}
                  >
                    <Chip icon={MapPin} color="accent">
                      {selectedPropertyData.location}
                    </Chip>
                    <Chip color="primary">{selectedPropertyData.category}</Chip>
                    <Chip color="success">
                      {selectedPropertyData.configuration}
                    </Chip>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <IndianRupee color={theme.colors.success} size={18} />
                    <span
                      style={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: theme.colors.success,
                        letterSpacing: "-0.025em",
                      }}
                    >
                      ₹{parseInt(selectedPropertyData.costmin).toLocaleString()}{" "}
                      - ₹
                      {parseInt(selectedPropertyData.costmax).toLocaleString()}
                    </span>
                  </div>
                </Card>
              )}

              <PropertyStats
                stats={flatStats}
                selectedProperty={selectedPropertyData}
                selectedWing={selectedWingData}
              />
            </Card>
          )}

          {currentStep === 1 && (
            <Card style={{ padding: "20px" }} glass>
              <div style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "8px",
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
                    <IndianRupee color="white" size={20} />
                  </div>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "20px",
                      fontWeight: 800,
                      color: theme.colors.text,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Payment Configuration
                  </h2>
                </div>
                <p
                  style={{
                    margin: 0,
                    color: theme.colors.textSecondary,
                    fontSize: "15px",
                    fontWeight: 500,
                    lineHeight: 1.6,
                  }}
                >
                  Set up your token payment details with validation
                </p>
              </div>

              {/* Flat Cost Details - Show when property, wing, and flat are selected */}
              {selections.property && selections.wing && selections.flat && (
                <FlatCostDetails
                  propertyId={selections.property}
                  wingId={selections.wing}
                  flatId={selections.flat}
                  onCostChange={handleFlatCostChange}
                  style={{ marginBottom: "20px" }}
                  setFlatDetails={setFlatDetails}
                  onEditAgreement={handleEditAgreementValue}
                  refreshKey={flatCostRefreshKey} // Add this prop
                />
              )}

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "16px",
                  marginBottom: "20px",
                }}
              >
                <div style={{ width: "95%" }}>
                  <Input
                    label="Token Amount"
                    icon={IndianRupee}
                    required
                    name="tokenAmount"
                    type="text"
                    placeholder="Enter token amount"
                    value={formData.tokenAmount}
                    onChange={handleInputChange}
                    autoFormat={true}
                    disabled={loading.submit}
                    pattern="[0-9,]*" // Optional: restrict to numbers and commas only
                    inputMode="numeric" // Shows numeric keypad on mobile
                  />
                </div>

                <div style={{ width: "95%" }}>
                  <Input
                    label="Remarks"
                    icon={FileText}
                    name="remark"
                    placeholder="Enter any additional remarks or special instructions"
                    value={formData.remark}
                    onChange={handleInputChange}
                    multiline
                    rows={3}
                    disabled={loading.submit}
                  />
                </div>
              </div>

              {/* Always render the payment confirmation section if token amount exists */}
              {formData.tokenAmount && (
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
                      <Shield color="white" size={20} />
                    </div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "18px",
                        fontWeight: 800,
                        letterSpacing: "-0.025em",
                      }}
                    >
                      Payment Confirmation
                    </h3>
                  </div>

                  <div style={{ marginBottom: "20px" }}>
                    <Switch
                      checked={paymentPaid}
                      onChange={setPaymentPaid}
                      disabled={loading.submit}
                      label={`Token amount of ₹${
                        formData.tokenAmount
                          ? parseInt(
                              formData.tokenAmount.replace(/,/g, "") || "0"
                            ).toLocaleString()
                          : "0"
                      } has been paid`}
                    />
                  </div>

                  {paymentPaid && (
                    <div>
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
                          <Receipt color="white" size={16} />
                        </div>
                        <h4
                          style={{
                            margin: 0,
                            fontSize: "16px",
                            fontWeight: 700,
                            letterSpacing: "-0.025em",
                          }}
                        >
                          Upload Payment Receipt
                        </h4>
                      </div>

                      <div style={{ marginBottom: "16px" }}>
                        <Switch
                          checked={uploadLater}
                          onChange={setUploadLater}
                          disabled={loading.submit}
                          label="I'll upload receipt later"
                        />
                      </div>

                      {!uploadLater && (
                        <FileUploadZone
                          file={receiptFile}
                          onFileSelect={setReceiptFile}
                          disabled={loading.submit}
                        />
                      )}

                      {uploadLater && (
                        <Alert type="warning" title="Upload Later Selected">
                          You can upload the payment receipt later from your
                          dashboard. Don't worry, we'll remind you!
                        </Alert>
                      )}
                    </div>
                  )}
                </Card>
              )}
            </Card>
          )}

          {currentStep === 2 && (
            <Card style={{ padding: "20px" }} glass>
              <div style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "8px",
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
                    <CheckCircle color="white" size={20} />
                  </div>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "20px",
                      fontWeight: 800,
                      color: theme.colors.text,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Booking Confirmation
                  </h2>
                </div>
                <p
                  style={{
                    margin: 0,
                    color: theme.colors.textSecondary,
                    fontSize: "15px",
                    fontWeight: 500,
                    lineHeight: 1.6,
                  }}
                >
                  Review your selection and choose your preferred booking method
                </p>
              </div>

              {/* Enhanced Summary */}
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
                    <Info color="white" size={16} />
                  </div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "18px",
                      fontWeight: 800,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Booking Summary
                  </h3>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "16px",
                  }}
                >
                  {[
                    {
                      label: "Property",
                      value: flatDetails?.property_name,
                      icon: Home,
                    },
                    {
                      label: "Wing & Flat",
                      value: `Wing ${flatDetails?.wing_name} - Flat ${flatDetails?.flat_no}`,
                      icon: Building2,
                    },
                    {
                      label: "Token Amount",
                      value: `₹${parseInt(
                        formData.tokenAmount.replace(/,/g, "")
                      ).toLocaleString()}`,
                      icon: IndianRupee,
                      highlight: true,
                    },
                    {
                      label: "Payment Status",
                      value: paymentPaid ? "Paid" : "Pending",
                      icon: paymentPaid ? CheckCircle : Clock,
                      status: paymentPaid,
                    },
                  ].map((item, index) => (
                    <Card
                      key={index}
                      hover
                      style={{
                        padding: "16px",
                        textAlign: "center",
                        background: item.highlight
                          ? `linear-gradient(135deg, ${theme.colors.success}12 0%, ${theme.colors.accent}12 100%)`
                          : "rgba(255, 255, 255, 0.8)",
                        border: `2px solid ${
                          item.highlight
                            ? theme.colors.success
                            : theme.colors.borderLight
                        }25`,
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginBottom: "12px",
                          color: item.highlight
                            ? theme.colors.success
                            : theme.colors.primary,
                        }}
                      >
                        <item.icon size={24} />
                      </div>
                      <div
                        style={{
                          color: theme.colors.textMuted,
                          fontSize: "11px",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          marginBottom: "8px",
                        }}
                      >
                        {item.label}
                      </div>
                      <div
                        style={{
                          fontSize: "16px",
                          fontWeight: 800,
                          color: item.highlight
                            ? theme.colors.success
                            : theme.colors.text,
                          letterSpacing: "-0.025em",
                        }}
                      >
                        {item.value}
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>

              {/* Enhanced Booking Method Selection */}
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
                    <Zap color="white" size={20} />
                  </div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "18px",
                      fontWeight: 800,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    Choose Your Booking Experience
                  </h3>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  {[
                    {
                      value: "digital",
                      icon: Monitor,
                      title: "Digital Platform",
                      description:
                        "AI-powered booking with e-signatures, instant processing, and real-time updates",
                      benefits: [
                        "Instant Processing",
                        "E-Signatures",
                        "Real-time Updates",
                      ],
                      recommended: true,
                    },
                    {
                      value: "manual",
                      icon: FileEdit,
                      title: "Traditional Manual Process",
                      description:
                        "Classic approach with physical forms and in-person documentation",
                      benefits: [
                        "Physical Forms",
                        "In-person Support",
                        "Traditional Process",
                      ],
                    },
                  ].map((method) => (
                    <Card
                      key={method.value}
                      onClick={() => {
                        console.log(`Card clicked for method: ${method.value}`);
                        handleBookingMethodChange(method.value);
                      }}
                      hover
                      style={{
                        padding: "20px",
                        border:
                          bookingMethod === method.value
                            ? `3px solid ${theme.colors.primary}`
                            : `2px solid ${theme.colors.borderLight}`,
                        background:
                          bookingMethod === method.value
                            ? `linear-gradient(135deg, ${theme.colors.primary}12 0%, ${theme.colors.secondary}08 100%)`
                            : "rgba(255, 255, 255, 0.8)",
                        position: "relative",
                        backdropFilter: "blur(20px)",
                        cursor: "pointer",
                      }}
                    >
                      {method.recommended && (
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
                          name="bookingMethod"
                          value={method.value}
                          checked={bookingMethod === method.value}
                          onChange={(e) => {
                            console.log(`Radio changed to: ${e.target.value}`);
                            handleBookingMethodChange(e.target.value);
                          }}
                          onClick={(e) => e.stopPropagation()}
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
                          <method.icon size={24} />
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
                            {method.title}
                          </h4>
                          <p
                            style={{
                              margin: "0 0 12px 0",
                              color: theme.colors.textSecondary,
                              fontSize: "15px",
                              lineHeight: 1.6,
                            }}
                          >
                            {method.description}
                          </p>
                          <div
                            style={{
                              display: "flex",
                              gap: "8px",
                              flexWrap: "wrap",
                            }}
                          >
                            {method.benefits.map((benefit, index) => (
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
              </Card>
            </Card>
          )}
        </div>

        {/* Enhanced Footer */}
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
            <Button
              variant="primary"
              size="lg"
              onClick={handleNextStep}
              disabled={
                !selections.property || !selections.wing || !selections.flat
              }
            >
              Continue to Payment →
            </Button>
          )}

          {currentStep === 1 && (
            <>
              <Button
                variant="outline"
                size="md"
                onClick={() => setCurrentStep(0)}
              >
                ← Back
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleNextStep}
                disabled={!formData.tokenAmount || !paymentPaid}
              >
                Review Booking →
              </Button>
            </>
          )}

          {currentStep === 2 && (
            <>
              <Button
                variant="outline"
                size="md"
                onClick={() => setCurrentStep(1)}
              >
                ← Back
              </Button>

              {/* Debug info - remove in production */}
              <div
                style={{
                  fontSize: "12px",
                  color: theme.colors.textMuted,
                  textAlign: "center",
                  alignSelf: "center",
                }}
              >
                Selected: {bookingMethod || "None"}
              </div>

              <Button
                variant={bookingMethod === "digital" ? "primary" : "secondary"}
                size="lg"
                onClick={() => {
                  console.log(
                    "Final submit clicked with booking method:",
                    bookingMethod
                  );
                  handleProceedBooking();
                }}
                disabled={!bookingMethod}
                loading={
                  loading.submit || loading.addingToCrm || loading.updatingLead
                }
              >
                {loading.addingToCrm
                  ? "Adding to CRM..."
                  : loading.updatingLead
                  ? "Updating Lead..."
                  : loading.submit
                  ? "Processing..."
                  : bookingMethod === "digital"
                  ? "Digital Booking"
                  : "Manual Process"}
              </Button>
            </>
          )}
        </div>
      </Modal>

      {/* Enhanced KYC Dialog */}
      <Modal
        isOpen={kycDialog}
        onClose={() => setKycDialog(false)}
        maxWidth="500px"
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${theme.colors.warning}15 0%, ${theme.colors.warning}08 100%)`,
            padding: "20px",
            borderRadius: `${theme.radius["2xl"]} ${theme.radius["2xl"]} 0 0`,
            backdropFilter: "blur(20px)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: theme.radius["2xl"],
                background: theme.gradients.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: theme.shadows.lg,
              }}
            >
              <AlertTriangle color="white" size={24} />
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: "20px",
                fontWeight: 800,
                color: theme.colors.warning,
                letterSpacing: "-0.025em",
              }}
            >
              KYC Verification Required
            </h2>
          </div>
        </div>
        <div style={{ padding: "20px" }}>
          <Alert type="warning" title="KYC Not Completed">
            Customer KYC verification is pending. Do you want to proceed with
            booking and complete KYC later?
          </Alert>
          <p
            style={{
              color: theme.colors.textSecondary,
              fontSize: "15px",
              fontWeight: 500,
              lineHeight: 1.6,
            }}
          >
            <strong>Note:</strong> Final booking confirmation will require
            completed KYC documentation. You can continue with the booking
            process and complete KYC verification later from your dashboard.
          </p>
        </div>
        <div
          style={{
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            background: theme.gradients.surface,
          }}
        >
          <Button
            variant="outline"
            onClick={() => setKycDialog(false)}
            disabled
            style={{ opacity: 0.5, cursor: "not-allowed" }}
          >
            Cancel (Disabled)
          </Button>
          <Button variant="warning" onClick={handleKycProceed}>
            Yes, Proceed with Booking
          </Button>
        </div>
      </Modal>

      {/* Enhanced Manual Booking Modal with debug props */}
      <ManualBookingModal
        isOpen={manualBookingModal}
        onClose={() => {
          console.log("Closing manual booking modal");
          setManualBookingModal(false);
        }}
        bookingData={{
          leadId: currentLeadData.leadId,
          property: selectedPropertyData,
          wing: selectedWingData,
          flat: selectedFlatData,
          tokenAmount: formData.tokenAmount,
          paymentPaid,
          receiptFile,
          uploadLater,
          remark: formData.remark,
          flatCostDetails: flatCostDetails,
        }}
        onComplete={handleManualBookingComplete}
      />
      {/* Edit Agreement Value Modal */}
      <Modal
        isOpen={editAgreementModal}
        onClose={() => {
          if (!savingAgreementValue) {
            setEditAgreementModal(false);
          }
        }}
        maxWidth="500px"
        closeOnOutsideClick={false}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${theme.colors.primary}15 0%, ${theme.colors.secondary}08 100%)`,
            padding: "20px",
            borderRadius: `${theme.radius["2xl"]} ${theme.radius["2xl"]} 0 0`,
            backdropFilter: "blur(20px)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: theme.radius["2xl"],
                background: theme.gradients.primary,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: theme.shadows.lg,
              }}
            >
              <Calculator color="white" size={24} />
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: "20px",
                fontWeight: 800,
                color: theme.colors.text,
                letterSpacing: "-0.025em",
              }}
            >
              Edit Total Agreement Value
            </h2>
          </div>
        </div>
        <div style={{ padding: "20px" }}>
          <Alert type="info" title="Adjust Agreement Amount">
            Update the total agreement value. This will override the calculated
            sum.
          </Alert>
          <div style={{ marginTop: "20px" }}>
            <Input
              label="Total Agreement Amount"
              icon={IndianRupee}
              required
              type="text"
              placeholder="Enter total agreement amount"
              value={tempAgreementValue}
              onChange={(e) => setTempAgreementValue(e.target.value)}
              autoFormat={true}
              disabled={savingAgreementValue}
              pattern="[0-9,]*"
              inputMode="numeric"
            />
          </div>
          {formData.tokenAmount && (
            <div style={{ marginTop: "12px" }}>
              <Alert type="warning">
                Current token amount: ₹
                {parseInt(
                  formData.tokenAmount.replace(/,/g, "") || "0"
                ).toLocaleString()}
                <br />
                Token amount must be less than total agreement amount.
              </Alert>
            </div>
          )}
        </div>
        <div
          style={{
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            background: theme.gradients.surface,
          }}
        >
          <Button
            variant="outline"
            onClick={() =>
              !savingAgreementValue && setEditAgreementModal(false)
            }
            disabled={savingAgreementValue}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSaveAgreementValue}
            disabled={savingAgreementValue || !tempAgreementValue}
            loading={savingAgreementValue}
          >
            {savingAgreementValue ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default BookingDetails;
