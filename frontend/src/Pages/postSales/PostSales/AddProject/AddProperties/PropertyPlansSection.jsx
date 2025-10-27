import React from "react";
import { FileText, Plus, X } from "lucide-react";

const PropertyPlansSection = ({ plans, addPlan, updatePlan, removePlan }) => {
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
    borderColor: "#8B5CF6",
    boxShadow: "0 0 0 4px rgba(139, 92, 246, 0.1)",
    backgroundColor: "white",
  };

  return (
    <div style={cardStyle}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "36px",
          paddingBottom: "24px",
          borderBottom: "2px solid #F1F5F9",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              padding: "16px",
              background: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 24px rgba(139, 92, 246, 0.3)",
            }}
          >
            <FileText size={28} color="white" strokeWidth={2.5} />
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
              Property Plans
            </h2>
            <p
              style={{
                fontSize: "14px",
                color: "#64748B",
                margin: "4px 0 0 0",
              }}
            >
              Upload floor plans and layout documents
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={addPlan}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "14px 24px",
            background: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(139, 92, 246, 0.3)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 6px 16px rgba(139, 92, 246, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 4px 12px rgba(139, 92, 246, 0.3)";
          }}
        >
          <Plus size={20} strokeWidth={2.5} />
          Add Plan
        </button>
      </div>

      <div style={{ display: "grid", gap: "20px" }}>
        {plans.map((plan, index) => (
          <div
            key={index}
            style={{
              padding: "24px",
              background: "rgba(139, 92, 246, 0.03)",
              border: "2px solid rgba(139, 92, 246, 0.15)",
              borderRadius: "16px",
              display: "flex",
              gap: "20px",
              alignItems: "flex-start",
              transition: "all 0.3s ease",
            }}
          >
            <div style={{ marginRight: "1rem" }}>
              <label style={labelStyle}>Plan Name</label>
              <input
                type="text"
                value={plan.name}
                onChange={(e) => updatePlan(index, "name", e.target.value)}
                placeholder="e.g., Floor Plan A"
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => {
                  e.target.style.borderColor = "#E2E8F0";
                  e.target.style.boxShadow = "none";
                  e.target.style.backgroundColor = "#FAFBFC";
                }}
              />
            </div>
            <div style={{ flex: "2" }}>
              <label style={labelStyle}>Plan File (PDF)</label>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <label
                  style={{
                    flex: "1",
                    padding: "14px 16px",
                    fontSize: "15px",
                    border: "2px solid #E2E8F0",
                    borderRadius: "12px",
                    backgroundColor: "#FAFBFC",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#8B5CF6";
                    e.currentTarget.style.backgroundColor = "white";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E2E8F0";
                    e.currentTarget.style.backgroundColor = "#FAFBFC";
                  }}
                >
                  <span
                    style={{
                      color: plan.file ? "#10B981" : "#64748B",
                      fontSize: "14px",
                      fontWeight: plan.file ? "600" : "400",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {plan.file ? (
                      <>
                        <FileText size={16} />
                        {plan.file.name}
                      </>
                    ) : (
                      "Choose File"
                    )}
                  </span>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) =>
                      updatePlan(index, "file", e.target.files[0])
                    }
                    style={{ display: "none" }}
                  />
                </label>
              </div>
            </div>
            <div style={{ paddingTop: "30px" }}>
              <button
                type="button"
                onClick={() => removePlan(index)}
                style={{
                  padding: "14px",
                  background: "#EF4444",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease",
                  boxShadow: "0 2px 8px rgba(239, 68, 68, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#DC2626";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(239, 68, 68, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#EF4444";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 8px rgba(239, 68, 68, 0.3)";
                }}
              >
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        ))}

        {plans.length === 0 && (
          <div
            style={{
              padding: "60px 40px",
              textAlign: "center",
              color: "#64748B",
              background: "rgba(139, 92, 246, 0.03)",
              borderRadius: "16px",
              border: "2px dashed rgba(139, 92, 246, 0.25)",
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                margin: "0 auto 20px",
                background: "rgba(139, 92, 246, 0.1)",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FileText size={40} color="#8B5CF6" strokeWidth={2} />
            </div>
            <p
              style={{
                fontSize: "18px",
                fontWeight: "600",
                color: "#334155",
                margin: "0 0 8px 0",
              }}
            >
              No plans added yet
            </p>
            <p
              style={{
                fontSize: "14px",
                color: "#64748B",
                margin: 0,
              }}
            >
              Click "Add Plan" to upload property floor plans and layout
              documents
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyPlansSection;
