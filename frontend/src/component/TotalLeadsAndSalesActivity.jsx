import React, { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import SellIcon from "@mui/icons-material/Sell";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import { IndianFormatRs } from "../common_component/IndianFormatRs";
import { useAnalyticsContext } from "../Pages/context/AnalyticContext";
import BusinessIcon from "@mui/icons-material/Business";
import HomeIcon from "@mui/icons-material/Home";

// Clean color scheme
const CARD_COLORS = {
  "Property Sold": "#6366F1",
  "Property Rent": "#EF4444",
  "Amount Received": "#10B981",
  Expenses: "#F59E0B",
};

const CARD_ICONS = {
  "Property Sold": <SellIcon />,
  "Property Rent": <HomeWorkIcon />,
  "Amount Received": <AccountBalanceWalletIcon />,
  Expenses: <ReceiptLongIcon />,
};

// Create custom map marker icon
const createMapIcon = () =>
  new L.Icon({
    iconUrl: markerIconPng,
    shadowUrl: markerShadowPng,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

// Clean sales card component with subtle colors
const CleanSalesCard = ({ item, index }) => (
  <Card
    key={index}
    sx={{
      height: 140,
      borderRadius: "12px",
      border: `1px solid ${CARD_COLORS[item.text]}20`,
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
      background: `linear-gradient(135deg, ${CARD_COLORS[item.text]}03 0%, ${
        CARD_COLORS[item.text]
      }08 100%)`,
      transition: "all 0.2s ease",
      position: "relative",
      overflow: "hidden",
      "&:hover": {
        boxShadow: `0 4px 12px ${CARD_COLORS[item.text]}25`,
        transform: "translateY(-2px)",
        border: `1px solid ${CARD_COLORS[item.text]}30`,
      },
      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        width: "4px",
        height: "100%",
        backgroundColor: CARD_COLORS[item.text],
        borderRadius: "0 4px 4px 0",
      },
    }}
  >
    <CardContent sx={{ padding: "20px", height: "100%" }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
      >
        <Box>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              color: "#6B7280",
              marginBottom: "8px",
              fontWeight: "500",
            }}
          >
            {item.text}
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#111827",
              lineHeight: 1,
            }}
          >
            ₹{IndianFormatRs(parseInt(item.salesFigure)) || "0"}L
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "12px",
              color: CARD_COLORS[item.text],
              marginTop: "4px",
              fontWeight: "600",
            }}
          >
            Total Value
          </Typography>
        </Box>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: "12px",
            background: `linear-gradient(135deg, ${
              CARD_COLORS[item.text]
            } 0%, ${CARD_COLORS[item.text]}CC 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 4px 12px ${CARD_COLORS[item.text]}30`,
          }}
        >
          {React.cloneElement(CARD_ICONS[item.text], {
            sx: { fontSize: "24px", color: "#fff" },
          })}
        </Box>
      </Stack>
    </CardContent>
  </Card>
);

// Loading skeleton component
const LoadingSkeleton = () => (
  <Grid container spacing={2}>
    {[...Array(4)].map((_, index) => (
      <Grid item xs={12} sm={6} key={index}>
        <Skeleton
          variant="rounded"
          height={140}
          sx={{ borderRadius: "12px" }}
          animation="wave"
        />
      </Grid>
    ))}
  </Grid>
);

