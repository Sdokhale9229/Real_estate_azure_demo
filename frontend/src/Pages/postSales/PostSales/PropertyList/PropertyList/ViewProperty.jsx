import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Avatar,
  Rating,
  Stack,
  Modal,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Container,
  Grid,
  Paper,
  Divider,
} from "@mui/material";
import ShareIcon from "@mui/icons-material/Share";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import MessageIcon from "@mui/icons-material/Message";
import CircleIcon from "@mui/icons-material/Circle";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import BusinessIcon from "@mui/icons-material/Business";
import CategoryIcon from "@mui/icons-material/Category";
import { Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import DashboardLayout from "../../../../../component/DashboardLayout";
import { IndianRupee } from "lucide-react";
import { useNavigate } from "react-router-dom";

Chart.register(ArcElement, Tooltip, Legend);

const ViewProperty = () => {
  const [propertyData, setPropertyData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [openPlan, setOpenPlan] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({ name: "", path: "" });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPropertyData = async () => {
      try {
        const response = await fetch(
          "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/inventory/properties/view.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ id: "119" }),
          }
        );
        const data = await response.json();
        if (data.status) {
          setPropertyData(data.data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching property data:", error);
        setLoading(false);
      }
    };
    fetchPropertyData();
  }, []);

  const chartData = {
    labels: ["Booked", "Available", "Blocked"],
    datasets: [
      {
        data: propertyData
          ? [
              propertyData.flats?.BookedFlats || 0,
              propertyData.flats?.availableFlats || 0,
              propertyData.flats?.blockedFlats || 0,
            ]
          : [0, 0, 0],
        backgroundColor: ["#FF6B6B", "#51CF66", "#ADB5BD"],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "75%",
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(0,0,0,0.8)",
        padding: 12,
        titleFont: { size: 14, weight: "bold" },
        bodyFont: { size: 13 },
        cornerRadius: 8,
      },
    },
  };

  const handleShare = async () => {
    try {
      const currentUrl = window.location.href;
      await navigator.clipboard.writeText(currentUrl);
      alert("URL copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy URL: ", err);
      alert("Failed to copy URL.");
    }
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? (propertyData?.gallery?.length || 1) - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === (propertyData?.gallery?.length || 1) - 1 ? 0 : prev + 1
    );
  };

  const isPDF = (url) => url?.toLowerCase().endsWith(".pdf");

  const getDocumentName = (url) => url?.split("/").pop() || "";

  const handlePreview = (doc) => {
    setSelectedDoc(doc);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedDoc("");
  };

  const handleDownload = (doc) => {
    const link = document.createElement("a");
    link.href = doc;
    link.setAttribute("download", getDocumentName(doc));
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePlanPreview = (plan) => {
    setSelectedPlan(plan);
    setOpenPlan(true);
  };

  const handlePlanClose = () => {
    setOpenPlan(false);
    setSelectedPlan({ name: "", path: "" });
  };

  if (loading) {
    return (
     <DashboardLayout>
       <Box
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        //   background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
      >
        <Typography style={{ color: "black", fontSize: "24px" }}>
          Loading...
        </Typography>
      </Box>
     </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Box
      style={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
    >
      {/* Hero Section */}
      <Box
        style={{
          position: "relative",
          height: "70vh",
          backgroundImage: propertyData?.cover
            ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${propertyData.cover})`
            : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top Navigation */}
        <Box
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "24px 48px",
            alignItems: "center",
          }}
        >
          <Button
            startIcon={<ArrowBackIcon />}
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              color: "#667eea",
              padding: "12px 24px",
              fontWeight: "600",
              fontSize: "15px",
              borderRadius: "50px",
              textTransform: "none",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            }}
            onClick={()=>{navigate(-1)}}
          >
            Back to Properties
          </Button>

          <Button
            startIcon={<ShareIcon />}
            onClick={handleShare}
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              color: "#667eea",
              padding: "12px 24px",
              fontWeight: "600",
              fontSize: "15px",
              borderRadius: "50px",
              textTransform: "none",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
            }}
          >
            Share Property
          </Button>
        </Box>

        {/* Hero Content */}
        <Box style={{ padding: "48px", color: "#fff" }}>
          <Chip
            label={propertyData?.category}
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              color: "#fff",
              fontWeight: "600",
              fontSize: "14px",
              marginBottom: "16px",
              backdropFilter: "blur(10px)",
            }}
          />
          <Typography
            style={{
              fontSize: "56px",
              fontWeight: "800",
              marginBottom: "16px",
              textShadow: "0 4px 12px rgba(0,0,0,0.3)",
              lineHeight: "1.2",
            }}
          >
            {propertyData?.title}
          </Typography>
          <Box style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <LocationOnIcon style={{ fontSize: "24px" }} />
            <Typography style={{ fontSize: "20px", fontWeight: "500" }}>
              {propertyData?.location}, {propertyData?.city}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Container maxWidth="xl" style={{ marginTop: "-60px", position: "relative", zIndex: 1 }}>
        {/* Quick Stats Cards */}
        <Grid container spacing={3} style={{ marginBottom: "40px" }}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              style={{
                padding: "24px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "#fff",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
              }}
            >
              <IndianRupee style={{ fontSize: "40px", marginBottom: "8px" }} />
              <Typography style={{ fontSize: "14px", opacity: 0.9, marginBottom: "4px" }}>
                Price Range
              </Typography>
              <Typography style={{ fontSize: "20px", fontWeight: "700" }}>
                ₹{Number(propertyData?.price?.[0]).toLocaleString("en-IN")} - ₹
                {Number(propertyData?.price?.[1]).toLocaleString("en-IN")}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              style={{
                padding: "24px",
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                color: "#fff",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(240, 147, 251, 0.3)",
              }}
            >
              <SquareFootIcon style={{ fontSize: "40px", marginBottom: "8px" }} />
              <Typography style={{ fontSize: "14px", opacity: 0.9, marginBottom: "4px" }}>
                Area Range
              </Typography>
              <Typography style={{ fontSize: "20px", fontWeight: "700" }}>
                {propertyData?.sqft?.[0]} - {propertyData?.sqft?.[1]} Sqft
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              style={{
                padding: "24px",
                background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                color: "#fff",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(79, 172, 254, 0.3)",
              }}
            >
              <HomeWorkIcon style={{ fontSize: "40px", marginBottom: "8px" }} />
              <Typography style={{ fontSize: "14px", opacity: 0.9, marginBottom: "4px" }}>
                Property Type
              </Typography>
              <Typography style={{ fontSize: "20px", fontWeight: "700" }}>
                {propertyData?.propertytype}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              style={{
                padding: "24px",
                background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
                color: "#fff",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(67, 233, 123, 0.3)",
              }}
            >
              <BusinessIcon style={{ fontSize: "40px", marginBottom: "8px" }} />
              <Typography style={{ fontSize: "14px", opacity: 0.9, marginBottom: "4px" }}>
                Builder
              </Typography>
              <Typography style={{ fontSize: "20px", fontWeight: "700" }}>
                {propertyData?.builder}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          {/* Left Column */}
          <Grid item xs={12} md={8}>
            {/* Description */}
            <Paper
              elevation={0}
              style={{
                padding: "32px",
                borderRadius: "20px",
                marginBottom: "30px",
                background: "#fff",
                boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
              }}
            >
              <Typography
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  marginBottom: "20px",
                  color: "#2d3748",
                }}
              >
                About This Property
              </Typography>
              <Typography
                style={{
                  fontSize: "16px",
                  lineHeight: "1.8",
                  color: "#4a5568",
                  textAlign: "justify",
                }}
              >
                {propertyData?.description}
              </Typography>

              <Divider style={{ margin: "24px 0" }} />

              <Box style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Chip
                  icon={<CategoryIcon />}
                  label={`Status: ${propertyData?.status}`}
                  style={{
                    backgroundColor: "#f0f4ff",
                    color: "#667eea",
                    fontWeight: "600",
                    padding: "8px 12px",
                    fontSize: "14px",
                  }}
                />
                <Chip
                  icon={<BusinessIcon />}
                  label={`Project: ${propertyData?.project_status}`}
                  style={{
                    backgroundColor: "#f0f4ff",
                    color: "#667eea",
                    fontWeight: "600",
                    padding: "8px 12px",
                    fontSize: "14px",
                  }}
                />
              </Box>
            </Paper>

            {/* Gallery */}
            <Paper
              elevation={0}
              style={{
                padding: "32px",
                borderRadius: "20px",
                marginBottom: "30px",
                background: "#fff",
                boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
              }}
            >
              <Typography
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  marginBottom: "24px",
                  color: "#2d3748",
                }}
              >
                Gallery
              </Typography>
              {propertyData?.gallery && (
                <Box style={{ position: "relative" }}>
                  <Box
                    style={{
                      width: "100%",
                      height: "500px",
                      borderRadius: "16px",
                      overflow: "hidden",
                      boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                    }}
                  >
                    <img
                      src={propertyData.gallery[currentImageIndex]}
                      alt={`Gallery ${currentImageIndex + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>

                  <IconButton
                    onClick={handlePrevImage}
                    style={{
                      position: "absolute",
                      left: "16px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      backgroundColor: "rgba(255,255,255,0.95)",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    }}
                  >
                    <ArrowBackIosIcon />
                  </IconButton>

                  <IconButton
                    onClick={handleNextImage}
                    style={{
                      position: "absolute",
                      right: "16px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      backgroundColor: "rgba(255,255,255,0.95)",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    }}
                  >
                    <ArrowForwardIosIcon />
                  </IconButton>

                  {/* Thumbnail Navigation */}
                  <Box
                    style={{
                      display: "flex",
                      gap: "12px",
                      marginTop: "20px",
                      overflowX: "auto",
                      paddingBottom: "8px",
                    }}
                  >
                    {propertyData.gallery.map((img, idx) => (
                      <Box
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        style={{
                          minWidth: "100px",
                          height: "80px",
                          borderRadius: "12px",
                          overflow: "hidden",
                          cursor: "pointer",
                          border:
                            idx === currentImageIndex
                              ? "3px solid #667eea"
                              : "3px solid transparent",
                          transition: "all 0.3s ease",
                          opacity: idx === currentImageIndex ? 1 : 0.6,
                        }}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </Box>
                    ))}
                  </Box>
                </Box>
              )}
            </Paper>

            {/* Features */}
            <Paper
              elevation={0}
              style={{
                padding: "32px",
                borderRadius: "20px",
                marginBottom: "30px",
                background: "#fff",
                boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
              }}
            >
              <Typography
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  marginBottom: "24px",
                  color: "#2d3748",
                }}
              >
                Features & Amenities
              </Typography>
              <Grid container spacing={2}>
                {propertyData?.accessibilityFeatures?.map((feature, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <Box
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "12px 16px",
                        backgroundColor: "#f7fafc",
                        borderRadius: "12px",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <CheckCircleIcon
                        style={{ color: "#51CF66", fontSize: "24px" }}
                      />
                      <Typography
                        style={{
                          fontSize: "15px",
                          fontWeight: "500",
                          color: "#2d3748",
                        }}
                      >
                        {feature}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Location Map Placeholder */}
            <Paper
              elevation={0}
              style={{
                padding: "32px",
                borderRadius: "20px",
                marginBottom: "30px",
                background: "#fff",
                boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
              }}
            >
              <Typography
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  marginBottom: "24px",
                  color: "#2d3748",
                }}
              >
                Location
              </Typography>
              <Box
                style={{
                  width: "100%",
                  height: "400px",
                  backgroundColor: "#e2e8f0",
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box style={{ textAlign: "center" }}>
                  <LocationOnIcon
                    style={{ fontSize: "60px", color: "#667eea", marginBottom: "16px" }}
                  />
                  <Typography style={{ fontSize: "18px", color: "#4a5568" }}>
                    {propertyData?.location}, {propertyData?.city}
                  </Typography>
                  <Typography style={{ fontSize: "14px", color: "#718096", marginTop: "8px" }}>
                    Coordinates: {propertyData?.coordinates?.[0]?.toFixed(4)},{" "}
                    {propertyData?.coordinates?.[1]?.toFixed(4)}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} md={4}>
            {/* Price & Contact */}
            <Paper
              elevation={0}
              style={{
                padding: "32px",
                borderRadius: "20px",
                marginBottom: "30px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "#fff",
                boxShadow: "0 20px 60px rgba(102, 126, 234, 0.3)",
              }}
            >
              <Typography
                style={{
                  fontSize: "16px",
                  opacity: 0.9,
                  marginBottom: "8px",
                  fontWeight: "500",
                }}
              >
                Starting From
              </Typography>
              <Typography
                style={{
                  fontSize: "36px",
                  fontWeight: "800",
                  marginBottom: "8px",
                }}
              >
                ₹{Number(propertyData?.price?.[0]).toLocaleString("en-IN")}
              </Typography>
              <Typography style={{ fontSize: "14px", opacity: 0.85, marginBottom: "24px" }}>
                Up to ₹{Number(propertyData?.price?.[1]).toLocaleString("en-IN")}
              </Typography>

              <Button
                fullWidth
                startIcon={<MessageIcon />}
                onClick={() => setIsModalOpen(true)}
                style={{
                  backgroundColor: "#fff",
                  color: "#667eea",
                  padding: "14px",
                  fontSize: "16px",
                  fontWeight: "700",
                  textTransform: "none",
                  borderRadius: "12px",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                }}
              >
                Contact Owner
              </Button>

              <Divider style={{ backgroundColor: "rgba(255,255,255,0.2)", margin: "24px 0" }} />

              <Typography
                style={{
                  fontSize: "16px",
                  marginBottom: "16px",
                  fontWeight: "600",
                }}
              >
                Connect With Us
              </Typography>
              <Box style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                <IconButton
                  onClick={() => window.open(propertyData?.facebook_url, "_blank")}
                  style={{
                    backgroundColor: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <FacebookIcon style={{ color: "#fff", fontSize: "28px" }} />
                </IconButton>
                <IconButton
                  onClick={() => window.open(propertyData?.instagram_url, "_blank")}
                  style={{
                    backgroundColor: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <InstagramIcon style={{ color: "#fff", fontSize: "28px" }} />
                </IconButton>
                <IconButton
                  onClick={() => window.open(propertyData?.whatsapp_url, "_blank")}
                  style={{
                    backgroundColor: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <WhatsAppIcon style={{ color: "#fff", fontSize: "28px" }} />
                </IconButton>
              </Box>
            </Paper>

            {/* Stats Chart */}
            <Paper
              elevation={0}
              style={{
                padding: "32px",
                borderRadius: "20px",
                marginBottom: "30px",
                background: "#fff",
                boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
              }}
            >
              <Typography
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  marginBottom: "24px",
                  color: "#2d3748",
                  textAlign: "center",
                }}
              >
                Inventory Status
              </Typography>

              <Box style={{ height: "250px", marginBottom: "24px", position: "relative" }}>
                <Doughnut data={chartData} options={chartOptions} />
                <Box
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    textAlign: "center",
                  }}
                >
                  <Typography style={{ fontSize: "32px", fontWeight: "800", color: "#2d3748" }}>
                    {propertyData?.flats?.totalFlats || 0}
                  </Typography>
                  <Typography style={{ fontSize: "14px", color: "#718096" }}>
                    Total Units
                  </Typography>
                </Box>
              </Box>

              <Box style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { label: "Booked", value: propertyData?.flats?.BookedFlats, color: "#FF6B6B" },
                  {
                    label: "Available",
                    value: propertyData?.flats?.availableFlats,
                    color: "#51CF66",
                  },
                  {
                    label: "Blocked",
                    value: propertyData?.flats?.blockedFlats,
                    color: "#ADB5BD",
                  },
                ].map((item, idx) => (
                  <Box
                    key={idx}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      backgroundColor: "#f7fafc",
                      borderRadius: "12px",
                    }}
                  >
                    <Box style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <CircleIcon style={{ color: item.color, fontSize: "16px" }} />
                      <Typography style={{ fontSize: "15px", fontWeight: "600", color: "#2d3748" }}>
                        {item.label}
                      </Typography>
                    </Box>
                    <Typography style={{ fontSize: "18px", fontWeight: "700", color: "#2d3748" }}>
                      {item.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Paper>

            {/* Financial Summary */}
            {propertyData?.amounts && (
              <Paper
                elevation={0}
                style={{
                  padding: "32px",
                  borderRadius: "20px",
                  marginBottom: "30px",
                  background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                  color: "#fff",
                  boxShadow: "0 20px 60px rgba(240, 147, 251, 0.3)",
                }}
              >
                <Typography
                  style={{
                    fontSize: "24px",
                    fontWeight: "700",
                    marginBottom: "20px",
                    textAlign: "center",
                  }}
                >
                  Financial Overview
                </Typography>
                <Box style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <Box
                    style={{
                      backgroundColor: "rgba(255,255,255,0.15)",
                      padding: "16px",
                      borderRadius: "12px",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <Typography style={{ fontSize: "13px", opacity: 0.9, marginBottom: "4px" }}>
                      Total Aggregate
                    </Typography>
                    <Typography style={{ fontSize: "22px", fontWeight: "700" }}>
                      {propertyData.amounts.totalAggregateAmount}
                    </Typography>
                  </Box>
                  <Box
                    style={{
                      backgroundColor: "rgba(255,255,255,0.15)",
                      padding: "16px",
                      borderRadius: "12px",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                   <Typography style={{ fontSize: "13px", opacity: 0.9, marginBottom: "4px" }}>
                      Total Collected
                    </Typography>
                    <Typography style={{ fontSize: "22px", fontWeight: "700" }}>
                      {propertyData.amounts.totalCollectedAmount}
                    </Typography>
                  </Box>
                  <Box
                    style={{
                      backgroundColor: "rgba(255,255,255,0.15)",
                      padding: "16px",
                      borderRadius: "12px",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <Typography style={{ fontSize: "13px", opacity: 0.9, marginBottom: "4px" }}>
                      Total Pending
                    </Typography>
                    <Typography style={{ fontSize: "22px", fontWeight: "700" }}>
                      {propertyData.amounts.totalPendingAmount}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            )}

            {/* Documents */}
            {propertyData?.docs && propertyData.docs.length > 0 && (
              <Paper
                elevation={0}
                style={{
                  padding: "32px",
                  borderRadius: "20px",
                  marginBottom: "30px",
                  background: "#fff",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                }}
              >
                <Typography
                  style={{
                    fontSize: "24px",
                    fontWeight: "700",
                    marginBottom: "20px",
                    color: "#2d3748",
                  }}
                >
                  Documents
                </Typography>
                <Box style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {propertyData.docs.map((doc, index) => (
                    <Box
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "16px",
                        backgroundColor: "#f7fafc",
                        borderRadius: "12px",
                        border: "2px solid #e2e8f0",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Box style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <PictureAsPdfIcon style={{ color: "#D32F2F", fontSize: "32px" }} />
                        <Typography
                          style={{
                            fontSize: "14px",
                            fontWeight: "600",
                            color: "#2d3748",
                            maxWidth: "150px",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {getDocumentName(doc)}
                        </Typography>
                      </Box>
                      <Box style={{ display: "flex", gap: "8px" }}>
                        <IconButton
                          onClick={() => handlePreview(doc)}
                          style={{
                            backgroundColor: "#667eea",
                            color: "#fff",
                            padding: "8px",
                          }}
                          size="small"
                        >
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          onClick={() => handleDownload(doc)}
                          style={{
                            backgroundColor: "#51CF66",
                            color: "#fff",
                            padding: "8px",
                          }}
                          size="small"
                        >
                          <DownloadIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Paper>
            )}

            {/* Floor Plans */}
            {propertyData?.plans && propertyData.plans.length > 0 && (
              <Paper
                elevation={0}
                style={{
                  padding: "32px",
                  borderRadius: "20px",
                  marginBottom: "30px",
                  background: "#fff",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                }}
              >
                <Typography
                  style={{
                    fontSize: "24px",
                    fontWeight: "700",
                    marginBottom: "20px",
                    color: "#2d3748",
                  }}
                >
                  Floor Plans
                </Typography>
                <Box style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {propertyData.plans.map((plan, index) => (
                    <Box
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "16px",
                        backgroundColor: "#f7fafc",
                        borderRadius: "12px",
                        border: "2px solid #e2e8f0",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Box style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <PictureAsPdfIcon style={{ color: "#4facfe", fontSize: "32px" }} />
                        <Typography
                          style={{
                            fontSize: "14px",
                            fontWeight: "600",
                            color: "#2d3748",
                          }}
                        >
                          {plan.name}
                        </Typography>
                      </Box>
                      <Box style={{ display: "flex", gap: "8px" }}>
                        <IconButton
                          onClick={() => handlePlanPreview(plan)}
                          style={{
                            backgroundColor: "#667eea",
                            color: "#fff",
                            padding: "8px",
                          }}
                          size="small"
                        >
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          onClick={() => handleDownload(plan.path)}
                          style={{
                            backgroundColor: "#51CF66",
                            color: "#fff",
                            padding: "8px",
                          }}
                          size="small"
                        >
                          <DownloadIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Paper>
            )}
          </Grid>
        </Grid>
      </Container>

      {/* Owner Contact Modal */}
      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <Box
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#fff",
            boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
            padding: "40px",
            borderRadius: "24px",
            width: "90%",
            maxWidth: "500px",
            outline: "none",
          }}
        >
          <IconButton
            onClick={() => setIsModalOpen(false)}
            style={{
              position: "absolute",
              right: "16px",
              top: "16px",
              color: "#718096",
            }}
          >
            <CloseIcon />
          </IconButton>

          <Typography
            style={{
              fontSize: "32px",
              fontWeight: "800",
              marginBottom: "8px",
              color: "#2d3748",
            }}
          >
            Contact Owner
          </Typography>
          <Typography
            style={{
              fontSize: "14px",
              color: "#718096",
              marginBottom: "32px",
            }}
          >
            Get in touch with the property owner
          </Typography>

          <Box
            style={{
              padding: "24px",
              backgroundColor: "#f7fafc",
              borderRadius: "16px",
              marginBottom: "20px",
            }}
          >
            <Typography
              style={{
                fontSize: "13px",
                color: "#718096",
                marginBottom: "8px",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Owner Name
            </Typography>
            <Typography
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#2d3748",
                marginBottom: "20px",
              }}
            >
              {propertyData?.owner_name}
            </Typography>

            <Typography
              style={{
                fontSize: "13px",
                color: "#718096",
                marginBottom: "8px",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Contact Number
            </Typography>
            <Typography
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#2d3748",
              }}
            >
              {propertyData?.owner_mobile_number}
            </Typography>
          </Box>

          <Button
            fullWidth
            onClick={() => setIsModalOpen(false)}
            style={{
              backgroundColor: "#667eea",
              color: "#fff",
              padding: "16px",
              fontSize: "16px",
              fontWeight: "700",
              textTransform: "none",
              borderRadius: "12px",
              boxShadow: "0 8px 20px rgba(102, 126, 234, 0.3)",
            }}
          >
            Close
          </Button>
        </Box>
      </Modal>

      {/* Document Preview Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          style: {
            borderRadius: "20px",
            padding: "8px",
          },
        }}
      >
        <DialogTitle
          style={{
            fontWeight: "700",
            color: "#2d3748",
            fontSize: "24px",
            paddingBottom: "16px",
          }}
        >
          Document Preview
          <IconButton
            onClick={handleClose}
            style={{
              position: "absolute",
              right: 16,
              top: 16,
              color: "#718096",
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers style={{ padding: "24px" }}>
          {isPDF(selectedDoc) ? (
            <iframe
              src={selectedDoc}
              title="Document Preview"
              style={{
                width: "100%",
                height: "600px",
                border: "none",
                borderRadius: "12px",
              }}
            />
          ) : (
            <img
              src={selectedDoc}
              alt="Document Preview"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "12px",
              }}
            />
          )}
        </DialogContent>
        <DialogActions style={{ padding: "20px" }}>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={() => handleDownload(selectedDoc)}
            style={{
              backgroundColor: "#51CF66",
              color: "#fff",
              padding: "10px 24px",
              textTransform: "none",
              fontWeight: "600",
              borderRadius: "10px",
            }}
          >
            Download
          </Button>
          <Button
            onClick={handleClose}
            variant="contained"
            style={{
              backgroundColor: "#667eea",
              color: "#fff",
              padding: "10px 24px",
              textTransform: "none",
              fontWeight: "600",
              borderRadius: "10px",
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Floor Plan Preview Dialog */}
      <Dialog
        open={openPlan}
        onClose={handlePlanClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          style: {
            borderRadius: "20px",
            padding: "8px",
          },
        }}
      >
        <DialogTitle
          style={{
            fontWeight: "700",
            color: "#2d3748",
            fontSize: "24px",
            paddingBottom: "16px",
          }}
        >
          Floor Plan - {selectedPlan.name}
          <IconButton
            onClick={handlePlanClose}
            style={{
              position: "absolute",
              right: 16,
              top: 16,
              color: "#718096",
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers style={{ padding: "24px" }}>
          {isPDF(selectedPlan.path) ? (
            <iframe
              src={selectedPlan.path}
              title="Plan Preview"
              style={{
                width: "100%",
                height: "600px",
                border: "none",
                borderRadius: "12px",
              }}
            />
          ) : (
            <img
              src={selectedPlan.path}
              alt="Plan Preview"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "12px",
              }}
            />
          )}
        </DialogContent>
        <DialogActions style={{ padding: "20px" }}>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={() => handleDownload(selectedPlan.path)}
            style={{
              backgroundColor: "#51CF66",
              color: "#fff",
              padding: "10px 24px",
              textTransform: "none",
              fontWeight: "600",
              borderRadius: "10px",
            }}
          >
            Download
          </Button>
          <Button
            onClick={handlePlanClose}
            variant="contained"
            style={{
              backgroundColor: "#667eea",
              color: "#fff",
              padding: "10px 24px",
              textTransform: "none",
              fontWeight: "600",
              borderRadius: "10px",
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
    </DashboardLayout>
  );
};

export default ViewProperty;