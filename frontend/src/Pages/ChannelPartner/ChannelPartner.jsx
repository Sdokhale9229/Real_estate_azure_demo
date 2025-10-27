import React, { useState, useEffect, useMemo, useCallback } from "react";
import DashboardLayout from "../../component/DashboardLayout";
import {
  Box,
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
  IconButton,
  TablePagination,
  Card,
  CardContent,
  Grid,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Fade,
  Grow,
  Skeleton,
  Alert,
  MenuItem,
  FormControl,
  Select,
  InputLabel,
  Tooltip,
  TableSortLabel,
  Collapse,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as ModeEditIcon,
  Search as SearchIcon,
  Business as BusinessIcon,
  People as PeopleIcon,
  LocationOn as LocationIcon,
  TrendingUp as TrendingUpIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  GetApp as ExportIcon,
  Visibility as ViewIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from "@mui/icons-material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts";
import AddNewChannelPartnerModal from "./AddNewChannelPartnerModal";
import API from "../../call_api/BaseURL";
import DeleteChannelPartnerModal from "./DeleteChannelPartnerModal";
import EditChannelPartnerModal from "./EditChannelPartnerModal";
import { debounce } from "lodash";
import toast from "react-hot-toast";

// Constants
const COLORS = [
  "#6E76E5",
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FECA57",
  "#FF9FF3",
  "#54A0FF",
];

const SORT_OPTIONS = [
  { value: "name", label: "Name" },
  { value: "firmName", label: "Firm Name" },
  { value: "city", label: "City" },
  { value: "state", label: "State" },
  { value: "brokerage", label: "Brokerage %" },
];

// Custom hooks
const useChannelPartners = () => {
  const [channelPartners, setChannelPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const response = await fetch(API.fetchChannelPartnerData);
      const result = await response.json();

      if (result.status) {
        setChannelPartners(result.data.partners);
        if (isRefresh) {
          toast.success("Data refreshed successfully!");
        }
      } else {
        throw new Error("Failed to fetch data");
      }
    } catch (err) {
      setError(err.message);
      toast.error("Failed to fetch brokers data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refresh = useCallback(() => fetchData(true), [fetchData]);

  return { channelPartners, loading, error, refresh, refreshing };
};

const useTableState = (initialData) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterState, setFilterState] = useState("all");

  // Debounced search
  const debouncedSearch = useMemo(
    () =>
      debounce((term) => {
        setSearchTerm(term);
        setPage(0);
      }, 300),
    []
  );

  const handleSearchChange = useCallback(
    (event) => {
      debouncedSearch(event.target.value);
    },
    [debouncedSearch]
  );

  // Filtered and sorted data
  const processedData = useMemo(() => {
    let filtered = [...initialData];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((partner) =>
        Object.values(partner).some((value) =>
          value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // State filter
    if (filterState !== "all") {
      filtered = filtered.filter((partner) => partner.state === filterState);
    }

    // Sort
    filtered.sort((a, b) => {
      const aVal = a[sortBy]?.toString().toLowerCase() || "";
      const bVal = b[sortBy]?.toString().toLowerCase() || "";

      if (sortOrder === "asc") {
        return aVal.localeCompare(bVal);
      }
      return bVal.localeCompare(aVal);
    });

    return filtered;
  }, [initialData, searchTerm, sortBy, sortOrder, filterState]);

  const paginatedData = useMemo(() => {
    return processedData.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );
  }, [processedData, page, rowsPerPage]);

  const handleChangePage = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  const handleSort = useCallback(
    (field) => {
      if (sortBy === field) {
        setSortOrder(sortOrder === "asc" ? "desc" : "asc");
      } else {
        setSortBy(field);
        setSortOrder("asc");
      }
    },
    [sortBy, sortOrder]
  );

  return {
    page,
    rowsPerPage,
    searchTerm,
    sortBy,
    sortOrder,
    filterState,
    processedData,
    paginatedData,
    handleSearchChange,
    handleChangePage,
    handleChangeRowsPerPage,
    handleSort,
    setFilterState,
  };
};

// Analytics hook
const useAnalytics = (channelPartners) => {
  return useMemo(() => {
    const analytics = {
      totalPartners: channelPartners.length,
      activeCities: [...new Set(channelPartners.map((p) => p.city))].length,
      activeStates: [...new Set(channelPartners.map((p) => p.state))].length,
      avgBrokerage:
        channelPartners.length > 0
          ? (
              channelPartners.reduce(
                (sum, p) => sum + (parseFloat(p.brokerage) || 0),
                0
              ) / channelPartners.filter((p) => p.brokerage).length
            ).toFixed(2)
          : 0,
    };

    // City data for bar chart
    const cityData = channelPartners.reduce((acc, partner) => {
      acc[partner.city] = (acc[partner.city] || 0) + 1;
      return acc;
    }, {});

    const chartData = Object.entries(cityData)
      .map(([city, count]) => ({ city, partners: count }))
      .sort((a, b) => b.partners - a.partners)
      .slice(0, 10);

    // State data for pie chart
    const stateData = channelPartners.reduce((acc, partner) => {
      acc[partner.state] = (acc[partner.state] || 0) + 1;
      return acc;
    }, {});

    const pieData = Object.entries(stateData)
      .map(([state, count]) => ({ name: state, value: count }))
      .slice(0, 8);

    // Mock growth data (replace with real historical data)
    const growthData = [
      { month: "Jan", partners: Math.max(0, channelPartners.length - 25) },
      { month: "Feb", partners: Math.max(0, channelPartners.length - 20) },
      { month: "Mar", partners: Math.max(0, channelPartners.length - 15) },
      { month: "Apr", partners: Math.max(0, channelPartners.length - 10) },
      { month: "May", partners: Math.max(0, channelPartners.length - 5) },
      { month: "Jun", partners: channelPartners.length },
    ];

    return { analytics, chartData, pieData, growthData, stateData };
  }, [channelPartners]);
};

// Components
const LoadingCard = () => (
  <Card elevation={3} sx={{ borderRadius: "16px" }}>
    <CardContent sx={{ p: "16px !important" }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Box sx={{ flex: 1 }}>
          <Skeleton variant="text" width="60%" height={20} />
          <Skeleton variant="text" width="40%" height={40} />
        </Box>
        <Skeleton variant="circular" width={48} height={48} />
      </Stack>
    </CardContent>
  </Card>
);

const AnalyticsCard = ({ title, value, icon, color, delay = 0 }) => (
  <Grow in timeout={800 + delay}>
    <Card
      elevation={3}
      sx={{
        borderRadius: "16px",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
        },
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          bgcolor: color,
        },
      }}
    >
      <CardContent sx={{ p: "20px !important" }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box>
            <Typography color="textSecondary" variant="body2" fontWeight="500">
              {title}
            </Typography>
            <Typography variant="h4" fontWeight="700" color={color}>
              {value.toLocaleString()}
            </Typography>
          </Box>
          <Avatar
            sx={{
              bgcolor: `${color}20`,
              color: color,
              width: 56,
              height: 56,
            }}
          >
            {icon}
          </Avatar>
        </Stack>
      </CardContent>
    </Card>
  </Grow>
);

const ChartCard = ({ title, children, delay = 0 }) => (
  <Grow in timeout={1200 + delay}>
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: "16px",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
        },
      }}
    >
      <Typography
        variant="h6"
        fontWeight="600"
        gutterBottom
        color="#6E76E5"
        sx={{ mb: 3 }}
      >
        {title}
      </Typography>
      {children}
    </Paper>
  </Grow>
);

