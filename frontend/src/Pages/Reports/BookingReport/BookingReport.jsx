import React, { useState, useEffect } from "react";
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
  Home,
  Users,
  Calendar,
  DollarSign,
  Filter,
  Download,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";
import DashboardLayout from "../../../component/DashboardLayout";

// Complete demo data
const allBookingData = [
  {
    entry_time: "2024-12-15T10:30:00",
    property_name: "Skyline Residences",
    wing_name: "A",
    flat_no: "A-101",
    floor: "1",
    facing: "North",
    configuration: "2BHK",
    balcony: "1",
    parking_allotted: "yes",
    carpet_area: "650",
    sales_area: "850",
    balcony_area: "80",
    status: "sold",
    sold_to: "John Smith",
    amount: "₹45,00,000",
  },
  {
    entry_time: "2024-12-14T14:20:00",
    property_name: "Green Valley Apartments",
    wing_name: "B",
    flat_no: "B-205",
    floor: "2",
    facing: "South",
    configuration: "3BHK",
    balcony: "2",
    parking_allotted: "yes",
    carpet_area: "950",
    sales_area: "1200",
    balcony_area: "120",
    status: "available",
    sold_to: "-",
    amount: "₹65,00,000",
  },
  {
    entry_time: "2024-12-13T09:15:00",
    property_name: "Ocean View Towers",
    wing_name: "C",
    flat_no: "C-304",
    floor: "3",
    facing: "East",
    configuration: "1BHK",
    balcony: "1",
    parking_allotted: "no",
    carpet_area: "450",
    sales_area: "600",
    balcony_area: "60",
    status: "booked",
    sold_to: "Sarah Johnson",
    amount: "₹32,00,000",
  },
  {
    entry_time: "2024-12-12T16:45:00",
    property_name: "Skyline Residences",
    wing_name: "A",
    flat_no: "A-502",
    floor: "5",
    facing: "West",
    configuration: "3BHK",
    balcony: "2",
    parking_allotted: "yes",
    carpet_area: "1100",
    sales_area: "1400",
    balcony_area: "140",
    status: "sold",
    sold_to: "Mike Chen",
    amount: "₹72,00,000",
  },
  {
    entry_time: "2024-12-11T11:30:00",
    property_name: "Green Valley Apartments",
    wing_name: "B",
    flat_no: "B-103",
    floor: "1",
    facing: "North",
    configuration: "2BHK",
    balcony: "1",
    parking_allotted: "yes",
    carpet_area: "700",
    sales_area: "900",
    balcony_area: "90",
    status: "available",
    sold_to: "-",
    amount: "₹48,00,000",
  },
  {
    entry_time: "2024-12-10T13:20:00",
    property_name: "Ocean View Towers",
    wing_name: "C",
    flat_no: "C-601",
    floor: "6",
    facing: "South",
    configuration: "4BHK",
    balcony: "3",
    parking_allotted: "yes",
    carpet_area: "1300",
    sales_area: "1650",
    balcony_area: "180",
    status: "sold",
    sold_to: "Emma Davis",
    amount: "₹85,00,000",
  },
  {
    entry_time: "2024-12-09T15:30:00",
    property_name: "Skyline Residences",
    wing_name: "B",
    flat_no: "B-201",
    floor: "2",
    facing: "North",
    configuration: "1BHK",
    balcony: "1",
    parking_allotted: "no",
    carpet_area: "420",
    sales_area: "550",
    balcony_area: "50",
    status: "available",
    sold_to: "-",
    amount: "₹28,00,000",
  },
  {
    entry_time: "2024-12-08T12:15:00",
    property_name: "Green Valley Apartments",
    wing_name: "A",
    flat_no: "A-301",
    floor: "3",
    facing: "East",
    configuration: "3BHK",
    balcony: "2",
    parking_allotted: "yes",
    carpet_area: "980",
    sales_area: "1250",
    balcony_area: "110",
    status: "booked",
    sold_to: "Alex Brown",
    amount: "₹68,00,000",
  },
  {
    entry_time: "2024-11-30T14:45:00",
    property_name: "Ocean View Towers",
    wing_name: "A",
    flat_no: "A-505",
    floor: "5",
    facing: "West",
    configuration: "2BHK",
    balcony: "1",
    parking_allotted: "yes",
    carpet_area: "720",
    sales_area: "920",
    balcony_area: "85",
    status: "sold",
    sold_to: "Lisa Wang",
    amount: "₹52,00,000",
  },
  {
    entry_time: "2024-11-25T10:00:00",
    property_name: "Skyline Residences",
    wing_name: "C",
    flat_no: "C-404",
    floor: "4",
    facing: "South",
    configuration: "4BHK",
    balcony: "3",
    parking_allotted: "yes",
    carpet_area: "1400",
    sales_area: "1800",
    balcony_area: "200",
    status: "available",
    sold_to: "-",
    amount: "₹95,00,000",
  },
];

