import {
  Box,
  Tabs,
  Tab,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Modal,
  IconButton,
  Divider,
  Container,
  Fade,
  Grid,
  Paper,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Badge,
  LinearProgress,
  CircularProgress,
  Alert,
} from "@mui/material";
import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import DashboardLayout from "../../../../component/DashboardLayout";
import Timeline from "./Timeline";
import Action from "./Action";
import DownloadLetter from "./DownloadLetter";
import ClientProfile from "./ClientProfile";
import FlatDetails from "./FlatDetails";
import FlatCostDetails from "./FlatCostDetails";
import MoreDetails from "./MoreDetails";
import PaymentPlanDetails from "./PaymentPlanDetails";
import TransactionHistory from "./TransactionHistory";
import { useNavigate, useParams } from "react-router-dom"; // useParams is here
import PersonIcon from "@mui/icons-material/Person";
import HomeIcon from "@mui/icons-material/Home";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CalculateIcon from "@mui/icons-material/Calculate";
import SettingsIcon from "@mui/icons-material/Settings";
import TimelineIcon from "@mui/icons-material/Timeline";
import InfoIcon from "@mui/icons-material/Info";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import CancelIcon from "@mui/icons-material/Cancel";
import ArticleIcon from "@mui/icons-material/Article";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import CompassCalibrationIcon from "@mui/icons-material/CompassCalibration";
import HorizontalRuleIcon from "@mui/icons-material/HorizontalRule";
import UploadIcon from "@mui/icons-material/Upload";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import SecurityIcon from "@mui/icons-material/Security";
import VideocamIcon from "@mui/icons-material/Videocam";
import EvStationIcon from "@mui/icons-material/EvStation";
import MessageIcon from "@mui/icons-material/Message";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import ChatIcon from "@mui/icons-material/Chat";
import { BookingDetailsProvider } from "./BookingDetailsContext";