const EmptyState = () => (
  <Box
    sx={{
      textAlign: "center",
      py: 8,
      bgcolor: "background.paper",
      borderRadius: "16px",
    }}
  >
    <BusinessIcon sx={{ fontSize: 64, color: "text.secondary", mb: 2 }} />
    <Typography variant="h6" color="text.secondary" gutterBottom>
      No Brokers Found
    </Typography>
    <Typography variant="body2" color="text.secondary">
      Get started by adding your first broker.
    </Typography>
  </Box>
);

const ChannelPartner = () => {
  const { channelPartners, loading, error, refresh, refreshing } =
    useChannelPartners();
  const {
    processedData,
    paginatedData,
    page,
    rowsPerPage,
    sortBy,
    sortOrder,
    filterState,
    handleSearchChange,
    handleChangePage,
    handleChangeRowsPerPage,
    handleSort,
    setFilterState,
  } = useTableState(channelPartners);

  const { analytics, chartData, pieData, growthData, stateData } =
    useAnalytics(channelPartners);

  // Modal states
  const [AddOpen, setAddOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [currentSelectedId, setCurrentSelectedId] = useState(null);
  const [selectedUpdateChannelPartner, setSelectedUpdateChannelPartner] =
    useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Modal handlers
  const handleAddOpen = useCallback(() => setAddOpen(true), []);
  const handleAddClose = useCallback(() => setAddOpen(false), []);

  const handleDeleteOpen = useCallback((partnerId) => {
    setCurrentSelectedId(partnerId);
    setDeleteOpen(true);
  }, []);
  const handleDeleteClose = useCallback(() => setDeleteOpen(false), []);

  const handleEditOpen = useCallback((partner) => {
    setCurrentSelectedId(partner.id);
    setSelectedUpdateChannelPartner(partner);
    setEditOpen(true);
  }, []);
  const handleEditClose = useCallback(() => setEditOpen(false), []);

  // Export functionality
  const handleExport = useCallback(() => {
    const csvContent = [
      [
        "ID",
        "Name",
        "Firm",
        "Contact",
        "City",
        "State",
        "Brokerage %", // Changed from "Country"
        "Pincode",
        "Address",
      ],
      ...processedData.map((partner) => [
        partner.id,
        partner.name,
        partner.firmName,
        partner.contact,
        partner.city,
        partner.state,
        partner.brokerage || "N/A", // Changed from partner.country
        partner.pincode,
        partner.address,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `brokers-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success("Data exported successfully!");
  }, [processedData]);

  const uniqueStates = useMemo(
    () => [...new Set(channelPartners.map((p) => p.state))].sort(),
    [channelPartners]
  );

  if (loading) {
    return (
      <DashboardLayout>
        <Box sx={{ p: 0, bgcolor: "#f8f9fa", minHeight: "100vh" }}>
          {/* Header Skeleton */}
          <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: "16px" }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box>
                <Skeleton variant="text" width={300} height={40} />
                <Skeleton variant="text" width={200} height={20} />
              </Box>
              <Skeleton
                variant="rectangular"
                width={150}
                height={40}
                sx={{ borderRadius: 2 }}
              />
            </Stack>
          </Paper>

          {/* Analytics Cards Skeleton */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {[1, 2, 3, 4].map((_, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <LoadingCard />
              </Grid>
            ))}
          </Grid>

          {/* Charts Skeleton */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} lg={8}>
              <Skeleton
                variant="rectangular"
                height={350}
                sx={{ borderRadius: 2 }}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <Skeleton
                variant="rectangular"
                height={350}
                sx={{ borderRadius: 2 }}
              />
            </Grid>
          </Grid>

          {/* Table Skeleton */}
          <Skeleton
            variant="rectangular"
            height={400}
            sx={{ borderRadius: 2 }}
          />
        </Box>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Box sx={{ p: 3, bgcolor: "#f8f9fa", minHeight: "100vh" }}>
          <Alert
            severity="error"
            sx={{ mb: 3, borderRadius: 2 }}
            action={
              <Button color="inherit" size="small" onClick={refresh}>
                Retry
              </Button>
            }
          >
            Error loading brokers: {error}
          </Alert>
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Box sx={{ p: 0, bgcolor: "#f8f9fa", minHeight: "100vh" }}>
        {/* Enhanced Header Section */}
        <Fade in timeout={800}>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              mb: 3,
              background: "linear-gradient(135deg, #6E76E5 0%, #8B5CF6 100%)",
              color: "white",
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
              },
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems="center"
              spacing={2}
              sx={{ position: "relative", zIndex: 1 }}
            >
              <Box>
                <Typography variant="h4" fontWeight="700" gutterBottom>
                  Brokers Hub
                </Typography>
                <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                  Manage and monitor your {channelPartners.length} brokers
                  efficiently
                </Typography>
              </Box>
              <Stack direction="row" spacing={2}>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleAddOpen}
                  sx={{
                    bgcolor: "rgba(150, 36, 36, 0.2)",
                    backdropFilter: "blur(10px)",
                    color: "white",
                    fontWeight: "600",
                    px: 3,
                    py: 1.5,
                    borderRadius: "12px",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
                  }}
                >
                  Add New Broker
                </Button>
              </Stack>
            </Stack>
          </Paper>
        </Fade>

        {/* Enhanced Analytics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            {
              title: "Total Brokers",
              value: analytics.totalPartners,
              icon: <PeopleIcon />,
              color: "#6E76E5",
            },
            {
              title: "Active Cities",
              value: analytics.activeCities,
              icon: <LocationIcon />,
              color: "#4ECDC4",
            },
            {
              title: "Active States",
              value: analytics.activeStates,
              icon: <BusinessIcon />,
              color: "#FF6B6B",
            },
            {
              title: "Avg Brokerage",
              value: analytics.avgBrokerage, // We'll calculate this below
              icon: <TrendingUpIcon />,
              color: "#FECA57",
            },
          ].map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <AnalyticsCard {...item} delay={index * 200} />
            </Grid>
          ))}
        </Grid>

        {/* Enhanced Charts Section */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Partners by City Chart */}
          <Grid item xs={12} lg={8}>
            <ChartCard title="Brokers Distribution by City">
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient
                      id="colorGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#6E76E5" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#6E76E5"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="city" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <ChartTooltip
                    contentStyle={{
                      backgroundColor: "#6E76E5",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="partners"
                    stroke="#6E76E5"
                    fillOpacity={1}
                    fill="url(#colorGradient)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Partners by State Pie Chart */}
          <Grid item xs={12} lg={4}>
            <ChartCard title="Distribution by State" delay={200}>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip />
                  <Legend
                    wrapperStyle={{ fontSize: "12px" }}
                    iconType="circle"
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Growth Trend Chart */}
          <Grid item xs={12}>
            <ChartCard title="Broker Growth Trend" delay={400}>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={growthData}>
                  <defs>
                    <linearGradient
                      id="lineGradient"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#6E76E5" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <ChartTooltip
                    contentStyle={{
                      backgroundColor: "#6E76E5",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="partners"
                    stroke="url(#lineGradient)"
                    strokeWidth={4}
                    dot={{ fill: "#6E76E5", strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: "#6E76E5", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Enhanced Data Table Section */}
        <Grow in timeout={1800}>
          <Paper
            elevation={3}
            sx={{ borderRadius: "16px", overflow: "hidden" }}
          >
            {/* Enhanced Search and Controls */}
            <Box
              sx={{
                p: 3,
                bgcolor: "#f8f9fa",
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems="center"
                spacing={2}
              >
                <Typography variant="h6" fontWeight="600" color="#6E76E5">
                  Broker Directory ({processedData.length} brokers)
                </Typography>

                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField
                    size="small"
                    placeholder="Search brokers..."
                    onChange={handleSearchChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      minWidth: 250,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        "& fieldset": { borderColor: "#6E76E5" },
                        "&:hover fieldset": { borderColor: "#6E76E5" },
                        "&.Mui-focused fieldset": { borderColor: "#6E76E5" },
                      },
                    }}
                  />

                  <Tooltip title="Toggle Filters">
                    <IconButton
                      onClick={() => setShowFilters(!showFilters)}
                      sx={{
                        bgcolor: showFilters ? "#6E76E5" : "transparent",
                        color: showFilters ? "white" : "#6E76E5",
                        "&:hover": {
                          bgcolor: showFilters ? "#5A63D1" : "#6E76E520",
                        },
                      }}
                    >
                      <FilterIcon />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Export Data">
                    <IconButton
                      onClick={handleExport}
                      sx={{
                        color: "#6E76E5",
                        "&:hover": { bgcolor: "#6E76E520" },
                      }}
                    >
                      <ExportIcon />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Stack>

              {/* Filters */}
              <Collapse in={showFilters}>
                <Box sx={{ mt: 3, p: 2, bgcolor: "white", borderRadius: 2 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={4}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Filter by State</InputLabel>
                        <Select
                          value={filterState}
                          onChange={(e) => setFilterState(e.target.value)}
                          label="Filter by State"
                          sx={{ borderRadius: 2 }}
                        >
                          <MenuItem value="all">All States</MenuItem>
                          {uniqueStates.map((state) => (
                            <MenuItem key={state} value={state}>
                              {state}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Box>
              </Collapse>
            </Box>

            {/* Enhanced Table */}
            {processedData.length === 0 ? (
              <EmptyState />
            ) : (
              <TableContainer sx={{ maxHeight: "600px" }}>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        sx={{
                          bgcolor: "#6E76E5",
                          color: "white",
                          fontWeight: "600",
                        }}
                      >
                        ID
                      </TableCell>
                      {SORT_OPTIONS.map((option) => (
                        <TableCell
                          key={option.value}
                          sx={{
                            bgcolor: "#6E76E5",
                            color: "white",
                            fontWeight: "600",
                            cursor: "pointer",
                          }}
                          onClick={() => handleSort(option.value)}
                        >
                          <TableSortLabel
                            active={sortBy === option.value}
                            direction={
                              sortBy === option.value ? sortOrder : "asc"
                            }
                            sx={{
                              color: "white !important",
                              "& .MuiTableSortLabel-icon": {
                                color: "white !important",
                              },
                            }}
                          >
                            {option.label}
                          </TableSortLabel>
                        </TableCell>
                      ))}
                      <TableCell
                        sx={{
                          bgcolor: "#6E76E5",
                          color: "white",
                          fontWeight: "600",
                        }}
                      >
                        Contact
                      </TableCell>
                      <TableCell
                        sx={{
                          bgcolor: "#6E76E5",
                          color: "white",
                          fontWeight: "600",
                        }}
                      >
                        Address
                      </TableCell>
                      <TableCell
                        sx={{
                          bgcolor: "#6E76E5",
                          color: "white",
                          fontWeight: "600",
                        }}
                      >
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {paginatedData.map((partner, index) => (
                      <TableRow
                        key={partner.id}
                        sx={{
                          bgcolor: index % 2 === 0 ? "white" : "#f8f9fa",
                          "&:hover": { bgcolor: "#e3f2fd" },
                          transition: "all 0.2s ease",
                        }}
                      >
                        <TableCell sx={{ fontWeight: "600", color: "#6E76E5" }}>
                          #{partner.id}
                        </TableCell>

                        <TableCell>
                          <Typography variant="body2" fontWeight="600">
                            {partner.name}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={partner.firmName}
                            size="small"
                            sx={{
                              bgcolor: "#6E76E520",
                              color: "#6E76E5",
                              fontWeight: "500",
                            }}
                          />
                        </TableCell>

                        <TableCell>{partner.city}</TableCell>
                        <TableCell>{partner.state}</TableCell>
                        <TableCell>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.5}
                          >
                            <Typography
                              variant="body2"
                              fontWeight="600"
                              color="#6E76E5"
                            >
                              {partner.brokerage
                                ? `${partner.brokerage}%`
                                : "N/A"}
                            </Typography>
                          </Stack>
                        </TableCell>

                        <TableCell>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                          >
                            <PhoneIcon
                              sx={{ fontSize: 16, color: "#6E76E5" }}
                            />
                            <Typography variant="body2">
                              {partner.contact}
                            </Typography>
                          </Stack>
                        </TableCell>

                        <TableCell>
                          <Typography
                            variant="body2"
                            sx={{
                              maxWidth: 150,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {partner.address}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            <Tooltip title="Edit Broker">
                              <IconButton
                                onClick={() => handleEditOpen(partner)}
                                sx={{
                                  bgcolor: "#4ECDC420",
                                  color: "#4ECDC4",
                                  "&:hover": { bgcolor: "#4ECDC440" },
                                }}
                                size="small"
                              >
                                <ModeEditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete Broker">
                              <IconButton
                                onClick={() => handleDeleteOpen(partner.id)}
                                sx={{
                                  bgcolor: "#FF6B6B20",
                                  color: "#FF6B6B",
                                  "&:hover": { bgcolor: "#FF6B6B40" },
                                }}
                                size="small"
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}

            <TablePagination
              rowsPerPageOptions={[5, 10, 25, 50]}
              component="div"
              count={processedData.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                borderTop: "1px solid #e0e0e0",
                bgcolor: "#f8f9fa",
                "& .MuiTablePagination-select": {
                  borderRadius: 1,
                },
              }}
            />
          </Paper>
        </Grow>
      </Box>

      {/* Enhanced Modals */}
      <AddNewChannelPartnerModal
        open={AddOpen}
        handleClose={handleAddClose}
        onSuccess={refresh}
      />
      <DeleteChannelPartnerModal
        open={deleteOpen}
        handleClose={handleDeleteClose}
        partnerId={currentSelectedId}
        onSuccess={refresh}
      />
      <EditChannelPartnerModal
        open={editOpen}
        handleClose={handleEditClose}
        partnerId={currentSelectedId}
        onSuccess={refresh}
        selectedUpdateChannelPartner={selectedUpdateChannelPartner}
      />
    </DashboardLayout>
  );
};

export default ChannelPartner;
