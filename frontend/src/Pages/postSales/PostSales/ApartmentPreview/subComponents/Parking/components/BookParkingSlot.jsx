import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Slide,
  Snackbar,
  Typography,
  Autocomplete,
  TextField,
  Box,
  CircularProgress,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";

import React, { useEffect, useState } from "react";
import { Stack } from "@mui/system";
import BookingSuccessfulModal from "../BookingSuccessfulModal";
import API from "../../../../../../../call_api/BaseURL";
import { useSelector } from "react-redux";
import { getSelectedPropertyId } from "../../../../../../../redux/slices/property.slice";
import { useParkingContext } from "../ParkingContext";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const BookParkingSlot = ({
  open,
  handleClose,
  handleChangeParkingSlot,
  parkingId,
  selectedWingId,
  status, // NEW: Receive status prop
}) => {
  const propertyId = useSelector(getSelectedPropertyId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [customerOptions, setCustomerOptions] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const { parkingGroups, setParkingGroups } = useParkingContext();

  const [isBookingSuccessful, setIsBookingSuccessful] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Fetch customers with completed bookings on component mount
  useEffect(() => {
    if (open) {
      fetchCustomers();
    }
  }, [open]);

  const fetchCustomers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API.getValidCustomerList,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (result.status === 200 && result.data && result.data.customers) {
        setCustomerOptions(result.data.customers);
      } else {
        throw new Error(result.message || "Failed to fetch customers");
      }
    } catch (err) {
      console.error("Error fetching customers:", err);
      setError(err.message || "Failed to load customers");
      setSnackbar({
        open: true,
        message: "Failed to load customers",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!selectedCustomer) {
      setSnackbar({
        open: true,
        message: "Please select a customer",
        severity: "warning",
      });
      return;
    }

    // NEW: Construct the request payload for the new API
    const requestData = {
      customer_id: selectedCustomer.id,
      parking_id: parkingId,
      status: "Booked"
    };

    try {
      setLoading(true);
      const response = await fetch(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/update_parking_status.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestData),
        }
      );

      const data = await response.json();

      if (data.status === 200) {
        setSnackbar({
          open: true,
          message: data.message || "Parking booked successfully.",
          severity: "success",
        });
        setIsBookingSuccessful(true);
        setTimeout(() => {
          fetchParkingGrid();
          handleClose(true, parkingId);
          setIsBookingSuccessful(false);
          setSelectedCustomer(null);
        }, 2000);
      } else {
        throw new Error(data.message || "Failed to book parking slot");
      }
    } catch (error) {
      console.error("Error booking parking:", error);
      setSnackbar({
        open: true,
        message: error.message || "Failed to book parking slot",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchParkingGrid = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.getParkingGrid, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          property_id: propertyId,
          wing_id: selectedWingId,
        }),
      });

      const data = await response.json();

      if (data.status && data.statusCode === 200) {
        const transformedData = transformGroupedParkingData(data.data.grouped_parking_data);
        setParkingGroups(transformedData);
      }
    } catch (error) {
      console.error("Error fetching parking grid:", error);
    } finally {
      setLoading(false);
    }
  };

  const transformGroupedParkingData = (groupedData) => {
    return Object.entries(groupedData).map(([key, value]) => ({
      wing_id: value.wing_id,
      name: key,
      blocks: value.parking_slots,
    }));
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => handleClose(null, null)}
        TransitionComponent={Transition}
        keepMounted
        aria-describedby="book-parking-slot-dialog-description"
        PaperProps={{
          sx: {
            borderRadius: "10px",
            fontFamily: "Montserrat",
            width: "670px",
          },
        }}
      >
        {!isBookingSuccessful && (
          <DialogTitle
            id="book-parking-slot-dialog-title"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bgcolor: "#F3F4FF",
            }}
          >
            <Typography fontSize={"25px"} fontWeight={"600"}>
              Book a Parking Slot
            </Typography>
            <IconButton onClick={() => handleClose(null, null)}>
              <ClearIcon sx={{ cursor: "pointer" }} />
            </IconButton>
          </DialogTitle>
        )}
        {isBookingSuccessful ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              padding: "2rem",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: "30px",
                  fontWeight: "700",
                  textAlign: "center",
                  color: "#4CAF50",
                }}
              >
                Booking Successful
              </Typography>
              <BookingSuccessfulModal />
            </Box>
          </Box>
        ) : (
          <>
            <DialogContent>
              <Stack
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginTop: "1rem",
                }}
              >
                {/* Customer Searchable Dropdown */}
                <Stack sx={{ mb: 2 }}>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      fontSize: "1.1rem",
                      mb: "0.5rem",
                    }}
                  >
                    Customer <span style={{ color: "red" }}>*</span>
                  </Typography>
                  <Autocomplete
                    options={customerOptions}
                    getOptionLabel={(option) =>
                      `${option.name} - ${option.email} - ${option.contact}`
                    }
                    value={selectedCustomer}
                    onChange={(event, newValue) => {
                      setSelectedCustomer(newValue);
                    }}
                    loading={loading}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder="Search customer by name, email, or contact"
                        variant="outlined"
                        size="small"
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <>
                              {loading ? (
                                <CircularProgress color="inherit" size={20} />
                              ) : null}
                              {params.InputProps.endAdornment}
                            </>
                          ),
                        }}
                      />
                    )}
                    renderOption={(props, option) => (
                      <Box component="li" {...props}>
                        <Stack spacing={0.5} sx={{ width: "100%" }}>
                          <Typography sx={{ fontWeight: "600", fontSize: "14px" }}>
                            {option.name}
                          </Typography>
                          <Typography sx={{ fontSize: "12px", color: "#666" }}>
                            Email: {option.email}
                          </Typography>
                          <Typography sx={{ fontSize: "12px", color: "#666" }}>
                            Contact: {option.contact}
                          </Typography>
                          <Typography sx={{ fontSize: "12px", color: "#999" }}>
                            Flat: {option.flat} | Property: {option.property_name || "N/A"}
                          </Typography>
                        </Stack>
                      </Box>
                    )}
                    noOptionsText="No customers found"
                    filterOptions={(options, { inputValue }) => {
                      const searchTerm = inputValue.toLowerCase();
                      return options.filter(
                        (option) =>
                          option.name.toLowerCase().includes(searchTerm) ||
                          option.email.toLowerCase().includes(searchTerm) ||
                          option.contact.toLowerCase().includes(searchTerm)
                      );
                    }}
                  />
                </Stack>

                {/* Display Selected Customer Details */}
                {selectedCustomer && (
                  <Stack
                    spacing={1}
                    sx={{
                      mt: "1rem",
                      backgroundColor: "#dae6e5",
                      padding: "1rem",
                      borderRadius: "8px",
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <Typography sx={{ fontWeight: "bold", color: "#000" }}>
                      Customer Name: {selectedCustomer.name || "N/A"}
                    </Typography>
                    <Typography sx={{ fontWeight: "bold", color: "#000" }}>
                      Contact No: {selectedCustomer.contact || "N/A"}
                    </Typography>
                    <Typography sx={{ fontWeight: "bold", color: "#000" }}>
                      Email: {selectedCustomer.email || "N/A"}
                    </Typography>
                    <Typography sx={{ fontWeight: "bold", color: "#000" }}>
                      Flat No: {selectedCustomer.flat || "N/A"}
                    </Typography>
                    <Typography sx={{ fontWeight: "bold", color: "#000" }}>
                      Property: {selectedCustomer.property_name || "N/A"}
                    </Typography>
                  </Stack>
                )}

                {error && (
                  <Typography sx={{ color: "red", mt: 1 }}>
                    {error}
                  </Typography>
                )}
              </Stack>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", mb: "1rem" }}>
              <Button
                onClick={handleSave}
                autoFocus
                variant="contained"
                sx={{
                  paddingX: "1rem",
                  bgcolor: "#6E76E5",
                  width: "226px",
                  "&:hover": { bgcolor: "#5c64d1" },
                }}
                disabled={!selectedCustomer || loading}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Save"}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Snackbar for Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default BookParkingSlot;