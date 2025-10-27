import React, { useState, useEffect } from "react";
import { Image, Upload, X } from "lucide-react";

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

const PropertyImagesSection = ({ images, handleImageUpload, removeImage }) => {
  const cardStyle = {
    background: "white",
    borderRadius: "24px",
    padding: "40px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
    border: "1px solid #F1F5F9",
    transition: "all 0.3s ease",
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
            background: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 24px rgba(245, 158, 11, 0.3)",
          }}
        >
          <Image size={28} color="white" strokeWidth={2.5} />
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
            Property Images
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#64748B",
              margin: "4px 0 0 0",
            }}
          >
            Upload high-quality images to showcase your property
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gap: "32px" }}>
        {/* Cover Photo */}
        <div>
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
                    "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
                  borderRadius: "2px",
                }}
              ></span>
              Cover Photo *
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "#64748B",
                margin: 0,
              }}
            >
              This will be the main image displayed for your property
            </p>
          </div>
          <div style={{ maxWidth: "600px" }}>
            <ImageUploadBox
              file={images.coverphoto}
              onUpload={handleImageUpload("coverphoto")}
              onRemove={() => removeImage("coverphoto")}
              label="Upload Cover Photo"
            />
          </div>
        </div>

        {/* Gallery */}
        <div>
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
                    "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
                  borderRadius: "2px",
                }}
              ></span>
              Gallery Images
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "#64748B",
                margin: 0,
              }}
            >
              Add multiple images to create an attractive gallery
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {images.gallery.map((file, index) => (
              <ImageUploadBox
                key={index}
                file={file}
                onUpload={handleImageUpload("gallery", index)}
                onRemove={() => removeImage("gallery", index)}
                label={`Gallery ${index + 1}`}
              />
            ))}
            {/* Add New Image Button */}
            <div
              onClick={() =>
                handleImageUpload(
                  "gallery",
                  images.gallery.length
                )({ target: { files: [] } })
              }
              style={{
                position: "relative",
                width: "100%",
                paddingTop: "75%",
                background: "rgba(139, 92, 246, 0.05)",
                border: "2px dashed rgba(139, 92, 246, 0.3)",
                borderRadius: "16px",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(139, 92, 246, 0.1)";
                e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(139, 92, 246, 0.05)";
                e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.3)";
              }}
            >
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
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background:
                      "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "12px",
                  }}
                >
                  <Upload size={24} color="white" />
                </div>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#8B5CF6",
                    margin: 0,
                  }}
                >
                  Add More Images
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload("gallery", images.gallery.length)}
                  style={{ display: "none" }}
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyImagesSection;
