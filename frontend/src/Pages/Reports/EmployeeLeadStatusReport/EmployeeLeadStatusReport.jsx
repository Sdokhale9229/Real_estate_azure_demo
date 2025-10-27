import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  Target,
  Clock,
  CheckCircle,
  XCircle,
  Filter,
  Download,
  EyeOff,
  ArrowLeft,
  UserCheck,
  Calendar,
  Activity,
  BarChart3,
  Zap,
} from "lucide-react";
import DashboardLayout from "../../../component/DashboardLayout";

// Complete demo employee lead data
const allEmployeeLeadData = [
  {
    id: "EMP001",
    ename: "Arjun Sharma",
    backlog: 15,
    site_visit_done: 8,
    inactive: 3,
    follow_up: 12,
    site_visit_planned: 6,
    new_lead: 9,
    booked: 4,
    dead: 2,
    department: "Sales",
    joining_date: "2024-01-15",
    performance_score: 85,
  },
  {
    id: "EMP002",
    ename: "Priya Patel",
    backlog: 22,
    site_visit_done: 12,
    inactive: 5,
    follow_up: 18,
    site_visit_planned: 10,
    new_lead: 14,
    booked: 7,
    dead: 3,
    department: "Sales",
    joining_date: "2024-02-01",
    performance_score: 92,
  },
  {
    id: "EMP003",
    ename: "Rajesh Kumar",
    backlog: 18,
    site_visit_done: 10,
    inactive: 4,
    follow_up: 15,
    site_visit_planned: 8,
    new_lead: 11,
    booked: 5,
    dead: 2,
    department: "Marketing",
    joining_date: "2024-01-10",
    performance_score: 78,
  },
  {
    id: "EMP004",
    ename: "Sneha Gupta",
    backlog: 25,
    site_visit_done: 15,
    inactive: 6,
    follow_up: 20,
    site_visit_planned: 12,
    new_lead: 16,
    booked: 8,
    dead: 4,
    department: "Sales",
    joining_date: "2024-01-20",
    performance_score: 95,
  },
  {
    id: "EMP005",
    ename: "Vikram Singh",
    backlog: 12,
    site_visit_done: 6,
    inactive: 2,
    follow_up: 10,
    site_visit_planned: 5,
    new_lead: 7,
    booked: 3,
    dead: 1,
    department: "Sales",
    joining_date: "2024-03-01",
    performance_score: 72,
  },
  {
    id: "EMP006",
    ename: "Kavita Joshi",
    backlog: 28,
    site_visit_done: 18,
    inactive: 7,
    follow_up: 22,
    site_visit_planned: 14,
    new_lead: 19,
    booked: 10,
    dead: 5,
    department: "Marketing",
    joining_date: "2024-01-05",
    performance_score: 88,
  },
  {
    id: "EMP007",
    ename: "Amit Mehta",
    backlog: 16,
    site_visit_done: 9,
    inactive: 3,
    follow_up: 13,
    site_visit_planned: 7,
    new_lead: 10,
    booked: 4,
    dead: 2,
    department: "Sales",
    joining_date: "2024-02-15",
    performance_score: 81,
  },
  {
    id: "EMP008",
    ename: "Deepika Reddy",
    backlog: 20,
    site_visit_done: 11,
    inactive: 4,
    follow_up: 16,
    site_visit_planned: 9,
    new_lead: 13,
    booked: 6,
    dead: 3,
    department: "Marketing",
    joining_date: "2024-02-20",
    performance_score: 86,
  },
];

const departments = [
  { id: 1, name: "All Departments", value: "all" },
  { id: 2, name: "Sales", value: "Sales" },
  { id: 3, name: "Marketing", value: "Marketing" },
];

