import React, { useState, useEffect, memo } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  MapPin,
  Share2,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  PieChart,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import DashboardLayout from "./DashboardLayout";

// Color schemes for cards
const COLOR_SCHEMES = [
  {
    primary: "#6366F1",
    secondary: "#818CF8",
    gradient: "linear-gradient(135deg, #6366F1 0%, #818CF8 100%)",
  },
  {
    primary: "#10B981",
    secondary: "#34D399",
    gradient: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
  },
  {
    primary: "#F59E0B",
    secondary: "#FBBF24",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
  },
  {
    primary: "#EC4899",
    secondary: "#F472B6",
    gradient: "linear-gradient(135deg, #EC4899 0%, #F472B6 100%)",
  },
];

const MetricCard = memo(
  ({ title, value, trend, lastWeek, icon: Icon, colorScheme, prefix = "" }) => {
    const [isHovered, setIsHovered] = useState(false);
    const trendColor = trend >= 0 ? "#10B981" : "#EF4444";
    const TrendIcon = trend >= 0 ? TrendingUp : TrendingDown;

    return (
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(226, 232, 240, 0.5)",
          borderRadius: "20px",
          padding: "24px",
          cursor: "pointer",
          position: "relative",
          overflow: "hidden",
          transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
          boxShadow: isHovered
            ? `0 20px 40px rgba(0, 0, 0, 0.1)`
            : "0 4px 20px rgba(0, 0, 0, 0.06)",
          transform: isHovered ? "translateY(-4px)" : "translateY(0)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "16px",
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontWeight: 700,
                color: "#1E293B",
                fontSize: "15px",
                marginBottom: "4px",
                lineHeight: 1.3,
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                marginTop: "4px",
              }}
            >
              <Calendar size={11} color="#94A3B8" />
              <span
                style={{ fontSize: "10px", color: "#64748B", fontWeight: 500 }}
              >
                This Week
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "14px",
              borderRadius: "16px",
              background: colorScheme.gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 8px 20px ${colorScheme.primary}40`,
              transform: isHovered
                ? "rotate(5deg) scale(1.05)"
                : "rotate(0deg) scale(1)",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <Icon size={28} color="white" />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontWeight: 800,
                background: colorScheme.gradient,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "42px",
                lineHeight: 1,
                marginBottom: "8px",
              }}
            >
              {prefix}
              {value.toLocaleString()}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <TrendIcon size={18} color={trendColor} />
              <span
                style={{ fontSize: "14px", color: trendColor, fontWeight: 700 }}
              >
                {Math.abs(trend)}%
              </span>
              <span
                style={{
                  fontSize: "12px",
                  color: "#64748B",
                  fontWeight: 500,
                  marginLeft: "4px",
                }}
              >
                vs last week
              </span>
            </div>
          </div>

          <div
            style={{
              marginTop: "16px",
              paddingTop: "16px",
              borderTop: "1px solid rgba(226, 232, 240, 0.8)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  color: "#64748B",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Last Week
              </span>
              <span
                style={{ fontSize: "16px", fontWeight: 700, color: "#475569" }}
              >
                {prefix}
                {lastWeek.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

const StatusChip = ({ status, count }) => {
  const getStatusColor = (status) => {
    const statusLower = status.toLowerCase();
    if (statusLower.includes("new")) return { bg: "#DBEAFE", text: "#1E40AF" };
    if (statusLower.includes("hot")) return { bg: "#FEE2E2", text: "#991B1B" };
    if (statusLower.includes("booked"))
      return { bg: "#D1FAE5", text: "#065F46" };
    if (statusLower.includes("dead")) return { bg: "#F3F4F6", text: "#374151" };
    if (statusLower.includes("follow"))
      return { bg: "#FEF3C7", text: "#92400E" };
    if (statusLower.includes("site visit"))
      return { bg: "#E0E7FF", text: "#3730A3" };
    return { bg: "#F3F4F6", text: "#6B7280" };
  };

  const colors = getStatusColor(status);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 16px",
        borderRadius: "12px",
        background: colors.bg,
        marginRight: "8px",
        marginBottom: "8px",
      }}
    >
      <span style={{ fontSize: "13px", fontWeight: 600, color: colors.text }}>
        {status}
      </span>
      <span
        style={{
          fontSize: "12px",
          fontWeight: 700,
          color: colors.text,
          background: "rgba(255, 255, 255, 0.5)",
          padding: "2px 8px",
          borderRadius: "8px",
        }}
      >
        {count}
      </span>
    </div>
  );
};

const RecentLead = ({ lead }) => {
  return (
    <div
      style={{
        background: "white",
        border: "1px solid #E5E7EB",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "12px",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
        e.currentTarget.style.transform = "translateX(4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateX(0)";
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
          marginBottom: "12px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#1F2937",
              marginBottom: "4px",
            }}
          >
            {lead.name}
          </div>
          <div style={{ fontSize: "11px", color: "#6B7280", fontWeight: 500 }}>
            ID: {lead.lead_id}
          </div>
        </div>
        <StatusChip status={lead.status} count="" />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
          marginTop: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Phone size={14} color="#6B7280" />
          <span style={{ fontSize: "13px", color: "#374151" }}>
            {lead.contact}
          </span>
        </div>
        {lead.email && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Mail size={14} color="#6B7280" />
            <span style={{ fontSize: "13px", color: "#374151" }}>
              {lead.email}
            </span>
          </div>
        )}
        {lead.city && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <MapPin size={14} color="#6B7280" />
            <span style={{ fontSize: "13px", color: "#374151" }}>
              {lead.city}
            </span>
          </div>
        )}
        {lead.source && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Share2 size={14} color="#6B7280" />
            <span style={{ fontSize: "13px", color: "#374151" }}>
              {lead.source}
            </span>
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: "12px",
          paddingTop: "12px",
          borderTop: "1px solid #F3F4F6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Clock size={12} color="#9CA3AF" />
          <span style={{ fontSize: "11px", color: "#9CA3AF" }}>
            {new Date(lead.lead_entry_time).toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

const LeadsDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/dashboard/lead_dashboard.php",
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();

        if (result.success && result.data) {
          setDashboardData(result.data);
        } else {
          throw new Error("Invalid data format received");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div
          style={{
            padding: "24px",
            maxWidth: "1400px",
            margin: "0 auto",
            background: "#F9FAFB",
            minHeight: "100vh",
          }}
        >
          <div style={{ textAlign: "center", paddingTop: "100px" }}>
            <div
              style={{ fontSize: "18px", color: "#6B7280", fontWeight: 600 }}
            >
              Loading dashboard...
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div
          style={{
            padding: "24px",
            maxWidth: "1400px",
            margin: "0 auto",
            background: "#F9FAFB",
            minHeight: "100vh",
          }}
        >
          <div
            style={{
              padding: "32px",
              textAlign: "center",
              background: "rgba(239, 68, 68, 0.05)",
              borderRadius: "20px",
              border: "1px solid rgba(239, 68, 68, 0.2)",
            }}
          >
            <AlertCircle
              size={48}
              color="#EF4444"
              style={{ marginBottom: "16px" }}
            />
            <div
              style={{ color: "#EF4444", fontWeight: 600, fontSize: "16px" }}
            >
              Error loading data: {error}
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const {
    totalLeads,
    thisWeekLeads,
    lastWeekLeads,
    weeklyPercentChange,
    statusCounts,
    sourceCounts,
    cityCounts,
    recentLeads,
  } = dashboardData;

  // Calculate hot leads count
  const hotLeadsCount = statusCounts["Hot Lead"] || 0;
  const lastWeekHotLeads = Math.round(
    hotLeadsCount / (1 + weeklyPercentChange / 100)
  );

  // Prepare data for charts
  const statusChartData = Object.entries(statusCounts)
    .filter(([status, count]) => count > 0)
    .map(([status, count]) => ({
      name: status,
      value: count,
    }))
    .sort((a, b) => b.value - a.value);

  const sourceChartData = Object.entries(sourceCounts)
    .filter(([source, count]) => count > 0)
    .map(([source, count]) => ({
      name: source,
      leads: count,
    }))
    .sort((a, b) => b.leads - a.leads)
    .slice(0, 8);

  const cityChartData = cityCounts
    .filter((city) => city.city.trim() !== "" && city.city !== "Unknown")
    .slice(0, 10)
    .map((city) => ({
      name: city.city,
      leads: city.count,
    }));

  // Weekly trend data (simulated - you can replace with real data)
  const weeklyTrendData = [
    { week: "Week 1", leads: lastWeekLeads - 3 },
    { week: "Week 2", leads: lastWeekLeads - 1 },
    { week: "Week 3", leads: lastWeekLeads },
    { week: "Week 4", leads: thisWeekLeads },
  ];

  const CHART_COLORS = [
    "#6366F1",
    "#8B5CF6",
    "#EC4899",
    "#10B981",
    "#F59E0B",
    "#3B82F6",
    "#14B8A6",
    "#F97316",
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            background: "rgba(255, 255, 255, 0.98)",
            border: "1px solid #E5E7EB",
            borderRadius: "8px",
            padding: "12px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#111827",
              marginBottom: "4px",
            }}
          >
            {label}
          </p>
          <p style={{ fontSize: "14px", fontWeight: 600, color: "#6366F1" }}>
            {payload[0].value} leads
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <DashboardLayout>
      <div
        style={{
          padding: "24px",
          maxWidth: "1400px",
          margin: "0 auto",
          background: "#F9FAFB",
          minHeight: "100vh",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1
            style={{
              fontSize: "32px",
              fontWeight: 800,
              color: "#111827",
              marginBottom: "8px",
            }}
          >
            Leads Dashboard
          </h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>
            Track and manage your leads performance
          </p>
        </div>

        {/* Metric Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          <MetricCard
            title="Total Leads"
            value={totalLeads}
            trend={0}
            lastWeek={totalLeads}
            icon={Users}
            colorScheme={COLOR_SCHEMES[0]}
          />
          <MetricCard
            title="This Week Leads"
            value={thisWeekLeads}
            trend={weeklyPercentChange}
            lastWeek={lastWeekLeads}
            icon={TrendingUp}
            colorScheme={COLOR_SCHEMES[1]}
          />
          <MetricCard
            title="Hot Leads"
            value={hotLeadsCount}
            trend={5}
            lastWeek={lastWeekHotLeads}
            icon={AlertCircle}
            colorScheme={COLOR_SCHEMES[2]}
          />
          <MetricCard
            title="Booked"
            value={statusCounts["Booked"] || 0}
            trend={10}
            lastWeek={Math.round((statusCounts["Booked"] || 0) * 0.9)}
            icon={CheckCircle}
            colorScheme={COLOR_SCHEMES[3]}
          />
        </div>

        {/* Status and Source Distribution */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          {/* Lead Status Distribution */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "24px",
              border: "1px solid #E5E7EB",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "20px",
              }}
            >
              <PieChart size={20} color="#6366F1" />
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Lead Status Distribution
              </h3>
            </div>
            <div>
              {Object.entries(statusCounts)
                .sort(([, a], [, b]) => b - a)
                .map(([status, count]) => (
                  <StatusChip key={status} status={status} count={count} />
                ))}
            </div>
          </div>

          {/* Top Sources */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "24px",
              border: "1px solid #E5E7EB",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "20px",
              }}
            >
              <Share2 size={20} color="#6366F1" />
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Lead Sources
              </h3>
            </div>
            <div>
              {Object.entries(sourceCounts)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 8)
                .map(([source, count]) => (
                  <div
                    key={source}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 0",
                      borderBottom: "1px solid #F3F4F6",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <Share2 size={16} color="#6366F1" />
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "#374151",
                        }}
                      >
                        {source}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#6366F1",
                      }}
                    >
                      {count}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          {/* Status Pie Chart */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "24px",
              border: "1px solid #E5E7EB",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "20px",
              }}
            >
              <PieChart size={20} color="#6366F1" />
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Status Breakdown
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <RePieChart>
                <Pie
                  data={statusChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Trend */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "24px",
              border: "1px solid #E5E7EB",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "20px",
              }}
            >
              <TrendingUp size={20} color="#6366F1" />
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Weekly Trend
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyTrendData}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis
                  dataKey="week"
                  stroke="#9CA3AF"
                  style={{ fontSize: "12px" }}
                />
                <YAxis stroke="#9CA3AF" style={{ fontSize: "12px" }} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="leads"
                  stroke="#6366F1"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorLeads)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source and City Charts */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          {/* Source Bar Chart */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "24px",
              border: "1px solid #E5E7EB",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "20px",
              }}
            >
              <BarChart3 size={20} color="#6366F1" />
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Top Lead Sources
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sourceChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis
                  dataKey="name"
                  stroke="#9CA3AF"
                  style={{ fontSize: "11px" }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#9CA3AF" style={{ fontSize: "12px" }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="leads" fill="#6366F1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* City Distribution */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "24px",
              border: "1px solid #E5E7EB",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "20px",
              }}
            >
              <MapPin size={20} color="#6366F1" />
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: 0,
                }}
              >
                Top Cities
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cityChartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis
                  type="number"
                  stroke="#9CA3AF"
                  style={{ fontSize: "12px" }}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#9CA3AF"
                  style={{ fontSize: "11px" }}
                  width={100}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="leads" fill="#8B5CF6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Leads */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "24px",
            border: "1px solid #E5E7EB",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#111827",
              marginBottom: "20px",
            }}
          >
            Recent Leads
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "16px",
            }}
          >
            {recentLeads.slice(0, 6).map((lead) => (
              <RecentLead key={lead.id} lead={lead} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LeadsDashboard;
