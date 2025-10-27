import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Divider,
  CircularProgress,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AspectRatioIcon from "@mui/icons-material/AspectRatio";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import SecurityIcon from "@mui/icons-material/Security";

const ViewParkingDetails = ({ open, handleClose, parkingId }) => {
  const [loading, setLoading] = useState(false);
  const [parkingDetails, setParkingDetails] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open && parkingId) {
      fetchParkingDetails();
    }
  }, [open, parkingId]);

  const fetchParkingDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/inventory/parking/parking_api.php?id=${parkingId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();
      
      if (Array.isArray(result) && result.length > 0) {
        setParkingDetails(result[0]);
      } else {
        setError("Parking slot not found");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const onClose = () => {
    setParkingDetails(null);
    setError(null);
    handleClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "16px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          boxShadow: "0 20px 60px rgba(102, 126, 234, 0.4)",
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 24px",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <DirectionsCarIcon sx={{ fontSize: "32px" }} />
          <Typography variant="h5" sx={{ fontWeight: "700" }}>
            Parking Slot Details
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{
            color: "white",
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.2)",
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.2)" }} />

      {/* Content */}
      <DialogContent sx={{ padding: "32px", color: "white" }}>
        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "300px",
            }}
          >
            <CircularProgress sx={{ color: "white" }} />
          </Box>
        ) : error ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "300px",
            }}
          >
            <Typography variant="h6" sx={{ color: "rgba(255, 255, 255, 0.8)" }}>
              {error}
            </Typography>
          </Box>
        ) : parkingDetails ? (
          <Box>
            {/* Status Badge */}
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
              <Chip
                label={parkingDetails.status}
                sx={{
                  backgroundColor:
                    parkingDetails.status === "Unbooked"
                      ? "rgba(76, 175, 80, 0.9)"
                      : "rgba(244, 67, 54, 0.9)",
                  color: "white",
                  fontWeight: "600",
                  fontSize: "14px",
                  padding: "8px 16px",
                  height: "36px",
                }}
              />
              <Typography
                sx={{
                  fontSize: "14px",
                  color: "rgba(255, 255, 255, 0.7)",
                  alignSelf: "center",
                }}
              >
                ID: #{parkingDetails.id}
              </Typography>
            </Box>

            {/* Parking Name */}
            <Box
              sx={{
                backgroundColor: "rgba(255, 255, 255, 0.15)",
                borderRadius: "12px",
                padding: "20px",
                mb: 3,
                backdropFilter: "blur(10px)",
                textAlign: "center",
              }}
            >
              <Typography
                variant="h4"
                sx={{ fontWeight: "700", color: "white", mb: 1 }}
              >
                {parkingDetails.parking_name}
              </Typography>
              <DirectionsCarIcon sx={{ fontSize: "80px", opacity: 0.8 }} />
            </Box>

            {/* Details Grid */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 2,
                mb: 3,
              }}
            >
              {/* Location */}
              <Box
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "16px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                  <LocationOnIcon sx={{ color: "rgba(255, 255, 255, 0.8)" }} />
                  <Typography
                    sx={{
                      fontSize: "14px",
                      color: "rgba(255, 255, 255, 0.8)",
                      fontWeight: "500",
                    }}
                  >
                    Location
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "18px", fontWeight: "600" }}>
                  {parkingDetails.location || "N/A"}
                </Typography>
              </Box>

              {/* Dimension */}
              <Box
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "16px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                  <AspectRatioIcon sx={{ color: "rgba(255, 255, 255, 0.8)" }} />
                  <Typography
                    sx={{
                      fontSize: "14px",
                      color: "rgba(255, 255, 255, 0.8)",
                      fontWeight: "500",
                    }}
                  >
                    Dimension
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "18px", fontWeight: "600" }}>
                  {parkingDetails.dimension || "N/A"}
                </Typography>
              </Box>

              {/* Area */}
              <Box
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "16px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                  <SquareFootIcon sx={{ color: "rgba(255, 255, 255, 0.8)" }} />
                  <Typography
                    sx={{
                      fontSize: "14px",
                      color: "rgba(255, 255, 255, 0.8)",
                      fontWeight: "500",
                    }}
                  >
                    Area
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "18px", fontWeight: "600" }}>
                  {parkingDetails.area} sq ft
                </Typography>
              </Box>

              {/* Amount */}
              <Box
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "16px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                  <CurrencyRupeeIcon sx={{ color: "rgba(255, 255, 255, 0.8)" }} />
                  <Typography
                    sx={{
                      fontSize: "14px",
                      color: "rgba(255, 255, 255, 0.8)",
                      fontWeight: "500",
                    }}
                  >
                    Amount
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "20px", fontWeight: "700" }}>
                  ₹{parseFloat(parkingDetails.amount).toLocaleString("en-IN")}
                </Typography>
              </Box>
            </Box>

            {/* Amenities */}
            <Box
              sx={{
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "20px",
                backdropFilter: "blur(10px)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <SecurityIcon sx={{ color: "rgba(255, 255, 255, 0.8)" }} />
                <Typography
                  sx={{
                    fontSize: "16px",
                    color: "rgba(255, 255, 255, 0.8)",
                    fontWeight: "600",
                  }}
                >
                  Amenities
                </Typography>
              </Box>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {parkingDetails.parking_amenities ? (
                  parkingDetails.parking_amenities
                    .split(",")
                    .map((amenity, index) => (
                      <Chip
                        key={index}
                        label={amenity.trim()}
                        sx={{
                          backgroundColor: "rgba(255, 255, 255, 0.2)",
                          color: "white",
                          fontWeight: "500",
                        }}
                      />
                    ))
                ) : (
                  <Typography sx={{ color: "rgba(255, 255, 255, 0.7)" }}>
                    No amenities listed
                  </Typography>
                )}
              </Box>
            </Box>

            {/* Property & Wing Info */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 3,
                pt: 3,
                borderTop: "1px solid rgba(255, 255, 255, 0.2)",
              }}
            >
              <Typography sx={{ fontSize: "14px", color: "rgba(255, 255, 255, 0.7)" }}>
                Property ID: {parkingDetails.property_id}
              </Typography>
              <Typography sx={{ fontSize: "14px", color: "rgba(255, 255, 255, 0.7)" }}>
                Wing ID: {parkingDetails.wing_id}
              </Typography>
            </Box>
          </Box>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};

export default ViewParkingDetails;