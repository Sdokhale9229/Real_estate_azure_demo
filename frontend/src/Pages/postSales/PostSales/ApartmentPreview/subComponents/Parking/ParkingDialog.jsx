// ParkingDialog.jsx
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import HomeIcon from "@mui/icons-material/Home";
import Parking from "./Parking";
import { propertyActions } from "../../../../../../redux/slices/property.slice";
import { useDispatch } from "react-redux";

const ParkingDialog = ({
  propertyId,
  open,
  onClose,
  dialogTitle = "Parking Management",
  property,
}) => {
  const dispatch = useDispatch();
  const [propertyData, setPropertyData] = useState(property || null);
  const [loading, setLoading] = useState(!property);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (propertyId) {
      dispatch(propertyActions.setSelectedPropertyId(propertyId));
    }

    if (propertyId && open) {
      fetchPropertyData();
    }
  }, [propertyId, property, open, dispatch]);

  const fetchPropertyData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/inventory/properties/view.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id: propertyId.toString() }),
        }
      );

      const result = await response.json();

      if (result.status && result.data) {
        setPropertyData(result.data);
      } else {
        setError(result.message || "Failed to fetch property data");
      }
    } catch (err) {
      setError("Error loading property information");
      console.error("Error fetching property:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          maxHeight: "90vh",
        },
      }}
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h6" component="div">
            {dialogTitle}
          </Typography>
          <IconButton
            edge="end"
            color="inherit"
            onClick={onClose}
            aria-label="close"
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            py={4}
          >
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        ) : propertyData ? (
          <>
            {/* Simple Property Info */}
            <Box
              sx={{ mb: 3, p: 2, backgroundColor: "#f5f5f5", borderRadius: 1 }}
            >
              <Typography variant="h6" fontWeight="600" gutterBottom>
                {propertyData.title}
              </Typography>

              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <LocationOnIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {propertyData.location}, {propertyData.city}
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" gap={1}>
                <HomeIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {propertyData.propertytype} • {propertyData.category}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Parking Component */}
            <Parking property={propertyData} />
          </>
        ) : (
          <Alert severity="info">No property data available</Alert>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ParkingDialog;
