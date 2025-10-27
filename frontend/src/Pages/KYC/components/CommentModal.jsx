// components/CommentModal.jsx
import React, { useState, useCallback } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { theme } from "../utils/theme";

export const CommentModal = ({ open, onClose, kycData, onSubmit }) => {
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!comment.trim()) return;

    setLoading(true);
    try {
      await onSubmit({
        id: kycData.id,
        comment,
        timestamp: new Date().toISOString(),
      });
      setComment("");
      onClose();
    } catch (error) {
      console.error("Failed to add comment:", error);
    } finally {
      setLoading(false);
    }
  }, [comment, kycData, onSubmit, onClose]);

  if (!open || !kycData) return null;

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
    maxWidth: "500px",
    width: "90%",
    boxShadow: "0 24px 48px rgba(0,0,0,0.2)",
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={{ marginBottom: "24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "16px",
                  background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 8px 16px rgba(110, 118, 229, 0.2)",
                }}
              >
                <MessageCircle
                  style={{
                    height: "28px",
                    width: "28px",
                    color: "white",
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
                  Add Comment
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
                e.currentTarget.style.background =
                  theme.colors.background.hover;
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
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "13px",
              fontWeight: "600",
              color: theme.colors.text.secondary,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Your Comment
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add your comment here..."
            style={{
              width: "92%",
              height: "120px",
              padding: "16px",
              border: `2px solid ${theme.colors.border}`,
              borderRadius: "12px",
              fontSize: "15px",
              fontFamily: "inherit",
              resize: "vertical",
              outline: "none",
              transition: "all 0.2s",
              backgroundColor: theme.colors.background.secondary,
            }}
            onFocus={(e) => {
              e.target.style.borderColor = theme.colors.primary;
              e.target.style.backgroundColor = "white";
              e.target.style.boxShadow = `0 0 0 4px ${theme.colors.primary}15`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = theme.colors.border;
              e.target.style.backgroundColor =
                theme.colors.background.secondary;
              e.target.style.boxShadow = "none";
            }}
          />
          <div
            style={{
              marginTop: "8px",
              fontSize: "12px",
              color: theme.colors.text.tertiary,
              textAlign: "right",
            }}
          >
            {comment.length}/500 characters
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "flex-end",
          }}
        >
          <button
            onClick={onClose}
            disabled={loading}
            style={{
              padding: "12px 24px",
              backgroundColor: theme.colors.background.secondary,
              color: theme.colors.text.primary,
              border: `2px solid ${theme.colors.border}`,
              borderRadius: "12px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = theme.colors.text.secondary;
              e.currentTarget.style.backgroundColor =
                theme.colors.background.hover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = theme.colors.border;
              e.currentTarget.style.backgroundColor =
                theme.colors.background.secondary;
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || !comment.trim()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 24px",
              background:
                comment.trim() && !loading
                  ? `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`
                  : theme.colors.background.hover,
              color:
                comment.trim() && !loading
                  ? "white"
                  : theme.colors.text.tertiary,
              border: "none",
              borderRadius: "12px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: comment.trim() && !loading ? "pointer" : "not-allowed",
              transition: "all 0.2s",
              boxShadow:
                comment.trim() && !loading
                  ? "0 4px 12px rgba(110, 118, 229, 0.3)"
                  : "none",
            }}
            onMouseEnter={(e) => {
              if (comment.trim() && !loading) {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(110, 118, 229, 0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (comment.trim() && !loading) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(110, 118, 229, 0.3)";
              }
            }}
          >
            <Send style={{ height: "16px", width: "16px" }} />
            {loading ? "Sending..." : "Send Comment"}
          </button>
        </div>
      </div>
    </div>
  );
};
