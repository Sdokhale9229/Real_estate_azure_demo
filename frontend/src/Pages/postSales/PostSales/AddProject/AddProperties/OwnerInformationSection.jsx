import React, { useState, useEffect } from "react";
import { User, Upload, X } from "lucide-react";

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

const OwnerInformationSection = ({
  formData,
  handleInputChange,
  images,
  handleImageUpload,
  removeImage,
}) => {
  const cardStyle = {
    background: "white",
    borderRadius: "24px",
    padding: "40px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
    border: "1px solid #F1F5F9",
    transition: "all 0.3s ease",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
    marginBottom: "10px",
    letterSpacing: "0.3px",
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    fontSize: "15px",
    border: "2px solid #E2E8F0",
    borderRadius: "12px",
    outline: "none",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    backgroundColor: "#FAFBFC",
  };

  const inputFocusStyle = {
    borderColor: "#10B981",
    boxShadow: "0 0 0 4px rgba(16, 185, 129, 0.1)",
    backgroundColor: "white",
  };

  return (
    <div style={cardStyle}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "36px",
          paddingBottom: "24px",
          borderBottom: "2px solid #F1F5F9",
        }}
      >
        <div
          style={{
            padding: "16px",
            background: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 24px rgba(16, 185, 129, 0.3)",
          }}
        >
          <User size={28} color="white" strokeWidth={2.5} />
        </div>
        <div>
          <h2
            style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#0F172A",
              margin: 0,
              letterSpacing: "-0.5px",
            }}
          >
            Owner Information
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#64748B",
              margin: "4px 0 0 0",
            }}
          >
            Provide contact details of the property owner
          </p>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
        }}
      >
        {/* Owner Photo */}
        <div style={{ gridColumn: "1 / -1" }}>
          <div style={{ marginBottom: "12px" }}>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "700",
                color: "#1E293B",
                margin: "0 0 4px 0",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  width: "4px",
                  height: "20px",
                  background:
                    "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
                  borderRadius: "2px",
                }}
              ></span>
              Owner Photo
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "#64748B",
                margin: 0,
              }}
            >
              Upload a professional photo of the property owner
            </p>
          </div>
          <div style={{ maxWidth: "400px" }}>
            <ImageUploadBox
              file={images.ownerphoto}
              onUpload={handleImageUpload("ownerphoto")}
              onRemove={() => removeImage("ownerphoto")}
              label="Upload Owner Photo"
            />
          </div>
        </div>

        {/* Contact Details Section */}
        <div style={{ gridColumn: "1 / -1", marginTop: "12px" }}>
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "700",
              color: "#1E293B",
              margin: "0 0 20px 0",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span
              style={{
                width: "4px",
                height: "20px",
                background: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
                borderRadius: "2px",
              }}
            ></span>
            Contact Details
          </h3>
        </div>

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>Owner Name *</label>
          <input
            type="text"
            name="owner_name"
            value={formData.owner_name}
            onChange={handleInputChange}
            placeholder="e.g., John Doe"
            style={inputStyle}
            required
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = "#E2E8F0";
              e.target.style.boxShadow = "none";
              e.target.style.backgroundColor = "#FAFBFC";
            }}
          />
        </div>

        <div>
          <label style={labelStyle}>Owner Mobile Number *</label>
          <input
            type="tel"
            name="owner_mobile_number"
            value={formData.owner_mobile_number}
            onChange={handleInputChange}
            placeholder="e.g., +91 98765 43210"
            style={inputStyle}
            required
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = "#E2E8F0";
              e.target.style.boxShadow = "none";
              e.target.style.backgroundColor = "#FAFBFC";
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default OwnerInformationSection;
