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
  Users,
  DollarSign,
  Calendar,
  Award,
  Filter,
  Download,
  Eye,
  EyeOff,
  ArrowLeft,
  Star,
} from "lucide-react";
import DashboardLayout from "../../../component/DashboardLayout";

// Complete demo broker data
const allBrokerData = [
  {
    broker_name: "Rajesh Sharma",
    customers_served: 25,
    total_sales: 15,
    brokerage_earned: "₹12,50,000",
    commission_rate: "2.5%",
    experience_years: 8,
    rating: 4.8,
    region: "North Mumbai",
    specialization: "Luxury Properties",
    active_since: "2024-01-15",
  },
  {
    broker_name: "Priya Patel",
    customers_served: 32,
    total_sales: 18,
    brokerage_earned: "₹15,60,000",
    commission_rate: "3.0%",
    experience_years: 12,
    rating: 4.9,
    region: "South Mumbai",
    specialization: "Commercial",
    active_since: "2024-02-10",
  },
  {
    broker_name: "Amit Kumar",
    customers_served: 18,
    total_sales: 12,
    brokerage_earned: "₹8,40,000",
    commission_rate: "2.8%",
    experience_years: 5,
    rating: 4.5,
    region: "Central Mumbai",
    specialization: "Residential",
    active_since: "2024-03-05",
  },
  {
    broker_name: "Sneha Gupta",
    customers_served: 28,
    total_sales: 20,
    brokerage_earned: "₹18,90,000",
    commission_rate: "3.2%",
    experience_years: 10,
    rating: 4.7,
    region: "West Mumbai",
    specialization: "Premium Apartments",
    active_since: "2024-01-20",
  },
  {
    broker_name: "Vikram Singh",
    customers_served: 22,
    total_sales: 14,
    brokerage_earned: "₹11,20,000",
    commission_rate: "2.6%",
    experience_years: 6,
    rating: 4.4,
    region: "North Mumbai",
    specialization: "Villas",
    active_since: "2024-02-28",
  },
  {
    broker_name: "Kavita Joshi",
    customers_served: 35,
    total_sales: 22,
    brokerage_earned: "₹21,40,000",
    commission_rate: "3.5%",
    experience_years: 15,
    rating: 4.9,
    region: "South Mumbai",
    specialization: "High-Rise",
    active_since: "2024-01-08",
  },
  {
    broker_name: "Arjun Mehta",
    customers_served: 20,
    total_sales: 11,
    brokerage_earned: "₹9,80,000",
    commission_rate: "2.4%",
    experience_years: 4,
    rating: 4.3,
    region: "Central Mumbai",
    specialization: "Budget Homes",
    active_since: "2024-03-15",
  },
  {
    broker_name: "Deepika Reddy",
    customers_served: 30,
    total_sales: 19,
    brokerage_earned: "₹16,80,000",
    commission_rate: "3.1%",
    experience_years: 9,
    rating: 4.6,
    region: "West Mumbai",
    specialization: "Luxury Condos",
    active_since: "2024-02-01",
  },
];

const regions = [
  { id: 1, name: "All Regions", value: "all" },
  { id: 2, name: "North Mumbai", value: "North Mumbai" },
  { id: 3, name: "South Mumbai", value: "South Mumbai" },
  { id: 4, name: "Central Mumbai", value: "Central Mumbai" },
  { id: 5, name: "West Mumbai", value: "West Mumbai" },
];

