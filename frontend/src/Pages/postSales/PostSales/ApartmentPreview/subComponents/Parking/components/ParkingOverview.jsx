import {
  Button,
  Grid2,
  MenuItem,
  Select,
  Stack,
  Typography,
  Tooltip,
  IconButton,
} from "@mui/material";
import { Box, Grid } from "@mui/system";
import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import AddParkingDetails from "./AddParkingDetails";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BookOnlineIcon from "@mui/icons-material/BookOnline";
import EditIcon from "@mui/icons-material/Edit";
import CancelIcon from "@mui/icons-material/Cancel";
import DeleteIcon from "@mui/icons-material/Delete";
import BookParkingSlot from "./BookParkingSlot";
import CancelParkingSlot from "./CancelParkingSlot";
import BulkParkingUpload from "./BulkParkingUpload";
import ViewParkingDetails from "./ViewParkingDetails";
import DeleteParkingSlot from "./DeleteParkingSlot";
import EditParkingSlot from "./EditParkingSlot"; // NEW IMPORT

import { useSelector } from "react-redux";
import { getSelectedPropertyId } from "../../../../../../../redux/slices/property.slice";
import API from "../../../../../../../call_api/BaseURL";
import { useParkingContext } from "../ParkingContext";

const ParkingOverview = () => {
  const [parkingData, setParkingData] = useState({
    wing: "",
  });
  const [wingOptions, setWingOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const propertyId = useSelector(getSelectedPropertyId);
  const [openAddParking, setOpenAddParking] = useState(false);
  const [openBookingParkingSlot, setOpenBookingParkingSlot] = useState(false);
  const [openCancelParkingSlot, setOpenCancelParkingSlot] = useState(false);
  const [openBulkUpload, setOpenBulkUpload] = useState(false);
  const [openViewDetails, setOpenViewDetails] = useState(false);
  const [openDeleteSlot, setOpenDeleteSlot] = useState(false);
  const [openEditSlot, setOpenEditSlot] = useState(false);
  const { parkingGroups, setParkingGroups } = useParkingContext();
  const [wing, setWing] = useState("");
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [selectedParkingMasterId, setSelectedParkingMasterId] = useState(null);
  const [parkingSlots, setParkingSlots] = useState([]);

  const handleDropDown = async (event) => {
    const selectedWingId = event.target.value;
    setParkingData({ ...parkingData, wing: selectedWingId });
    setParkingSlots([]);
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/inventory/parking/parking_api.php?property_id=${propertyId}&wing_id=${selectedWingId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();
      if (Array.isArray(result)) {
        setParkingSlots(result);
        setWing(selectedWingId);
      } else {
        throw new Error("Failed to fetch parking slots");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const response = await fetch(API.postAddFlatDropdown, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ property_id: propertyId }),
        });
        const result = await response.json();
        if (result.status && result.statusCode === 200) {
          const { wing } = result.data;
          setWingOptions(wing);
        } else {
          throw new Error(result.message || "Failed to fetch dropdown data");
        }
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDropdownData();
  }, [propertyId]);

  const handleClickOpenAddParking = () => {
    setOpenAddParking(true);
  };

  const handleCloseAddParking = (newWing, totalSlots) => {
    setOpenAddParking(false);

    if (newWing && totalSlots) {
      setWing(newWing);
      handleDropDown({ target: { value: newWing } });
    }
  };

  const handleClickOpenBulkUpload = () => {
    setOpenBulkUpload(true);
  };

  const handleCloseBulkUpload = (shouldRefresh) => {
    setOpenBulkUpload(false);

    if (shouldRefresh && parkingData.wing) {
      handleDropDown({ target: { value: parkingData.wing } });
    }
  };

  const handleViewSlot = (slot) => {
    setSelectedSlotId(slot.id);
    setOpenViewDetails(true);
  };

  const handleCloseViewDetails = () => {
    setOpenViewDetails(false);
    setSelectedSlotId(null);
  };

  const handleBookSlot = (slot) => {
    if (slot.status === "Unbooked") {
      setSelectedSlotId(slot.id);
      setOpenBookingParkingSlot(true);
    }
  };
  const handleCancelSlot = (slot) => {
    if (slot.status === "Booked") {
      setSelectedSlotId(slot.id);
      setSelectedCustomerId(slot.customer_id); // Save customer_id from API response
      setOpenCancelParkingSlot(true);
    }
  };

  const handleEditSlot = (slot) => {
    setSelectedSlotId(slot.id);
    setOpenEditSlot(true);
  };

  const handleCloseEditSlot = () => {
    setOpenEditSlot(false);
    setSelectedSlotId(null);
  };

  const handleUpdateSuccess = () => {
    if (parkingData.wing) {
      handleDropDown({ target: { value: parkingData.wing } });
    }
  };

  // UPDATED DELETE HANDLER
  const handleDeleteSlot = (slot) => {
    setSelectedSlotId(slot.id);
    setOpenDeleteSlot(true);
  };

  // NEW: Handle delete modal close
  const handleCloseDeleteSlot = () => {
    setOpenDeleteSlot(false);
    setSelectedSlotId(null);
  };

  // NEW: Handle successful deletion
  const handleDeleteSuccess = () => {
    // Refresh the parking slots list
    if (parkingData.wing) {
      handleDropDown({ target: { value: parkingData.wing } });
    }
  };

  const handleBookParkingSlotClose = () => {
    setOpenBookingParkingSlot(false);
  };

  const handleChangeParkingSlot = (flatData) => {
    if (flatData && selectedSlotId) {
      handleDropDown({ target: { value: parkingData.wing } });
      setSelectedSlotId(null);
    }
  };

  const handleCancelParkingSlotClose = (reason) => {
    setOpenCancelParkingSlot(false);
    setSelectedCustomerId(null); // ADD THIS LINE
    if (reason && selectedSlotId) {
      handleDropDown({ target: { value: parkingData.wing } });
      setSelectedSlotId(null);
    }
  };

  const uniqueParkingSlots = parkingSlots.reduce((acc, slot) => {
    const key = slot.parking_name;
    if (!acc[key]) {
      acc[key] = slot;
    }
    return acc;
  }, {});

  return (
    <>
      <Box sx={{ borderRadius: "10px" }}>
        <Box
          sx={{
            width: "98%",
            borderRadius: "10px 10px 0 0",
            backgroundColor: "#F3F4FF",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            padding: "10px",
          }}
        >
          <Box sx={{ marginLeft: "15px", width: "250px" }}>
            <Typography sx={{ fontSize: "25px", fontWeight: "600" }}>
              {wing &&
                `Selected Wing: ${
                  wingOptions.find((option) => option.wing_id === wing)?.wing ||
                  wing
                }`}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: "2rem",
            }}
          >
            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Typography
                sx={{
                  fontSize: "18px",
                  fontWeight: 700,
                  mt: "0.5rem",
                  mr: "1rem",
                }}
              >
                Select Wing:
              </Typography>
              <Select
                variant="outlined"
                size="small"
                value={parkingData.wing}
                required
                onChange={handleDropDown}
                sx={{ width: "10rem" }}
                name="wing"
                displayEmpty
                placeholder="Select Wing"
              >
                <MenuItem value="">
                  <em>Select Wing</em>
                </MenuItem>
                {wingOptions.map((option) => (
                  <MenuItem key={option.wing_id} value={option.wing_id}>
                    {option.wing}
                  </MenuItem>
                ))}
              </Select>
            </Stack>

            <Box sx={{ display: "flex", gap: "1rem" }}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleClickOpenAddParking}
                sx={{ backgroundColor: "#6E76E5" }}
              >
                Add Parking Slot(s)
              </Button>

              <Button
                variant="contained"
                startIcon={<UploadFileIcon />}
                onClick={handleClickOpenBulkUpload}
                sx={{
                  backgroundColor: "#764ba2",
                  "&:hover": {
                    backgroundColor: "#667eea",
                  },
                }}
              >
                Add Bulk Slots Upload
              </Button>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#fff",
            height: "64vh",
            overflowY: "scroll",
            scrollbarWidth: "none",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {loading ? (
              <Typography>Loading Parking Slots...</Typography>
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : parkingSlots.length === 0 ? (
              <Box
                sx={{
                  marginTop: "7rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src="https://st.depositphotos.com/1431107/2001/v/450/depositphotos_20012645-stock-illustration-car-parking-sign-vector-illustration.jpg"
                  alt="No Parking Selected"
                  style={{ width: "300px", height: "300px" }}
                />
                <Typography sx={{ fontSize: "25px", fontWeight: "600" }}>
                  Select Wing to get Parking Slots
                </Typography>
              </Box>
            ) : (
              <Grid
                container
                spacing={3}
                sx={{
                  padding: "30px",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {Object.values(uniqueParkingSlots).map((slot) => {
                  const isUnbooked = slot.status === "Unbooked";
                  return (
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      md={4}
                      lg={3}
                      key={slot.id}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: "100%",
                          maxWidth: "280px",
                          background: isUnbooked
                            ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                            : "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                          borderRadius: "16px",
                          padding: "24px",
                          boxShadow: isUnbooked
                            ? "0 10px 30px rgba(102, 126, 234, 0.4)"
                            : "0 10px 30px rgba(245, 87, 108, 0.4)",
                          transition: "all 0.3s ease",
                          position: "relative",
                          overflow: "hidden",
                          "&:hover": {
                            transform: "translateY(-8px)",
                            boxShadow: isUnbooked
                              ? "0 15px 40px rgba(102, 126, 234, 0.5)"
                              : "0 15px 40px rgba(245, 87, 108, 0.5)",
                          },
                          "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: "rgba(255, 255, 255, 0.1)",
                            backdropFilter: "blur(10px)",
                            borderRadius: "16px",
                            zIndex: 0,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            position: "absolute",
                            top: "16px",
                            right: "16px",
                            backgroundColor: isUnbooked
                              ? "rgba(76, 175, 80, 0.9)"
                              : "rgba(244, 67, 54, 0.9)",
                            color: "white",
                            padding: "4px 12px",
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: "600",
                            zIndex: 2,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                          }}
                        >
                          {slot.status}
                        </Box>

                        <Box sx={{ position: "relative", zIndex: 1 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              color: "white",
                              fontWeight: "700",
                              fontSize: "20px",
                              marginBottom: "8px",
                              textShadow: "0 2px 4px rgba(0,0,0,0.2)",
                            }}
                          >
                            {slot.parking_name}
                          </Typography>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              margin: "20px 0",
                            }}
                          >
                            <DirectionsCarIcon
                              sx={{
                                fontSize: "80px",
                                color: "rgba(255, 255, 255, 0.9)",
                                filter:
                                  "drop-shadow(0 4px 8px rgba(0,0,0,0.2))",
                              }}
                            />
                          </Box>

                          <Box
                            sx={{
                              backgroundColor: "rgba(255, 255, 255, 0.15)",
                              borderRadius: "12px",
                              padding: "16px",
                              marginBottom: "16px",
                              backdropFilter: "blur(10px)",
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                marginBottom: "8px",
                              }}
                            >
                              <Typography
                                sx={{
                                  color: "rgba(255, 255, 255, 0.9)",
                                  fontSize: "13px",
                                  fontWeight: "500",
                                }}
                              >
                                Location:
                              </Typography>
                              <Typography
                                sx={{
                                  color: "white",
                                  fontSize: "13px",
                                  fontWeight: "600",
                                }}
                              >
                                {slot.location}
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                marginBottom: "8px",
                              }}
                            >
                              <Typography
                                sx={{
                                  color: "rgba(255, 255, 255, 0.9)",
                                  fontSize: "13px",
                                  fontWeight: "500",
                                }}
                              >
                                Area:
                              </Typography>
                              <Typography
                                sx={{
                                  color: "white",
                                  fontSize: "13px",
                                  fontWeight: "600",
                                }}
                              >
                                {slot.area} sq ft
                              </Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <Typography
                                sx={{
                                  color: "rgba(255, 255, 255, 0.9)",
                                  fontSize: "13px",
                                  fontWeight: "500",
                                }}
                              >
                                Amount:
                              </Typography>
                              <Typography
                                sx={{
                                  color: "white",
                                  fontSize: "14px",
                                  fontWeight: "700",
                                }}
                              >
                                ₹
                                {parseFloat(slot.amount).toLocaleString(
                                  "en-IN"
                                )}
                              </Typography>
                            </Box>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: "8px",
                            }}
                          >
                            <Tooltip title="View Details">
                              <IconButton
                                onClick={() => handleViewSlot(slot)}
                                sx={{
                                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                                  color: "white",
                                  flex: 1,
                                  borderRadius: "10px",
                                  "&:hover": {
                                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                                  },
                                }}
                              >
                                <VisibilityIcon />
                              </IconButton>
                            </Tooltip>

                            <Tooltip
                              title={
                                isUnbooked ? "Book Slot" : "Cancel Booking"
                              }
                            >
                              <span style={{ flex: 1 }}>
                                <IconButton
                                  onClick={() =>
                                    isUnbooked
                                      ? handleBookSlot(slot)
                                      : handleCancelSlot(slot)
                                  }
                                  sx={{
                                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                                    color: "white",
                                    width: "100%",
                                    borderRadius: "10px",
                                    "&:hover": {
                                      backgroundColor: isUnbooked
                                        ? "rgba(255, 255, 255, 0.3)"
                                        : "rgba(255, 87, 108, 0.5)",
                                    },
                                  }}
                                >
                                  {isUnbooked ? (
                                    <BookOnlineIcon />
                                  ) : (
                                    <CancelIcon />
                                  )}
                                </IconButton>
                              </span>
                            </Tooltip>

                            <Tooltip title="Edit">
                              <IconButton
                                onClick={() => handleEditSlot(slot)}
                                sx={{
                                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                                  color: "white",
                                  flex: 1,
                                  borderRadius: "10px",
                                  "&:hover": {
                                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                                  },
                                }}
                              >
                                <EditIcon />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="Delete">
                              <IconButton
                                onClick={() => handleDeleteSlot(slot)}
                                sx={{
                                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                                  color: "white",
                                  flex: 1,
                                  borderRadius: "10px",
                                  "&:hover": {
                                    backgroundColor: "rgba(255, 87, 108, 0.5)",
                                  },
                                }}
                              >
                                <DeleteIcon />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            )}
          </Box>
        </Box>
      </Box>

      <AddParkingDetails
        open={openAddParking}
        handleClose={handleCloseAddParking}
        selectedWingId={wing}
      />
      <BookParkingSlot
        open={openBookingParkingSlot}
        handleClose={handleBookParkingSlotClose}
        handleChangeParkingSlot={handleChangeParkingSlot}
        parkingId={selectedSlotId}
        selectedWingId={wing}
      />
      <CancelParkingSlot
        open={openCancelParkingSlot}
        handleClose={(reason) => handleCancelParkingSlotClose(reason)}
        parkingId={selectedSlotId}
        customerId={selectedCustomerId}
        selectedWingId={wing}
      />
      <BulkParkingUpload
        open={openBulkUpload}
        handleClose={handleCloseBulkUpload}
        propertyId={propertyId}
      />
      <ViewParkingDetails
        open={openViewDetails}
        handleClose={handleCloseViewDetails}
        parkingId={selectedSlotId}
        propertyId={propertyId}
        wingId={parkingData.wing}
      />
      {/* NEW: Delete Parking Slot Modal */}
      <DeleteParkingSlot
        open={openDeleteSlot}
        handleClose={handleCloseDeleteSlot}
        parkingId={selectedSlotId}
        onDeleteSuccess={handleDeleteSuccess}
      />

      <EditParkingSlot
        open={openEditSlot}
        handleClose={handleCloseEditSlot}
        parkingId={selectedSlotId}
        onUpdateSuccess={handleUpdateSuccess}
      />
    </>
  );
};

export default ParkingOverview;
