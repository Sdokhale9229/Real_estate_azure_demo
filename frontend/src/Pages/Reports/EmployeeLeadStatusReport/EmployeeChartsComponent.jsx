import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
  ScatterChart,
  Scatter,
  ZAxis,
  Line,
} from "recharts";
import { BarChart3, Users, Zap } from "lucide-react";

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
            {selectedChart === "radar" && (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis
                    dataKey="employee"
                    tick={{ fontSize: 12, fontWeight: 600 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fontSize: 10 }}
                  />
                  <Radar
                    name="Performance"
                    dataKey="performance"
                    stroke="#6366f1"
                    fill="#6366f1"
                    fillOpacity={0.3}
                    strokeWidth={3}
                  />
                  <Radar
                    name="Leads"
                    dataKey="leads"
                    stroke="#ef4444"
                    fill="#ef4444"
                    fillOpacity={0.2}
                    strokeWidth={3}
                  />
                  <Radar
                    name="Conversions"
                    dataKey="conversions"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.2}
                    strokeWidth={3}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            )}

            {selectedChart === "scatter" && (
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart data={scatterData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" dataKey="x" name="New Leads" unit="" />
                  <YAxis type="number" dataKey="y" name="Bookings" unit="" />
                  <ZAxis type="number" dataKey="z" range={[50, 400]} />
                  <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                  <Scatter
                    name="Employee Performance"
                    data={scatterData}
                    fill="#6366f1"
                  />
                </ScatterChart>
              </ResponsiveContainer>
            )}

            {selectedChart === "composed" && (
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={composedData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Bar
                    yAxisId="left"
                    dataKey="leads"
                    fill="#6366f1"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="bookings"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="performance"
                    stroke="#ef4444"
                    strokeWidth={4}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            )}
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
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={activityData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="activity" type="category" width={100} />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" radius={[0, 8, 8, 0]}>
              {activityData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default EmployeeChartsComponent;
