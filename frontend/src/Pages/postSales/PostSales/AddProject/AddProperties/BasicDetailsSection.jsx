import React from "react";
import { Building, Check } from "lucide-react";

const BasicDetailsSection = ({
  formData,
  handleInputChange,
  handleMultiSelect,
  dropdownData,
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
    borderColor: "#3B82F6",
    boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.1)",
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
            background: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)",
          }}
        >
          <Building size={28} color="white" strokeWidth={2.5} />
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
            Basic Details
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#64748B",
              margin: "4px 0 0 0",
            }}
          >
            Enter the fundamental property information
          </p>
        </div>
      </div>

      {/* Form Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
        }}
      >
        {/* Property Name */}
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>Property Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter property name"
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

        {/* Description */}
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Describe your property in detail..."
            style={{
              ...inputStyle,
              minHeight: "120px",
              resize: "vertical",
              lineHeight: "1.6",
            }}
            required
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = "#E2E8F0";
              e.target.style.boxShadow = "none";
              e.target.style.backgroundColor = "#FAFBFC";
            }}
          />
        </div>

        {/* Category & Type */}
        <div>
          <label style={labelStyle}>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            style={{ ...inputStyle, cursor: "pointer" }}
            required
          >
            <option value="">Select Category</option>
            {dropdownData?.property_category.map((cat) => (
              <option key={cat.name} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={labelStyle}>Type *</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleInputChange}
            style={{ ...inputStyle, cursor: "pointer" }}
            required
          >
            <option value="">Select Type</option>
            {dropdownData?.property_type.map((type) => (
              <option key={type.name} value={type.name}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        {/* Location Section */}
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
                background: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
                borderRadius: "2px",
              }}
            ></span>
            Location Details
          </h3>
        </div>

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>Country *</label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            placeholder="e.g., India"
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

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>State *</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleInputChange}
            placeholder="e.g., Maharashtra"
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
          <label style={labelStyle}>City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            placeholder="e.g., Mumbai"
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

        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>Address *</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            placeholder="Complete street address"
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

        {/* Property Specifications */}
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
            Property Specifications
          </h3>
        </div>

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>Size (sq ft) *</label>
          <input
            type="number"
            name="size"
            value={formData.size}
            onChange={handleInputChange}
            placeholder="e.g., 2000"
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

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>Year Built *</label>
          <input
            type="number"
            name="year_built"
            value={formData.year_built}
            onChange={handleInputChange}
            placeholder="e.g., 2023"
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
          <label style={labelStyle}>Parking Available</label>
          <select
            name="parking_available"
            value={formData.parking_available}
            onChange={handleInputChange}
            style={{ ...inputStyle, cursor: "pointer" }}
          >
            <option value="0">No</option>
            <option value="1">Yes</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Project Status *</label>
          <select
            name="project_status"
            value={formData.project_status}
            onChange={handleInputChange}
            style={{ ...inputStyle, cursor: "pointer" }}
            required
          >
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
            <option value="Upcoming">Upcoming</option>
          </select>
        </div>

        {/* Area Range */}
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
                background: "linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)",
                borderRadius: "2px",
              }}
            ></span>
            Area & Pricing Range
          </h3>
        </div>

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>Min Area (sq ft) *</label>
          <input
            type="number"
            name="areamin"
            value={formData.areamin}
            onChange={handleInputChange}
            placeholder="e.g., 800"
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

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>Max Area (sq ft) *</label>
          <input
            type="number"
            name="areamax"
            value={formData.areamax}
            onChange={handleInputChange}
            placeholder="e.g., 3000"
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
          <label style={labelStyle}>Min Cost (₹) *</label>
          <input
            type="number"
            name="costmin"
            value={formData.costmin}
            onChange={handleInputChange}
            placeholder="e.g., 5000000"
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
          <label style={labelStyle}>Max Cost (₹) *</label>
          <input
            type="number"
            name="costmax"
            value={formData.costmax}
            onChange={handleInputChange}
            placeholder="e.g., 15000000"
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

        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>RERA Number</label>
          <input
            type="text"
            name="rera_number"
            value={formData.rera_number}
            onChange={handleInputChange}
            placeholder="e.g., P51800000000"
            style={inputStyle}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = "#E2E8F0";
              e.target.style.boxShadow = "none";
              e.target.style.backgroundColor = "#FAFBFC";
            }}
          />
        </div>

        {/* Configuration */}
        <div style={{ gridColumn: "1 / -1", marginTop: "12px" }}>
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "700",
              color: "#1E293B",
              margin: "0 0 12px 0",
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
            Configuration
          </h3>
          <p
            style={{
              fontSize: "13px",
              color: "#64748B",
              margin: "0 0 16px 0",
            }}
          >
            Select all applicable configurations
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            {dropdownData?.configuration.map((config) => (
              <button
                key={config.name}
                type="button"
                onClick={() => handleMultiSelect("configuration", config.name)}
                style={{
                  padding: "12px 20px",
                  background: formData.configuration.includes(config.name)
                    ? "linear-gradient(135deg, #10B981 0%, #34D399 100%)"
                    : "white",
                  color: formData.configuration.includes(config.name)
                    ? "white"
                    : "#64748B",
                  border: "2px solid",
                  borderColor: formData.configuration.includes(config.name)
                    ? "#10B981"
                    : "#E2E8F0",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.3s ease",
                  boxShadow: formData.configuration.includes(config.name)
                    ? "0 4px 12px rgba(16, 185, 129, 0.3)"
                    : "none",
                }}
                onMouseEnter={(e) => {
                  if (!formData.configuration.includes(config.name)) {
                    e.target.style.borderColor = "#CBD5E1";
                    e.target.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!formData.configuration.includes(config.name)) {
                    e.target.style.borderColor = "#E2E8F0";
                    e.target.style.transform = "translateY(0)";
                  }
                }}
              >
                {formData.configuration.includes(config.name) && (
                  <Check size={16} strokeWidth={3} />
                )}
                {config.name}
              </button>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div style={{ gridColumn: "1 / -1", marginTop: "12px" }}>
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "700",
              color: "#1E293B",
              margin: "0 0 12px 0",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span
              style={{
                width: "4px",
                height: "20px",
                background: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
                borderRadius: "2px",
              }}
            ></span>
            Amenities
          </h3>
          <p
            style={{
              fontSize: "13px",
              color: "#64748B",
              margin: "0 0 16px 0",
            }}
          >
            Choose amenities available at the property
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            {dropdownData?.amenities.map((amenity) => (
              <button
                key={amenity.name}
                type="button"
                onClick={() => handleMultiSelect("amenities", amenity.name)}
                style={{
                  padding: "12px 20px",
                  background: formData.amenities.includes(amenity.name)
                    ? "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)"
                    : "white",
                  color: formData.amenities.includes(amenity.name)
                    ? "white"
                    : "#64748B",
                  border: "2px solid",
                  borderColor: formData.amenities.includes(amenity.name)
                    ? "#8B5CF6"
                    : "#E2E8F0",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.3s ease",
                  boxShadow: formData.amenities.includes(amenity.name)
                    ? "0 4px 12px rgba(139, 92, 246, 0.3)"
                    : "none",
                }}
                onMouseEnter={(e) => {
                  if (!formData.amenities.includes(amenity.name)) {
                    e.target.style.borderColor = "#CBD5E1";
                    e.target.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!formData.amenities.includes(amenity.name)) {
                    e.target.style.borderColor = "#E2E8F0";
                    e.target.style.transform = "translateY(0)";
                  }
                }}
              >
                {formData.amenities.includes(amenity.name) && (
                  <Check size={16} strokeWidth={3} />
                )}
                {amenity.name}
              </button>
            ))}
          </div>
        </div>

        {/* Social Media Links */}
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
                background: "linear-gradient(135deg, #EC4899 0%, #F472B6 100%)",
                borderRadius: "2px",
              }}
            ></span>
            Social Media Links
          </h3>
        </div>

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>Facebook URL</label>
          <input
            type="url"
            name="facebook_url"
            value={formData.facebook_url}
            onChange={handleInputChange}
            placeholder="https://facebook.com/..."
            style={inputStyle}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = "#E2E8F0";
              e.target.style.boxShadow = "none";
              e.target.style.backgroundColor = "#FAFBFC";
            }}
          />
        </div>

        <div style={{ marginRight: "1rem" }}>
          <label style={labelStyle}>Instagram URL</label>
          <input
            type="url"
            name="instagram_url"
            value={formData.instagram_url}
            onChange={handleInputChange}
            placeholder="https://instagram.com/..."
            style={inputStyle}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => {
              e.target.style.borderColor = "#E2E8F0";
              e.target.style.boxShadow = "none";
              e.target.style.backgroundColor = "#FAFBFC";
            }}
          />
        </div>

        <div>
          <label style={labelStyle}>WhatsApp URL</label>
          <input
            type="url"
            name="whatsapp_url"
            value={formData.whatsapp_url}
            onChange={handleInputChange}
            placeholder="https://wa.me/..."
            style={inputStyle}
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

export default BasicDetailsSection;