// TabPanel Component
function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`booking-tabpanel-${index}`}
      aria-labelledby={`booking-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Fade in={true} timeout={300}>
          {/* Reverted: Box sx={{ py: 3 }} -> Original Box */}
          <Box sx={{ py: 3 }}>{children}</Box>
        </Fade>
      )}
    </div>
  );
}

const BookingDetail = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { customerId } = params;
  const [activeTab, setActiveTab] = useState(0);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const [lettersOpen, setLettersOpen] = useState(false);
  const [communicationOpen, setCommunicationOpen] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    setAnimateIn(true);
  }, []);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Define vibrant colors directly
  const primaryColor = "#5E72E4";
  const secondaryColor = "#11CDEF";
  const successColor = "#2DCE89";
  const warningColor = "#FB6340";
  const dangerColor = "#F5365C";
  const infoColor = "#6772E5";
  const lightColor = "#F7FAFC";

  // Enhanced Documents Tab Component (Still uses dummy data)
  const DocumentsTab = () => {
    const documents = [
      {
        id: "DOC001",
        title: "Sale Agreement",
        type: "PDF",
        uploadDate: "2025-07-15",
        size: "2.5 MB",
        status: "Verified",
        description: "Final sale agreement document",
      },
      {
        id: "DOC002",
        title: "ID Proof",
        type: "JPG",
        uploadDate: "2025-07-15",
        size: "1.2 MB",
        status: "Verified",
        description: "Government issued ID proof",
      },
      {
        id: "DOC003",
        title: "Income Proof",
        type: "PDF",
        uploadDate: "2025-07-16",
        size: "3.8 MB",
        status: "Pending",
        description: "Salary slips and income documents",
      },
      {
        id: "DOC004",
        title: "Bank Statement",
        type: "PDF",
        uploadDate: "2025-07-16",
        size: "4.2 MB",
        status: "Pending",
        description: "Last 6 months bank statements",
      },
      {
        id: "DOC005",
        title: "Address Proof",
        type: "PDF",
        uploadDate: "2025-07-14",
        size: "1.8 MB",
        status: "Rejected",
        description: "Utility bill or rental agreement",
      },
    ];

    const getStatusColor = (status) => {
      switch (status) {
        case "Verified":
          return { bg: "#E8F5E8", color: "#2E7D32", border: "#4CAF50" };
        case "Pending":
          return { bg: "#FFF3E0", color: "#E65100", border: "#FF9800" };
        case "Rejected":
          return { bg: "#FFEBEE", color: "#C62828", border: "#F44336" };
        default:
          return { bg: "#F5F5F5", color: "#666", border: "#CCC" };
      }
    };
    const getFileTypeIcon = (type) => (type === "PDF" ? "📄" : "🖼️");
    const getProgress = () =>
      (documents.filter((doc) => doc.status === "Verified").length /
        documents.length) *
      100;

    return (
      <Box sx={{ p: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#6e76e5", mb: 1 }}
          >
            Document Management
          </Typography>
          <Typography variant="body1" sx={{ color: "#666", mb: 3 }}>
            Track and manage all your booking related documents
          </Typography>
          <Card sx={{ color: "black", borderRadius: "16px", mb: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={8}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Document Verification Progress
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={getProgress()}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: "rgba(255,255,255,0.3)",
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: "#FFD700",
                      },
                    }}
                  />
                  <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
                    {Math.round(getProgress())}% Complete (
                    {documents.filter((d) => d.status === "Verified").length} of{" "}
                    {documents.length} documents verified)
                  </Typography>
                </Grid>
                <Grid
                  item
                  xs={12}
                  md={4}
                  sx={{ textAlign: { xs: "left", md: "right" } }}
                >
                  <Button
                    variant="contained"
                    startIcon={<UploadIcon />}
                    sx={{
                      backgroundColor: "#6e76e5",
                      color: "white",
                      "&:hover": { backgroundColor: "rgba(255,255,255,0.3)" },
                      borderRadius: "12px",
                      px: 3,
                    }}
                  >
                    Upload New Document
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Box>
        <Grid container spacing={3}>
          {documents.map((doc) => {
            const statusStyle = getStatusColor(doc.status);
            return (
              <Grid item xs={12} md={6} lg={4} key={doc.id}>
                <Card
                  sx={{
                    borderRadius: "16px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Box
                          sx={{
                            fontSize: "32px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 50,
                            height: 50,
                            borderRadius: "12px",
                            backgroundColor: "#F8F9FF",
                          }}
                        >
                          {getFileTypeIcon(doc.type)}
                        </Box>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, fontSize: "16px", mb: 0.5 }}
                          >
                            {doc.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ color: "#666", fontSize: "12px" }}
                          >
                            {doc.description}
                          </Typography>
                        </Box>
                      </Box>
                      <Chip
                        label={doc.status}
                        size="small"
                        sx={{
                          backgroundColor: statusStyle.bg,
                          color: statusStyle.color,
                          border: `1px solid ${statusStyle.border}`,
                          fontWeight: 600,
                          height: "24px",
                        }}
                      />
                    </Box>
                    <Box sx={{ mb: 3 }}>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#999",
                              fontSize: "11px",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                            }}
                          >
                            File Type
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, color: "#333" }}
                          >
                            {doc.type}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#999",
                              fontSize: "11px",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                            }}
                          >
                            File Size
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, color: "#333" }}
                          >
                            {doc.size}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#999",
                              fontSize: "11px",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                            }}
                          >
                            Upload Date
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, color: "#333" }}
                          >
                            {new Date(doc.uploadDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button
                        size="small"
                        startIcon={<VisibilityIcon />}
                        sx={{
                          flex: 1,
                          borderRadius: "8px",
                          color: primaryColor,
                          border: `1px solid ${primaryColor}`,
                          "&:hover": { backgroundColor: `${primaryColor}10` },
                        }}
                      >
                        View
                      </Button>
                      <Button
                        size="small"
                        startIcon={<DownloadIcon />}
                        sx={{
                          flex: 1,
                          borderRadius: "8px",
                          color: successColor,
                          border: `1px solid ${successColor}`,
                          "&:hover": { backgroundColor: `${successColor}10` },
                        }}
                      >
                        Download
                      </Button>
                      <IconButton size="small" sx={{ color: "#999" }}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    );
  };

  // Enhanced Co-purchasers Details Tab Component (API Integrated, Logic Updated)
  const CoPurchasersTab = () => {
    const [coPurchasersData, setCoPurchasersData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      if (!customerId) {
        setLoading(false);
        setError("Customer ID not found in URL.");
        return;
      }
      const fetchCoPurchasers = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await axios.get(
            `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/get_co_purchasers_based_on_company_id.php?id=${customerId}`,
            { headers: { "Content-Type": "application/json" } }
          );
          if (response.data && response.data.status === 200) {
            setCoPurchasersData(response.data.data.co_purchasers || []);
          } else {
            setError(
              response.data.message || "Failed to fetch co-purchaser data."
            );
          }
        } catch (err) {
          setError(err.message || "An error occurred while fetching data.");
        } finally {
          setLoading(false);
        }
      };
      fetchCoPurchasers();
    }, [customerId]);

    const summaryStats = useMemo(() => {
      const actualCoOwners = coPurchasersData.filter(
        (p) => p.is_shared_holder === 1
      );
      const totalCoOwnersCount = actualCoOwners.length;
      const kycPending = coPurchasersData.length;
      const sharedOwnership = actualCoOwners.reduce(
        (acc, p) => acc + parseFloat(p.shared_ownership || 0),
        0
      );
      return { totalCoOwnersCount, kycPending, sharedOwnership };
    }, [coPurchasersData]);

    console.log("Co-purchasers Data:", coPurchasersData);

    const getInitials = (name) => {
      if (!name) return "?";
      const parts = name.split(" ");
      if (parts.length === 1) return parts[0][0].toUpperCase();
      return (
        parts[0][0].toUpperCase() +
        (parts.length > 1 ? parts[parts.length - 1][0].toUpperCase() : "")
      );
    };

    return (
      <Box sx={{ p: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#6e76e5", mb: 1 }}
          >
            Co-purchasers Management
          </Typography>
          <Typography variant="body1" sx={{ color: "#666", mb: 3 }}>
            Manage co-purchasers and their ownership details
          </Typography>
        </Box>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                borderRadius: "16px",
                background: "#6366f1",
                color: "white",
                boxShadow: "0 8px 32px rgba(99, 102, 241, 0.3)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 40px rgba(99, 102, 241, 0.4)",
                },
              }}
            >
              <CardContent sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {summaryStats.totalCoOwnersCount}
                </Typography>
                <Typography variant="body1">Total Co-owners</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                borderRadius: "16px",
                background: "#ec4899",
                color: "white",
                boxShadow: "0 8px 32px rgba(236, 72, 153, 0.3)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 40px rgba(236, 72, 153, 0.4)",
                },
              }}
            >
              <CardContent sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {summaryStats.sharedOwnership}%
                </Typography>
                <Typography variant="body1">Shared Ownership</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                borderRadius: "16px",
                background: "#06b6d4",
                color: "white",
                boxShadow: "0 8px 32px rgba(6, 182, 212, 0.3)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 40px rgba(6, 182, 212, 0.4)",
                },
              }}
            >
              <CardContent sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {summaryStats.kycPending}
                </Typography>
                <Typography variant="body1">Total Copurchaser</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {loading && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "200px",
            }}
          >
            <CircularProgress />
          </Box>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        {!loading && !error && coPurchasersData.length === 0 && (
          <Card
            sx={{
              borderRadius: "16px",
              p: 4,
              textAlign: "center",
              backgroundColor: "#fafafa",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
            }}
          >
            <Typography variant="h6" color="textSecondary">
              No Co-owners Found
            </Typography>
            <Typography variant="body1" color="textSecondary">
              There are no active co-owners associated with this booking.
            </Typography>
          </Card>
        )}
        {!loading && !error && coPurchasersData.length > 0 && (
          <Grid container spacing={3}>
            {coPurchasersData.map((person) => {
              const kycStatus =
                person.is_kyc_done === 1 ? "Completed" : "Pending";
              return (
                <Grid item xs={12} md={6} key={person.id}>
                  <Card
                    sx={{
                      borderRadius: "16px",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 3,
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          <Avatar
                            sx={{
                              width: 56,
                              height: 56,
                              backgroundColor: primaryColor,
                              fontSize: "18px",
                              fontWeight: 600,
                            }}
                          >
                            {getInitials(person.name)}
                          </Avatar>
                          <Box>
                            <Typography
                              variant="h6"
                              sx={{ fontWeight: 600, mb: 0.5 }}
                            >
                              {person.name}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ textAlign: "right" }}>
                          <Typography
                            variant="h4"
                            sx={{ fontWeight: 700, color: primaryColor }}
                          >
                            {person.shared_ownership
                              ? person.shared_ownership
                              : 0}
                            %
                          </Typography>
                          <Typography variant="body2" sx={{ color: "#666" }}>
                            Ownership
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ mb: 3 }}>
                        <Grid container spacing={2}>
                          <Grid item xs={12}>
                            <Typography
                              variant="body2"
                              sx={{
                                color: "#999",
                                fontSize: "11px",
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                              }}
                            >
                              Email Address
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, color: "#333" }}
                            >
                              {person.email_id}
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography
                              variant="body2"
                              sx={{
                                color: "#999",
                                fontSize: "11px",
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                              }}
                            >
                              Phone Number
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600, color: "#333" }}
                            >
                              {person.mobile_number}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Box>
                      <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
                        <Chip
                          label="Active"
                          size="small"
                          sx={{
                            backgroundColor: "#E8F5E8",
                            color: "#2E7D32",
                            fontWeight: 600,
                          }}
                        />
                        {/* <Chip
                          label={`KYC ${kycStatus}`}
                          size="small"
                          sx={{
                            backgroundColor:
                              kycStatus === "Completed" ? "#E8F5E8" : "#FFF3E0",
                            color:
                              kycStatus === "Completed" ? "#2E7D32" : "#E65100",
                            fontWeight: 600,
                          }}
                        /> */}
                      </Box>
                      {/* Preserved commented Actions */}
                      {/* <Box sx={{ display: "flex", gap: 1 }}> ... </Box> */}
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
        {/* Preserved commented Add New Card */}
        {/* <Grid item xs={12} md={6}> ... </Grid> */}
      </Box>
    );
  };

  // Enhanced Parking Detail Tab Component (API Integrated)
  const ParkingDetailTab = () => {
    // const parkingSlots = [
    //   { id: "P001", type: "Covered", level: "B1", section: "East Wing", dimensions: "2.5m x 5m", area: "12.5", status: "Assigned", features: ["EV Charging", "CCTV", "24/7 Security"] },
    //   { id: "P002", type: "Stacked", level: "B1", section: "West Wing", dimensions: "2.3m x 4.8m", area: "11.04", status: "Assigned", features: ["CCTV", "24/7 Security"] },
    // ];

    // Static features for the bottom amenities card
    const features = [
      {
        icon: <SecurityIcon />,
        title: "24/7 Security",
        description: "Round the clock security surveillance",
      },
      {
        icon: <VideocamIcon />,
        title: "CCTV Monitoring",
        description: "Complete video coverage of parking area",
      },
      {
        icon: <EvStationIcon />,
        title: "EV Charging",
        description: "Electric vehicle charging stations available",
      },
      {
        icon: <DirectionsCarIcon />,
        title: "Visitor Parking",
        description: "Dedicated visitor parking spaces",
      },
    ];

    const [parkingData, setParkingData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      if (!customerId) {
        setLoading(false);
        setError("Customer ID not found.");
        return;
      }
      const fetchParkingData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await axios.get(
            `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/get_customer_parkings.php?customer_id=${customerId}`,
            { headers: { "Content-Type": "application/json" } }
          );
          if (response.data && response.data.status === 200) {
            setParkingData(response.data.data.parkings || []);
          } else {
            setError(response.data.message || "Failed to fetch parking data.");
          }
        } catch (err) {
          setError(err.message || "An error occurred while fetching data.");
        } finally {
          setLoading(false);
        }
      };
      fetchParkingData();
    }, [customerId]);

    const summaryStats = useMemo(() => {
      const totalSlots = parkingData.length;
      const totalArea = parkingData.reduce(
        (acc, p) => acc + parseFloat(p.area || 0),
        0
      );
      const firstLevel = totalSlots > 0 ? parkingData[0].location : "N/A";
      const evReadyCount = parkingData.reduce(
        (acc, p) =>
          (p.parking_amenities || "").toLowerCase().includes("ev charging")
            ? acc + 1
            : acc,
        0
      );
      return { totalSlots, totalArea, firstLevel, evReadyCount };
    }, [parkingData]);

    return (
      <Box sx={{ p: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#6e76e5", mb: 1 }}
          >
            Parking Allocation
          </Typography>
          <Typography variant="body1" sx={{ color: "#666", mb: 3 }}>
            Your assigned parking spaces and amenities
          </Typography>
        </Box>
        <Card
          sx={{
            borderRadius: "20px",
            background: "linear-gradient(135deg, #6e76e5 0%, #6e76e5 100%)",
            color: "white",
            mb: 4,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Parking Summary
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={6} md={3}>
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                      {summaryStats.totalSlots}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      Total Slots
                    </Typography>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                      {summaryStats.totalArea.toFixed(2)}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      Total Area
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: "center" }}>
                <Box
                  sx={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                  }}
                >
                  <LocalParkingIcon sx={{ fontSize: 60 }} />
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {loading && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "200px",
            }}
          >
            <CircularProgress />
          </Box>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}
        {!loading && !error && parkingData.length === 0 && (
          <Card
            sx={{
              borderRadius: "16px",
              p: 4,
              textAlign: "center",
              backgroundColor: "#fafafa",
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              mb: 3,
            }}
          >
            <Typography variant="h6" color="textSecondary">
              No Parking Slots Found
            </Typography>
            <Typography variant="body1" color="textSecondary">
              No parking slots are currently assigned to this booking.
            </Typography>
          </Card>
        )}

        {!loading && !error && parkingData.length > 0 && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {parkingData.map((slot) => {
              const isCovered = (slot.parking_amenities || "")
                .toLowerCase()
                .includes("covered");
              const badgeContent = isCovered ? "C" : "O"; // C for Covered, O for Open/Other

              return (
                <Grid item xs={12} md={6} key={slot.parking_id}>
                  <Card
                    sx={{
                      borderRadius: "16px",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 3,
                        }}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Badge
                            badgeContent={badgeContent}
                            color="primary"
                            overlap="circular"
                          >
                            <Avatar
                              sx={{
                                width: 56,
                                height: 56,
                                backgroundColor: `${secondaryColor}20`,
                                color: secondaryColor,
                              }}
                            >
                              <LocalParkingIcon sx={{ fontSize: 24 }} />
                            </Avatar>
                          </Badge>
                          <Box>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {slot.parking_name}
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#666" }}>
                              {slot.location} Parking
                            </Typography>
                          </Box>
                        </Box>
                        <Chip
                          label={slot.booking_status}
                          sx={{
                            backgroundColor: "#E8F5E8",
                            color: "#2E7D32",
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                      <Grid container spacing={2} sx={{ mb: 3 }}>
                        <Grid item xs={6}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#999",
                              fontSize: "11px",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                            }}
                          >
                            Location
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            {slot.location}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#999",
                              fontSize: "11px",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                            }}
                          >
                            Dimensions
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            {slot.dimension}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#999",
                              fontSize: "11px",
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                            }}
                          >
                            Area
                          </Typography>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, color: primaryColor }}
                          >
                            {slot.area}
                          </Typography>
                        </Grid>
                      </Grid>
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "#999",
                            fontSize: "11px",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            mb: 1,
                          }}
                        >
                          Features
                        </Typography>
                        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                          {(slot.parking_amenities || "")
                            .split(",")
                            .filter((f) => f.trim() !== "")
                            .map((feature, index) => (
                              <Chip
                                key={index}
                                label={feature.trim()}
                                size="small"
                                sx={{
                                  backgroundColor: `${primaryColor}10`,
                                  color: primaryColor,
                                  fontSize: "11px",
                                }}
                              />
                            ))}
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}

        {/* This card remains static as it describes general parking amenities */}
        {/* <Card sx={{ borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>Parking Amenities</Typography>
            <Grid container spacing={3}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Box sx={{ textAlign: "center", p: 2 }}>
                    <Box sx={{ width: 64, height: 64, borderRadius: "50%", backgroundColor: `${primaryColor}10`, display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>{React.cloneElement(feature.icon, { sx: { fontSize: 28, color: primaryColor } })}</Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>{feature.title}</Typography>
                    <Typography variant="body2" sx={{ color: "#666", fontSize: "12px" }}>{feature.description}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card> */}
      </Box>
    );
  };

  // Enhanced Flat Layout Tab Component (Still uses dummy data)
  const FlatLayoutTab = () => {
    const flatSpecs = {
      totalArea: "1050",
      carpetArea: "850",
      balconyArea: "60",
      facing: "North-East",
      floor: "15th Floor",
      tower: "Tower B",
      bedrooms: 2,
      bathrooms: 2,
      balconies: 1,
    };
    const rooms = [
      { name: "Living Room", area: "280", type: "living" },
      { name: "Master Bedroom", area: "180", type: "bedroom" },
      { name: "Bedroom 2", area: "150", type: "bedroom" },
      { name: "Kitchen", area: "120", type: "kitchen" },
      { name: "Bathroom 1", area: "60", type: "bathroom" },
      { name: "Bathroom 2", area: "50", type: "bathroom" },
      { name: "Balcony", area: "60", type: "balcony" },
    ];
    const getRoomColor = (type) =>
      ({
        living: "#FF6B6B",
        bedroom: "#4ECDC4",
        kitchen: "#45B7D1",
        bathroom: "#96CEB4",
        balcony: "#FFEAA7",
      }[type] || "#DDD");

    return (
      <Box sx={{ p: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#6e76e5", mb: 1 }}
          >
            Flat Layout & Specifications
          </Typography>
          <Typography variant="body1" sx={{ color: "#666", mb: 3 }}>
            Detailed floor plan and room specifications
          </Typography>
        </Box>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={6} md={2}>
            <Card
              sx={{
                borderRadius: "12px",
                textAlign: "center",
                p: 2,
                background: "#6366f1",
                color: "white",
                boxShadow: "0 4px 16px rgba(99, 102, 241, 0.2)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(99, 102, 241, 0.3)",
                },
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {flatSpecs.bedrooms}
              </Typography>
              <Typography variant="body2">Bedrooms</Typography>
            </Card>
          </Grid>
          <Grid item xs={6} md={2}>
            <Card
              sx={{
                borderRadius: "12px",
                textAlign: "center",
                p: 2,
                background: "#ec4899",
                color: "white",
                boxShadow: "0 4px 16px rgba(236, 72, 153, 0.2)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(236, 72, 153, 0.3)",
                },
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {flatSpecs.bathrooms}
              </Typography>
              <Typography variant="body2">Bathrooms</Typography>
            </Card>
          </Grid>
          <Grid item xs={6} md={2}>
            <Card
              sx={{
                borderRadius: "12px",
                textAlign: "center",
                p: 2,
                background: "#06b6d4",
                color: "white",
                boxShadow: "0 4px 16px rgba(6, 182, 212, 0.2)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(6, 182, 212, 0.3)",
                },
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {flatSpecs.balconies}
              </Typography>
              <Typography variant="body2">Balcony</Typography>
            </Card>
          </Grid>
          <Grid item xs={6} md={2}>
            <Card
              sx={{
                borderRadius: "12px",
                textAlign: "center",
                p: 2,
                background: "#10b981",
                color: "white",
                boxShadow: "0 4px 16px rgba(16, 185, 129, 0.2)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(16, 185, 129, 0.3)",
                },
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {flatSpecs.totalArea}
              </Typography>
              <Typography variant="body2">Total sq.ft</Typography>
            </Card>
          </Grid>
          <Grid item xs={6} md={2}>
            <Card
              sx={{
                borderRadius: "12px",
                textAlign: "center",
                p: 2,
                background: "#f8fafc",
                color: "#1e293b",
                border: "2px solid #e2e8f0",
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.05)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
                  borderColor: "#cbd5e1",
                },
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {flatSpecs.carpetArea}
              </Typography>
              <Typography variant="body2">Carpet sq.ft</Typography>
            </Card>
          </Grid>
          <Grid item xs={6} md={2}>
            <Card
              sx={{
                borderRadius: "12px",
                textAlign: "center",
                p: 2,
                background: "#fef3f2",
                color: "#991b1b",
                border: "2px solid #fecaca",
                boxShadow: "0 4px 16px rgba(239, 68, 68, 0.1)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 24px rgba(239, 68, 68, 0.15)",
                  borderColor: "#fca5a5",
                },
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {flatSpecs.floor.split(" ")[0]}
              </Typography>
              <Typography variant="body2">Floor</Typography>
            </Card>
          </Grid>
        </Grid>
        <Grid container spacing={4}>
          <Grid item xs={12} lg={8}>
            <Card
              sx={{
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Interactive Floor Plan
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                      size="small"
                      startIcon={<ZoomInIcon />}
                      sx={{ borderRadius: "8px" }}
                    >
                      Zoom
                    </Button>
                    <Button
                      size="small"
                      startIcon={<DownloadIcon />}
                      variant="outlined"
                      sx={{ borderRadius: "8px" }}
                    >
                      Download
                    </Button>
                  </Box>
                </Box>
                <Box
                  sx={{
                    border: "2px solid #E8ECFD",
                    borderRadius: "12px",
                    p: 3,
                    backgroundColor: "#FAFBFF",
                    position: "relative",
                    minHeight: "400px",
                  }}
                >
                  <Grid container spacing={1} sx={{ height: "100%" }}>
                    <Grid item xs={6}>
                      <Card
                        sx={{
                          height: "180px",
                          backgroundColor: getRoomColor("living"),
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "8px",
                          color: "white",
                        }}
                      >
                        <Box sx={{ textAlign: "center" }}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Living Room
                          </Typography>
                          <Typography variant="body2">280 sq.ft</Typography>
                        </Box>
                      </Card>
                    </Grid>
                    <Grid item xs={6}>
                      <Grid container spacing={1} sx={{ height: "100%" }}>
                        <Grid item xs={12}>
                          <Card
                            sx={{
                              height: "85px",
                              backgroundColor: getRoomColor("bedroom"),
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              borderRadius: "8px",
                              color: "white",
                            }}
                          >
                            <Box sx={{ textAlign: "center" }}>
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: 600 }}
                              >
                                Master Bedroom
                              </Typography>
                              <Typography variant="body2">180 sq.ft</Typography>
                            </Box>
                          </Card>
                        </Grid>
                        <Grid item xs={12}>
                          <Card
                            sx={{
                              height: "85px",
                              backgroundColor: getRoomColor("kitchen"),
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              borderRadius: "8px",
                              color: "white",
                            }}
                          >
                            <Box sx={{ textAlign: "center" }}>
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: 600 }}
                              >
                                Kitchen
                              </Typography>
                              <Typography variant="body2">120 sq.ft</Typography>
                            </Box>
                          </Card>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid item xs={4}>
                      <Card
                        sx={{
                          height: "180px",
                          backgroundColor: getRoomColor("bedroom"),
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "8px",
                          color: "white",
                        }}
                      >
                        <Box sx={{ textAlign: "center" }}>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            Bedroom 2
                          </Typography>
                          <Typography variant="body2">150 sq.ft</Typography>
                        </Box>
                      </Card>
                    </Grid>
                    <Grid item xs={4}>
                      <Grid container spacing={1} sx={{ height: "100%" }}>
                        <Grid item xs={12}>
                          <Card
                            sx={{
                              height: "85px",
                              backgroundColor: getRoomColor("bathroom"),
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              borderRadius: "8px",
                              color: "white",
                            }}
                          >
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600 }}
                            >
                              Bathroom 1
                            </Typography>
                          </Card>
                        </Grid>
                        <Grid item xs={12}>
                          <Card
                            sx={{
                              height: "85px",
                              backgroundColor: getRoomColor("bathroom"),
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              borderRadius: "8px",
                              color: "white",
                            }}
                          >
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600 }}
                            >
                              Bathroom 2
                            </Typography>
                          </Card>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid item xs={4}>
                      <Card
                        sx={{
                          height: "180px",
                          backgroundColor: getRoomColor("balcony"),
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "8px",
                          color: "#333",
                        }}
                      >
                        <Box sx={{ textAlign: "center" }}>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            Balcony
                          </Typography>
                          <Typography variant="body2">60 sq.ft</Typography>
                        </Box>
                      </Card>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} lg={4}>
            <Card
              sx={{
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                mb: 3,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Flat Specifications
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#999",
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      Total Area
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, color: "#6366f1" }}
                    >
                      {flatSpecs.totalArea} sq.ft
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#999",
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      Carpet Area
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, color: "#10b981" }}
                    >
                      {flatSpecs.carpetArea} sq.ft
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#999",
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      Facing
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {flatSpecs.facing}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#999",
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      Tower
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {flatSpecs.tower}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            <Card
              sx={{
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Room Details
                </Typography>
                {rooms.map((room, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      py: 1.5,
                      borderBottom:
                        index < rooms.length - 1 ? "1px solid #F0F0F0" : "none",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          backgroundColor: getRoomColor(room.type),
                        }}
                      />
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {room.name}
                      </Typography>
                    </Box>
                    <Typography
                      variant="body1"
                      sx={{ fontWeight: 600, color: "#333" }}
                    >
                      {room.area} sq.ft
                    </Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    );
  };

  // Status Chip Component
  const StatusChip = ({ label, color }) => (
    <Chip
      label={label}
      sx={{
        backgroundColor: `${color}20`,
        color: color,
        fontWeight: 600,
        borderRadius: "20px",
        border: `1px solid ${color}40`,
        height: "32px",
        boxShadow: `0 2px 10px ${color}20`,
        "& .MuiChip-label": { px: 2 },
      }}
    />
  );

  // Action Button Component
  const ActionButton = ({ icon, title, subtitle, onClick, color }) => (
    <Button
      onClick={onClick}
      sx={{
        background: `${color}`,
        borderRadius: "12px",
        color: "white",
        padding: "14px 18px",
        fontSize: "14px",
        fontWeight: 600,
        textTransform: "none",
        border: `1px solid ${color}`,
        transition: "all 0.25s ease",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "6px",
        minHeight: "90px",
        minWidth: "200px",
        boxShadow: `0 4px 12px ${color}40`,
        "&:hover": {
          background: `linear-gradient(135deg, ${color} 20%, ${color}BB 100%)`,
          transform: "translateY(-5px) scale(1.02)",
          boxShadow: `0 10px 25px ${color}60`,
        },
      }}
      startIcon={
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FFFFFF33",
            borderRadius: "50%",
            padding: "10px",
            boxShadow: `0 0 0 4px #FFFFFF1A`,
          }}
        >
          {React.cloneElement(icon, {
            sx: {
              fontSize: 22,
              color: "white",
              filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.1))",
            },
          })}
        </Box>
      }
    >
      <Box sx={{ textAlign: "left", width: "100%", ml: 1 }}>
        <Typography
          variant="body1"
          sx={{
            fontWeight: 700,
            color: "white",
            fontSize: "16px",
            lineHeight: 1.3,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "rgba(255, 255, 255, 0.9)",
            fontSize: "13px",
            lineHeight: 1.4,
            mt: 0.5,
          }}
        >
          {subtitle}
        </Typography>
      </Box>
    </Button>
  );

  // Modal Header Component
  const ModalHeader = ({ title, subtitle, icon, onClose, color }) => (
    <Box
      sx={{
        background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)`,
        padding: "24px 32px",
        borderRadius: "16px 16px 0 0",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: `0 4px 20px ${color}40`,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box
          sx={{
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            borderRadius: "50%",
            padding: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 0 4px rgba(255, 255, 255, 0.1)",
          }}
        >
          {React.cloneElement(icon, {
            sx: {
              fontSize: 28,
              filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.2))",
            },
          })}
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            {title}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            {subtitle}
          </Typography>
        </Box>
      </Box>
      <IconButton
        onClick={onClose}
        aria-label="close"
        sx={{
          color: "white",
          background: "rgba(255, 255, 255, 0.15)",
          "&:hover": {
            background: "rgba(255, 255, 255, 0.25)",
            transform: "rotate(90deg)",
            transition: "transform 0.3s ease",
          },
        }}
      >
        <CloseIcon />
      </IconButton>
    </Box>
  );

  // Card style
  const cardStyle = {
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.03)",
    transition: "all 0.3s ease",
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    border: `1px solid rgba(232, 236, 253, 0.8)`,
    "&:hover": {
      boxShadow: "0 12px 40px rgba(0, 0, 0, 0.06)",
      transform: "translateY(-2px)",
    },
  };

  // Header style
  const headerStyle = {
    background: `linear-gradient(135deg, ${lightColor} 0%, white 50%, ${lightColor} 100%)`,
    borderRadius: "16px 16px 0 0",
    padding: "32px",
    position: "relative",
    overflow: "hidden",
    borderBottom: `1px solid rgba(94, 114, 228, 0.1)`,
  };

  // Modal style (Reverted)
  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "95%",
    maxWidth: "1000px",
    maxHeight: "90vh",
    overflowY: "auto",
    bgcolor: "background.paper",
    borderRadius: "16px",
    boxShadow: "0 24px 64px rgba(0, 0, 0, 0.1)", // Original shadow
    border: `1px solid rgba(94, 114, 228, 0.1)`,
    backgroundColor: "#FFFFFF",
  };

  // Tab content components array
  const tabContent = [
    { component: <ClientProfile /> },
    { component: <FlatDetails /> },
    { component: <PaymentPlanDetails /> },
    { component: <TransactionHistory /> },
    { component: <FlatCostDetails /> },
    {
      component: (
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
            p: 4,
          }}
        >
          {" "}
          {/* Added padding */}
          <Box sx={{ flex: 1 }}>
            <Card sx={cardStyle}>
              <CardContent>
                <Action />
              </CardContent>
            </Card>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Card sx={cardStyle}>
              <CardContent>
                <DownloadLetter />
              </CardContent>
            </Card>
          </Box>
        </Box>
      ),
    },
    { component: <Timeline /> },
    { component: <MoreDetails /> },
    { component: <DocumentsTab /> },
    { component: <CoPurchasersTab /> },
    { component: <ParkingDetailTab /> },
    { component: <FlatLayoutTab /> },
  ];

  return (
    <BookingDetailsProvider>
      <DashboardLayout>
        <Box
          sx={{
            minHeight: "100vh",
            background: `linear-gradient(135deg, #FFFFFF 0%, ${lightColor}CC 100%)`,
            padding: { xs: 2, md: 3 },
            margin: { xs: -2, md: -3 },
          }}
        >
          <Container maxWidth="xl" disableGutters>
            {/* Header Section */}
            <Fade in={animateIn} timeout={400}>
              <Card
                sx={{
                  ...cardStyle,
                  mb: 3,
                  boxShadow: `0 10px 40px ${primaryColor}1A`,
                  // Removed overflow: visible
                }}
              >
                <Box sx={headerStyle}>
                  <Box
                    sx={{
                      position: "relative",
                      zIndex: 1,
                      display: "flex",
                      flexDirection: { xs: "column", md: "row" },
                      justifyContent: "space-between",
                      gap: 3,
                    }}
                  >
                    {/* Title and Description */}
                    <Box>
                      <Box sx={{ mb: 3 }}>
                        <Typography
                          variant="h3"
                          sx={{
                            fontWeight: 700,
                            fontSize: { xs: "28px", md: "32px" },
                            letterSpacing: "-0.02em",
                            margin: 0,
                            lineHeight: 1.2,
                            background: `linear-gradient(135deg, ${primaryColor} 0%, ${infoColor} 100%)`,
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          Booking Management Dashboard
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            color: "rgba(0, 0, 0, 0.7)",
                            mt: 1.5,
                            fontSize: "16px",
                            fontWeight: 400,
                            lineHeight: 1.5,
                          }}
                        >
                          Comprehensive overview and management of booking
                          information
                        </Typography>
                      </Box>

                      <Divider
                        sx={{
                          backgroundColor: `${primaryColor}1A`,
                          mb: 2.5,
                        }}
                      />

                      {/* Status Chips */}
                      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                        <StatusChip
                          label="Active Booking"
                          color={primaryColor}
                        />
                        <StatusChip
                          label="Payment Pending"
                          color={warningColor}
                        />
                        <StatusChip
                          label="Documents Ready"
                          color={successColor}
                        />
                      </Box>
                    </Box>

                    {/* Quick Actions */}
                    <Box sx={{ mb: { xs: 2, md: 0 } }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: primaryColor,
                          mb: 1.5,
                          fontSize: "16px",
                        }}
                      >
                        Quick Actions
                      </Typography>
                      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                        <ActionButton
                          icon={<FlashOnIcon />}
                          title="Actions"
                          subtitle="Update booking & record transactions"
                          onClick={() => setQuickActionsOpen(true)}
                          color={primaryColor}
                        />
                        <ActionButton
                          icon={<CloudDownloadIcon />}
                          title="Documents"
                          subtitle="Generate & download letters"
                          onClick={() => setLettersOpen(true)}
                          color={successColor}
                        />
                        {/* <ActionButton ... /> */}
                      </Box>
                    </Box>
                  </Box>
                </Box>

                {/* Enhanced Tabs Navigation (Reverted Styles) */}
                <Box
                  sx={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "0 0 16px 16px",
                    padding: "24px", // Original Padding
                    borderTop: "1px solid #F0F0F0",
                    // Removed overflowX and scrollbar styles
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap", // Original wrap behavior
                      gap: 1,
                      justifyContent: "flex-start",
                      alignItems: "center",
                      // Removed pb: 0.5
                    }}
                  >
                    {[
                      { icon: <PersonIcon />, label: "Personal", index: 0 },
                      { icon: <HomeIcon />, label: "Property", index: 1 },
                      {
                        icon: <AccountBalanceIcon />,
                        label: "Payment Plans",
                        index: 2,
                      },
                      {
                        icon: <ReceiptIcon />,
                        label: "Transactions",
                        index: 3,
                      },
                      {
                        icon: <CalculateIcon />,
                        label: "Cost Details",
                        index: 4,
                      },
                      { icon: <SettingsIcon />, label: "Actions", index: 5 },
                      { icon: <TimelineIcon />, label: "Timeline", index: 6 },
                      { icon: <InfoIcon />, label: "Broker", index: 7 },
                      // { icon: <ArticleIcon />, label: "Documents", index: 8 },
                      {
                        icon: <PersonIcon />,
                        label: "Co-purchasers",
                        index: 9,
                      },
                      {
                        icon: <LocalParkingIcon />,
                        label: "Parking",
                        index: 10,
                      },
                      // { icon: <SquareFootIcon />, label: "Flat Layout", index: 11 },
                    ].map((tab) => (
                      <Button
                        key={tab.index}
                        onClick={() => setActiveTab(tab.index)}
                        startIcon={React.cloneElement(tab.icon, {
                          sx: {
                            fontSize: "18px",
                            color: activeTab === tab.index ? "#FFFFFF" : "#666",
                            transition: "all 0.3s ease",
                            // Reverted mr adjustment
                          },
                        })}
                        sx={{
                          // Reverted Tab Styles
                          minHeight: "56px",
                          textTransform: "none",
                          borderRadius: "16px",
                          color:
                            activeTab === tab.index
                              ? "#FFFFFF !important"
                              : "#666",
                          backgroundColor:
                            activeTab === tab.index ? "#6e76e5" : "transparent",
                          minWidth: "140px", // Original minWidth
                          // Reverted flexShrink
                          px: 2.5, // Original padding
                          py: 1.5,
                          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                          fontSize: "13px",
                          fontWeight: activeTab === tab.index ? 700 : 500,
                          boxShadow:
                            activeTab === tab.index
                              ? "0 4px 15px rgba(26, 26, 26, 0.3)"
                              : "0 2px 8px rgba(0,0,0,0.05)", // Original shadow
                          border:
                            activeTab === tab.index
                              ? "1px solid #6e76e5"
                              : "1px solid rgba(0,0,0,0.08)", // Original border logic
                          "&:hover": {
                            backgroundColor:
                              activeTab === tab.index
                                ? "#2A2A2A"
                                : `${primaryColor}08`,
                            color:
                              activeTab === tab.index
                                ? "#FFFFFF !important"
                                : primaryColor,
                            transform: "translateY(-2px)",
                            boxShadow:
                              activeTab === tab.index
                                ? "0 6px 20px rgba(26, 26, 26, 0.4)"
                                : "0 4px 15px rgba(0,0,0,0.1)",
                            "& .MuiButton-startIcon": {
                              // Original icon hover color logic
                              color:
                                activeTab === tab.index
                                  ? "#FFFFFF"
                                  : primaryColor,
                            },
                          },
                          "& .MuiButton-startIcon": {
                            // Original icon margin
                            marginRight: "8px",
                            marginLeft: 0,
                          },
                        }}
                      >
                        {tab.label}
                      </Button>
                    ))}
                  </Box>
                </Box>
              </Card>
            </Fade>

            {/* Tab Content */}
            <Fade in={animateIn} timeout={600}>
              {/* Reverted: Removed mt: 3, kept original structure */}
              <Card
                sx={{
                  ...cardStyle,
                  boxShadow: `0 10px 40px ${primaryColor}14`,
                }}
              >
                <CardContent sx={{ padding: "0 !important" }}>
                  {tabContent.map((tab, index) => (
                    <TabPanel key={index} value={activeTab} index={index}>
                      {/* Reverted: Added back the inner Card wrapper */}
                      <Card
                        sx={{
                          ...cardStyle,
                          boxShadow: "none",
                          border: "none",
                          "&:hover": { boxShadow: "none", transform: "none" },
                        }}
                      >
                        <CardContent sx={{ p: 0 }}>{tab.component}</CardContent>
                      </Card>
                    </TabPanel>
                  ))}
                </CardContent>
              </Card>
            </Fade>
          </Container>
        </Box>
      </DashboardLayout>

      {/* Quick Actions Modal */}
      <Modal
        open={quickActionsOpen}
        onClose={() => setQuickActionsOpen(false)}
        aria-labelledby="quick-actions-modal"
        aria-describedby="manage-booking-actions"
        closeAfterTransition
        sx={{
          // Reverted Modal Backdrop Style
          backdropFilter: "blur(8px)",
          backgroundColor: "rgba(255, 255, 255, 0.7)",
        }}
      >
        <Fade in={quickActionsOpen}>
          <Box sx={modalStyle}>
            {/* Reverted: Removed ModalHeader */}
            <Box sx={{ padding: "32px" }}>
              <Action />
            </Box>
          </Box>
        </Fade>
      </Modal>

      {/* Letters Modal */}
      <Modal
        open={lettersOpen}
        onClose={() => setLettersOpen(false)}
        aria-labelledby="documents-modal"
        aria-describedby="download-official-documents"
        closeAfterTransition
        sx={{
          // Reverted Modal Backdrop Style
          backdropFilter: "blur(8px)",
          backgroundColor: "rgba(255, 255, 255, 0.7)",
        }}
      >
        <Fade in={lettersOpen}>
          <Box sx={modalStyle}>
            {/* Reverted: Removed ModalHeader */}
            <Box sx={{ padding: "32px" }}>
              <DownloadLetter />
            </Box>
          </Box>
        </Fade>
      </Modal>

      {/* Communication Modal */}
      <Modal
        open={communicationOpen}
        onClose={() => setCommunicationOpen(false)}
        aria-labelledby="communication-modal"
        aria-describedby="contact-and-communication-options"
        closeAfterTransition
        sx={{
          // Reverted Modal Backdrop Style
          backdropFilter: "blur(8px)",
          backgroundColor: "rgba(255, 255, 255, 0.7)",
        }}
      >
        <Fade in={communicationOpen}>
          <Box sx={modalStyle}>
            <ModalHeader
              title="Communication Center"
              subtitle="Contact customer or send updates"
              icon={<MessageIcon />}
              onClose={() => setCommunicationOpen(false)}
              color={secondaryColor}
            />
            <Box sx={{ padding: "32px" }}>
              <Grid container spacing={3}>
                {/* WhatsApp Section */}
                <Grid item xs={12} md={4}>
                  <Card
                    sx={{
                      borderRadius: "16px",
                      textAlign: "center",
                      p: 3,
                      background: "#25D366",
                      color: "white",
                      boxShadow: "0 8px 32px rgba(37, 211, 102, 0.3)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 12px 40px rgba(37, 211, 102, 0.4)",
                        cursor: "pointer",
                      },
                    }}
                  >
                    <WhatsAppIcon sx={{ fontSize: 48, mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      WhatsApp
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                      Send instant messages and updates
                    </Typography>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        backgroundColor: "rgba(255,255,255,0.2)",
                        color: "white",
                        "&:hover": { backgroundColor: "rgba(255,255,255,0.3)" },
                        borderRadius: "12px",
                        py: 1.5,
                      }}
                    >
                      Send Message
                    </Button>
                  </Card>
                </Grid>
                {/* Email Section */}
                <Grid item xs={12} md={4}>
                  <Card
                    sx={{
                      borderRadius: "16px",
                      textAlign: "center",
                      p: 3,
                      background: "#EA4335",
                      color: "white",
                      boxShadow: "0 8px 32px rgba(234, 67, 53, 0.3)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 12px 40px rgba(234, 67, 53, 0.4)",
                        cursor: "pointer",
                      },
                    }}
                  >
                    <EmailIcon sx={{ fontSize: 48, mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      Email
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                      Send detailed communication
                    </Typography>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        backgroundColor: "rgba(255,255,255,0.2)",
                        color: "white",
                        "&:hover": { backgroundColor: "rgba(255,255,255,0.3)" },
                        borderRadius: "12px",
                        py: 1.5,
                      }}
                    >
                      Compose Email
                    </Button>
                  </Card>
                </Grid>
                {/* Phone Section */}
                <Grid item xs={12} md={4}>
                  {/* Reverted Phone Section Style */}
                  <Card
                    sx={{
                      borderRadius: "16px",
                      textAlign: "center",
                      p: 3,
                      background: "#4285F4",
                      color: "white",
                      boxShadow: "0 8px 32px rgba(66, 133, 244, 0.3)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 12px 40px rgba(66, 133, 244, 0.4)",
                        cursor: "pointer",
                      },
                    }}
                  >
                    <PhoneIcon sx={{ fontSize: 48, mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      Phone Call
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                      Direct voice communication
                    </Typography>
                    <Button
                      variant="contained"
                      fullWidth
                      sx={{
                        backgroundColor: "rgba(255,255,255,0.2)",
                        color: "white",
                        "&:hover": { backgroundColor: "rgba(255,255,255,0.3)" },
                        borderRadius: "12px",
                        py: 1.5,
                      }}
                    >
                      Make Call
                    </Button>
                  </Card>
                </Grid>
                {/* Quick Templates */}
                <Grid item xs={12}>
                  <Card
                    sx={{
                      borderRadius: "16px",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                      mt: 2,
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                        Quick Message Templates
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6} md={3}>
                          <Button
                            variant="outlined"
                            fullWidth
                            startIcon={<ChatIcon />}
                            sx={{
                              borderRadius: "12px",
                              py: 2,
                              textTransform: "none",
                              border: `1px solid ${primaryColor}`,
                              color: primaryColor,
                              "&:hover": {
                                backgroundColor: `${primaryColor}10`,
                                borderColor: primaryColor,
                              },
                            }}
                          >
                            Payment Reminder
                          </Button>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Button
                            variant="outlined"
                            fullWidth
                            startIcon={<ChatIcon />}
                            sx={{
                              borderRadius: "12px",
                              py: 2,
                              textTransform: "none",
                              border: `1px solid ${successColor}`,
                              color: successColor,
                              "&:hover": {
                                backgroundColor: `${successColor}10`,
                                borderColor: successColor,
                              },
                            }}
                          >
                            Document Update
                          </Button>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Button
                            variant="outlined"
                            fullWidth
                            startIcon={<ChatIcon />}
                            sx={{
                              borderRadius: "12px",
                              py: 2,
                              textTransform: "none",
                              border: `1px solid ${warningColor}`,
                              color: warningColor,
                              "&:hover": {
                                backgroundColor: `${warningColor}10`,
                                borderColor: warningColor,
                              },
                            }}
                          >
                            Status Update
                          </Button>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Button
                            variant="outlined"
                            fullWidth
                            startIcon={<ChatIcon />}
                            sx={{
                              borderRadius: "12px",
                              py: 2,
                              textTransform: "none",
                              border: `1px solid ${secondaryColor}`,
                              color: secondaryColor,
                              "&:hover": {
                                backgroundColor: `${secondaryColor}10`,
                                borderColor: secondaryColor,
                              },
                            }}
                          >
                            Custom Message
                          </Button>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
                {/* Contact Information */}
                <Grid item xs={12}>
                  <Card
                    sx={{
                      borderRadius: "16px",
                      background: `linear-gradient(135deg, ${lightColor} 0%, white 100%)`,
                      boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                        Customer Contact Information
                      </Typography>
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={4}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              p: 2,
                              backgroundColor: "white",
                              borderRadius: "12px",
                            }}
                          >
                            <Avatar
                              sx={{
                                backgroundColor: "#25D366",
                                width: 40,
                                height: 40,
                              }}
                            >
                              <WhatsAppIcon />
                            </Avatar>
                            <Box>
                              <Typography
                                variant="body2"
                                sx={{ color: "#666", fontSize: "12px" }}
                              >
                                WhatsApp
                              </Typography>
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: 600 }}
                              >
                                +91 9876543210
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              p: 2,
                              backgroundColor: "white",
                              borderRadius: "12px",
                            }}
                          >
                            <Avatar
                              sx={{
                                backgroundColor: "#EA4335",
                                width: 40,
                                height: 40,
                              }}
                            >
                              <EmailIcon />
                            </Avatar>
                            <Box>
                              <Typography
                                variant="body2"
                                sx={{ color: "#666", fontSize: "12px" }}
                              >
                                Email
                              </Typography>
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: 600 }}
                              >
                                customer@email.com
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                              p: 2,
                              backgroundColor: "white",
                              borderRadius: "12px",
                            }}
                          >
                            <Avatar
                              sx={{
                                backgroundColor: "#4285F4",
                                width: 40,
                                height: 40,
                              }}
                            >
                              <PhoneIcon />
                            </Avatar>
                            <Box>
                              <Typography
                                variant="body2"
                                sx={{ color: "#666", fontSize: "12px" }}
                              >
                                Phone
                              </Typography>
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: 600 }}
                              >
                                +91 9876543210
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Fade>
      </Modal>
    </BookingDetailsProvider>
  );
};

export default BookingDetail;
