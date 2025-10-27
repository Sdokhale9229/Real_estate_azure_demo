import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Box, Skeleton, Typography, Paper, Stack, Divider } from "@mui/material";
import "leaflet/dist/leaflet.css";
import markerIconPng from "leaflet/dist/images/marker-icon.png";
import markerShadowPng from "leaflet/dist/images/marker-shadow.png";
import { Icon } from "leaflet";
import { useFetchAgentContext } from "./FetchAgentContext";
import PinDropIcon from "@mui/icons-material/PinDrop";

const CustomMap = () => {
  const { map, isloading } = useFetchAgentContext();

  // Create a custom icon using Leaflet's default marker
  const defaultIcon = new Icon({
    iconUrl: markerIconPng,
    shadowUrl: markerShadowPng,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        bgcolor: "#fff",
        height: "100%",
        transition: "transform 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
        mb={2.5}
      >
        <PinDropIcon sx={{ color: "#6860F5" }} />
        <Typography variant="h6" fontWeight={600} color="text.primary">
          Sessions By State
        </Typography>
      </Stack>

      {/* Map Container */}
      <Box
        sx={{
          height: 300,
          width: "100%",
          overflow: "hidden",
          borderRadius: 2,
          border: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        {isloading ? (
          <Skeleton
            variant="rectangular"
            height="100%"
            width="100%"
            animation="wave"
          />
        ) : (
          <MapContainer
            center={[19.7515, 75.7139]} // Maharashtra's center
            zoom={6}
            style={{ height: "100%", width: "100%" }}
            zoomControl={false}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />

            {map.map(({ city, coordinates, visitors }, index) => (
              <Marker 
                key={index} 
                position={coordinates} 
                icon={defaultIcon}
              >
                <Popup>
                  <Box sx={{ p: 1 }}>
                    <Typography fontWeight={600} fontSize={14}>
                      {city}
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                    <Typography fontSize={13}>
                      Visitors: <strong>{visitors}%</strong>
                    </Typography>
                  </Box>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </Box>
      
      {/* Legend or summary data */}
      {!isloading && (
        <Box mt={2}>
          <Typography 
            variant="caption" 
            color="text.secondary"
            sx={{ display: 'block' }}
          >
            *Click markers to see visitor details for each location
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default CustomMap;