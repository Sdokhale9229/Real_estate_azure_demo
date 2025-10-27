import React, { useState, useEffect, useCallback } from "react";
import {
  X,
  FileText,
  MessageCircle,
  Calendar,
  Shield,
  User,
  Clock,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Paperclip,
} from "lucide-react";
import { theme } from "../utils/theme";
import { getStatusConfig, getDocumentIcon } from "../utils/helpers";
import { kycApi } from "../services/kycApi";
import { DocumentViewer } from "./DocumentViewer";
import { CommentModal } from "./CommentModal";
import { ActionModal } from "./ActionModal";

export const DetailModal = ({
  open,
  onClose,
  kycData,
  onStatusChange,
  onCommentAdd,
}) => {
  if (!open || !kycData) return null;

  const [activeTab, setActiveTab] = useState(0);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [documentViewerOpen, setDocumentViewerOpen] = useState(false);
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [commentModalOpen, setCommentModalOpen] = useState(false);
  const [currentAction, setCurrentAction] = useState("");
  const [detailData, setDetailData] = useState(null);
  const [loading, setLoading] = useState(false);

  const statusConfig = getStatusConfig(kycData.status);
  const isActionable =
    kycData.status === "Pending" || kycData.status === "Under Review";

  useEffect(() => {
    if (open && kycData?.id) {
      setLoading(true);
      kycApi
        .getKYCDetails(kycData.id)
        .then((data) => {
          setDetailData(data);
        })
        .catch((error) => {
          console.error("Error fetching KYC details:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [open, kycData?.id]);

  const handleDocumentClick = useCallback((docType, docData) => {
    setSelectedDocument({ type: docType, data: docData });
    setDocumentViewerOpen(true);
  }, []);

  const handleAction = useCallback((action) => {
    setCurrentAction(action);
    setActionModalOpen(true);
  }, []);

  const tabs = [
    {
      label: "Documents",
      icon: FileText,
      count: detailData?.documents?.length || 0,
    },
    {
      label: "Comments",
      icon: MessageCircle,
      count: detailData?.comments?.length || 0,
    },
    { label: "Timeline", icon: Calendar },
  ];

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
    zIndex: 1000,
    backdropFilter: "blur(8px)",
  };

  const modalStyle = {
    background: "white",
    borderRadius: "24px",
    maxWidth: "1000px",
    width: "95%",
    height: "90vh",
    overflow: "hidden",
    boxShadow: "0 24px 48px rgba(0,0,0,0.2)",
    position: "relative",
  };

  return (
    <>
      <div style={overlayStyle} onClick={onClose}>
        <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div
            style={{
              background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
              padding: "32px",
              color: "white",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Background decoration */}
            <div
              style={{
                position: "absolute",
                top: "-50%",
                right: "-20%",
                width: "400px",
                height: "400px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                filter: "blur(100px)",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                position: "relative",
                zIndex: 1,
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "20px" }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "20px",
                    backgroundColor: "rgba(255,255,255,0.2)",
                    backdropFilter: "blur(10px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    fontWeight: "700",
                    border: "2px solid rgba(255,255,255,0.3)",
                  }}
                >
                  {kycData.customerName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "24px",
                      fontWeight: "700",
                      letterSpacing: "-0.5px",
                    }}
                  >
                    {kycData.customerName}
                  </h2>
                  <p
                    style={{
                      margin: "6px 0",
                      opacity: 0.9,
                      fontSize: "15px",
                    }}
                  >
                    {kycData.leadId} • {kycData.email} • {kycData.phone}
                  </p>
                  <div
                    style={{ display: "flex", gap: "12px", marginTop: "12px" }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "6px 12px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        fontWeight: "600",
                        backgroundColor: "rgba(255,255,255,0.2)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255,255,255,0.3)",
                      }}
                    >
                      <statusConfig.icon
                        style={{ height: "14px", width: "14px" }}
                      />
                      {kycData.status}
                    </span>
                    <span
                      style={{
                        padding: "6px 12px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        fontWeight: "600",
                        backgroundColor:
                          kycData.riskScore >= 80
                            ? "rgba(16, 185, 129, 0.2)"
                            : kycData.riskScore >= 60
                            ? "rgba(245, 158, 11, 0.2)"
                            : "rgba(239, 68, 68, 0.2)",
                        border: "1px solid rgba(255,255,255,0.3)",
                      }}
                    >
                      <Shield
                        style={{
                          height: "14px",
                          width: "14px",
                          display: "inline",
                          marginRight: "4px",
                        }}
                      />
                      Risk Score: {kycData.riskScore}/100
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(10px)",
                  border: "none",
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.3)";
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <X style={{ height: "24px", width: "24px" }} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div
            style={{
              backgroundColor: theme.colors.background.secondary,
              borderBottom: `1px solid ${theme.colors.border}`,
              display: "flex",
              padding: "0 32px",
            }}
          >
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "20px 24px",
                  background: "none",
                  border: "none",
                  borderBottom:
                    activeTab === index
                      ? `3px solid ${theme.colors.primary}`
                      : "3px solid transparent",
                  color:
                    activeTab === index
                      ? theme.colors.primary
                      : theme.colors.text.secondary,
                  fontSize: "15px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  position: "relative",
                }}
              >
                <tab.icon style={{ height: "18px", width: "18px" }} />
                {tab.label}
                {tab.count !== undefined && tab.count > 0 && (
                  <span
                    style={{
                      backgroundColor:
                        activeTab === index
                          ? theme.colors.primary
                          : theme.colors.text.tertiary,
                      color: "white",
                      fontSize: "11px",
                      padding: "2px 6px",
                      borderRadius: "10px",
                      fontWeight: "600",
                    }}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div
            style={{
              height: "300px",
              // maxHeight: "250px",
              overflow: "auto",
              padding: "32px",
              backgroundColor: theme.colors.background.primary,
              paddingBottom: "4rem",
            }}
          >
            {loading ? (
              <div style={{ textAlign: "center", padding: "60px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    border: `4px solid ${theme.colors.border}`,
                    borderTop: `4px solid ${theme.colors.primary}`,
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                    margin: "0 auto 20px",
                  }}
                />
                <p style={{ color: theme.colors.text.secondary }}>
                  Loading details...
                </p>
              </div>
            ) : (
              <>
                {/* Documents Tab */}
                {activeTab === 0 && (
                  <DocumentsTab
                    documents={detailData?.documents || []}
                    onDocumentClick={handleDocumentClick}
                  />
                )}

                {/* Comments Tab */}
                {activeTab === 1 && (
                  <CommentsTab comments={detailData?.comments || []} />
                )}

                {/* Timeline Tab */}
                {activeTab === 2 && (
                  <TimelineTab kycData={kycData} detailData={detailData} />
                )}
              </>
            )}
          </div>

          {/* Actions */}
          {isActionable && (
            <div
              style={{
                padding: "24px 32px",
                borderTop: `1px solid ${theme.colors.border}`,
                backgroundColor: theme.colors.background.secondary,
                display: "flex",
                gap: "12px",
                flexShrink: 0,
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
              }}
            >
              <button
                onClick={() => handleAction("approve")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 24px",
                  background: `linear-gradient(135deg, ${theme.colors.success} 0%, ${theme.colors.success}dd 100%)`,
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "15px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 20px rgba(16, 185, 129, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(16, 185, 129, 0.3)";
                }}
              >
                <CheckCircle style={{ height: "18px", width: "18px" }} />
                Approve KYC
              </button>

              <button
                onClick={() => handleAction("reject")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 24px",
                  background: `linear-gradient(135deg, ${theme.colors.error} 0%, ${theme.colors.error}dd 100%)`,
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "15px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 20px rgba(239, 68, 68, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(239, 68, 68, 0.3)";
                }}
              >
                <XCircle style={{ height: "18px", width: "18px" }} />
                Reject KYC
              </button>

              <button
                onClick={() => setCommentModalOpen(true)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 24px",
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
                  e.currentTarget.style.backgroundColor = theme.colors.primary;
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                  e.currentTarget.style.color = theme.colors.primary;
                }}
              >
                <MessageCircle style={{ height: "18px", width: "18px" }} />
                Add Comment
              </button>
            </div>
          )}
        </div>
      </div>

      <DocumentViewer
        open={documentViewerOpen}
        onClose={() => setDocumentViewerOpen(false)}
        document={selectedDocument}
        kycData={kycData}
      />

      <CommentModal
        open={commentModalOpen}
        onClose={() => setCommentModalOpen(false)}
        kycData={kycData}
        onSubmit={onCommentAdd}
      />

      <ActionModal
        open={actionModalOpen}
        onClose={() => setActionModalOpen(false)}
        kycData={kycData}
        action={currentAction}
        onSubmit={onStatusChange}
      />
    </>
  );
};

