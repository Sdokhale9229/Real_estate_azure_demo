import React, { useState, useEffect } from "react";
import {
  Upload,
  X,
  Plus,
  FileText,
  Image as ImageIcon,
  User,
  Building,
  MapPin,
  DollarSign,
  Calendar,
  Home,
  Link as LinkIcon,
  Check,
} from "lucide-react";
import DashboardLayout from "../../../../../component/DashboardLayout";
import BasicDetailsSection from "./BasicDetailsSection";
import PropertyImagesSection from "./PropertyImagesSection";
import OwnerInformationSection from "./OwnerInformationSection";
import PropertyPlansSection from "./PropertyPlansSection";

const AddPropertyPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    country: "India",
    state: "",
    city: "",
    address: "",
    type: "",
    category: "",
    size: "",
    year_built: "",
    parking_available: "0",
    amenities: [],
    owner_name: "",
    owner_mobile_number: "",
    areamin: "",
    areamax: "",
    costmin: "",
    costmax: "",
    configuration: [],
    project_status: "Ongoing",
    facebook_url: "",
    instagram_url: "",
    whatsapp_url: "",
    rera_number: "",
  });

  const [images, setImages] = useState({
    coverphoto: null,
    ownerphoto: null,
    gallery: [null, null, null, null],
  });

  const [documents, setDocuments] = useState([]);
  const [plans, setPlans] = useState([]);
  const [dropdownData, setDropdownData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [activeSection, setActiveSection] = useState("basic");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchDropdownData();
  }, []);

  const fetchDropdownData = async () => {
    try {
      const response = await fetch(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/inventory/properties/add_property.php"
      );
      const result = await response.json();
      if (result.status) {
        setDropdownData(result.data);
      }
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelect = (name, value) => {
    setFormData((prev) => {
      const currentValues = prev[name];
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
      return { ...prev, [name]: newValues };
    });
  };

  const handleImageUpload =
    (type, index = null) =>
    (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (type === "gallery") {
        setImages((prev) => {
          const newGallery = [...prev.gallery];
          newGallery[index] = file;
          return { ...prev, gallery: newGallery };
        });
      } else {
        setImages((prev) => ({ ...prev, [type]: file }));
      }
    };

  const removeImage = (type, index = null) => {
    if (type === "gallery") {
      setImages((prev) => {
        const newGallery = [...prev.gallery];
        newGallery[index] = null;
        return { ...prev, gallery: newGallery };
      });
    } else {
      setImages((prev) => ({ ...prev, [type]: null }));
    }
  };

  const handleDocumentUpload = (e) => {
    const files = Array.from(e.target.files);
    setDocuments((prev) => [...prev, ...files]);
  };

  const removeDocument = (index) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index));
  };

  const addPlan = () => {
    setPlans((prev) => [...prev, { name: "", file: null }]);
  };

  const updatePlan = (index, field, value) => {
    setPlans((prev) => {
      const newPlans = [...prev];
      newPlans[index] = { ...newPlans[index], [field]: value };
      return newPlans;
    });
  };

  const removePlan = (index) => {
    setPlans((prev) => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      "name",
      "description",
      "state",
      "city",
      "address",
      "type",
      "category",
      "size",
      "year_built",
      "owner_name",
      "owner_mobile_number",
      "areamin",
      "areamax",
      "costmin",
      "costmax",
      "project_status",
      "rera_number",
    ];

    requiredFields.forEach((field) => {
      if (!formData[field] || formData[field].toString().trim() === "") {
        newErrors[field] = "This field is required";
      }
    });

    // Check if amenities and configuration are selected
    if (formData.amenities.length === 0) {
      newErrors.amenities = "Please select at least one amenity";
    }
    if (formData.configuration.length === 0) {
      newErrors.configuration = "Please select at least one configuration";
    }

    // Check if cover photo is uploaded
    if (!images.coverphoto) {
      newErrors.coverphoto = "Cover photo is required";
    }

    // Check if at least one gallery image is uploaded
    if (!images.gallery.some((img) => img !== null)) {
      newErrors.gallery = "At least one gallery image is required";
    }

    // Check if owner photo is uploaded
    if (!images.ownerphoto) {
      newErrors.ownerphoto = "Owner photo is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isFormValid = () => {
    const requiredFields = [
      "name",
      "description",
      "state",
      "city",
      "address",
      "type",
      "category",
      "size",
      "year_built",
      "owner_name",
      "owner_mobile_number",
      "areamin",
      "areamax",
      "costmin",
      "costmax",
      "project_status",
      "rera_number",
    ];

    const allFieldsFilled = requiredFields.every(
      (field) => formData[field] && formData[field].toString().trim() !== ""
    );

    const hasAmenities = formData.amenities.length > 0;
    const hasConfiguration = formData.configuration.length > 0;
    const hasCoverPhoto = images.coverphoto !== null;
    const hasGalleryImage = images.gallery.some((img) => img !== null);
    const hasOwnerPhoto = images.ownerphoto !== null;

    return (
      allFieldsFilled &&
      hasAmenities &&
      hasConfiguration &&
      hasCoverPhoto &&
      hasGalleryImage &&
      hasOwnerPhoto
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill in all required fields");
      return;
    }

    setSubmitting(true);

    const formDataToSend = new FormData();

    // Add all text fields
    Object.keys(formData).forEach((key) => {
      if (Array.isArray(formData[key])) {
        // For amenities, send as comma-separated string
        if (key === "amenities") {
          formDataToSend.append(key, formData[key].join(", "));
        } else {
          // For configuration, send as array items
          formData[key].forEach((value) => {
            formDataToSend.append(`${key}[]`, value);
          });
        }
      } else {
        formDataToSend.append(key, formData[key]);
      }
    });

    // Add images
    if (images.coverphoto)
      formDataToSend.append("coverphoto", images.coverphoto);
    if (images.ownerphoto)
      formDataToSend.append("ownerphoto", images.ownerphoto);

    images.gallery.forEach((file, index) => {
      if (file) formDataToSend.append(`gallery${index + 1}`, file);
    });

    // Add documents
    documents.forEach((doc) => {
      formDataToSend.append("documents[]", doc);
    });

    // Add plans
    if (plans.length > 0) {
      const plansData = plans.map((plan) => ({
        name: plan.name,
        file: plan.file ? `data:application/pdf;base64,${btoa(plan.file)}` : "",
      }));
      formDataToSend.append("plans", JSON.stringify(plansData));
    }

    try {
      const response = await fetch(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/inventory/properties/add_property.php",
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      const result = await response.json();

      if (result.status === 201) {
        setShowSuccessModal(true);
      } else {
        alert("Failed to add property");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Error submitting form");
    } finally {
      setSubmitting(false);
    }
  };

  const sections = [
    { id: "basic", label: "Basic Details", icon: Building },
    { id: "images", label: "Images", icon: ImageIcon },
    { id: "owner", label: "Owner Info", icon: User },
    { id: "plans", label: "Property Plans", icon: FileText },
    { id: "documents", label: "Documents", icon: FileText },
  ];

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "2px solid #E2E8F0",
    borderRadius: "12px",
    fontSize: "14px",
    transition: "all 0.3s ease",
    outline: "none",
    fontFamily: "inherit",
  };

  const inputFocusStyle = {
    borderColor: "#3B82F6",
    boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#1E293B",
  };

  const cardStyle = {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(226, 232, 240, 0.5)",
    borderRadius: "20px",
    padding: "24px",
    marginBottom: "24px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div style={{ padding: "40px", textAlign: "center" }}>
          <div style={{ fontSize: "18px", color: "#64748B" }}>Loading...</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%)",
          padding: "10px",
        }}
      >
        <div style={{ maxWidth: "1450px", margin: "0 auto" }}>
          {/* Header */}
          <div style={{ marginBottom: "20px" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "800",
                color: "#1E293B",
                marginBottom: "8px",
              }}
            >
              Add New Property
            </h1>
            <p style={{ fontSize: "16px", color: "#64748B" }}>
              Fill in the details below to list your property
            </p>
          </div>

          {/* Section Navigation */}
          <div style={{ ...cardStyle, padding: "16px", marginBottom: "20px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "12px 20px",
                      background: isActive
                        ? "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)"
                        : "transparent",
                      color: isActive ? "white" : "#64748B",
                      border: isActive ? "none" : "2px solid #E2E8F0",
                      borderRadius: "12px",
                      fontSize: "14px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      outline: "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background =
                          "rgba(59, 130, 246, 0.08)";
                        e.currentTarget.style.borderColor = "#3B82F6";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.borderColor = "#E2E8F0";
                      }
                    }}
                  >
                    <Icon size={18} />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Basic Details Section */}
            {activeSection === "basic" && (
              <BasicDetailsSection
                formData={formData}
                handleInputChange={handleInputChange}
                handleMultiSelect={handleMultiSelect}
                dropdownData={dropdownData}
                cardStyle={cardStyle}
                labelStyle={labelStyle}
                inputStyle={inputStyle}
                inputFocusStyle={inputFocusStyle}
              />
            )}

            {/* Images Section */}
            {activeSection === "images" && (
              <PropertyImagesSection
                images={images}
                handleImageUpload={handleImageUpload}
                removeImage={removeImage}
              />
            )}

            {/* Owner Info Section */}
            {activeSection === "owner" && (
              <OwnerInformationSection
                formData={formData}
                handleInputChange={handleInputChange}
                images={images}
                handleImageUpload={handleImageUpload}
                removeImage={removeImage}
              />
            )}

            {/* Plans Section */}
            {activeSection === "plans" && (
              <PropertyPlansSection
                plans={plans}
                addPlan={addPlan}
                updatePlan={updatePlan}
                removePlan={removePlan}
              />
            )}

            {/* Documents Section */}
            {activeSection === "documents" && (
              <div style={cardStyle}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "24px",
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
                        padding: "12px",
                        background:
                          "linear-gradient(135deg, #EF4444 0%, #F87171 100%)",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FileText size={24} color="white" />
                    </div>
                    <h2
                      style={{
                        fontSize: "24px",
                        fontWeight: "700",
                        color: "#1E293B",
                        margin: 0,
                      }}
                    >
                      Property Documents
                    </h2>
                  </div>
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "12px 20px",
                      background:
                        "linear-gradient(135deg, #EF4444 0%, #F87171 100%)",
                      color: "white",
                      border: "none",
                      borderRadius: "12px",
                      fontSize: "14px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Upload size={18} />
                    Upload Documents
                    <input
                      type="file"
                      multiple
                      onChange={handleDocumentUpload}
                      style={{ display: "none" }}
                      accept=".pdf,.doc,.docx"
                    />
                  </label>
                </div>

                <div style={{ display: "grid", gap: "12px" }}>
                  {documents.map((doc, index) => (
                    <div
                      key={index}
                      style={{
                        padding: "16px",
                        background: "rgba(239, 68, 68, 0.05)",
                        border: "2px solid rgba(239, 68, 68, 0.2)",
                        borderRadius: "12px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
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
                            padding: "10px",
                            background:
                              "linear-gradient(135deg, #EF4444 0%, #F87171 100%)",
                            borderRadius: "10px",
                          }}
                        >
                          <FileText size={20} color="white" />
                        </div>
                        <div>
                          <p
                            style={{
                              fontSize: "14px",
                              fontWeight: "600",
                              color: "#1E293B",
                              margin: 0,
                            }}
                          >
                            {doc.name}
                          </p>
                          <p
                            style={{
                              fontSize: "12px",
                              color: "#64748B",
                              margin: 0,
                            }}
                          >
                            {(doc.size / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeDocument(index)}
                        style={{
                          padding: "8px",
                          background: "transparent",
                          color: "#EF4444",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background =
                            "rgba(239, 68, 68, 0.1)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "transparent")
                        }
                      >
                        <X size={20} />
                      </button>
                    </div>
                  ))}

                  {documents.length === 0 && (
                    <div
                      style={{
                        padding: "40px",
                        textAlign: "center",
                        color: "#64748B",
                        background: "rgba(239, 68, 68, 0.05)",
                        borderRadius: "16px",
                        border: "2px dashed rgba(239, 68, 68, 0.3)",
                      }}
                    >
                      <FileText
                        size={48}
                        style={{ margin: "0 auto 16px", opacity: 0.5 }}
                      />
                      <p style={{ fontSize: "16px", fontWeight: "600" }}>
                        No documents uploaded yet
                      </p>
                      <p style={{ fontSize: "14px" }}>
                        Click "Upload Documents" to add property documents
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "16px",
                marginTop: "32px",
              }}
            >
              <button
                type="button"
                style={{
                  padding: "14px 32px",
                  background: "white",
                  color: "#64748B",
                  border: "2px solid #E2E8F0",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#F8FAFC";
                  e.currentTarget.style.borderColor = "#CBD5E1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.borderColor = "#E2E8F0";
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || !isFormValid()}
                style={{
                  padding: "14px 48px",
                  background:
                    submitting || !isFormValid()
                      ? "#94A3B8"
                      : "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor:
                    submitting || !isFormValid() ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  boxShadow:
                    submitting || !isFormValid()
                      ? "none"
                      : "0 8px 20px rgba(59, 130, 246, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  opacity: submitting || !isFormValid() ? 0.6 : 1,
                }}
                onMouseEnter={(e) => {
                  if (!submitting && isFormValid()) {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 12px 28px rgba(59, 130, 246, 0.4)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!submitting && isFormValid()) {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 20px rgba(59, 130, 246, 0.3)";
                  }
                }}
              >
                {submitting ? "Submitting..." : "Add Property"}
              </button>
            </div>
          </form>
        </div>

        {/* Success Modal */}
        {showSuccessModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.5)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
              padding: "20px",
            }}
            onClick={() => {
              setShowSuccessModal(false);
              window.location.reload();
            }}
          >
            <div
              style={{
                background: "white",
                borderRadius: "24px",
                padding: "48px",
                maxWidth: "500px",
                width: "100%",
                textAlign: "center",
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
                animation: "modalSlideIn 0.4s ease-out",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  background:
                    "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px",
                  animation: "checkmarkPop 0.6s ease-out 0.2s both",
                }}
              >
                <Check size={56} color="white" strokeWidth={3} />
              </div>

              <h2
                style={{
                  fontSize: "32px",
                  fontWeight: "800",
                  color: "#1E293B",
                  marginBottom: "12px",
                }}
              >
                Success!
              </h2>

              <p
                style={{
                  fontSize: "16px",
                  color: "#64748B",
                  marginBottom: "32px",
                  lineHeight: "1.6",
                }}
              >
                Your property has been successfully added to the listing. It
                will be visible to potential buyers shortly.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  justifyContent: "center",
                }}
              >
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    window.location.reload();
                  }}
                  style={{
                    padding: "14px 28px",
                    background:
                      "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
                    color: "white",
                    border: "none",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 16px rgba(59, 130, 246, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(59, 130, 246, 0.3)";
                  }}
                >
                  Add Another Property
                </button>

                <button
                  onClick={() =>
                    (window.location.href =
                      "/uponly_one_realestate_uat/inventory/propertyGrid")
                  }
                  style={{
                    padding: "14px 28px",
                    background: "white",
                    color: "#3B82F6",
                    border: "2px solid #3B82F6",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#EFF6FF";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "white";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  View All Properties
                </button>
              </div>
            </div>
          </div>
        )}

        <style>{`
          @keyframes modalSlideIn {
            from {
              opacity: 0;
              transform: translateY(-30px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          @keyframes checkmarkPop {
            0% {
              transform: scale(0);
              opacity: 0;
            }
            50% {
              transform: scale(1.1);
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}</style>
      </div>
    </DashboardLayout>
  );
};

// Image Upload Box Component
const ImageUploadBox = ({ file, onUpload, onRemove, label }) => {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  }, [file]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        paddingTop: "75%",
        background: preview ? `url(${preview})` : "rgba(59, 130, 246, 0.05)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        border: "2px dashed rgba(59, 130, 246, 0.3)",
        borderRadius: "16px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.3s ease",
      }}
    >
      {!preview ? (
        <label
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <Upload size={32} color="#3B82F6" style={{ marginBottom: "8px" }} />
          <p
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#3B82F6",
              margin: 0,
            }}
          >
            {label}
          </p>
          <p
            style={{ fontSize: "12px", color: "#64748B", margin: "4px 0 0 0" }}
          >
            Click to upload
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={onUpload}
            style={{ display: "none" }}
          />
        </label>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <button
            type="button"
            onClick={onRemove}
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              padding: "8px",
              background: "rgba(239, 68, 68, 0.9)",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
              zIndex: 10,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#EF4444")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(239, 68, 68, 0.9)")
            }
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default AddPropertyPage;
