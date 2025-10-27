import {
  Box,
  Stack,
  Typography,
  AvatarGroup,
  Avatar,
  Grid,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import CustomAreaChart from "./CustomAreaChart";
import API from "../../call_api/BaseURL";
import { useFetchCustomerContext } from "./FetchCustomerContext";

// Create a custom icon using Leaflet's default marker
const defaultIcon = new L.Icon({
  iconUrl: markerIconPng,
  shadowUrl: markerShadowPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function RecentInvestAndCustByCities() {
  const { invest, setInvest, investData } = useFetchCustomerContext();
  const percentage = investData !== null ? investData.this_year : 0;
  const revenue = investData !== null ? investData.percentage : 0;

  // Helper function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch(API.getCustomer, {
  //         method: "GET",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //       });

  //       if (!response.ok) {
  //         throw new Error(`HTTP error! Status: ${response.status}`);
  //       }

  //       const result = await response.json();
  //       console.log('responsinggg...',result.data.customerMapData);
  //       // Add logo as a React component directly to the fetched data
  //       const transformedCards = result.data.customerMapData.map((card) => ({
  //         city: card.city,
  //         customer: card.customer,
  //         coordinates: card.coordinates,
  //       }));

  //       setData(transformedCards);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //   };

  //   fetchData();
  // }, []);

  return (
    <Grid container spacing={2} sx={{ padding: "15px" }}>
      {/* Recent Customers Invest Box */}
      <Grid item xs={12} md={6}>
        <Box
          sx={{
            height: "100%",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "16px",
          }}
        >
          <Typography sx={{ fontSize: "20px", marginBottom: "8px" }}>
            Recent Customers Invest
          </Typography>

          <Stack spacing={2} alignItems="center">
            <Box
              sx={{
                height: "75px",
                width: "100%",
                border: "1px solid black",
                display: "flex",
                padding: "8px",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: "8px",
              }}
            >
              {/* Left section with AvatarGroup */}
              <AvatarGroup max={6}>
                <Avatar
                  alt="Person 1"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWHqFL_XoLC7x1onY_BcwSLskANCrxFYFUxen4UwrqhJeDujbhN70xXCTr4r4Ewc_2lro&usqp=CAU"
                />
                <Avatar
                  alt="Person 2"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvVFvvUuAm58l28erbR3XBHFMY5g1WN6s3uw&s"
                />
                <Avatar
                  alt="Person 3"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt-bkkR_cjSimFzzUHFwHi1a2yfVfd4IWVic00mBuJctqV1CB8TJMh8dyCoQiYLU-e5F4&usqp=CAU"
                />
                <Avatar
                  alt="Person 4"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsTDF9-JOxFlWBJm9bttcXDq0TmdaggHE4xg&s"
                />
              </AvatarGroup>

              {/* Right section with Revenue and Percentage */}
              <Box textAlign="right">
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: percentage < 0 ? "red" : "green",
                    fontSize: "16px",
                  }}
                >
                  {percentage < 0 ? `${percentage}` : `+${percentage}`}%
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    fontSize: "20px",
                    color: "#333",
                  }}
                >
                  {formatCurrency(revenue)}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ width: "100%", marginTop: "20px" }}>
              <CustomAreaChart />
            </Box>
          </Stack>
        </Box>
      </Grid>

      {/* Customer By Cities Box */}
      <Grid item xs={12} md={6}>
        <Box
          sx={{
            height: "100%",
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "16px",
          }}
        >
          <Typography sx={{ fontSize: "20px", marginBottom: "8px" }}>
            Customer By cities
          </Typography>
          <Box
            sx={{
              width: "100%",
              height: "400px",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            {/* Leaflet Map */}
            <MapContainer
              center={[34.0536909, -118.242766]} // Maharashtra's center
              zoom={6}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />

              {/* Map through sales data and create markers */}
              {invest.map(({ city, coordinates, customer }, index) => (
                <Marker key={index} position={coordinates} icon={defaultIcon}>
                  <Popup>
                    <b>{city}</b>
                    <br />
                    Customer: {customer}%
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
}