export default function TotalLeadsAndSalesActivity({
  salesActivity,
  dashboardData,
}) {
  const [timePeriod, setTimePeriod] = useState("yearly");
  const { salesSummery, mapSalesData } = useAnalyticsContext();

  // Utility functions
  const formatAmount = (amount) => {
    return amount ? ` ${IndianFormatRs(amount)}` : "0";
  };

  const getPercentage = () => {
    switch (timePeriod) {
      case "daily":
        return dashboardData?.PercentFromLastDay || 0;
      case "yearly":
        return dashboardData?.PercentFromLastYear || 0;
      default:
        return dashboardData?.PercentFromLastMonth || 0;
    }
  };

  const cardColorSchema = {
    "Property Sold": "#6E76E5",
    "Property Booked": "#F30F55",
    "Amount Received": "#0FBB00",
    Expenses: "#F30F55",
  };

  const cardIcons = {
    "Property Sold": (
      <BusinessIcon sx={{ borderRadius: "50%", padding: 1, bgcolor: "#fff" }} />
    ),
    "Property Booked": (
      <HomeIcon sx={{ borderRadius: "50%", padding: 1, bgcolor: "#fff" }} />
    ),
    "Amount Received": (
      <CurrencyRupeeIcon
        sx={{ borderRadius: "50%", padding: 1, bgcolor: "#fff" }}
      />
    ),
    Expenses: (
      <CurrencyRupeeIcon
        sx={{ borderRadius: "50%", padding: 1, bgcolor: "#fff" }}
      />
    ),
  };

  const getPercentageColor = () => {
    const percentage = getPercentage().toString();
    return percentage.startsWith("-") ? "#EF4444" : "#10B981";
  };

  const getPercentageIcon = () => {
    const percentage = getPercentage().toString();
    return percentage.startsWith("-") ? (
      <TrendingDownIcon sx={{ fontSize: "16px" }} />
    ) : (
      <TrendingUpIcon sx={{ fontSize: "16px" }} />
    );
  };

  const handleTimePeriodChange = (period) => {
    setTimePeriod(period);
  };

  return (
    <Stack
      direction={{ xs: "column", lg: "row" }}
      spacing={1}
      sx={{
        width: "100%",
        paddingTop: "16px",
        backgroundColor: "#F8FAFC",
      }}
    >
      {/* Sales Summary Section - 50% */}
      <Box sx={{ flex: 1 }}>
        <Card
          sx={{
            borderRadius: "16px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            border: "1px solid #E5E7EB",
            height: "100%",
          }}
        >
          <CardContent sx={{ padding: "24px" }}>
            <Typography fontWeight={"600"} mb={"20px"} fontSize={"25px"}>
              Sales Summary
            </Typography>

            {/* --------------------------- */}

            <Stack
              direction={{ xs: "column", sm: "row" }} // Stack as column on xs (small screens) and row on larger screens
              spacing={2} // Space between the boxes
              sx={{
                width: "100%", // Ensure full width
              }}
            >
              {salesSummery.length > 0 ? (
                salesSummery.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      bgcolor: `${cardColorSchema[item.text]}`,
                      borderRadius: "8px",
                      height: "380px",
                      p: 2,
                      flexGrow: 1, // Equal width for all boxes
                      display: "flex", // Flexbox to center content
                      flexDirection: "column", // Stack content vertically
                      justifyContent: "space-between", // Space between elements
                    }}
                  >
                    <Box display={"flex"} justifyContent={"center"} mb={"13px"}>
                      {cardIcons[item.text]}
                    </Box>

                    <Box display={"flex"} justifyContent={"center"}>
                      <Typography
                        fontSize={"16px"}
                        textAlign={"center"}
                        fontWeight={"500"}
                        color={"#fff"}
                      >
                        {item.text}
                      </Typography>
                    </Box>

                    <Box
                      display={"flex"}
                      justifyContent={"center"}
                      alignItems={"flex-end"}
                      height={"40px"} // Same height for all value boxes
                    >
                      <Typography
                        fontSize={"25px"}
                        fontWeight={"600"}
                        color={"#fff"}
                        display="flex" // Align content in one line
                        marginBottom={"20px"}
                      >
                        ₹ {formatAmount(parseInt(item.salesFigure)) || "0"}L
                      </Typography>
                    </Box>
                  </Box>
                ))
              ) : (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1.5,
                      width: "25%",
                    }}
                  >
                    <Skeleton
                      variant="rounded"
                      width="100%"
                      height="300px"
                      sx={{
                        margin: "0.5rem 0",
                        borderRadius: "15px",
                        bgcolor: "#f8f8ff",
                      }}
                      animation="wave"
                    />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1.5,
                      width: "25%",
                    }}
                  >
                    <Skeleton
                      variant="rounded"
                      width="100%"
                      height="300px"
                      sx={{
                        margin: "0.5rem 0",
                        borderRadius: "15px",
                        bgcolor: "#f8f8ff",
                      }}
                      animation="wave"
                    />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1.5,
                      width: "25%",
                    }}
                  >
                    <Skeleton
                      variant="rounded"
                      width="100%"
                      height="300px"
                      sx={{
                        margin: "0.5rem 0",
                        borderRadius: "15px",
                        bgcolor: "#f8f8ff",
                      }}
                      animation="wave"
                    />
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 1.5,
                      width: "25%",
                    }}
                  >
                    <Skeleton
                      variant="rounded"
                      width="100%"
                      height="300px"
                      sx={{
                        margin: "0.5rem 0",
                        borderRadius: "15px",
                        bgcolor: "#f8f8ff",
                      }}
                      animation="wave"
                    />
                  </Box>
                </>
              )}
            </Stack>
          </CardContent>
        </Card>
      </Box>

      {/* Map Section - 50% */}
      <Box sx={{ flex: 1 }}>
        <Card
          sx={{
            borderRadius: "16px",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            border: "1px solid #E5E7EB",
            height: "100%",
          }}
        >
          <CardContent sx={{ padding: "24px", height: "100%" }}>
            <Typography
              variant="h6"
              sx={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#111827",
                letterSpacing: "-0.025em",
                marginBottom: "24px",
              }}
            >
              Sales by Location
            </Typography>

            <Box
              sx={{
                width: "100%",
                height: "400px",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid #E5E7EB",
                "& .leaflet-container": {
                  borderRadius: "12px",
                },
              }}
            >
              <MapContainer
                center={[19.076, 72.8777]}
                zoom={10}
                style={{
                  height: "100%",
                  width: "100%",
                }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />

                {mapSalesData?.map(({ city, coordinates, sales }, index) => (
                  <Marker
                    key={`${city}-${index}`}
                    position={coordinates}
                    icon={createMapIcon()}
                  >
                    <Popup>
                      <Box sx={{ textAlign: "center", padding: "8px" }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontSize: "16px",
                            fontWeight: "600",
                            color: "#111827",
                            marginBottom: "4px",
                          }}
                        >
                          {city}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontSize: "14px",
                            color: "#6B7280",
                          }}
                        >
                          Sales: {sales}%
                        </Typography>
                      </Box>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </Box>

            {/* Simple Map Stats */}
            <Box sx={{ marginTop: "16px", textAlign: "center" }}>
              <Typography
                variant="body2"
                sx={{
                  fontSize: "14px",
                  color: "#6B7280",
                }}
              >
                {mapSalesData?.length || 0} locations tracked
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Stack>
  );
}
