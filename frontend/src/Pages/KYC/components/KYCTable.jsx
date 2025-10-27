import React, { useState } from "react";
import {
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Activity,
  Shield,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { theme } from "../utils/theme";
import { getStatusConfig, getPriorityConfig } from "../utils/helpers";

const TableRow = ({ kyc, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);
  const statusConfig = getStatusConfig(kyc.status);
  const priorityConfig = getPriorityConfig(kyc.priority);

  const completionPercentage =
    kyc.totalDocuments > 0
      ? (kyc.verifiedDocuments / kyc.totalDocuments) * 100
      : 0;

  return (
    <tr
      style={{
        borderBottom: `1px solid ${theme.colors.border}`,
        transition: "all 0.2s",
        backgroundColor: isHovered
          ? theme.colors.background.hover
          : "transparent",
        cursor: "pointer",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(kyc)}
    >
      <td style={{ padding: "20px 16px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              fontWeight: "600",
              boxShadow: "0 4px 12px rgba(110, 118, 229, 0.2)",
              flexShrink: 0,
            }}
          >
            {kyc.customerName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div
              style={{
                fontSize: "15px",
                fontWeight: "600",
                marginBottom: "4px",
                color: theme.colors.text.primary,
              }}
            >
              {kyc.customerName}
            </div>
            <div
              style={{
                fontSize: "13px",
                color: theme.colors.text.secondary,
              }}
            >
              {kyc.email}
            </div>
          </div>
        </div>
      </td>

      <td style={{ padding: "20px 16px" }}>
        <div>
          <div
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: theme.colors.primary,
              marginBottom: "4px",
              fontFamily: "monospace",
            }}
          >
            {kyc.leadId}
          </div>
          <div
            style={{
              fontSize: "13px",
              color: theme.colors.text.secondary,
            }}
          >
            {kyc.phone}
          </div>
        </div>
      </td>

      <td style={{ padding: "20px 16px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 14px",
            borderRadius: "10px",
            fontSize: "13px",
            fontWeight: "600",
            backgroundColor: statusConfig.backgroundColor,
            color: statusConfig.color,
            border: `1px solid ${statusConfig.borderColor}`,
            boxShadow: `0 2px 8px ${statusConfig.color}20`,
          }}
        >
          <statusConfig.icon style={{ height: "14px", width: "14px" }} />
          {kyc.status}
        </div>
      </td>

      <td style={{ padding: "20px 16px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 12px",
            borderRadius: "8px",
            fontSize: "13px",
            fontWeight: "600",
            backgroundColor: priorityConfig.backgroundColor,
            color: priorityConfig.color,
          }}
        >
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: priorityConfig.color,
            }}
          />
          {kyc.priority}
        </div>
      </td>

      <td style={{ padding: "20px 16px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: `conic-gradient(${
                kyc.riskScore >= 80
                  ? theme.colors.success
                  : kyc.riskScore >= 60
                  ? theme.colors.warning
                  : theme.colors.error
              } ${kyc.riskScore * 3.6}deg, ${
                theme.colors.background.secondary
              } 0deg)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: "700",
                color:
                  kyc.riskScore >= 80
                    ? theme.colors.success
                    : kyc.riskScore >= 60
                    ? theme.colors.warning
                    : theme.colors.error,
              }}
            >
              {kyc.riskScore}
            </div>
          </div>
        </div>
      </td>

      <td style={{ padding: "20px 16px" }}>
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "6px",
            }}
          >
            <span
              style={{
                fontSize: "13px",
                fontWeight: "600",
                color: theme.colors.text.primary,
              }}
            >
              {kyc.verifiedDocuments}/{kyc.totalDocuments} Documents
            </span>
          </div>
          <div
            style={{
              width: "100px",
              height: "6px",
              backgroundColor: theme.colors.background.secondary,
              borderRadius: "3px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${completionPercentage}%`,
                background: `linear-gradient(90deg, ${theme.colors.success} 0%, ${theme.colors.success}dd 100%)`,
                borderRadius: "3px",
                transition: "width 0.3s ease",
              }}
            />
          </div>
        </div>
      </td>

      <td style={{ padding: "20px 16px" }}>
        <div>
          <div
            style={{
              fontSize: "14px",
              fontWeight: "600",
              marginBottom: "2px",
              color: theme.colors.text.primary,
            }}
          >
            {new Date(kyc.submittedAt).toLocaleDateString()}
          </div>
          <div
            style={{
              fontSize: "12px",
              color: theme.colors.text.secondary,
            }}
          >
            {new Date(kyc.submittedAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </td>

      <td style={{ padding: "20px 16px" }}>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(kyc);
            }}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              backgroundColor: `${theme.colors.info}15`,
              color: theme.colors.info,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = theme.colors.info;
              e.currentTarget.style.color = "white";
              e.currentTarget.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = `${theme.colors.info}15`;
              e.currentTarget.style.color = theme.colors.info;
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <Eye style={{ height: "16px", width: "16px" }} />
          </button>
        </div>
      </td>
    </tr>
  );
};

