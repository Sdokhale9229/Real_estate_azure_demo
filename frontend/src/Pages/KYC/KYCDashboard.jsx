// KYCDashboard.jsx - Main Dashboard Component
import React, { useState, useEffect, useMemo } from "react";
import KYCStats from "./components/KYCStats";
import KYCAnalytics from "./components/KYCAnalytics";
import KYCFilters from "./components/KYCFilters";
import KYCTable from "./components/KYCTable";
import KYCDetailModal from "./components/KYCDetailModal";
import NotificationSystem from "./components/NotificationSystem";
import { mockKYCData } from "./services/kycService";
import { processKYCAnalytics } from "./utils/analyticsUtils";
import "./styles/KYCDashboard.css";

const KYCDashboard = () => {
  // State management
  const [kycData, setKycData] = useState(mockKYCData);
  const [filteredData, setFilteredData] = useState(mockKYCData);
  const [loading, setLoading] = useState(false);
  const [selectedKYC, setSelectedKYC] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState("dashboard"); // 'dashboard' or 'analytics'
  const [notifications, setNotifications] = useState([]);

  // Filters state
  const [filters, setFilters] = useState({
    search: "",
    status: "All",
    priority: "All",
    dateRange: { start: null, end: null },
    assignedTo: "All",
    riskLevel: "All",
  });

  // User info (in real app, this would come from authentication context)
  const isAdmin = true;
  const currentUser = { name: "Admin User", role: "admin" };

  // Process analytics data
  const analyticsData = useMemo(() => {
    return processKYCAnalytics(kycData);
  }, [kycData]);

  // Filter data based on current filters
  useEffect(() => {
    let filtered = kycData;

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.customerName.toLowerCase().includes(searchTerm) ||
          item.email.toLowerCase().includes(searchTerm) ||
          item.phone.includes(searchTerm) ||
          item.leadId.toLowerCase().includes(searchTerm)
      );
    }

    // Status filter
    if (filters.status !== "All") {
      filtered = filtered.filter((item) => item.status === filters.status);
    }

    // Priority filter
    if (filters.priority !== "All") {
      filtered = filtered.filter((item) => item.priority === filters.priority);
    }

    // Risk level filter
    if (filters.riskLevel !== "All") {
      const riskMap = { Low: [0, 1], Medium: [2], High: [3, 4, 5] };
      if (riskMap[filters.riskLevel]) {
        filtered = filtered.filter((item) =>
          riskMap[filters.riskLevel].includes(item.riskScore)
        );
      }
    }

    // Date range filter
    if (filters.dateRange.start && filters.dateRange.end) {
      filtered = filtered.filter((item) => {
        const itemDate = new Date(item.submittedAt);
        return (
          itemDate >= filters.dateRange.start &&
          itemDate <= filters.dateRange.end
        );
      });
    }

    // Assigned to filter
    if (filters.assignedTo !== "All") {
      filtered = filtered.filter(
        (item) => item.assignedTo === filters.assignedTo
      );
    }

    setFilteredData(filtered);
  }, [kycData, filters]);

  // Handle KYC status change
  const handleStatusChange = async (data) => {
    setLoading(true);
    try {
      const newStatus = data.action === "approve" ? "Approved" : "Rejected";
      const timestamp = new Date().toISOString();

      setKycData((prev) =>
        prev.map((item) => {
          if (item.id === data.id) {
            return {
              ...item,
              status: newStatus,
              [data.action === "approve" ? "approvedAt" : "rejectedAt"]:
                timestamp,
              comments: [
                ...item.comments,
                {
                  id: Date.now(),
                  user: currentUser.name,
                  message: data.comment,
                  timestamp,
                },
              ],
            };
          }
          return item;
        })
      );

      addNotification(`KYC ${data.action}d successfully`, "success");
    } catch (error) {
      addNotification(`Failed to ${data.action} KYC`, "error");
    } finally {
      setLoading(false);
    }
  };

  // Handle view KYC details
  const handleViewDetails = (kyc) => {
    setSelectedKYC(kyc);
    setDetailModalOpen(true);
  };

  // Handle refresh data
  const handleRefresh = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      addNotification("Data refreshed successfully", "success");
    } catch (error) {
      addNotification("Failed to refresh data", "error");
    } finally {
      setLoading(false);
    }
  };

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Add notification
  const addNotification = (message, type = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 5000);
  };

  // Handle bulk actions
  const handleBulkAction = async (action, selectedIds) => {
    setLoading(true);
    try {
      // Simulate bulk action
      await new Promise((resolve) => setTimeout(resolve, 1500));
      addNotification(
        `Bulk ${action} completed for ${selectedIds.length} records`,
        "success"
      );
    } catch (error) {
      addNotification(`Bulk ${action} failed`, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="kyc-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo-section">
              <div className="logo-icon">🔐</div>
              <h1 className="dashboard-title">KYC Management System</h1>
            </div>

            <nav className="view-navigation">
              <button
                className={`nav-button ${
                  currentView === "dashboard" ? "active" : ""
                }`}
                onClick={() => setCurrentView("dashboard")}
              >
                📊 Dashboard
              </button>
              <button
                className={`nav-button ${
                  currentView === "analytics" ? "active" : ""
                }`}
                onClick={() => setCurrentView("analytics")}
              >
                📈 Analytics
              </button>
            </nav>
          </div>

          <div className="header-right">
            <div className="user-info">
              <span className={`role-badge ${isAdmin ? "admin" : "viewer"}`}>
                {isAdmin ? "Admin Access" : "View Only"}
              </span>
            </div>
            <button
              className="refresh-button"
              onClick={handleRefresh}
              disabled={loading}
            >
              🔄 {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>

        {/* Loading Bar */}
        {loading && (
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        )}
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Dashboard View */}
          {currentView === "dashboard" && (
            <>
              {/* Stats Section */}
              <KYCStats data={filteredData} isAdmin={isAdmin} />

              {/* Filters Section */}
              <KYCFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                totalRecords={kycData.length}
                filteredRecords={filteredData.length}
                data={kycData}
              />

              {/* Table Section */}
              <KYCTable
                data={filteredData}
                isAdmin={isAdmin}
                onViewDetails={handleViewDetails}
                onStatusChange={handleStatusChange}
                onBulkAction={handleBulkAction}
                loading={loading}
              />
            </>
          )}

          {/* Analytics View */}
          {currentView === "analytics" && (
            <KYCAnalytics
              data={analyticsData}
              filteredData={filteredData}
              totalData={kycData}
            />
          )}
        </div>
      </main>

      {/* KYC Detail Modal */}
      <KYCDetailModal
        open={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        kycData={selectedKYC}
        isAdmin={isAdmin}
        onStatusChange={handleStatusChange}
      />

      {/* Notification System */}
      <NotificationSystem notifications={notifications} />
    </div>
  );
};

export default KYCDashboard;
