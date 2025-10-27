import React, { useState, useMemo } from "react";
import {
  Clock,
  CheckCircle,
  XCircle,
  Users,
  Activity,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { theme } from "../utils/theme";

const StatsCard = ({
  title,
  value,
  icon: Icon,
  color,
  trend,
  subtitle,
  onClick,
  isActive = false,
  percentage,
  previousValue,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const trendValue = previousValue
    ? (((value - previousValue) / previousValue) * 100).toFixed(1)
    : 0;
  const isPositive = trendValue > 0;

  const cardStyle = {
    background: isActive
      ? `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`
      : "white",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: isHovered ? theme.shadows.xl : theme.shadows.md,
    border: isActive ? "none" : "1px solid rgba(0,0,0,0.06)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    // transform: isHovered
    //   ? "translateY(-4px) scale(1.02)"
    //   : "translateY(0) scale(1)",
    color: isActive ? "white" : theme.colors.text.primary,
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Background Decoration */}
      <div
        style={{
          position: "absolute",
          top: "-40%",
          right: "-20%",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: isActive ? "rgba(255,255,255,0.1)" : `${color}10`,
          filter: "blur(40px)",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "8px",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                fontSize: "36px",
                fontWeight: "700",
                color: isActive ? "white" : color,
                lineHeight: 1,
                letterSpacing: "-1px",
              }}
            >
              {value.toLocaleString()}
            </div>
            {percentage && (
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: "500",
                  opacity: 0.7,
                }}
              >
                ({percentage}%)
              </span>
            )}
          </div>

          <div
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: subtitle ? "6px" : "0",
              opacity: 0.9,
            }}
          >
            {title}
          </div>

          {subtitle && (
            <div
              style={{
                fontSize: "14px",
                opacity: 0.7,
                fontWeight: "400",
              }}
            >
              {subtitle}
            </div>
          )}
        </div>

        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "16px",
            backgroundColor: isActive ? "rgba(255,255,255,0.2)" : `${color}15`,
            color: isActive ? "white" : color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Icon style={{ height: "28px", width: "28px" }} />
        </div>
      </div>
    </div>
  );
};

export const KYCStats = ({ data, statistics, onFilterClick, activeFilter }) => {
  const stats = useMemo(() => {
    if (statistics) {
      const total = parseInt(statistics.TotalApplications) || 0;
      const pending = parseInt(statistics.PendingCount) || 0;
      const underReview = parseInt(statistics.UnderReviewCount) || 0;
      const approved = parseInt(statistics.ApprovedCount) || 0;
      const rejected = parseInt(statistics.RejectedCount) || 0;

      return {
        total,
        pending,
        pendingPercentage: total > 0 ? ((pending / total) * 100).toFixed(1) : 0,
        underReview,
        underReviewPercentage:
          total > 0 ? ((underReview / total) * 100).toFixed(1) : 0,
        approved,
        approvedPercentage:
          total > 0 ? ((approved / total) * 100).toFixed(1) : 0,
        rejected,
        rejectedPercentage:
          total > 0 ? ((rejected / total) * 100).toFixed(1) : 0,
      };
    }

    const pending = data.filter((item) => item.status === "Pending").length;
    const underReview = data.filter(
      (item) => item.status === "Under Review"
    ).length;
    const approved = data.filter((item) => item.status === "Approved").length;
    const rejected = data.filter((item) => item.status === "Rejected").length;
    const total = data.length;

    return {
      total,
      pending,
      pendingPercentage: total > 0 ? ((pending / total) * 100).toFixed(1) : 0,
      underReview,
      underReviewPercentage:
        total > 0 ? ((underReview / total) * 100).toFixed(1) : 0,
      approved,
      approvedPercentage: total > 0 ? ((approved / total) * 100).toFixed(1) : 0,
      rejected,
      rejectedPercentage: total > 0 ? ((rejected / total) * 100).toFixed(1) : 0,
    };
  }, [data, statistics]);

  const statCards = [
    {
      title: "Total Applications",
      value: stats.total,
      color: theme.colors.primary,
      icon: Users,
      filterValue: "All",
      previousValue: 850, // Mock previous value
    },
    {
      title: "Pending Review",
      value: stats.pending,
      percentage: stats.pendingPercentage,
      color: theme.colors.warning,
      icon: Clock,
      subtitle: "Awaiting verification",
      filterValue: "Pending",
      previousValue: 120,
    },
    {
      title: "Under Review",
      value: stats.underReview,
      percentage: stats.underReviewPercentage,
      color: theme.colors.info,
      icon: Activity,
      subtitle: "In progress",
      filterValue: "Under Review",
      previousValue: 45,
    },
    {
      title: "Approved",
      value: stats.approved,
      percentage: stats.approvedPercentage,
      color: theme.colors.success,
      icon: CheckCircle,
      filterValue: "Approved",
      previousValue: 380,
    },
    {
      title: "Rejected",
      value: stats.rejected,
      percentage: stats.rejectedPercentage,
      color: theme.colors.error,
      icon: XCircle,
      subtitle: "Declined applications",
      filterValue: "Rejected",
      previousValue: 65,
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "24px",
        marginBottom: "32px",
      }}
    >
      {statCards.map((stat, index) => (
        <StatsCard
          key={index}
          {...stat}
          onClick={
            stat.filterValue ? () => onFilterClick(stat.filterValue) : undefined
          }
          isActive={stat.filterValue === activeFilter}
        />
      ))}
    </div>
  );
};
