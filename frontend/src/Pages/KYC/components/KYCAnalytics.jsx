import React from "react";
import { BarChart3, TrendingUp, Clock, Shield } from "lucide-react";
import { theme } from "../utils/theme";

export const KYCAnalytics = ({ data, statistics }) => {
  // Calculate analytics data
  const riskDistribution = {
    low: data.filter((d) => d.riskScore >= 80).length,
    medium: data.filter((d) => d.riskScore >= 60 && d.riskScore < 80).length,
    high: data.filter((d) => d.riskScore < 60).length,
  };

  const completionRate =
    data.length > 0
      ? (
          (data.filter((d) => d.status === "Approved").length / data.length) *
          100
        ).toFixed(1)
      : 0;

  const averageProcessingTime = "2.3 days"; // Mock data
  const pendingUrgent = data.filter(
    (d) => d.status === "Pending" && d.priority === "High"
  ).length;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
        gap: "24px",
        marginBottom: "32px",
      }}
    >
      {/* Risk Distribution Card */}
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "28px",
          boxShadow: theme.shadows.md,
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: `linear-gradient(135deg, ${theme.colors.primary}15 0%, ${theme.colors.primary}05 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Shield
              style={{
                height: "24px",
                width: "24px",
                color: theme.colors.primary,
              }}
            />
          </div>
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: "600",
                color: theme.colors.text.primary,
              }}
            >
              Risk Distribution
            </h3>
            <p
              style={{
                margin: "2px 0 0 0",
                fontSize: "14px",
                color: theme.colors.text.secondary,
              }}
            >
              Current risk assessment overview
            </p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {Object.entries(riskDistribution).map(([level, count]) => {
            const total = Object.values(riskDistribution).reduce(
              (a, b) => a + b,
              0
            );
            const percentage = total > 0 ? (count / total) * 100 : 0;
            const colors = {
              low: theme.colors.success,
              medium: theme.colors.warning,
              high: theme.colors.error,
            };

            return (
              <div key={level}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: "500",
                      textTransform: "capitalize",
                      color: theme.colors.text.primary,
                    }}
                  >
                    {level} Risk
                  </span>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        color: colors[level],
                      }}
                    >
                      {count}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        color: theme.colors.text.secondary,
                      }}
                    >
                      ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: "8px",
                    backgroundColor: theme.colors.background.secondary,
                    borderRadius: "4px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${percentage}%`,
                      background: `linear-gradient(90deg, ${colors[level]} 0%, ${colors[level]}dd 100%)`,
                      borderRadius: "4px",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Performance Metrics Card */}
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "28px",
          boxShadow: theme.shadows.md,
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: `linear-gradient(135deg, ${theme.colors.success}15 0%, ${theme.colors.success}05 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <BarChart3
              style={{
                height: "24px",
                width: "24px",
                color: theme.colors.success,
              }}
            />
          </div>
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: "600",
                color: theme.colors.text.primary,
              }}
            >
              Performance Metrics
            </h3>
            <p
              style={{
                margin: "2px 0 0 0",
                fontSize: "14px",
                color: theme.colors.text.secondary,
              }}
            >
              Key performance indicators
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          <div
            style={{
              padding: "16px",
              borderRadius: "12px",
              background: `linear-gradient(135deg, ${theme.colors.success}05 0%, ${theme.colors.success}10 100%)`,
              border: `1px solid ${theme.colors.success}20`,
            }}
          >
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: theme.colors.success,
                marginBottom: "4px",
              }}
            >
              {completionRate}%
            </div>
            <div
              style={{
                fontSize: "13px",
                color: theme.colors.text.secondary,
                fontWeight: "500",
              }}
            >
              Completion Rate
            </div>
          </div>

          <div
            style={{
              padding: "16px",
              borderRadius: "12px",
              background: `linear-gradient(135deg, ${theme.colors.info}05 0%, ${theme.colors.info}10 100%)`,
              border: `1px solid ${theme.colors.info}20`,
            }}
          >
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: theme.colors.info,
                marginBottom: "4px",
              }}
            >
              {averageProcessingTime}
            </div>
            <div
              style={{
                fontSize: "13px",
                color: theme.colors.text.secondary,
                fontWeight: "500",
              }}
            >
              Avg. Processing
            </div>
          </div>

          <div
            style={{
              padding: "16px",
              borderRadius: "12px",
              background: `linear-gradient(135deg, ${theme.colors.warning}05 0%, ${theme.colors.warning}10 100%)`,
              border: `1px solid ${theme.colors.warning}20`,
            }}
          >
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: theme.colors.warning,
                marginBottom: "4px",
              }}
            >
              {pendingUrgent}
            </div>
            <div
              style={{
                fontSize: "13px",
                color: theme.colors.text.secondary,
                fontWeight: "500",
              }}
            >
              Urgent Pending
            </div>
          </div>

          <div
            style={{
              padding: "16px",
              borderRadius: "12px",
              background: `linear-gradient(135deg, ${theme.colors.primary}05 0%, ${theme.colors.primary}10 100%)`,
              border: `1px solid ${theme.colors.primary}20`,
            }}
          >
            <div
              style={{
                fontSize: "24px",
                fontWeight: "700",
                color: theme.colors.primary,
                marginBottom: "4px",
              }}
            >
              94%
            </div>
            <div
              style={{
                fontSize: "13px",
                color: theme.colors.text.secondary,
                fontWeight: "500",
              }}
            >
              Accuracy Rate
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Trend Card */}
      <div
        style={{
          background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
          borderRadius: "20px",
          padding: "28px",
          boxShadow: theme.shadows.md,
          color: "white",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-50%",
            right: "-30%",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
            filter: "blur(60px)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TrendingUp style={{ height: "24px", width: "24px" }} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "600" }}>
              Weekly Performance
            </h3>
            <p style={{ margin: "2px 0 0 0", fontSize: "14px", opacity: 0.9 }}>
              7-day application trend
            </p>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              fontSize: "36px",
              fontWeight: "700",
              marginBottom: "8px",
              letterSpacing: "-1px",
            }}
          >
            +23.5%
          </div>
          <div
            style={{
              fontSize: "14px",
              opacity: 0.9,
              marginBottom: "20px",
            }}
          >
            Increase from last week
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: "8px",
              height: "60px",
              alignItems: "flex-end",
            }}
          >
            {[65, 72, 58, 85, 92, 78, 95].map((height, index) => (
              <div
                key={index}
                style={{
                  height: `${height}%`,
                  background: "rgba(255,255,255,0.3)",
                  borderRadius: "4px 4px 0 0",
                  transition: "height 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
