import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Select,
  Slide,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Chip,
  OutlinedInput,
  Box,
  FormControl,
  Grid,
  CircularProgress,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ClearIcon from "@mui/icons-material/Clear";
import { useSelector } from "react-redux";
import { getSelectedPropertyId } from "../../../../../../../redux/slices/property.slice";
import API from "../../../../../../../call_api/BaseURL";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const EditParkingSlot = ({ open, handleClose, parkingId, onUpdateSuccess }) => {
  const [parkingData, setParkingData] = useState({
    wing: "",
    parking_name: "",
    status: "Unbooked",
    location: "",
    amount: "",
    dimension_length: "",
    dimension_width: "",
    dimension_unit: "ft",
    area: "",
    parking_amenities: [],
  });

  const [wingOptions, setWingOptions] = useState([]);
  const [amenitiesList, setAmenitiesList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(false);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const propertyId = useSelector(getSelectedPropertyId);

  // Calculate area automatically when dimensions change
  useEffect(() => {
    const length = parseFloat(parkingData.dimension_length);
    const width = parseFloat(parkingData.dimension_width);

    if (length && width && !isNaN(length) && !isNaN(width)) {
      const calculatedArea = (length * width).toFixed(2);
      setParkingData((prev) => ({ ...prev, area: calculatedArea }));
    } else {
      setParkingData((prev) => ({ ...prev, area: "" }));
    }
  }, [parkingData.dimension_length, parkingData.dimension_width]);

  // Fetch parking slot details when modal opens
  useEffect(() => {
    if (open && parkingId) {
      fetchParkingSlotDetails();
    }
  }, [open, parkingId]);

  // Fetch parking slot details
  const fetchParkingSlotDetails = async () => {
    setFetchingData(true);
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

      // Handle array response - API returns array with single object
      const data = Array.isArray(result) ? result[0] : result;

      if (data && response.ok) {
        // Parse dimension string (e.g., "10ft x 20ft")
        let dimensionLength = "";
        let dimensionWidth = "";
        let dimensionUnit = "ft";

        if (data.dimension) {
          const dimensionMatch = data.dimension.match(
            /(\d+\.?\d*)(ft|m)\s*x\s*(\d+\.?\d*)(ft|m)/i
          );
          if (dimensionMatch) {
            dimensionLength = dimensionMatch[1];
            dimensionWidth = dimensionMatch[3];
            dimensionUnit = dimensionMatch[2].toLowerCase();
          }
        }

        // Parse amenities string to array of IDs
        let amenitiesArray = [];
        if (data.parking_amenities) {
          const amenityNames = data.parking_amenities
            .split(",")
            .map((name) => name.trim());
          // We'll match these with the amenities list once it's loaded
          setParkingData((prev) => ({ ...prev, _amenityNames: amenityNames }));
        }

        setParkingData({
          wing: data.wing_id || "",
          parking_name: data.parking_name || "",
          status: data.status || "Unbooked",
          location: data.location || "",
          amount: data.amount || "",
          dimension_length: dimensionLength,
          dimension_width: dimensionWidth,
          dimension_unit: dimensionUnit,
          area: data.area || "",
          parking_amenities: amenitiesArray,
          _amenityNames: data.parking_amenities
            ? data.parking_amenities.split(",").map((name) => name.trim())
            : [],
        });
      } else {
        throw new Error("Failed to fetch parking slot details");
      }
    } catch (err) {
      console.error("Error fetching parking slot details:", err);
      setError(err.message || "Failed to load parking slot details");
      setSnackbar({
        open: true,
        message: "Failed to load parking slot details",
        severity: "error",
      });
    } finally {
      setFetchingData(false);
    }
  };

  // Fetch wing dropdown options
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
      }
    };
    fetchDropdownData();
  }, [propertyId]);

  // Fetch parking amenities options
  useEffect(() => {
    const fetchAmenities = async () => {
      try {
        const response = await fetch(API.fetchAminitiesDropdownList, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const result = await response.json();
        if (Array.isArray(result)) {
          setAmenitiesList(result);

          // Match amenity names to IDs after amenities list is loaded
          if (
            parkingData._amenityNames &&
            parkingData._amenityNames.length > 0
          ) {
            const matchedIds = parkingData._amenityNames
              .map((name) => {
                const amenity = result.find(
                  (a) => a.name.toLowerCase() === name.toLowerCase()
                );
                return amenity ? amenity.id : null;
              })
              .filter(Boolean);

            setParkingData((prev) => ({
              ...prev,
              parking_amenities: matchedIds,
            }));
          }
        }
      } catch (err) {
        console.error("Error fetching amenities:", err);
      }
    };
    fetchAmenities();
  }, [parkingData._amenityNames]);

  // Handle input changes
  const handleInputChange = (field, value) => {
    setParkingData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle amenities multi-select
  const handleAmenitiesChange = (event) => {
    const value = event.target.value;
    setParkingData((prev) => ({
      ...prev,
      parking_amenities: typeof value === "string" ? value.split(",") : value,
    }));
  };

  // Handle update
  const handleUpdate = async () => {
    // Validation
    if (
      !parkingData.wing ||
      !parkingData.parking_name ||
      !parkingData.location ||
      !parkingData.dimension_length ||
      !parkingData.dimension_width
    ) {
      setError("Please fill all required fields.");
      return;
    }

    setLoading(true);
    setError(null);

    // Prepare dimension string
    const dimension = `${parkingData.dimension_length}${parkingData.dimension_unit} x ${parkingData.dimension_width}${parkingData.dimension_unit}`;

    // Prepare amenities string - use names from selected IDs
    const selectedAmenityNames = parkingData.parking_amenities
      .map((id) => {
        const amenity = amenitiesList.find((a) => a.id === id);
        return amenity ? amenity.name : null;
      })
      .filter(Boolean);
    const amenities = selectedAmenityNames.join(", ");

    const parkingPayload = {
      property_id: propertyId,
      wing_id: parkingData.wing,
      parking_name: parkingData.parking_name,
      status: parkingData.status,
      location: parkingData.location,
      amount: parkingData.amount ? parseFloat(parkingData.amount) : 0,
      dimension: dimension,
      area: parseFloat(parkingData.area),
      parking_amenities: amenities,
    };

    console.log("Update Parking Slot Payload:", parkingPayload);

    try {
      const response = await fetch(
        `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/inventory/parking/parking_api.php?id=${parkingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(parkingPayload),
        }
      );

      const result = await response.json();
      console.log("API Response:", result);

      if (response.ok && result.message) {
        // Show success snackbar
        setSnackbar({
          open: true,
          message: "Parking slot updated successfully.",
          severity: "success",
        });

        // Close dialog after a short delay
        setTimeout(() => {
          handleClose();
          if (onUpdateSuccess) {
            onUpdateSuccess();
          }
        }, 500);
      } else {
        throw new Error(result.message || "Failed to update parking slot.");
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Something went wrong.");
      setSnackbar({
        open: true,
        message: "Failed to update parking slot",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleDialogClose = () => {
    if (!loading) {
      handleClose();
    }
  };

  return (
    <>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleDialogClose}
        aria-describedby="alert-dialog-slide"
        PaperProps={{
          sx: {
            border: "1px solid #6E76E5",
            borderTop: "16px solid #6E76E5",
            borderRadius: "10px",
            fontFamily: "Montserrat",
            width: "900px",
            maxWidth: "95vw",
          },
        }}
      >
        <DialogTitle
          id="alert-title-dialog"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            bgColor: "#F3F4FF",
          }}
        >
          <Typography fontWeight={"600"} fontSize={"25px"}>
            Edit Parking Slot
          </Typography>
          <IconButton onClick={handleDialogClose} disabled={loading}>
            <ClearIcon sx={{ cursor: "pointer" }} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {fetchingData ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "400px",
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              {/* Wing Dropdown */}
              <Grid item xs={12} sm={6}>
                <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                  Wing <span style={{ color: "red" }}>*</span>
                </Typography>
                <Select
                  variant="outlined"
                  size="small"
                  value={parkingData.wing}
                  required
                  onChange={(e) => handleInputChange("wing", e.target.value)}
                  fullWidth
                  displayEmpty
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
              </Grid>

              {/* Parking Name */}
              <Grid item xs={12} sm={6}>
                <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                  Parking Name <span style={{ color: "red" }}>*</span>
                </Typography>
                <TextField
                  variant="outlined"
                  size="small"
                  fullWidth
                  placeholder="Enter Parking Name"
                  value={parkingData.parking_name}
                  onChange={(e) =>
                    handleInputChange("parking_name", e.target.value)
                  }
                />
              </Grid>

              {/* Status */}
              <Grid item xs={12} sm={6}>
                <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                  Status <span style={{ color: "red" }}>*</span>
                </Typography>
                <Select
                  variant="outlined"
                  size="small"
                  value={parkingData.status}
                  onChange={(e) => handleInputChange("status", e.target.value)}
                  fullWidth
                >
                  <MenuItem value="Booked">Booked</MenuItem>
                  <MenuItem value="Unbooked">Unbooked</MenuItem>
                </Select>
              </Grid>

              {/* Location */}
              <Grid item xs={12} sm={6}>
                <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                  Location <span style={{ color: "red" }}>*</span>
                </Typography>
                <TextField
                  variant="outlined"
                  size="small"
                  fullWidth
                  placeholder="Enter Location (e.g., Basement 1)"
                  value={parkingData.location}
                  onChange={(e) =>
                    handleInputChange("location", e.target.value)
                  }
                />
              </Grid>

              {/* Amount */}
              <Grid item xs={12} sm={6}>
                <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                  Amount
                </Typography>
                <TextField
                  variant="outlined"
                  size="small"
                  fullWidth
                  placeholder="Enter Amount"
                  value={parkingData.amount}
                  onChange={(e) => handleInputChange("amount", e.target.value)}
                  type="number"
                  inputProps={{ min: 0, step: 0.01 }}
                />
              </Grid>

              {/* Dimension */}
              <Grid item xs={12} sm={6}>
                <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                  Dimension <span style={{ color: "red" }}>*</span>
                </Typography>
                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  <TextField
                    variant="outlined"
                    size="small"
                    placeholder="Length"
                    value={parkingData.dimension_length}
                    onChange={(e) =>
                      handleInputChange("dimension_length", e.target.value)
                    }
                    type="number"
                    inputProps={{ min: 0, step: 0.1 }}
                    sx={{ flex: 1 }}
                  />
                  <Typography>×</Typography>
                  <TextField
                    variant="outlined"
                    size="small"
                    placeholder="Width"
                    value={parkingData.dimension_width}
                    onChange={(e) =>
                      handleInputChange("dimension_width", e.target.value)
                    }
                    type="number"
                    inputProps={{ min: 0, step: 0.1 }}
                    sx={{ flex: 1 }}
                  />
                  <Select
                    variant="outlined"
                    size="small"
                    value={parkingData.dimension_unit}
                    onChange={(e) =>
                      handleInputChange("dimension_unit", e.target.value)
                    }
                    sx={{ width: "80px" }}
                  >
                    <MenuItem value="ft">ft</MenuItem>
                    <MenuItem value="m">m</MenuItem>
                  </Select>
                </Box>
              </Grid>

              {/* Area (Auto-calculated) */}
              <Grid item xs={12} sm={6}>
                <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                  Area (sq {parkingData.dimension_unit})
                </Typography>
                <TextField
                  variant="outlined"
                  size="small"
                  fullWidth
                  placeholder="Auto-calculated"
                  value={parkingData.area}
                  disabled
                  sx={{
                    "& .MuiInputBase-input.Mui-disabled": {
                      WebkitTextFillColor: "#000",
                      backgroundColor: "#f5f5f5",
                    },
                  }}
                />
              </Grid>

              {/* Parking Amenities */}
              <Grid item xs={12}>
                <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                  Parking Amenities
                </Typography>
                <FormControl fullWidth>
                  <Select
                    multiple
                    size="small"
                    value={parkingData.parking_amenities}
                    onChange={handleAmenitiesChange}
                    input={<OutlinedInput />}
                    renderValue={(selected) => (
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                        {selected.map((id) => {
                          const amenity = amenitiesList.find(
                            (a) => a.id === id
                          );
                          return amenity ? (
                            <Chip key={id} label={amenity.name} size="small" />
                          ) : null;
                        })}
                      </Box>
                    )}
                  >
                    {amenitiesList.map((amenity) => (
                      <MenuItem key={amenity.id} value={amenity.id}>
                        {amenity.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          )}

          {error && (
            <Typography color="error" fontSize="14px" mt="1rem">
              {error}
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", mb: "1rem" }}>
          <Button
            onClick={handleUpdate}
            autoFocus
            variant="contained"
            sx={{ paddingX: "3rem", bgcolor: "#6E76E5", minWidth: "200px" }}
            disabled={loading || fetchingData}
          >
            {loading ? (
              <CircularProgress size={24} sx={{ color: "white" }} />
            ) : (
              "Update"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for success/error messages */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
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

export default EditParkingSlot;