// Sub-components for tabs
const DocumentsTab = ({ documents, onDocumentClick }) => {
  if (documents.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "60px" }}>
        <FileText
          style={{
            height: "64px",
            width: "64px",
            color: theme.colors.text.tertiary,
            marginBottom: "20px",
          }}
        />
        <p style={{ color: theme.colors.text.secondary }}>
          No documents available
        </p>
      </div>
    );
  }

  return (
    <div>
      <h3
        style={{
          margin: "0 0 24px 0",
          fontSize: "18px",
          fontWeight: "600",
          color: theme.colors.text.primary,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <FileText style={{ height: "20px", width: "20px" }} />
        Document Verification
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {documents.map((doc) => {
          const Icon = getDocumentIcon(doc.document_type);
          const isVerified = doc.status === "Verified";
          const hasIssues =
            doc.status === "Issues Found" || doc.status === "Not Readable";

          return (
            <div
              key={doc.id}
              onClick={() => onDocumentClick(doc.document_type, doc)}
              style={{
                padding: "24px",
                borderRadius: "16px",
                cursor: "pointer",
                transition: "all 0.2s",
                backgroundColor: "white",
                border: `2px solid ${
                  isVerified
                    ? theme.colors.success + "30"
                    : hasIssues
                    ? theme.colors.error + "30"
                    : theme.colors.border
                }`,
                boxShadow: theme.shadows.sm,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = theme.shadows.lg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = theme.shadows.sm;
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    backgroundColor: `${theme.colors.primary}10`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon
                    style={{
                      height: "24px",
                      width: "24px",
                      color: theme.colors.primary,
                    }}
                  />
                </div>
                <span
                  style={{
                    padding: "6px 12px",
                    borderRadius: "8px",
                    fontSize: "12px",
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
                  {doc.status}
                </span>
              </div>

              <h4
                style={{
                  margin: "0 0 8px 0",
                  fontSize: "16px",
                  fontWeight: "600",
                  color: theme.colors.text.primary,
                }}
              >
                {doc.document_type}
              </h4>

              <p
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "13px",
                  color: theme.colors.text.secondary,
                  lineHeight: "1.4",
                }}
              >
                {doc.file_name}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: "12px",
                  color: theme.colors.text.tertiary,
                }}
              >
                <span>{doc.file_size}</span>
                <span>{new Date(doc.uploaded_at).toLocaleDateString()}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CommentsTab = ({ comments }) => {
  if (comments.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "60px" }}>
        <MessageCircle
          style={{
            height: "64px",
            width: "64px",
            color: theme.colors.text.tertiary,
            marginBottom: "20px",
          }}
        />
        <p style={{ color: theme.colors.text.secondary }}>No comments yet</p>
      </div>
    );
  }

  return (
    <div>
      <h3
        style={{
          margin: "0 0 24px 0",
          fontSize: "18px",
          fontWeight: "600",
          color: theme.colors.text.primary,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <MessageCircle style={{ height: "20px", width: "20px" }} />
        Communication History
      </h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {comments.map((comment) => {
          const isCustomer = comment.comment_type === "customer";

          return (
            <div
              key={comment.id}
              style={{
                display: "flex",
                gap: "16px",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  background: isCustomer
                    ? `linear-gradient(135deg, ${theme.colors.info} 0%, ${theme.colors.info}dd 100%)`
                    : `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                  fontWeight: "600",
                  flexShrink: 0,
                }}
              >
                {comment.user_name
                  ? comment.user_name.charAt(0).toUpperCase()
                  : "U"}
              </div>

              <div
                style={{
                  flex: 1,
                  backgroundColor: theme.colors.background.secondary,
                  borderRadius: "16px",
                  padding: "20px",
                  border: `1px solid ${theme.colors.border}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: "15px",
                        fontWeight: "600",
                        color: theme.colors.text.primary,
                        marginRight: "8px",
                      }}
                    >
                      {comment.user_name || "User"}
                    </span>
                    <span
                      style={{
                        display: "inline-block",
                        padding: "3px 8px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        fontWeight: "600",
                        backgroundColor: isCustomer
                          ? theme.colors.info + "15"
                          : theme.colors.primary + "15",
                        color: isCustomer
                          ? theme.colors.info
                          : theme.colors.primary,
                        textTransform: "capitalize",
                      }}
                    >
                      {comment.comment_type}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "13px",
                      color: theme.colors.text.tertiary,
                    }}
                  >
                    {new Date(comment.created_at).toLocaleString()}
                  </span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    lineHeight: "1.6",
                    color: theme.colors.text.primary,
                  }}
                >
                  {comment.message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const TimelineTab = ({ kycData, detailData }) => {
  const timelineEvents = [
    {
      title: "Application Submitted",
      time: kycData.submittedAt,
      icon: FileText,
      color: theme.colors.info,
      description: "KYC application was submitted for review",
    },
    ...(kycData.status === "Under Review"
      ? [
          {
            title: "Review Started",
            time: kycData.updatedAt,
            icon: Activity,
            color: theme.colors.warning,
            description: "Application is being reviewed by compliance team",
          },
        ]
      : []),
    ...(kycData.approvedAt
      ? [
          {
            title: "Application Approved",
            time: kycData.approvedAt,
            icon: CheckCircle,
            color: theme.colors.success,
            description: "KYC verification completed successfully",
          },
        ]
      : []),
    ...(kycData.rejectedAt
      ? [
          {
            title: "Application Rejected",
            time: kycData.rejectedAt,
            icon: XCircle,
            color: theme.colors.error,
            description: "Application did not meet verification requirements",
          },
        ]
      : []),
  ];

  return (
    <div>
      <h3
        style={{
          margin: "0 0 24px 0",
          fontSize: "18px",
          fontWeight: "600",
          color: theme.colors.text.primary,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Calendar style={{ height: "20px", width: "20px" }} />
        Application Timeline
      </h3>

      <div style={{ position: "relative", paddingLeft: "40px" }}>
        <div
          style={{
            position: "absolute",
            left: "20px",
            top: "12px",
            bottom: "12px",
            width: "2px",
            backgroundColor: theme.colors.border,
          }}
        />

        {timelineEvents.map((event, index) => (
          <div
            key={index}
            style={{
              position: "relative",
              marginBottom: index === timelineEvents.length - 1 ? 0 : "32px",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "-32px",
                top: "4px",
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                backgroundColor: event.color + "15",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `2px solid ${event.color}30`,
              }}
            >
              <event.icon
                style={{
                  height: "20px",
                  width: "20px",
                  color: event.color,
                }}
              />
            </div>

            <div
              style={{
                marginLeft: "24px",
                padding: "16px 20px",
                backgroundColor: theme.colors.background.secondary,
                borderRadius: "12px",
                border: `1px solid ${theme.colors.border}`,
              }}
            >
              <h4
                style={{
                  margin: "0 0 4px 0",
                  fontSize: "16px",
                  fontWeight: "600",
                  color: theme.colors.text.primary,
                }}
              >
                {event.title}
              </h4>
              <p
                style={{
                  margin: "0 0 8px 0",
                  fontSize: "13px",
                  color: theme.colors.text.secondary,
                }}
              >
                {event.description}
              </p>
              <div
                style={{
                  fontSize: "12px",
                  color: theme.colors.text.tertiary,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <Clock style={{ height: "12px", width: "12px" }} />
                {new Date(event.time).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