export const KYCTable = ({
  data,
  loading,
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  onViewDetails,
  onPageChange,
}) => {
  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, totalCount);

  return (
    <div
      style={{
        background: "white",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: theme.shadows.md,
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                backgroundColor: theme.colors.background.secondary,
                borderBottom: `2px solid ${theme.colors.border}`,
              }}
            >
              {[
                "Customer",
                "Application ID",
                "Status",
                "Priority",
                "Risk Score",
                "Progress",
                "Submitted",
                "Actions",
              ].map((header) => (
                <th
                  key={header}
                  style={{
                    padding: "20px 16px",
                    textAlign: "left",
                    fontSize: "13px",
                    fontWeight: "700",
                    color: theme.colors.text.secondary,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((kyc) => (
              <TableRow key={kyc.id} kyc={kyc} onViewDetails={onViewDetails} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {data.length === 0 && !loading && (
        <div
          style={{
            textAlign: "center",
            padding: "80px 40px",
            backgroundColor: theme.colors.background.secondary,
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: theme.colors.primary + "15",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <Shield
              style={{
                height: "40px",
                width: "40px",
                color: theme.colors.primary,
              }}
            />
          </div>
          <h3
            style={{
              margin: "0 0 12px 0",
              fontSize: "20px",
              fontWeight: "600",
              color: theme.colors.text.primary,
            }}
          >
            No KYC Applications Found
          </h3>
          <p
            style={{
              margin: "0 0 24px 0",
              fontSize: "15px",
              color: theme.colors.text.secondary,
              maxWidth: "400px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Try adjusting your search criteria or check back later for new
            applications.
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          style={{
            padding: "24px",
            borderTop: `1px solid ${theme.colors.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: theme.colors.background.secondary,
          }}
        >
          <div
            style={{
              fontSize: "14px",
              color: theme.colors.text.secondary,
              fontWeight: "500",
            }}
          >
            Showing{" "}
            <span
              style={{ color: theme.colors.text.primary, fontWeight: "600" }}
            >
              {startIndex}-{endIndex}
            </span>{" "}
            of{" "}
            <span
              style={{ color: theme.colors.text.primary, fontWeight: "600" }}
            >
              {totalCount}
            </span>{" "}
            results
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={{
                padding: "10px 16px",
                backgroundColor:
                  currentPage === 1
                    ? theme.colors.background.secondary
                    : "white",
                color:
                  currentPage === 1
                    ? theme.colors.text.tertiary
                    : theme.colors.text.primary,
                border: `2px solid ${
                  currentPage === 1 ? theme.colors.border : theme.colors.border
                }`,
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (currentPage !== 1) {
                  e.currentTarget.style.borderColor = theme.colors.primary;
                  e.currentTarget.style.color = theme.colors.primary;
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== 1) {
                  e.currentTarget.style.borderColor = theme.colors.border;
                  e.currentTarget.style.color = theme.colors.text.primary;
                }
              }}
            >
              <ChevronLeft style={{ height: "16px", width: "16px" }} />
              Previous
            </button>

            {/* Page Numbers */}
            <div style={{ display: "flex", gap: "4px" }}>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={i}
                    onClick={() => onPageChange(pageNum)}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      backgroundColor:
                        currentPage === pageNum
                          ? `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`
                          : "white",
                      background:
                        currentPage === pageNum
                          ? `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`
                          : "white",
                      color:
                        currentPage === pageNum
                          ? "white"
                          : theme.colors.text.primary,
                      border:
                        currentPage === pageNum
                          ? "none"
                          : `2px solid ${theme.colors.border}`,
                      fontSize: "14px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      boxShadow:
                        currentPage === pageNum
                          ? "0 4px 12px rgba(110, 118, 229, 0.3)"
                          : "none",
                    }}
                    onMouseEnter={(e) => {
                      if (currentPage !== pageNum) {
                        e.currentTarget.style.borderColor =
                          theme.colors.primary;
                        e.currentTarget.style.color = theme.colors.primary;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (currentPage !== pageNum) {
                        e.currentTarget.style.borderColor = theme.colors.border;
                        e.currentTarget.style.color = theme.colors.text.primary;
                      }
                    }}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={{
                padding: "10px 16px",
                backgroundColor:
                  currentPage === totalPages
                    ? theme.colors.background.secondary
                    : "white",
                color:
                  currentPage === totalPages
                    ? theme.colors.text.tertiary
                    : theme.colors.text.primary,
                border: `2px solid ${
                  currentPage === totalPages
                    ? theme.colors.border
                    : theme.colors.border
                }`,
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (currentPage !== totalPages) {
                  e.currentTarget.style.borderColor = theme.colors.primary;
                  e.currentTarget.style.color = theme.colors.primary;
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== totalPages) {
                  e.currentTarget.style.borderColor = theme.colors.border;
                  e.currentTarget.style.color = theme.colors.text.primary;
                }
              }}
            >
              Next
              <ChevronRight style={{ height: "16px", width: "16px" }} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