const BrokerReport = () => {
  const [brokerData, setBrokerData] = useState(allBrokerData);
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [dateRange, setDateRange] = useState({
    start: "2024-01-01",
    end: "2024-12-31",
  });
  const [showTable, setShowTable] = useState(true);
  const [animateCards, setAnimateCards] = useState(false);
  const [filteredData, setFilteredData] = useState(allBrokerData);

  useEffect(() => {
    setAnimateCards(true);
    const timer = setTimeout(() => setAnimateCards(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Filter data based on region selection and date range
  const applyFilters = () => {
    let filtered = allBrokerData;

    // Filter by region
    if (selectedRegion !== "all") {
      filtered = filtered.filter((item) => item.region === selectedRegion);
    }

    // Filter by date range
    filtered = filtered.filter((item) => {
      const itemDate = item.active_since;
      return itemDate >= dateRange.start && itemDate <= dateRange.end;
    });

    setFilteredData(filtered);
    setBrokerData(filtered);
  };

  // Apply filters when component mounts
  useEffect(() => {
    applyFilters();
  }, []);

  // Handle region dropdown change
  const handleRegionChange = (e) => {
    setSelectedRegion(e.target.value);
  };

  // Handle filter button click
  const handleFilterClick = () => {
    applyFilters();
  };

  // Handle export functionality
  const handleExport = () => {
    const csvContent = [
      [
        "Broker Name",
        "Customers Served",
        "Total Sales",
        "Brokerage Earned",
        "Commission Rate",
        "Experience",
        "Rating",
        "Region",
        "Specialization",
      ],
      ...brokerData.map((row) => [
        row.broker_name,
        row.customers_served,
        row.total_sales,
        row.brokerage_earned,
        row.commission_rate,
        row.experience_years,
        row.rating,
        row.region,
        row.specialization,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `broker_report_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  // Handle back button
  const handleBack = () => {
    setSelectedRegion("all");
    setDateRange({ start: "2024-01-01", end: "2024-12-31" });
    setBrokerData(allBrokerData);
    setFilteredData(allBrokerData);
    // alert("Navigated back to reports dashboard");
    window.history.back(); // This will navigate back in the browser history
  };

  // Analytics calculations
  const totalBrokers = brokerData.length;
  const totalCustomersServed = brokerData.reduce(
    (sum, item) => sum + item.customers_served,
    0
  );
  const totalSales = brokerData.reduce(
    (sum, item) => sum + item.total_sales,
    0
  );
  const totalBrokerage = brokerData.reduce(
    (sum, item) => sum + parseInt(item.brokerage_earned.replace(/[₹,]/g, "")),
    0
  );
  const avgRating =
    brokerData.length > 0
      ? (
          brokerData.reduce((sum, item) => sum + item.rating, 0) /
          brokerData.length
        ).toFixed(1)
      : 0;

  // Chart data
  const regionData = brokerData.reduce((acc, item) => {
    const region = item.region;
    if (!acc[region]) {
      acc[region] = { region, brokers: 0, sales: 0, customers: 0 };
    }
    acc[region].brokers += 1;
    acc[region].sales += item.total_sales;
    acc[region].customers += item.customers_served;
    return acc;
  }, {});

  const regionChartData = Object.values(regionData);

  // Top performers data
  const topPerformers = [...brokerData]
    .sort(
      (a, b) =>
        parseInt(b.brokerage_earned.replace(/[₹,]/g, "")) -
        parseInt(a.brokerage_earned.replace(/[₹,]/g, ""))
    )
    .slice(0, 5);

  // Performance trends
  const performanceData = [
    { month: "Jan", sales: 45, customers: 120 },
    { month: "Feb", sales: 52, customers: 135 },
    { month: "Mar", sales: 48, customers: 128 },
    { month: "Apr", sales: totalSales, customers: totalCustomersServed },
  ];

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
      width: "100%",
      boxSizing: "border-box",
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
      : color.includes("purple")
      ? "#f3e8ff"
      : "#fef3c7";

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
                : color.includes("purple")
                ? "#7c3aed"
                : "#f59e0b",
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
                : color.includes("purple")
                ? "#7c3aed"
                : "#f59e0b",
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

  const getRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={i}
          style={{
            height: "14px",
            width: "14px",
            color: "#fbbf24",
            fill: "#fbbf24",
          }}
        />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star
          key="half"
          style={{
            height: "14px",
            width: "14px",
            color: "#fbbf24",
            fill: "#fbbf24",
            opacity: 0.5,
          }}
        />
      );
    }

    return stars;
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
                  🏆 Broker Report
                </h1>
                <p style={{ color: "#6b7280", margin: "0" }}>
                  Comprehensive broker performance analytics and insights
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
                  value={selectedRegion}
                  onChange={handleRegionChange}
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
                  {regions.map((region) => (
                    <option key={region.id} value={region.value}>
                      {region.name}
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
                window.innerWidth >= 1200
                  ? "repeat(5, 1fr)"
                  : window.innerWidth >= 768
                  ? "repeat(3, 1fr)"
                  : window.innerWidth >= 640
                  ? "repeat(2, 1fr)"
                  : "1fr",
              gap: "16px",
              marginBottom: "24px",
              width: "100%",
            }}
          >
            <StatCard
              title="Total Brokers"
              value={totalBrokers}
              subtitle="Active brokers"
              icon={Users}
              color="text-blue-600"
              trend={8}
            />
            <StatCard
              title="Customers Served"
              value={totalCustomersServed}
              subtitle="This period"
              icon={Calendar}
              color="text-green-600"
              trend={12}
            />
            <StatCard
              title="Total Sales"
              value={totalSales}
              subtitle="Properties sold"
              icon={Award}
              color="text-purple-600"
              trend={15}
            />
            <StatCard
              title="Total Brokerage"
              value={`₹${(totalBrokerage / 100000).toFixed(1)}L`}
              subtitle="Commission earned"
              icon={DollarSign}
              color="text-orange-600"
              trend={18}
            />
            <StatCard
              title="Average Rating"
              value={`${avgRating}⭐`}
              subtitle="Broker rating"
              icon={Star}
              color="text-yellow-600"
              trend={5}
            />
          </div>

          {/* Charts Section */}
          {brokerData.length > 0 ? (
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
              {/* Regional Performance */}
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
                  📍 Regional Performance
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#6366F1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Top Performers */}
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
                  🏆 Top Performers
                </h3>
                <div style={{ height: "300px", overflowY: "auto" }}>
                  {topPerformers.map((broker, index) => (
                    <div
                      key={broker.broker_name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px",
                        margin: "8px 0",
                        backgroundColor: "#f8fafc",
                        borderRadius: "8px",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <div
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            backgroundColor:
                              index === 0
                                ? "#fbbf24"
                                : index === 1
                                ? "#d1d5db"
                                : index === 2
                                ? "#cd7c2f"
                                : "#6366f1",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontWeight: "bold",
                            fontSize: "14px",
                          }}
                        >
                          {index + 1}
                        </div>
                        <div>
                          <p
                            style={{
                              margin: "0",
                              fontWeight: "600",
                              color: "#1f2937",
                            }}
                          >
                            {broker.broker_name}
                          </p>
                          <p
                            style={{
                              margin: "0",
                              fontSize: "12px",
                              color: "#6b7280",
                            }}
                          >
                            {broker.region}
                          </p>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p
                          style={{
                            margin: "0",
                            fontWeight: "600",
                            color: "#059669",
                          }}
                        >
                          {broker.brokerage_earned}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            justifyContent: "flex-end",
                          }}
                        >
                          {getRatingStars(broker.rating)}
                          <span
                            style={{
                              fontSize: "12px",
                              color: "#6b7280",
                              marginLeft: "4px",
                            }}
                          >
                            {broker.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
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
                No broker data available for the selected filters. Please adjust
                your criteria.
              </h3>
            </div>
          )}

          {/* Performance Trends */}
          {brokerData.length > 0 && (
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
                📊 Performance Trends
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="customers"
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

          {/* Broker Details Table */}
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
                    👥 Broker Details List
                  </h3>
                  <p style={{ color: "#6b7280", margin: "0" }}>
                    Total Records: {brokerData.length}
                    {selectedRegion !== "all" && (
                      <span style={{ color: "#3b82f6", fontWeight: "500" }}>
                        {" "}
                        • Filtered by: {selectedRegion}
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

            {showTable && brokerData.length > 0 && (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr
                      style={{
                        background:
                          "linear-gradient(135deg, #6E76E5 0%, #8b5cf6 100%)",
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
                        Broker Name
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Region
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Customers Served
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Total Sales
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Experience
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Rating
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Specialization
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "center",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Commission
                      </th>
                      <th
                        style={{
                          padding: "12px 16px",
                          textAlign: "right",
                          fontSize: "14px",
                          fontWeight: "500",
                        }}
                      >
                        Brokerage Earned
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {brokerData.map((row, index) => (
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
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "#111827",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                          >
                            <div
                              style={{
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                backgroundColor: "#6366f1",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "white",
                                fontSize: "12px",
                                fontWeight: "bold",
                              }}
                            >
                              {row.broker_name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </div>
                            {row.broker_name}
                          </div>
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
                            {row.region}
                          </span>
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                            fontWeight: "600",
                          }}
                        >
                          {row.customers_served}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                            fontWeight: "600",
                          }}
                        >
                          {row.total_sales}
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          {row.experience_years} years
                        </td>
                        <td
                          style={{
                            padding: "12px 16px",
                            fontSize: "14px",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "4px",
                            }}
                          >
                            {getRatingStars(row.rating)}
                            <span
                              style={{
                                marginLeft: "4px",
                                fontSize: "12px",
                                color: "#6b7280",
                              }}
                            >
                              {row.rating}
                            </span>
                          </div>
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
                              backgroundColor: "#f3e8ff",
                              color: "#7c3aed",
                              borderRadius: "9999px",
                              fontSize: "12px",
                              fontWeight: "500",
                            }}
                          >
                            {row.specialization}
                          </span>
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
                              backgroundColor: "#fef3c7",
                              color: "#92400e",
                              borderRadius: "9999px",
                              fontSize: "12px",
                              fontWeight: "500",
                            }}
                          >
                            {row.commission_rate}
                          </span>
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
                          {row.brokerage_earned}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {showTable && brokerData.length === 0 && (
              <div
                style={{
                  padding: "48px",
                  textAlign: "center",
                  color: "#6b7280",
                }}
              >
                <h4 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>
                  No Brokers Found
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

export default BrokerReport;
