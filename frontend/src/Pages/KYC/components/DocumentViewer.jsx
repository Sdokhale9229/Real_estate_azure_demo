// components/DocumentViewer.jsx
import React from "react";
import {
  X,
  FileText,
  Download,
  Eye,
  Shield,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { theme } from "../utils/theme";
import { getDocumentIcon } from "../utils/helpers";

export const DocumentViewer = ({ open, onClose, document, kycData }) => {
  if (!open || !document || !kycData) return null;

  console.log("Document Data:", document);

  const Icon = getDocumentIcon(document.type);
  const isVerified = document.data.status === "Verified";
  const hasIssues =
    document.data.status === "Issues Found" ||
    document.data.status === "Not Readable";

  // Construct the full file URL
  const baseUrl =
    "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/";
  const fileUrl = baseUrl + document.data.file_path;

  // Handle view document
  const handleViewDocument = () => {
    try {
      // Open document in new tab/window
      window.open(fileUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("Error opening document:", error);
      alert("Unable to open document. Please try downloading instead.");
    }
  };

  // Handle download document
  const handleDownloadDocument = () => {
    try {
      // Create a temporary anchor element for direct download
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = document.data.file_name || "document.pdf";
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading document:", error);
      // If direct download fails, open in new tab as fallback
      try {
        window.open(fileUrl, "_blank", "noopener,noreferrer");
      } catch (fallbackError) {
        console.error("Fallback also failed:", fallbackError);
        alert(
          "Unable to download document. Please try copying the URL and downloading manually."
        );
      }
    }
  };

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1100,
    backdropFilter: "blur(8px)",
  };

  const modalStyle = {
    background: "white",
    borderRadius: "20px",
    padding: "32px",
    maxWidth: "600px",
    width: "90%",
    maxHeight: "80vh",
    overflow: "auto",
    boxShadow: "0 24px 48px rgba(0,0,0,0.2)",
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: `linear-gradient(135deg, ${theme.colors.primary}15 0%, ${theme.colors.primary}05 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon
                style={{
                  height: "28px",
                  width: "28px",
                  color: theme.colors.primary,
                }}
              />
            </div>
            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: "20px",
                  fontWeight: "600",
                  color: theme.colors.text.primary,
                }}
              >
                {document.type}
              </h3>
              <p
                style={{
                  margin: "4px 0 0 0",
                  color: theme.colors.text.secondary,
                  fontSize: "14px",
                }}
              >
                {kycData.customerName} • {kycData.leadId}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: theme.colors.background.secondary,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = theme.colors.background.hover;
              e.currentTarget.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background =
                theme.colors.background.secondary;
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <X
              style={{
                height: "20px",
                width: "20px",
                color: theme.colors.text.secondary,
              }}
            />
          </button>
        </div>

        <div
          style={{
            padding: "32px",
            borderRadius: "16px",
            background: `linear-gradient(135deg, ${theme.colors.background.secondary} 0%, ${theme.colors.background.primary} 100%)`,
            border: `1px solid ${theme.colors.border}`,
            marginBottom: "24px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "20px",
              backgroundColor: isVerified
                ? theme.colors.success + "15"
                : hasIssues
                ? theme.colors.error + "15"
                : theme.colors.warning + "15",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
            }}
          >
            <FileText
              style={{
                height: "40px",
                width: "40px",
                color: isVerified
                  ? theme.colors.success
                  : hasIssues
                  ? theme.colors.error
                  : theme.colors.warning,
              }}
            />
          </div>

          <h4
            style={{
              margin: "0 0 8px 0",
              fontSize: "18px",
              fontWeight: "600",
              color: theme.colors.text.primary,
            }}
          >
            {document.data.file_name || document.data.name}
          </h4>

          <p
            style={{
              margin: "0 0 20px 0",
              color: theme.colors.text.secondary,
              fontSize: "14px",
            }}
          >
            Size: {document.data.file_size || document.data.size}
          </p>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "10px",
              fontSize: "13px",
              fontWeight: "600",
              backgroundColor: isVerified
                ? theme.colors.success + "15"
                : hasIssues
                ? theme.colors.error + "15"
                : theme.colors.warning + "15",
              color: isVerified
                ? theme.colors.success
                : hasIssues
                ? theme.colors.error
                : theme.colors.warning,
            }}
          >
            {isVerified ? (
              <CheckCircle style={{ height: "16px", width: "16px" }} />
            ) : hasIssues ? (
              <AlertCircle style={{ height: "16px", width: "16px" }} />
            ) : (
              <Shield style={{ height: "16px", width: "16px" }} />
            )}
            {document.data.status}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <button
            onClick={handleViewDocument}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 28px",
              background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "0 4px 12px rgba(110, 118, 229, 0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 6px 20px rgba(110, 118, 229, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(110, 118, 229, 0.3)";
            }}
          >
            <Eye style={{ height: "16px", width: "16px" }} />
            View Document
          </button>

          <button
            onClick={handleDownloadDocument}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 28px",
              backgroundColor: "white",
              color: theme.colors.primary,
              border: `2px solid ${theme.colors.primary}`,
              borderRadius: "12px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor =
                theme.colors.primary + "10";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <Download style={{ height: "16px", width: "16px" }} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
};
