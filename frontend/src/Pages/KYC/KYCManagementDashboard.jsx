import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Shield,
  RefreshCw,
  TrendingUp,
  BarChart3,
  Users,
  Activity,
} from "lucide-react";
import { KYCHeader } from "./components/KYCHeader";
import { KYCStats } from "./components/KYCStats";
import { KYCFilters } from "./components/KYCFilters";
import { KYCTable } from "./components/KYCTable";
import { KYCAnalytics } from "./components/KYCAnalytics";
import { DetailModal } from "./components/DetailModal";
import { kycApi } from "./services/kycApi";
import { formatKYCData } from "./utils/formatters";
import { theme } from "./utils/theme";
import DashboardLayout from "../../component/DashboardLayout";
import { user } from "../../common_component/CurrentUserDetails";

const ElegantKYCDashboard = () => {
  // State Management
  const [kycData, setKycData] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedKYC, setSelectedKYC] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [filterOptions, setFilterOptions] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState(null);

  // Constants
  const pageSize = 20;
  const currentUser = { id: user.emp_id, emp_ids: [user.emp_id] };

  // Refs
  const lastApiCallRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Debounced search
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Load filter options
  useEffect(() => {
    let isMounted = true;

    const loadFilterOptions = async () => {
      try {
        const options = await kycApi.getFilterOptions(currentUser.emp_ids);
        if (isMounted) {
          setFilterOptions(options);
        }
      } catch (error) {
        if (isMounted) {
          console.error("Error loading filter options:", error);
        }
      }
    };

    if (Object.keys(filterOptions).length === 0) {
      loadFilterOptions();
    }

    return () => {
      isMounted = false;
    };
  }, []);

  // Load KYC data
  const loadKYCData = useCallback(
    async (resetPage = false) => {
      const apiCallKey = `${debouncedSearchTerm}-${statusFilter}-${priorityFilter}-${
        resetPage ? 1 : currentPage
      }`;
      if (lastApiCallRef.current === apiCallKey) return;
      lastApiCallRef.current = apiCallKey;

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        setLoading(true);
        setError(null);

        const filters = {};
        if (statusFilter !== "All") filters.status = statusFilter;
        if (priorityFilter !== "All") filters.priority = priorityFilter;

        const response = await kycApi.getKYCData(
          filters,
          debouncedSearchTerm,
          resetPage ? 1 : currentPage,
          pageSize,
          currentUser.emp_ids
        );

        const formattedData = formatKYCData(response.KYCData || []);
        setKycData(formattedData);
        setStatistics(response.Statistics);
        setTotalPages(response.PageCount || 1);
        setTotalCount(response.DataCount || 0);

        if (resetPage) {
          setCurrentPage(1);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error loading KYC data:", error);
          setError(error.message);
          setKycData([]);
        }
      } finally {
        setLoading(false);
        setInitialLoading(false);
      }
    },
    [debouncedSearchTerm, statusFilter, priorityFilter, currentPage]
  );

  // Initial load
  useEffect(() => {
    loadKYCData();
  }, []);

  // Load data when filters change
  useEffect(() => {
    if (!initialLoading) {
      loadKYCData(true);
    }
  }, [debouncedSearchTerm, statusFilter, priorityFilter]);

  // Load data when page changes
  useEffect(() => {
    if (!initialLoading && currentPage > 1) {
      loadKYCData();
    }
  }, [currentPage]);

  // Event handlers
  const handleStatusChange = useCallback(
    async (data) => {
      try {
        await kycApi.updateKYCStatus(
          data.id,
          data.action,
          data.comment,
          currentUser.id
        );
        loadKYCData();
      } catch (error) {
        console.error("Error updating KYC status:", error);
      }
    },
    [loadKYCData]
  );

  const handleCommentAdd = useCallback(
    async (data) => {
      try {
        await kycApi.addComment(data.id, data.comment, currentUser.id);
        loadKYCData();
      } catch (error) {
        console.error("Error adding comment:", error);
      }
    },
    [loadKYCData]
  );

  const handleViewDetails = useCallback((kyc) => {
    setSelectedKYC(kyc);
    setDetailModalOpen(true);
  }, []);

  const handleRefresh = useCallback(() => {
    lastApiCallRef.current = null;
    loadKYCData();
  }, [loadKYCData]);

  const handleStatsCardClick = useCallback((filterValue) => {
    setStatusFilter(filterValue);
  }, []);

  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  // Loading state
  if (initialLoading) {
    return (
      <DashboardLayout>
        <div
          style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                border: "4px solid rgba(255,255,255,0.3)",
                borderTop: `4px solid ${theme.colors.primary}`,
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                margin: "0 auto 20px",
              }}
            />
            <h2 style={{ color: theme.colors.text.primary, margin: 0 }}>
              Loading KYC Dashboard...
            </h2>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Error state
  if (error) {
    return (
      <DashboardLayout>
        <div
          style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              textAlign: "center",
              maxWidth: "500px",
              padding: "40px",
              backgroundColor: "white",
              borderRadius: "16px",
              boxShadow: theme.shadows.xl,
            }}
          >
            <Shield
              style={{
                height: "64px",
                width: "64px",
                color: theme.colors.error,
                marginBottom: "20px",
              }}
            />
            <h2 style={{ color: theme.colors.error, margin: "0 0 16px 0" }}>
              Error Loading Dashboard
            </h2>
            <p
              style={{
                color: theme.colors.text.secondary,
                marginBottom: "24px",
              }}
            >
              {error}
            </p>
            <button
              onClick={handleRefresh}
              style={{
                padding: "12px 24px",
                background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.target.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
            >
              Try Again
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%)",
          fontFamily: theme.fontFamily,
        }}
      >
        <KYCHeader onRefresh={handleRefresh} loading={loading} />

        <div
          style={{
            padding: "15px",
          }}
        >
          <KYCStats
            data={kycData}
            statistics={statistics}
            onFilterClick={handleStatsCardClick}
            activeFilter={statusFilter}
          />

          <KYCAnalytics data={kycData} statistics={statistics} />

          <KYCFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            filterOptions={filterOptions}
            totalCount={totalCount}
          />

          {loading && (
            <div
              style={{
                height: "4px",
                backgroundColor: "rgba(255,255,255,0.1)",
                borderRadius: "2px",
                overflow: "hidden",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  height: "100%",
                  background: `linear-gradient(90deg, ${theme.colors.primary} 0%, ${theme.colors.primaryLight} 50%, ${theme.colors.primary} 100%)`,
                  borderRadius: "2px",
                  animation: "shimmer 2s infinite linear",
                }}
              />
            </div>
          )}

          <KYCTable
            data={kycData}
            loading={loading}
            currentPage={currentPage}
            totalPages={totalPages}
            totalCount={totalCount}
            pageSize={pageSize}
            onViewDetails={handleViewDetails}
            onPageChange={handlePageChange}
          />
        </div>

        <DetailModal
          open={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          kycData={selectedKYC}
          onStatusChange={handleStatusChange}
          onCommentAdd={handleCommentAdd}
        />

        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </div>
    </DashboardLayout>
  );
};

export default ElegantKYCDashboard;