// Charts Component
const EmployeeChartsComponent = ({ employeeData }) => {
  const [selectedChart, setSelectedChart] = useState("radar");

  // Chart data preparations
  const radarData = employeeData.slice(0, 6).map((emp) => ({
    employee: emp.ename.split(" ")[0],
    performance: emp.performance_score,
    leads: emp.new_lead * 5,
    conversions: emp.booked * 10,
    followUps: emp.follow_up * 3,
    visits: emp.site_visit_done * 8,
  }));

  const scatterData = employeeData.map((emp) => ({
    x: emp.new_lead,
    y: emp.booked,
    z: emp.performance_score,
    name: emp.ename.split(" ")[0],
  }));

  const composedData = employeeData.map((emp) => ({
    name: emp.ename.split(" ")[0],
    leads: emp.new_lead,
    bookings: emp.booked,
    followUps: emp.follow_up,
    performance: emp.performance_score,
  }));

  const activityData = [
    {
      activity: "New Leads",
      value: employeeData.reduce((sum, emp) => sum + emp.new_lead, 0),
      color: "#FF6B6B",
    },
    {
      activity: "Follow Ups",
      value: employeeData.reduce((sum, emp) => sum + emp.follow_up, 0),
      color: "#4ECDC4",
    },
    {
      activity: "Site Visits",
      value: employeeData.reduce((sum, emp) => sum + emp.site_visit_done, 0),
      color: "#45B7D1",
    },
    {
      activity: "Bookings",
      value: employeeData.reduce((sum, emp) => sum + emp.booked, 0),
      color: "#96CEB4",
    },
    {
      activity: "Dead Leads",
      value: employeeData.reduce((sum, emp) => sum + emp.dead, 0),
      color: "#FECA57",
    },
  ];

  const ChartToggle = ({ type, label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "12px 20px",
        backgroundColor: isActive ? "#6366f1" : "white",
        color: isActive ? "white" : "#64748b",
        border: `2px solid ${isActive ? "#6366f1" : "#e2e8f0"}`,
        borderRadius: "12px",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "600",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.target.style.backgroundColor = "#f8fafc";
          e.target.style.borderColor = "#6366f1";
          e.target.style.color = "#6366f1";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.target.style.backgroundColor = "white";
          e.target.style.borderColor = "#e2e8f0";
          e.target.style.color = "#64748b";
        }
      }}
    >
      <Icon style={{ height: "16px", width: "16px" }} />
      {label}
    </button>
  );

  // Simple chart representations
  const SimpleRadarChart = () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        gap: "20px",
      }}
    >
      <h4 style={{ color: "#6366f1", fontSize: "18px", margin: "0" }}>
        📡 Radar Chart - Performance Analysis
      </h4>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          width: "100%",
          maxWidth: "600px",
        }}
      >
        {radarData.slice(0, 6).map((emp, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#f8fafc",
              padding: "16px",
              borderRadius: "12px",
              border: "2px solid #e2e8f0",
              textAlign: "center",
              transition: "transform 0.2s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <h5 style={{ margin: "0 0 8px 0", color: "#1e293b" }}>
              {emp.employee}
            </h5>
            <div
              style={{ fontSize: "24px", fontWeight: "bold", color: "#6366f1" }}
            >
              {emp.performance}%
            </div>
            <div style={{ fontSize: "12px", color: "#64748b" }}>
              Performance Score
            </div>
            <div
              style={{ fontSize: "10px", color: "#94a3b8", marginTop: "4px" }}
            >
              Leads: {Math.round(emp.leads / 5)} | Visits:{" "}
              {Math.round(emp.visits / 8)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const SimpleScatterChart = () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        gap: "20px",
      }}
    >
      <h4 style={{ color: "#6366f1", fontSize: "18px", margin: "0" }}>
        📊 Scatter Plot - Leads vs Bookings
      </h4>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
          width: "100%",
        }}
      >
        {scatterData.map((emp, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#f0f9ff",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #bae6fd",
              textAlign: "center",
              position: "relative",
              transition: "transform 0.2s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-2px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <div style={{ fontWeight: "bold", color: "#0369a1" }}>
              {emp.name}
            </div>
            <div
              style={{ fontSize: "12px", color: "#0284c7", marginTop: "4px" }}
            >
              Leads: {emp.x} | Bookings: {emp.y}
            </div>
            <div
              style={{
                fontSize: "10px",
                color: "#075985",
                marginTop: "2px",
                backgroundColor: "#e0f2fe",
                padding: "2px 6px",
                borderRadius: "4px",
              }}
            >
              Performance: {emp.z}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const SimpleComposedChart = () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        gap: "20px",
      }}
    >
      <h4 style={{ color: "#6366f1", fontSize: "18px", margin: "0" }}>
        📈 Composed Chart - Multi-Metric Analysis
      </h4>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          width: "100%",
          justifyContent: "center",
        }}
      >
        {composedData.map((emp, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              padding: "16px",
              borderRadius: "12px",
              border: "2px solid #e5e7eb",
              minWidth: "120px",
              textAlign: "center",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              transition: "all 0.2s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 4px 6px -1px rgba(0, 0, 0, 0.1)";
            }}
          >
            <h6 style={{ margin: "0 0 8px 0", color: "#1f2937" }}>
              {emp.name}
            </h6>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <div
                style={{
                  fontSize: "12px",
                  color: "#6366f1",
                  padding: "2px 6px",
                  backgroundColor: "#eff6ff",
                  borderRadius: "4px",
                }}
              >
                Leads: {emp.leads}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#10b981",
                  padding: "2px 6px",
                  backgroundColor: "#ecfdf5",
                  borderRadius: "4px",
                }}
              >
                Bookings: {emp.bookings}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#ef4444",
                  padding: "2px 6px",
                  backgroundColor: "#fef2f2",
                  borderRadius: "4px",
                }}
              >
                Performance: {emp.performance}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Chart Toggle */}
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "20px",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.08)",
          padding: "24px",
          marginBottom: "24px",
          border: "2px solid #f1f5f9",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "24px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <h3
            style={{
              fontSize: "24px",
              fontWeight: "800",
              color: "#1e293b",
              margin: "0",
            }}
          >
            📊 Advanced Analytics Dashboard
          </h3>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <ChartToggle
              type="radar"
              label="Radar Chart"
              icon={Zap}
              isActive={selectedChart === "radar"}
              onClick={() => setSelectedChart("radar")}
            />
            <ChartToggle
              type="scatter"
              label="Scatter Plot"
              icon={BarChart3}
              isActive={selectedChart === "scatter"}
              onClick={() => setSelectedChart("scatter")}
            />
            <ChartToggle
              type="composed"
              label="Composed Chart"
              icon={Users}
              isActive={selectedChart === "composed"}
              onClick={() => setSelectedChart("composed")}
            />
          </div>
        </div>

        {employeeData.length > 0 ? (
          <div style={{ height: "400px" }}>
            {selectedChart === "radar" && <SimpleRadarChart />}
            {selectedChart === "scatter" && <SimpleScatterChart />}
            {selectedChart === "composed" && <SimpleComposedChart />}
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "400px",
              color: "#64748b",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            No data available for the selected filters
          </div>
        )}
      </div>

      {/* Activity Summary */}
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "20px",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.08)",
          padding: "24px",
          marginBottom: "24px",
          border: "2px solid #f1f5f9",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <h3
          style={{
            fontSize: "24px",
            fontWeight: "800",
            color: "#1e293b",
            margin: "0 0 24px 0",
          }}
        >
          🎯 Activity Summary
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {activityData.map((activity, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "16px",
                backgroundColor: "#f8fafc",
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
              }}
            >
              <div
                style={{
                  width: "100px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#1e293b",
                }}
              >
                {activity.activity}
              </div>
              <div
                style={{
                  flex: 1,
                  height: "20px",
                  backgroundColor: "#e2e8f0",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${
                      (activity.value /
                        Math.max(...activityData.map((a) => a.value))) *
                      100
                    }%`,
                    backgroundColor: activity.color,
                    borderRadius: "10px",
                    transition: "width 0.5s ease",
                  }}
                />
              </div>
              <div
                style={{
                  minWidth: "60px",
                  textAlign: "right",
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: activity.color,
                }}
              >
                {activity.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// Main Component
const EmployeeLeadReport = () => {
  const [employeeData, setEmployeeData] = useState(allEmployeeLeadData);
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [dateRange, setDateRange] = useState({
    start: "2024-01-01",
    end: "2024-12-31",
  });
  const [showTable, setShowTable] = useState(true);
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    setAnimateCards(true);
    const timer = setTimeout(() => setAnimateCards(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Filter data based on department selection and date range
  const applyFilters = () => {
    let filtered = allEmployeeLeadData;

    if (selectedDepartment !== "all") {
      filtered = filtered.filter(
        (item) => item.department === selectedDepartment
      );
    }

    filtered = filtered.filter((item) => {
      const itemDate = item.joining_date;
      return itemDate >= dateRange.start && itemDate <= dateRange.end;
    });

    setEmployeeData(filtered);
  };

  useEffect(() => {
    applyFilters();
  }, []);

  const handleDepartmentChange = (e) => {
    setSelectedDepartment(e.target.value);
  };

  const handleFilterClick = () => {
    applyFilters();
  };

  const handleExport = () => {
    const csvContent = [
      [
        "Employee ID",
        "Name",
        "Department",
        "Backlog",
        "Site Visit Done",
        "Inactive",
        "Follow Up",
        "Site Visit Planned",
        "New Lead",
        "Booked",
        "Dead",
        "Performance Score",
      ],
      ...employeeData.map((row) => [
        row.id,
        row.ename,
        row.department,
        row.backlog,
        row.site_visit_done,
        row.inactive,
        row.follow_up,
        row.site_visit_planned,
        row.new_lead,
        row.booked,
        row.dead,
        row.performance_score,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `employee_lead_report_${
      new Date().toISOString().split("T")[0]
    }.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleBack = () => {
    setSelectedDepartment("all");
    setDateRange({ start: "2024-01-01", end: "2024-12-31" });
    setEmployeeData(allEmployeeLeadData);
    // alert("Navigated back to reports dashboard");
    window.history.back();
  };

  // Analytics calculations
  const totalEmployees = employeeData.length;
  const totalLeads = employeeData.reduce((sum, emp) => sum + emp.new_lead, 0);
  const totalBookings = employeeData.reduce((sum, emp) => sum + emp.booked, 0);
  const totalFollowUps = employeeData.reduce(
    (sum, emp) => sum + emp.follow_up,
    0
  );
  const avgPerformance =
    employeeData.length > 0
      ? (
          employeeData.reduce((sum, emp) => sum + emp.performance_score, 0) /
          employeeData.length
        ).toFixed(1)
      : 0;
  const conversionRate =
    totalLeads > 0 ? ((totalBookings / totalLeads) * 100).toFixed(1) : 0;

  const StatCard = ({
    title,
    value,
    subtitle,
    icon: Icon,
    color,
    trend,
    borderColor,
  }) => (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "20px",
        padding: "28px",
        boxShadow: "0 8px 30px rgba(0, 0, 0, 0.08)",
        border: `3px solid ${borderColor}`,
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "pointer",
        width: "100%",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
        e.currentTarget.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.08)";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-20px",
          right: "-20px",
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          backgroundColor: borderColor,
          opacity: 0.1,
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            padding: "16px",
            borderRadius: "16px",
            backgroundColor: `${borderColor}15`,
            border: `2px solid ${borderColor}30`,
          }}
        >
          <Icon style={{ height: "32px", width: "32px", color: borderColor }} />
        </div>
        {trend && (
          <div style={{ display: "flex", alignItems: "center" }}>
            {trend > 0 ? (
              <TrendingUp
                style={{ height: "20px", width: "20px", color: "#22c55e" }}
              />
            ) : (
              <TrendingDown
                style={{ height: "20px", width: "20px", color: "#ef4444" }}
              />
            )}
            <span
              style={{
                fontSize: "14px",
                color: trend > 0 ? "#22c55e" : "#ef4444",
                fontWeight: "600",
                marginLeft: "4px",
              }}
            >
              {Math.abs(trend)}%
            </span>
          </div>
        )}
      </div>

      <div>
        <p
          style={{
            color: "#64748b",
            fontSize: "15px",
            fontWeight: "500",
            margin: "0 0 8px 0",
          }}
        >
          {title}
        </p>
        <p
          style={{
            fontSize: "36px",
            fontWeight: "800",
            color: color,
            margin: "0 0 4px 0",
            lineHeight: "1",
          }}
        >
          {value}
        </p>
        {subtitle && (
          <p
            style={{
              color: "#94a3b8",
              fontSize: "13px",
              margin: "0",
              fontWeight: "500",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "white",
          padding: "12px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div style={{ width: "100%", maxWidth: "none", margin: "0" }}>
          {/* Back Button */}
          <button
            onClick={handleBack}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 24px",
              backgroundColor: "#6366f1",
              color: "white",
              border: "none",
              borderRadius: "16px",
              fontSize: "16px",
              fontWeight: "700",
              cursor: "pointer",
              marginBottom: "20px",
              boxShadow: "0 4px 20px rgba(99, 102, 241, 0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 30px rgba(99, 102, 241, 0.4)";
              e.target.style.backgroundColor = "#5048e5";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 20px rgba(99, 102, 241, 0.3)";
              e.target.style.backgroundColor = "#6366f1";
            }}
          >
            <ArrowLeft style={{ height: "20px", width: "20px" }} />
            Back to Reports
          </button>

          {/* Header */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "24px",
              boxShadow: "0 8px 40px rgba(0, 0, 0, 0.08)",
              padding: "32px",
              marginBottom: "28px",
              border: "2px solid #f1f5f9",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: window.innerWidth < 1024 ? "column" : "row",
                alignItems: window.innerWidth < 1024 ? "flex-start" : "center",
                justifyContent: "space-between",
                gap: "24px",
              }}
            >
              <div>
                <h1
                  style={{
                    fontSize: "36px",
                    fontWeight: "900",
                    color: "#1e293b",
                    margin: "0 0 12px 0",
                    lineHeight: "1.1",
                  }}
                >
                  📈 Employee Lead Analytics
                </h1>
                <p
                  style={{
                    color: "#64748b",
                    margin: "0",
                    fontSize: "18px",
                    fontWeight: "500",
                  }}
                >
                  Advanced performance tracking and lead management insights
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: window.innerWidth < 640 ? "column" : "row",
                  gap: "16px",
                  alignItems: "center",
                }}
              >
                <select
                  value={selectedDepartment}
                  onChange={handleDepartmentChange}
                  style={{
                    padding: "14px 18px",
                    border: "2px solid #e2e8f0",
                    borderRadius: "14px",
                    fontSize: "15px",
                    outline: "none",
                    cursor: "pointer",
                    minWidth: "200px",
                    backgroundColor: "white",
                    fontWeight: "500",
                    transition: "all 0.3s ease",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#6366f1";
                    e.target.style.boxShadow =
                      "0 0 0 4px rgba(99, 102, 241, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#e2e8f0";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.value}>
                      {dept.name}
                    </option>
                  ))}
                </select>

                <div style={{ display: "flex", gap: "12px" }}>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) =>
                      setDateRange({ ...dateRange, start: e.target.value })
                    }
                    style={{
                      padding: "14px",
                      border: "2px solid #e2e8f0",
                      borderRadius: "14px",
                      fontSize: "15px",
                      outline: "none",
                      backgroundColor: "white",
                      fontWeight: "500",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#6366f1";
                      e.target.style.boxShadow =
                        "0 0 0 4px rgba(99, 102, 241, 0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#e2e8f0";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) =>
                      setDateRange({ ...dateRange, end: e.target.value })
                    }
                    style={{
                      padding: "14px",
                      border: "2px solid #e2e8f0",
                      borderRadius: "14px",
                      fontSize: "15px",
                      outline: "none",
                      backgroundColor: "white",
                      fontWeight: "500",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#6366f1";
                      e.target.style.boxShadow =
                        "0 0 0 4px rgba(99, 102, 241, 0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#e2e8f0";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                <button
                  onClick={handleFilterClick}
                  style={{
                    backgroundColor: "#6366f1",
                    color: "white",
                    padding: "14px 28px",
                    borderRadius: "14px",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    boxShadow: "0 4px 20px rgba(99, 102, 241, 0.3)",
                    cursor: "pointer",
                    fontSize: "15px",
                    fontWeight: "700",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow =
                      "0 8px 30px rgba(99, 102, 241, 0.4)";
                    e.target.style.backgroundColor = "#5048e5";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow =
                      "0 4px 20px rgba(99, 102, 241, 0.3)";
                    e.target.style.backgroundColor = "#6366f1";
                  }}
                >
                  <Filter style={{ height: "18px", width: "18px" }} />
                  Apply Filter
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                window.innerWidth >= 1200
                  ? "repeat(6, 1fr)"
                  : window.innerWidth >= 768
                  ? "repeat(3, 1fr)"
                  : window.innerWidth >= 640
                  ? "repeat(2, 1fr)"
                  : "1fr",
              gap: "24px",
              marginBottom: "32px",
              width: "100%",
            }}
          >
            <StatCard
              title="Total Employees"
              value={totalEmployees}
              subtitle="Active team members"
              icon={Users}
              color="#1e293b"
              borderColor="#6366f1"
              trend={5}
            />
            <StatCard
              title="Total Leads"
              value={totalLeads}
              subtitle="New opportunities"
              icon={Target}
              color="#dc2626"
              borderColor="#ef4444"
              trend={12}
            />
            <StatCard
              title="Total Bookings"
              value={totalBookings}
              subtitle="Successful conversions"
              icon={CheckCircle}
              color="#059669"
              borderColor="#10b981"
              trend={8}
            />
            <StatCard
              title="Follow-ups"
              value={totalFollowUps}
              subtitle="Pending actions"
              icon={Clock}
              color="#7c2d12"
              borderColor="#ea580c"
              trend={-3}
            />
            <StatCard
              title="Conversion Rate"
              value={`${conversionRate}%`}
              subtitle="Lead to booking"
              icon={Activity}
              color="#7c3aed"
              borderColor="#8b5cf6"
              trend={15}
            />
            <StatCard
              title="Avg Performance"
              value={`${avgPerformance}%`}
              subtitle="Team efficiency"
              icon={UserCheck}
              color="#0891b2"
              borderColor="#06b6d4"
              trend={7}
            />
          </div>

          {/* Charts Component */}
          <EmployeeChartsComponent employeeData={employeeData} />

          {/* Employee Details Table */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "20px",
              boxShadow: "0 8px 30px rgba(0, 0, 0, 0.08)",
              border: "2px solid #f1f5f9",
              overflow: "hidden",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                padding: "28px",
                borderBottom: "2px solid #f1f5f9",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: window.innerWidth < 640 ? "column" : "row",
                  alignItems: window.innerWidth < 640 ? "flex-start" : "center",
                  justifyContent: "space-between",
                  gap: "20px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "28px",
                      fontWeight: "900",
                      color: "#1e293b",
                      margin: "0 0 8px 0",
                    }}
                  >
                    👥 Employee Lead Status Details
                  </h3>
                  <p
                    style={{
                      color: "#64748b",
                      margin: "0",
                      fontSize: "16px",
                      fontWeight: "500",
                    }}
                  >
                    Total Records: {employeeData.length}
                    {selectedDepartment !== "all" && (
                      <span
                        style={{
                          color: "#6366f1",
                          fontWeight: "700",
                          marginLeft: "12px",
                        }}
                      >
                        • Filtered by: {selectedDepartment}
                      </span>
                    )}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "16px" }}>
                  <button
                    onClick={() => setShowTable(!showTable)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "14px 20px",
                      color: "#64748b",
                      border: "2px solid #e2e8f0",
                      borderRadius: "14px",
                      backgroundColor: "white",
                      cursor: "pointer",
                      fontSize: "15px",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = "#f8fafc";
                      e.target.style.borderColor = "#6366f1";
                      e.target.style.color = "#6366f1";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = "white";
                      e.target.style.borderColor = "#e2e8f0";
                      e.target.style.color = "#64748b";
                    }}
                  >
                    {showTable ? (
                      <EyeOff style={{ height: "18px", width: "18px" }} />
                    ) : (
                      <Eye style={{ height: "18px", width: "18px" }} />
                    )}
                    {showTable ? "Hide" : "Show"} Table
                  </button>
                  <button
                    onClick={handleExport}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "14px 20px",
                      backgroundColor: "#10b981",
                      color: "white",
                      borderRadius: "14px",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "15px",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                      boxShadow: "0 4px 20px rgba(16, 185, 129, 0.3)",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow =
                        "0 8px 30px rgba(16, 185, 129, 0.4)";
                      e.target.style.backgroundColor = "#059669";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow =
                        "0 4px 20px rgba(16, 185, 129, 0.3)";
                      e.target.style.backgroundColor = "#10b981";
                    }}
                  >
                    <Download style={{ height: "18px", width: "18px" }} />
                    Export CSV
                  </button>
                </div>
              </div>
            </div>

            {showTable && employeeData.length > 0 && (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "#1e293b",
                        color: "white",
                      }}
                    >
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "left",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Employee Details
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Department
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Backlog
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Site Visit Done
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Inactive
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Follow Up
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Site Visit Planned
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        New Lead
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Booked
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "center",
                          fontSize: "15px",
                          fontWeight: "700",
                          borderRight: "1px solid #334155",
                        }}
                      >
                        Dead
                      </th>
                      <th
                        style={{
                          padding: "20px",
                          textAlign: "right",
                          fontSize: "15px",
                          fontWeight: "700",
                        }}
                      >
                        Performance
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {employeeData.map((row, index) => (
                      <tr
                        key={index}
                        style={{
                          backgroundColor:
                            index % 2 === 0 ? "#f8fafc" : "white",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#eff6ff";
                          e.currentTarget.style.transform = "scale(1.01)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor =
                            index % 2 === 0 ? "#f8fafc" : "white";
                          e.currentTarget.style.transform = "scale(1)";
                        }}
                      >
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            borderRight: "1px solid #e2e8f0",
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
                                width: "48px",
                                height: "48px",
                                borderRadius: "50%",
                                backgroundColor: "#6366f1",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "white",
                                fontSize: "16px",
                                fontWeight: "800",
                                border: "3px solid #e0e7ff",
                              }}
                            >
                              {row.ename
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            <div>
                              <p
                                style={{
                                  margin: "0",
                                  fontWeight: "700",
                                  color: "#1e293b",
                                  fontSize: "16px",
                                }}
                              >
                                {row.ename}
                              </p>
                              <p
                                style={{
                                  margin: "0",
                                  fontSize: "13px",
                                  color: "#64748b",
                                  fontWeight: "500",
                                }}
                              >
                                ID: {row.id}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <span
                            style={{
                              padding: "8px 16px",
                              backgroundColor:
                                row.department === "Sales"
                                  ? "#dcfce7"
                                  : "#fef3c7",
                              color:
                                row.department === "Sales"
                                  ? "#166534"
                                  : "#92400e",
                              borderRadius: "20px",
                              fontSize: "13px",
                              fontWeight: "700",
                              border: `2px solid ${
                                row.department === "Sales"
                                  ? "#bbf7d0"
                                  : "#fed7aa"
                              }`,
                            }}
                          >
                            {row.department}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "40px",
                              height: "40px",
                              backgroundColor: "#fef3c7",
                              color: "#92400e",
                              borderRadius: "50%",
                              fontSize: "14px",
                              fontWeight: "800",
                              border: "2px solid #fed7aa",
                            }}
                          >
                            {row.backlog}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "40px",
                              height: "40px",
                              backgroundColor: "#dcfce7",
                              color: "#166534",
                              borderRadius: "50%",
                              fontSize: "14px",
                              fontWeight: "800",
                              border: "2px solid #bbf7d0",
                            }}
                          >
                            {row.site_visit_done}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "40px",
                              height: "40px",
                              backgroundColor: "#fee2e2",
                              color: "#991b1b",
                              borderRadius: "50%",
                              fontSize: "14px",
                              fontWeight: "800",
                              border: "2px solid #fecaca",
                            }}
                          >
                            {row.inactive}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "40px",
                              height: "40px",
                              backgroundColor: "#dbeafe",
                              color: "#1e40af",
                              borderRadius: "50%",
                              fontSize: "14px",
                              fontWeight: "800",
                              border: "2px solid #bfdbfe",
                            }}
                          >
                            {row.follow_up}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "40px",
                              height: "40px",
                              backgroundColor: "#f3e8ff",
                              color: "#7c3aed",
                              borderRadius: "50%",
                              fontSize: "14px",
                              fontWeight: "800",
                              border: "2px solid #e9d5ff",
                            }}
                          >
                            {row.site_visit_planned}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "40px",
                              height: "40px",
                              backgroundColor: "#ecfdf5",
                              color: "#059669",
                              borderRadius: "50%",
                              fontSize: "14px",
                              fontWeight: "800",
                              border: "2px solid #d1fae5",
                            }}
                          >
                            {row.new_lead}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "40px",
                              height: "40px",
                              backgroundColor: "#10b981",
                              color: "white",
                              borderRadius: "50%",
                              fontSize: "14px",
                              fontWeight: "800",
                              border: "2px solid #059669",
                            }}
                          >
                            {row.booked}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "center",
                            borderRight: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "40px",
                              height: "40px",
                              backgroundColor: "#fecaca",
                              color: "#dc2626",
                              borderRadius: "50%",
                              fontSize: "14px",
                              fontWeight: "800",
                              border: "2px solid #fca5a5",
                            }}
                          >
                            {row.dead}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "20px",
                            fontSize: "15px",
                            textAlign: "right",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "flex-end",
                              gap: "12px",
                            }}
                          >
                            <div
                              style={{
                                width: "80px",
                                height: "12px",
                                backgroundColor: "#e2e8f0",
                                borderRadius: "6px",
                                overflow: "hidden",
                                border: "1px solid #cbd5e1",
                              }}
                            >
                              <div
                                style={{
                                  width: `${row.performance_score}%`,
                                  height: "100%",
                                  backgroundColor: "#6366f1",
                                  borderRadius: "6px",
                                  transition: "width 0.5s ease",
                                }}
                              />
                            </div>
                            <span
                              style={{
                                fontWeight: "800",
                                color: "#6366f1",
                                fontSize: "16px",
                                minWidth: "50px",
                              }}
                            >
                              {row.performance_score}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {showTable && employeeData.length === 0 && (
              <div
                style={{
                  padding: "60px",
                  textAlign: "center",
                  color: "#64748b",
                }}
              >
                <h4
                  style={{
                    margin: "0 0 12px 0",
                    fontSize: "20px",
                    fontWeight: "700",
                  }}
                >
                  No Employee Data Found
                </h4>
                <p style={{ margin: "0", fontSize: "16px" }}>
                  Try adjusting your filters to see more results.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EmployeeLeadReport;
