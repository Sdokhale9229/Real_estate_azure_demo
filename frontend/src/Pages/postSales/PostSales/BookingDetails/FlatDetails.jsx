import React from "react";
import {
  Typography,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
} from "@mui/material";
import { useBookingDetailsContext } from "./BookingDetailsContext";
import HomeIcon from "@mui/icons-material/Home";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

const FlatDetails = () => {
  const { customerDetails, flatDetails, data } = useBookingDetailsContext();

  const formatCurrency = (amount) => {
    if (!amount || amount === "-") return "Not specified";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString || dateString === "-") return "Not specified";
    try {
      return new Date(dateString).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const InfoCard = ({ icon, label, value, color = "#667eea" }) => (
    <Card
      sx={{
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        borderRadius: "12px",
        border: "1px solid rgba(0, 0, 0, 0.04)",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
        transition: "all 0.3s ease",
        height: "100%",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <CardContent sx={{ padding: "20px !important" }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
          <Box
            sx={{
              backgroundColor: `${color}15`,
              borderRadius: "8px",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {React.cloneElement(icon, {
              sx: { fontSize: "20px", color: color },
            })}
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="body2"
              sx={{
                color: "#666",
                fontWeight: "500",
                fontSize: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "4px",
              }}
            >
              {label}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#333",
                fontWeight: "600",
                fontSize: "14px",
                lineHeight: 1.4,
                wordBreak: "break-word",
              }}
            >
              {value || "Not specified"}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  const propertyInfo = [
    {
      icon: <BusinessIcon />,
      label: "Registration ID",
      value: data?.customer_details?.customer_id || "Not assigned",
      color: "#667eea",
    },
    {
      icon: <CalendarTodayIcon />,
      label: "Application Date",
      value: formatDate(data?.customer_details?.created_at),
      color: "#4caf50",
    },
    {
      icon: <AccountBalanceIcon />,
      label: "Registration No",
      value: data?.customer_details?.registration_no || "Pending",
      color: "#2196f3",
    },
    {
      icon: <CalendarTodayIcon />,
      label: "Booking Date",
      value: formatDate(customerDetails?.booking_date),
      color: "#ff9800",
    },
  ];

  const flatInfo = [
    {
      icon: <HomeIcon />,
      label: "Building",
      value: data?.flatDetails?.[0]?.wing_name,
      color: "#667eea",
    },
    {
      icon: <LocationOnIcon />,
      label: "Floor",
      value:
        data?.flatDetails?.[0]?.floor === 0
          ? "Ground Floor"
          : data?.flatDetails?.[0]?.floor,
      color: "#4caf50",
    },
    {
      icon: <SquareFootIcon />,
      label: "Carpet Area",
      value: data?.flatDetails?.[0]?.carpet_area
        ? `${data.flatDetails[0].carpet_area} sq ft`
        : null,
      color: "#2196f3",
    },
    {
      icon: <HomeIcon />,
      label: "Unit",
      value: data?.flatDetails?.[0]?.flat_no,
      color: "#ff9800",
    },
    {
      icon: <SquareFootIcon />,
      label: "Configuration",
      value: data?.flatDetails?.[0]?.configuration,
      color: "#9c27b0",
    },
    {
      icon: <SquareFootIcon />,
      label: "Sales Area",
      value: data?.flatDetails?.[0]?.sales_area
        ? `${data.flatDetails[0].sales_area} sq ft`
        : null,
      color: "#e91e63",
    },
    {
      icon: <LocationOnIcon />,
      label: "Facing",
      value: data?.flatDetails?.[0]?.facing,
      color: "#795548",
    },
    {
      icon: <SquareFootIcon />,
      label: "Balcony Area",
      value: data?.flatDetails?.[0]?.balcony_area
        ? `${data.flatDetails[0].balcony_area} sq ft`
        : null,
      color: "#607d8b",
    },
  ];

  const financialInfo = [
    {
      icon: <CurrencyRupeeIcon />,
      label: "Agreement Amount",
      value: formatCurrency(
        data?.customer_details?.total_agreement_amount_with_gst
      ),
      color: "#4caf50",
    },

    {
      icon: <BusinessIcon />,
      label: "Fund Source",
      value: data?.customer_details?.fund_source,
      color: "#9c27b0",
    },
  ];

  const SectionCard = ({ title, icon, children, gradient }) => (
    <Card
      sx={{
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
        border: "1px solid rgba(0, 0, 0, 0.04)",
        background: "white",
      }}
    >
      <Box
        sx={{
          background: gradient,
          padding: "20px",
          color: "white",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {icon}
          <Typography variant="h6" sx={{ fontWeight: "700" }}>
            {title}
          </Typography>
        </Box>
      </Box>
      <CardContent sx={{ padding: "24px !important" }}>{children}</CardContent>
    </Card>
  );

  return (
    <Box>
      <Typography
        variant="h4"
        sx={{
          fontWeight: "700",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "32px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <HomeIcon sx={{ color: "#667eea", fontSize: "32px" }} />
        Property Details
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {/* Property Information */}
        <SectionCard
          title="Property Information"
          icon={<BusinessIcon sx={{ fontSize: "24px" }} />}
          gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        >
          <Grid container spacing={2}>
            {propertyInfo.map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <InfoCard {...item} />
              </Grid>
            ))}
          </Grid>
        </SectionCard>

        {/* Flat Specifications */}
        <SectionCard
          title="Flat Specifications"
          icon={<HomeIcon sx={{ fontSize: "24px" }} />}
          gradient="linear-gradient(135deg, #4caf50 0%, #45a049 100%)"
        >
          <Grid container spacing={2}>
            {flatInfo.map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <InfoCard {...item} />
              </Grid>
            ))}
          </Grid>
        </SectionCard>

        {/* Financial Information */}
        <SectionCard
          title="Financial Information"
          icon={<CurrencyRupeeIcon sx={{ fontSize: "24px" }} />}
          gradient="linear-gradient(135deg, #ff9800 0%, #f57c00 100%)"
        >
          <Grid container spacing={2}>
            {financialInfo.map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <InfoCard {...item} />
              </Grid>
            ))}
          </Grid>
        </SectionCard>
      </Box>
    </Box>
  );
};

export default FlatDetails;