const properties = [
  { id: 1, name: "All Properties", value: "all" },
  { id: 2, name: "Skyline Residences", value: "Skyline Residences" },
  { id: 3, name: "Green Valley Apartments", value: "Green Valley Apartments" },
  { id: 4, name: "Ocean View Towers", value: "Ocean View Towers" },
];

const BookingReport = () => {
  const [bookingData, setBookingData] = useState(allBookingData);
  const [selectedProperty, setSelectedProperty] = useState("all");
  const [dateRange, setDateRange] = useState({
    start: "2024-11-01",
    end: "2024-12-31",
  });
  const [showTable, setShowTable] = useState(true);
  const [animateCards, setAnimateCards] = useState(false);
  const [filteredData, setFilteredData] = useState(allBookingData);

  useEffect(() => {
    setAnimateCards(true);
    const timer = setTimeout(() => setAnimateCards(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Filter data based on property selection and date range
  const applyFilters = () => {
    let filtered = allBookingData;

    // Filter by property
    if (selectedProperty !== "all") {
      filtered = filtered.filter(
        (item) => item.property_name === selectedProperty
      );
    }

    // Filter by date range
    filtered = filtered.filter((item) => {
      const itemDate = item.entry_time.substring(0, 10);
      return itemDate >= dateRange.start && itemDate <= dateRange.end;
    });

    setFilteredData(filtered);
    setBookingData(filtered);
  };

  // Apply filters when component mounts
  useEffect(() => {
    applyFilters();
  }, []);

  // Handle property dropdown change
  const handlePropertyChange = (e) => {
    setSelectedProperty(e.target.value);
  };

  // Handle filter button click
  const handleFilterClick = () => {
    applyFilters();
  };

  // Handle export functionality
  const handleExport = () => {
    const csvContent = [
      [
        "Entry Date",
        "Property Name",
        "Wing",
        "Flat No",
        "Floor",
        "Facing",
        "Configuration",
        "Balcony",
        "Parking",
        "Carpet Area",
        "Sales Area",
        "Balcony Area",
        "Status",
        "Customer",
        "Amount",
      ],
      ...bookingData.map((row) => [
        row.entry_time.substring(0, 10),
        row.property_name,
        row.wing_name,
        row.flat_no,
        row.floor,
        row.facing,
        row.configuration,
        row.balcony,
        row.parking_allotted,
        row.carpet_area,
        row.sales_area,
        row.balcony_area,
        row.status,
        row.sold_to,
        row.amount,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `booking_report_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  // Handle back button
  const handleBack = () => {
    // Reset to show all data
    setSelectedProperty("all");
    setDateRange({ start: "2024-11-01", end: "2024-12-31" });
    setBookingData(allBookingData);
    setFilteredData(allBookingData);
    // alert("Navigated back to main dashboard");
    window.history.back();
  };

  // Analytics calculations
  const totalProperties = bookingData.length;
  const soldProperties = bookingData.filter(
    (item) => item.status === "sold"
  ).length;
  const bookedProperties = bookingData.filter(
    (item) => item.status === "booked"
  ).length;
  const availableProperties = bookingData.filter(
    (item) => item.status === "available"
  ).length;

  const totalRevenue = bookingData
    .filter((item) => item.status === "sold")
    .reduce((sum, item) => sum + parseInt(item.amount.replace(/[₹,]/g, "")), 0);

  // Chart data
  const statusData = [
    { name: "Sold", value: soldProperties, color: "#10B981" },
    { name: "Booked", value: bookedProperties, color: "#F59E0B" },
    { name: "Available", value: availableProperties, color: "#EF4444" },
  ].filter((item) => item.value > 0); // Only show non-zero values

  const configurationData = bookingData.reduce((acc, item) => {
    const config = item.configuration;
    acc[config] = (acc[config] || 0) + 1;
    return acc;
  }, {});

  const configChartData = Object.entries(configurationData).map(
    ([key, value]) => ({
      name: key,
      count: value,
    })
  );

  // Monthly data based on filtered results
  const monthlyData = (() => {
    const months = ["Nov", "Dec"];
    return months.map((month) => {
      const monthData = bookingData.filter((item) => {
        const itemMonth = new Date(item.entry_time).toLocaleDateString("en", {
          month: "short",
        });
        return itemMonth === month;
      });
      const sales = monthData.filter((item) => item.status === "sold").length;
      const bookings = monthData.filter(
        (item) => item.status === "booked"
      ).length;
      return { month, sales, bookings: sales + bookings };
    });
  })();

  const getStatCardStyles = (color) => {
    const baseStyles = {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "24px",
      boxShadow:
        "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      border: "1px solid #f3f4f6",
      transition: "all 0.3s ease",
      cursor: "pointer",
    };

    if (animateCards) {
      baseStyles.animation = "bounce 0.6s ease-in-out";
    }

    return baseStyles;
  };

  const getIconContainerStyles = (color) => {
    const baseColor = color.includes("green")
      ? "#dcfce7"
      : color.includes("blue")
      ? "#dbeafe"
      : color.includes("orange")
      ? "#fed7aa"
      : "#f3e8ff";

    return {
      padding: "12px",
      borderRadius: "50%",
      backgroundColor: baseColor,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    };
  };

  const StatCard = ({ title, value, subtitle, icon: Icon, color, trend }) => (
    <div
      style={getStatCardStyles(color)}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <p
            style={{
              color: "#6b7280",
              fontSize: "14px",
              fontWeight: "500",
              margin: "0 0 8px 0",
            }}
          >
            {title}
          </p>
          <p
            style={{
              fontSize: "30px",
              fontWeight: "bold",
              color: color.includes("green")
                ? "#059669"
                : color.includes("blue")
                ? "#2563eb"
                : color.includes("orange")
                ? "#d97706"
                : "#7c3aed",
              margin: "0",
            }}
          >
            {value}
          </p>
          {subtitle && (
            <p
              style={{
                color: "#9ca3af",
                fontSize: "12px",
                margin: "4px 0 0 0",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
        <div style={getIconContainerStyles(color)}>
          <Icon
            style={{
              height: "24px",
              width: "24px",
              color: color.includes("green")
                ? "#059669"
                : color.includes("blue")
                ? "#2563eb"
                : color.includes("orange")
                ? "#d97706"
                : "#7c3aed",
            }}
          />
        </div>
      </div>
      {trend && (
        <div
          style={{ display: "flex", alignItems: "center", marginTop: "16px" }}
        >
          {trend > 0 ? (
            <TrendingUp
              style={{
                height: "16px",
                width: "16px",
                color: "#10b981",
                marginRight: "4px",
              }}
            />
          ) : (
            <TrendingDown
              style={{
                height: "16px",
                width: "16px",
                color: "#ef4444",
                marginRight: "4px",
              }}
            />
          )}
          <span
            style={{
              fontSize: "14px",
              color: trend > 0 ? "#059669" : "#dc2626",
              fontWeight: "500",
            }}
          >
            {Math.abs(trend)}% from last month
          </span>
        </div>
      )}
    </div>
  );

  const getStatusBadgeStyles = (status) => {
    const baseStyles = {
      padding: "6px 12px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: "500",
      textAlign: "center",
    };

    switch (status) {
      case "sold":
        return { ...baseStyles, backgroundColor: "#d1fae5", color: "#065f46" };
      case "booked":
        return { ...baseStyles, backgroundColor: "#fef3c7", color: "#92400e" };
      default:
        return { ...baseStyles, backgroundColor: "#f3f4f6", color: "#374151" };
    }
  };

  const getParkingBadgeStyles = (parking) => {
    const baseStyles = {
      padding: "4px 8px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: "500",
    };

    return parking === "yes"
      ? { ...baseStyles, backgroundColor: "#d1fae5", color: "#065f46" }
      : { ...baseStyles, backgroundColor: "#fee2e2", color: "#991b1b" };
  };

  return (
    <DashboardLayout>
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #faf5ff 100%)",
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
              padding: "12px 20px",
              backgroundColor: "#6366f1",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              marginBottom: "16px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#5b21b6";
              e.target.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#6366f1";
              e.target.style.transform = "translateY(0)";
            }}
          >
            <ArrowLeft style={{ height: "20px", width: "20px" }} />
            Back to Reports
          </button>

          {/* Header */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              padding: "20px",
              marginBottom: "20px",
              border: "1px solid #f3f4f6",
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
                gap: "16px",
              }}
            >
              <div>
                <h1
                  style={{
                    fontSize: "30px",
                    fontWeight: "bold",
                    color: "#1f2937",
                    margin: "0 0 8px 0",
                  }}
                >
                  📊 Booking Report
                </h1>
                <p style={{ color: "#6b7280", margin: "0" }}>
                  Real-time property booking analytics and insights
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
                  value={selectedProperty}
                  onChange={handlePropertyChange}
                  style={{
                    padding: "8px 16px",
                    border: "1px solid #d1d5db",
                    borderRadius: "8px",
                    fontSize: "14px",
                    outline: "none",
                    cursor: "pointer",
                    minWidth: "200px",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#3b82f6";
                    e.target.style.boxShadow =
                      "0 0 0 3px rgba(59, 130, 246, 0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#d1d5db";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  {properties.map((prop) => (
                    <option key={prop.id} value={prop.value}>
                      {prop.name}
                    </option>
                  ))}
                </select>

                <div style={{ display: "flex", gap: "8px" }}>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) =>
                      setDateRange({ ...dateRange, start: e.target.value })
                    }
                    style={{
                      padding: "8px 12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#3b82f6";
                      e.target.style.boxShadow =
                        "0 0 0 3px rgba(59, 130, 246, 0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#d1d5db";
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
                      padding: "8px 12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#3b82f6";
                      e.target.style.boxShadow =
                        "0 0 0 3px rgba(59, 130, 246, 0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#d1d5db";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                <button
                  onClick={handleFilterClick}
                  style={{
                    background:
                      "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                    color: "white",
                    padding: "8px 24px",
                    borderRadius: "8px",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background =
                      "linear-gradient(135deg, #1d4ed8 0%, #7c3aed 100%)";
                    e.target.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background =
                      "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  <Filter style={{ height: "16px", width: "16px" }} />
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
                window.innerWidth >= 1024
                  ? "repeat(4, 1fr)"
                  : window.innerWidth >= 768
                  ? "repeat(2, 1fr)"
                  : "1fr",
              gap: "16px",
              marginBottom: "24px",
              width: "100%",
            }}
          >
            <StatCard
              title="Total Properties"
              value={totalProperties}
              subtitle="Active listings"
              icon={Home}
              color="text-blue-600"
              trend={12}
            />
            <StatCard
              title="Properties Sold"
              value={soldProperties}
              subtitle="This period"
              icon={Users}
              color="text-green-600"
              trend={8}
            />
            <StatCard
              title="Total Revenue"
              value={`₹${(totalRevenue / 10000000).toFixed(1)}Cr`}
              subtitle="From sold properties"
              icon={DollarSign}
              color="text-purple-600"
              trend={15}
            />
            <StatCard
              title="Available Units"
              value={availableProperties}
              subtitle="Ready for booking"
              icon={Calendar}
              color="text-orange-600"
              trend={-5}
            />
          </div>

          {/* Charts Section */}
          {bookingData.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  window.innerWidth >= 1024 ? "repeat(2, 1fr)" : "1fr",
                gap: "16px",
                marginBottom: "24px",
                width: "100%",
              }}
            >
              {/* Status Distribution */}
              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  boxShadow:
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                  padding: "20px",
                  border: "1px solid #f3f4f6",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: "#1f2937",
                    margin: "0 0 16px 0",
                  }}
                >
                  📈 Property Status Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Configuration Chart */}
              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  boxShadow:
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                  padding: "20px",
                  border: "1px solid #f3f4f6",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: "#1f2937",
                    margin: "0 0 16px 0",
                  }}
                >
                  🏠 Configuration Breakdown
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={configChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          ) : (
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow:
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                padding: "32px",
                marginBottom: "24px",
                border: "1px solid #f3f4f6",
                textAlign: "center",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <h3 style={{ color: "#6b7280", fontSize: "18px", margin: "0" }}>
                No data available for the selected filters. Please adjust your
                criteria.
              </h3>
            </div>
          )}

          {/* Monthly Trends */}
          {bookingData.length > 0 && (
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow:
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                padding: "20px",
                marginBottom: "24px",
                border: "1px solid #f3f4f6",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: "600",
                  color: "#1f2937",
                  margin: "0 0 16px 0",
                }}
              >
                📊 Monthly Sales & Booking Trends
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="bookings"
                    stackId="1"
                    stroke="#F59E0B"
                    fill="#FEF3C7"
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stackId="1"
                    stroke="#10B981"
                    fill="#D1FAE5"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Property Table */}
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "12px",
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              border: "1px solid #f3f4f6",
              overflow: "hidden",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                padding: "20px",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: window.innerWidth < 640 ? "column" : "row",
                  alignItems: window.innerWidth < 640 ? "flex-start" : "center",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "20px",
                      fontWeight: "600",
                      color: "#1f2937",
                      margin: "0 0 4px 0",
                    }}
                  >
                    🏢 Property Listings
                  </h3>
                  <p style={{ color: "#6b7280", margin: "0" }}>
                    Total Records: {bookingData.length}
                    {selectedProperty !== "all" && (
                      <span style={{ color: "#3b82f6", fontWeight: "500" }}>
                        {" "}
                        • Filtered by: {selectedProperty}
                      </span>
                    )}
                  </p>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => setShowTable(!showTable)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 16px",
                      color: "#6b7280",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      backgroundColor: "white",
                      cursor: "pointer",
                      fontSize: "14px",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = "#f9fafb";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = "white";
                    }}
                  >
                    {showTable ? (
                      <EyeOff style={{ height: "16px", width: "16px" }} />
                    ) : (
                      <Eye style={{ height: "16px", width: "16px" }} />
                    )}
                    {showTable ? "Hide" : "Show"} Table
                  </button>
                  <button
                    onClick={handleExport}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 16px",
                      backgroundColor: "#059669",
                      color: "white",
                      borderRadius: "8px",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "14px",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = "#047857";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = "#059669";
                    }}
                  >
                    <Download style={{ height: "16px", width: "16px" }} />
                    Export CSV
                  </button>
                </div>
              </div>
            </div>

            {showTable && bookingData.length > 0 && (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr
                      style={{
                        background:
                          "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                        color: "white",
                      }}
                    >
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "left",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Entry Date
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "left",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Property Name
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Wing
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Flat No.
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Floor
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Facing
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Config
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Balcony
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Parking
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Carpet Area
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Status
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Customer
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "right",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookingData.map((row, index) => (
                      <tr
                        key={index}
                        style={{
                          backgroundColor:
                            index % 2 === 0 ? "#f9fafb" : "white",
                          transition: "background-color 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#eff6ff";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor =
                            index % 2 === 0 ? "#f9fafb" : "white";
                        }}
                      >
                        <td style={{ padding: "12px 16px", fontSize: "14px" }}>
                          {row.entry_time.substring(0, 10)}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "#111827",
                          }}
                        >
                          {row.property_name}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          {row.wing_name}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                            fontFamily: "monospace",
                          }}
                        >
                          {row.flat_no}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          {row.floor}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          {row.facing}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          <span
                            style={{
                              padding: "4px 8px",
                              backgroundColor: "#dbeafe",
                              color: "#1e40af",
                              borderRadius: "9999px",
                              fontSize: "12px",
                              fontWeight: "500",
                            }}
                          >
                            {row.configuration}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          {row.balcony}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          <span
                            style={getParkingBadgeStyles(row.parking_allotted)}
                          >
                            {row.parking_allotted.charAt(0).toUpperCase() +
                              row.parking_allotted.slice(1)}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          {row.carpet_area} sq.ft
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          <span style={getStatusBadgeStyles(row.status)}>
                            {row.status.charAt(0).toUpperCase() +
                              row.status.slice(1)}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                            fontWeight: "500",
                          }}
                        >
                          {row.sold_to}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "right",
                            fontWeight: "bold",
                            color: "#059669",
                          }}
                        >
                          {row.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {showTable && bookingData.length === 0 && (
              <div
                style={{
                  padding: "48px",
                  textAlign: "center",
                  color: "#6b7280",
                }}
              >
                <h4 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>
                  No Properties Found
                </h4>
                <p style={{ margin: "0" }}>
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

export default BookingReport;
