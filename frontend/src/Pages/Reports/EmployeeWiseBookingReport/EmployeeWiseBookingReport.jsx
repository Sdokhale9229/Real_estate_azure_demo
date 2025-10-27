import React, { useState, useMemo } from "react";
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
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Home,
  DollarSign,
  Calendar,
  Filter,
  Download,
  Eye,
  ArrowLeft,
} from "lucide-react";
import DashboardLayout from "../../../component/DashboardLayout";

const EmployeeWiseBookingReport = () => {
  const [selectedEmployee, setSelectedEmployee] = useState("all");
  const [selectedDateRange, setSelectedDateRange] = useState("30days");
  const [showDetails, setShowDetails] = useState(false);

  // Dummy data
  const employees = [
    { id: "all", name: "All Employees" },
    { id: "emp1", name: "John Smith" },
    { id: "emp2", name: "Sarah Johnson" },
    { id: "emp3", name: "Mike Wilson" },
    { id: "emp4", name: "Emily Davis" },
    { id: "emp5", name: "David Brown" },
  ];

  // Generate recent dates for realistic filtering
  const getRecentDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split("T")[0];
  };

  const allBookingData = [
    {
      registration_no: "REG001",
      employee: "John Smith",
      project: "Skyline Towers",
      building: "Tower A",
      flat: "A-101",
      total_aggremental_amount: 2500000,
      booking_date: getRecentDate(2), // 2 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG002",
      employee: "Sarah Johnson",
      project: "Green Valley",
      building: "Block B",
      flat: "B-205",
      total_aggremental_amount: 1850000,
      booking_date: getRecentDate(4), // 4 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG003",
      employee: "Mike Wilson",
      project: "Ocean View",
      building: "Wing C",
      flat: "C-301",
      total_aggremental_amount: 3200000,
      booking_date: getRecentDate(1), // 1 day ago
      status: "Pending",
    },
    {
      registration_no: "REG004",
      employee: "Emily Davis",
      project: "Metro Heights",
      building: "Tower D",
      flat: "D-402",
      total_aggremental_amount: 2100000,
      booking_date: getRecentDate(6), // 6 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG005",
      employee: "David Brown",
      project: "Royal Gardens",
      building: "Villa E",
      flat: "E-501",
      total_aggremental_amount: 4500000,
      booking_date: getRecentDate(3), // 3 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG006",
      employee: "John Smith",
      project: "City Center",
      building: "Block F",
      flat: "F-102",
      total_aggremental_amount: 1950000,
      booking_date: getRecentDate(8), // 8 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG007",
      employee: "Sarah Johnson",
      project: "Paradise Heights",
      building: "Wing G",
      flat: "G-201",
      total_aggremental_amount: 2800000,
      booking_date: getRecentDate(12), // 12 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG008",
      employee: "Mike Wilson",
      project: "Sunrise Villas",
      building: "Villa H",
      flat: "H-301",
      total_aggremental_amount: 3500000,
      booking_date: getRecentDate(15), // 15 days ago
      status: "Pending",
    },
    {
      registration_no: "REG009",
      employee: "Emily Davis",
      project: "Metro Heights",
      building: "Tower B",
      flat: "B-105",
      total_aggremental_amount: 1750000,
      booking_date: getRecentDate(25), // 25 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG010",
      employee: "David Brown",
      project: "Ocean View",
      building: "Wing A",
      flat: "A-205",
      total_aggremental_amount: 2900000,
      booking_date: getRecentDate(45), // 45 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG011",
      employee: "Sarah Johnson",
      project: "Luxury Apartments",
      building: "Tower C",
      flat: "C-304",
      total_aggremental_amount: 3100000,
      booking_date: getRecentDate(5), // 5 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG012",
      employee: "John Smith",
      project: "Green Valley",
      building: "Block A",
      flat: "A-202",
      total_aggremental_amount: 2200000,
      booking_date: getRecentDate(1), // 1 day ago
      status: "Pending",
    },
    {
      registration_no: "REG013",
      employee: "Mike Wilson",
      project: "Royal Gardens",
      building: "Villa F",
      flat: "F-101",
      total_aggremental_amount: 4200000,
      booking_date: getRecentDate(20), // 20 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG014",
      employee: "Emily Davis",
      project: "City Center",
      building: "Tower E",
      flat: "E-505",
      total_aggremental_amount: 1900000,
      booking_date: getRecentDate(7), // 7 days ago
      status: "Confirmed",
    },
    {
      registration_no: "REG015",
      employee: "David Brown",
      project: "Skyline Towers",
      building: "Tower B",
      flat: "B-303",
      total_aggremental_amount: 2750000,
      booking_date: getRecentDate(60), // 60 days ago
      status: "Confirmed",
    },
  ];

  // Filter data based on date range
  const filterByDateRange = (data, range) => {
    const now = new Date();
    now.setHours(23, 59, 59, 999); // End of today
    const filterDate = new Date();

    switch (range) {
      case "7days":
        filterDate.setDate(now.getDate() - 7);
        break;
      case "30days":
        filterDate.setDate(now.getDate() - 30);
        break;
      case "90days":
        filterDate.setDate(now.getDate() - 90);
        break;
      case "1year":
        filterDate.setFullYear(now.getFullYear() - 1);
        break;
      default:
        return data;
    }

    filterDate.setHours(0, 0, 0, 0); // Start of the filter date

    return data.filter((item) => {
      const bookingDate = new Date(item.booking_date);
      return bookingDate >= filterDate && bookingDate <= now;
    });
  };

  // Get filtered data based on current selections
  const filteredData = useMemo(() => {
    let filtered = [...allBookingData];

    // Filter by date range
    filtered = filterByDateRange(filtered, selectedDateRange);

    // Filter by employee
    if (selectedEmployee !== "all") {
      const employeeName = employees.find(
        (emp) => emp.id === selectedEmployee
      )?.name;
      filtered = filtered.filter((item) => item.employee === employeeName);
    }

    return filtered;
  }, [selectedEmployee, selectedDateRange, allBookingData]);

  // Calculate statistics based on filtered data
  const totalAmount = filteredData.reduce(
    (sum, item) => sum + item.total_aggremental_amount,
    0
  );
  const totalBookings = filteredData.length;
  const avgAmount = totalAmount / totalBookings || 0;

  // Generate employee stats based on filtered data
  const employeeStats = useMemo(() => {
    const stats = {};

    filteredData.forEach((booking) => {
      if (!stats[booking.employee]) {
        stats[booking.employee] = {
          name: booking.employee,
          bookings: 0,
          amount: 0,
          growth: Math.floor(Math.random() * 30) - 10, // Random growth for demo
        };
      }
      stats[booking.employee].bookings += 1;
      stats[booking.employee].amount += booking.total_aggremental_amount;
    });

    return Object.values(stats);
  }, [filteredData]);

  // Generate monthly trend based on filtered data
  const monthlyTrend = useMemo(() => {
    const monthlyData = {};

    filteredData.forEach((booking) => {
      const date = new Date(booking.booking_date);
      const monthKey = date.toLocaleDateString("en-US", { month: "short" });

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = {
          month: monthKey,
          bookings: 0,
          amount: 0,
        };
      }

      monthlyData[monthKey].bookings += 1;
      monthlyData[monthKey].amount += booking.total_aggremental_amount;
    });

    return Object.values(monthlyData).sort((a, b) => {
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      return months.indexOf(a.month) - months.indexOf(b.month);
    });
  }, [filteredData]);

  // Generate project distribution based on filtered data
  const projectDistribution = useMemo(() => {
    const projectCounts = {};
    const colors = [
      "#6E76E5",
      "#37CD2A",
      "#FF6B6B",
      "#4ECDC4",
      "#FFE66D",
      "#9B59B6",
      "#E67E22",
    ];

    filteredData.forEach((booking) => {
      projectCounts[booking.project] =
        (projectCounts[booking.project] || 0) + 1;
    });

    return Object.entries(projectCounts).map(([name, value], index) => ({
      name,
      value,
      color: colors[index % colors.length],
    }));
  }, [filteredData]);

  // Apply filter function
  const handleApplyFilter = () => {
    // Filters are automatically applied via useMemo, so just show confirmation
    alert(
      `Filter applied! Showing ${filteredData.length} records for ${
        selectedEmployee === "all"
          ? "All Employees"
          : employees.find((emp) => emp.id === selectedEmployee)?.name
      } in the ${selectedDateRange.replace(/\d+/, (match) => match + " ")}`
    );
  };

  // Export functionality
  const handleExport = () => {
    const csvContent = [
      [
        "Registration No",
        "Employee",
        "Project",
        "Building",
        "Flat",
        "Amount",
        "Date",
        "Status",
      ],
      ...filteredData.map((row) => [
        row.registration_no,
        row.employee,
        row.project,
        row.building,
        row.flat,
        row.total_aggremental_amount,
        row.booking_date,
        row.status,
      ]),
    ];

    const csvString = csvContent.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvString], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `employee-booking-report-${selectedEmployee}-${selectedDateRange}-${
      new Date().toISOString().split("T")[0]
    }.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  // Back button functionality
  const handleBack = () => {
    window.history.back();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const StatCard = ({ title, value, icon: Icon, trend, color = "#6E76E5" }) => (
    <div
      style={{
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
        border: `1px solid ${color}30`,
        borderRadius: "16px",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-10px",
          right: "-10px",
          width: "80px",
          height: "80px",
          background: `${color}10`,
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)`,
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
          }}
        >
          <Icon size={24} />
        </div>
        {trend && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: trend > 0 ? "#37CD2A15" : "#FF6B6B15",
              color: trend > 0 ? "#37CD2A" : "#FF6B6B",
              padding: "4px 8px",
              borderRadius: "8px",
              fontSize: "12px",
              fontWeight: "600",
            }}
          >
            {trend > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div
        style={{
          color: "#666",
          fontSize: "14px",
          fontWeight: "500",
          marginBottom: "4px",
        }}
      >
        {title}
      </div>
      <div style={{ color: "#000", fontSize: "24px", fontWeight: "700" }}>
        {value}
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "20px",
            padding: "32px",
            marginBottom: "24px",
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-50px",
              right: "-50px",
              width: "200px",
              height: "200px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "8px",
                }}
              >
                <ArrowLeft
                  size={20}
                  style={{ marginRight: "12px", cursor: "pointer" }}
                  onClick={handleBack}
                />
                <h1 style={{ fontSize: "32px", fontWeight: "800", margin: 0 }}>
                  Employee Wise Booking Report
                </h1>
              </div>
              <p style={{ fontSize: "16px", opacity: 0.9, margin: 0 }}>
                Showing {filteredData.length} bookings • Total Revenue:{" "}
                {formatCurrency(totalAmount)}
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                onClick={handleExport}
                style={{
                  background: "rgba(255,255,255,0.2)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  color: "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(255,255,255,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(255,255,255,0.2)";
                }}
              >
                <Download size={16} />
                Export ({filteredData.length} records)
              </button>
              <button
                onClick={() => setShowDetails(!showDetails)}
                style={{
                  background: showDetails
                    ? "rgba(255,255,255,0.9)"
                    : "rgba(255,255,255,0.2)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  color: showDetails ? "#667eea" : "white",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 0.2s ease",
                }}
              >
                <Eye size={16} />
                {showDetails ? "Hide Details" : "Show Details"}
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "24px",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "600",
                    marginBottom: "8px",
                    color: "#374151",
                  }}
                >
                  Select Employee
                </label>
                <select
                  value={selectedEmployee}
                  onChange={(e) => setSelectedEmployee(e.target.value)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: "12px",
                    border: "2px solid #e2e8f0",
                    fontSize: "14px",
                    minWidth: "200px",
                    background: "white",
                    cursor: "pointer",
                    transition: "border-color 0.2s ease",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#6E76E5")}
                  onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "600",
                    marginBottom: "8px",
                    color: "#374151",
                  }}
                >
                  Date Range
                </label>
                <select
                  value={selectedDateRange}
                  onChange={(e) => setSelectedDateRange(e.target.value)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: "12px",
                    border: "2px solid #e2e8f0",
                    fontSize: "14px",
                    minWidth: "150px",
                    background: "white",
                    cursor: "pointer",
                    transition: "border-color 0.2s ease",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#6E76E5")}
                  onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                >
                  <option value="7days">Last 7 Days</option>
                  <option value="30days">Last 30 Days</option>
                  <option value="90days">Last 90 Days</option>
                  <option value="1year">Last Year</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleApplyFilter}
              style={{
                background: "linear-gradient(135deg, #6E76E5 0%, #5a64d1 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                padding: "12px 24px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontWeight: "600",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-1px)";
                e.target.style.boxShadow =
                  "0 4px 12px rgba(110, 118, 229, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              <Filter size={16} />
              Show Results ({filteredData.length})
            </button>
          </div>
          <div
            style={{
              marginTop: "16px",
              padding: "12px 16px",
              background: filteredData.length > 0 ? "#37CD2A15" : "#FF6B6B15",
              border: `1px solid ${
                filteredData.length > 0 ? "#37CD2A30" : "#FF6B6B30"
              }`,
              borderRadius: "8px",
              color: filteredData.length > 0 ? "#37CD2A" : "#FF6B6B",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            {filteredData.length > 0
              ? `✓ Showing ${filteredData.length} bookings for ${
                  selectedEmployee === "all"
                    ? "All Employees"
                    : employees.find((emp) => emp.id === selectedEmployee)?.name
                } in ${selectedDateRange.replace(
                  /\d+/,
                  (match) => match + " "
                )}`
              : `⚠ No bookings found for the selected criteria`}
          </div>
        </div>

        {/* Stats Cards - Updated with filtered data */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          <StatCard
            title="Total Bookings"
            value={totalBookings}
            icon={Home}
            trend={12}
            color="#6E76E5"
          />
          <StatCard
            title="Total Revenue"
            value={formatCurrency(totalAmount)}
            icon={DollarSign}
            trend={8}
            color="#37CD2A"
          />
          <StatCard
            title="Average Amount"
            value={formatCurrency(avgAmount)}
            icon={TrendingUp}
            trend={-3}
            color="#FF6B6B"
          />
          <StatCard
            title="Active Employees"
            value={employeeStats.length}
            icon={Users}
            trend={5}
            color="#4ECDC4"
          />
        </div>

        {/* Charts Section - All linked to filtered data */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "24px",
            marginBottom: "32px",
          }}
        >
          {/* Monthly Trend Chart */}
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "24px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              border: "1px solid #e2e8f0",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "700",
                marginBottom: "20px",
                color: "#1f2937",
              }}
            >
              Monthly Booking Trend ({monthlyTrend.length} months)
            </h3>
            {monthlyTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyTrend}>
                  <defs>
                    <linearGradient
                      id="colorBookings"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#6E76E5" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6E76E5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="bookings"
                    stroke="#6E76E5"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorBookings)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div
                style={{
                  height: "300px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#64748b",
                }}
              >
                No data available for selected filters
              </div>
            )}
          </div>

          {/* Project Distribution */}
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "24px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              border: "1px solid #e2e8f0",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "700",
                marginBottom: "20px",
                color: "#1f2937",
              }}
            >
              Project Distribution ({projectDistribution.length} projects)
            </h3>
            {projectDistribution.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={projectDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {projectDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "12px",
                    justifyContent: "center",
                    marginTop: "16px",
                  }}
                >
                  {projectDistribution.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <div
                        style={{
                          width: "12px",
                          height: "12px",
                          borderRadius: "3px",
                          backgroundColor: item.color,
                        }}
                      />
                      <span style={{ fontSize: "12px", color: "#64748b" }}>
                        {item.name} ({item.value})
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div
                style={{
                  height: "300px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#64748b",
                }}
              >
                No data available for selected filters
              </div>
            )}
          </div>
        </div>

        {/* Employee Performance Chart */}
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "32px",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            border: "1px solid #e2e8f0",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "700",
              marginBottom: "20px",
              color: "#1f2937",
            }}
          >
            Employee Performance ({employeeStats.length} employees)
          </h3>
          {employeeStats.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={employeeStats}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                  formatter={(value, name) => [
                    name === "bookings"
                      ? `${value} bookings`
                      : formatCurrency(value),
                    name === "bookings" ? "Bookings" : "Revenue",
                  ]}
                />
                <Bar dataKey="bookings" fill="#6E76E5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div
              style={{
                height: "350px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#64748b",
              }}
            >
              No data available for selected filters
            </div>
          )}
        </div>

        {/* Detailed Table */}
        {showDetails && (
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "24px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              border: "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: "700",
                  color: "#1f2937",
                  margin: 0,
                }}
              >
                Booking Details
              </h3>
              <span
                style={{
                  fontSize: "14px",
                  color: "#64748b",
                  fontWeight: "500",
                }}
              >
                Total Records: {filteredData.length}
              </span>
            </div>

            {filteredData.length > 0 ? (
              <div
                style={{
                  overflowX: "auto",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr
                      style={{
                        background:
                          "linear-gradient(135deg, #6E76E5 0%, #5a64d1 100%)",
                      }}
                    >
                      <th
                        style={{
                          padding: "16px",
                          textAlign: "left",
                          color: "white",
                          fontWeight: "600",
                          fontSize: "14px",
                        }}
                      >
                        Registration No.
                      </th>
                      <th
                        style={{
                          padding: "16px",
                          textAlign: "left",
                          color: "white",
                          fontWeight: "600",
                          fontSize: "14px",
                        }}
                      >
                        Employee
                      </th>
                      <th
                        style={{
                          padding: "16px",
                          textAlign: "left",
                          color: "white",
                          fontWeight: "600",
                          fontSize: "14px",
                        }}
                      >
                        Property
                      </th>
                      <th
                        style={{
                          padding: "16px",
                          textAlign: "left",
                          color: "white",
                          fontWeight: "600",
                          fontSize: "14px",
                        }}
                      >
                        Flat Wing
                      </th>
                      <th
                        style={{
                          padding: "16px",
                          textAlign: "left",
                          color: "white",
                          fontWeight: "600",
                          fontSize: "14px",
                        }}
                      >
                        Flat Number
                      </th>
                      <th
                        style={{
                          padding: "16px",
                          textAlign: "right",
                          color: "white",
                          fontWeight: "600",
                          fontSize: "14px",
                        }}
                      >
                        Amount
                      </th>
                      <th
                        style={{
                          padding: "16px",
                          textAlign: "center",
                          color: "white",
                          fontWeight: "600",
                          fontSize: "14px",
                        }}
                      >
                        Status
                      </th>
                      <th
                        style={{
                          padding: "16px",
                          textAlign: "center",
                          color: "white",
                          fontWeight: "600",
                          fontSize: "14px",
                        }}
                      >
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((row, index) => (
                      <tr
                        key={row.registration_no}
                        style={{
                          backgroundColor:
                            index % 2 === 0 ? "#f8fafc" : "white",
                          borderBottom: "1px solid #e2e8f0",
                          transition: "background-color 0.2s ease",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#6E76E515";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor =
                            index % 2 === 0 ? "#f8fafc" : "white";
                        }}
                      >
                        <td
                          style={{
                            padding: "16px",
                            fontSize: "14px",
                            fontWeight: "600",
                            color: "#1f2937",
                          }}
                        >
                          {row.registration_no}
                        </td>
                        <td
                          style={{
                            padding: "16px",
                            fontSize: "14px",
                            color: "#64748b",
                          }}
                        >
                          {row.employee}
                        </td>
                        <td
                          style={{
                            padding: "16px",
                            fontSize: "14px",
                            color: "#64748b",
                          }}
                        >
                          {row.project}
                        </td>
                        <td
                          style={{
                            padding: "16px",
                            fontSize: "14px",
                            color: "#64748b",
                          }}
                        >
                          {row.building}
                        </td>
                        <td
                          style={{
                            padding: "16px",
                            fontSize: "14px",
                            color: "#64748b",
                          }}
                        >
                          {row.flat}
                        </td>
                        <td
                          style={{
                            padding: "16px",
                            fontSize: "14px",
                            fontWeight: "600",
                            color: "#37CD2A",
                            textAlign: "right",
                          }}
                        >
                          {formatCurrency(row.total_aggremental_amount)}
                        </td>
                        <td style={{ padding: "16px", textAlign: "center" }}>
                          <span
                            style={{
                              padding: "6px 12px",
                              borderRadius: "20px",
                              fontSize: "12px",
                              fontWeight: "600",
                              background:
                                row.status === "Confirmed"
                                  ? "#37CD2A15"
                                  : "#FFE66D15",
                              color:
                                row.status === "Confirmed"
                                  ? "#37CD2A"
                                  : "#F59E0B",
                            }}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "16px",
                            fontSize: "14px",
                            color: "#64748b",
                            textAlign: "center",
                          }}
                        >
                          {new Date(row.booking_date).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div
                style={{
                  height: "200px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#64748b",
                  border: "2px dashed #e2e8f0",
                  borderRadius: "12px",
                }}
              >
                <Home
                  size={48}
                  style={{ marginBottom: "16px", opacity: 0.5 }}
                />
                <p style={{ fontSize: "16px", fontWeight: "500", margin: 0 }}>
                  No bookings found for the selected criteria
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    margin: "8px 0 0 0",
                    opacity: 0.7,
                  }}
                >
                  Try adjusting your filters to see more data
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default EmployeeWiseBookingReport;
