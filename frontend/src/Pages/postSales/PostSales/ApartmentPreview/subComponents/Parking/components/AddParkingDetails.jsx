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
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ClearIcon from "@mui/icons-material/Clear";
import { Stack } from "@mui/system";
import { useSelector } from "react-redux";
import { getSelectedPropertyId } from "../../../../../../../redux/slices/property.slice";
import API from "../../../../../../../call_api/BaseURL";
import { useParkingContext } from "../ParkingContext";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const AddParkingDetails = ({ open, handleClose, selectedWingId }) => {
  const [parkingData, setParkingData] = useState({
    wing: "",
    parking_name: "",
    slot_count: 1,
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
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const propertyId = useSelector(getSelectedPropertyId);
  const { parkingGroups, setParkingGroups } = useParkingContext();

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
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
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
        } else {
          throw new Error("Failed to fetch amenities");
        }
      } catch (err) {
        console.error("Error fetching amenities:", err);
      }
    };
    fetchAmenities();
  }, []);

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

  // Handle save
  const handleSave = async () => {
    // Validation
    if (
      !parkingData.wing ||
      !parkingData.parking_name ||
      !parkingData.slot_count ||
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
      slot_count: parseInt(parkingData.slot_count, 10),
      status: parkingData.status,
      location: parkingData.location,
      amount: parkingData.amount ? parseFloat(parkingData.amount) : 0,
      dimension: dimension,
      area: parseFloat(parkingData.area),
      parking_amenities: amenities,
    };

    // Log to console
    console.log("Parking Slot Payload:", parkingPayload);

    try {
      const response = await fetch(API.addNewParkingSlots, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parkingPayload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Server responded with status ${response.status}: ${errorText}`
        );
      }

      const result = await response.json();
      console.log("API Response:", result);

      if (result.message) {
        // Reset form
        setParkingData({
          wing: "",
          parking_name: "",
          slot_count: 1,
          status: "Unbooked",
          location: "",
          amount: "",
          dimension_length: "",
          dimension_width: "",
          dimension_unit: "ft",
          area: "",
          parking_amenities: [],
        });

        // Show success snackbar
        setSnackbar({
          open: true,
          message: "Slots added Successfully",
          severity: "success",
        });

        // Fetch updated parking grid
        fetchParkingGrid();

        // Close dialog after a short delay
        setTimeout(() => {
          handleClose();
        }, 500);
      } else {
        throw new Error(result.message || "Failed to add parking slots.");
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Something went wrong.");
      setSnackbar({
        open: true,
        message: "Failed to add parking slots",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchParkingGrid = async () => {
    try {
      const response = await fetch(API.fetchParkingGrid, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          property_id: propertyId,
          wing_id: selectedWingId,
        }),
      });

      const result = await response.json();
      if (result.status && result.statusCode === 200) {
        const fetchedParkingData = result.data;
        setParkingGroups(fetchedParkingData);
      } else {
        throw new Error(result.message || "Failed to fetch parking slots");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => handleClose()}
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
            Add New Parking Slot(s)
          </Typography>
          <IconButton onClick={() => handleClose()}>
            <ClearIcon sx={{ cursor: "pointer" }} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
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

            {/* Slot Count */}
            <Grid item xs={12} sm={6}>
              <Typography fontSize={"16px"} fontWeight={500} mb={"0.5rem"}>
                Slot Count <span style={{ color: "red" }}>*</span>
              </Typography>
              <TextField
                variant="outlined"
                size="small"
                fullWidth
                placeholder="Enter Slot Count"
                value={parkingData.slot_count}
                onChange={(e) =>
                  handleInputChange("slot_count", e.target.value)
                }
                type="number"
                inputProps={{ min: 1 }}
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
                onChange={(e) => handleInputChange("location", e.target.value)}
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
                        const amenity = amenitiesList.find((a) => a.id === id);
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

          {error && (
            <Typography color="error" fontSize="14px" mt="1rem">
              {error}
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", mb: "1rem" }}>
          <Button
            onClick={handleSave}
            autoFocus
            variant="contained"
            sx={{ paddingX: "3rem", bgcolor: "#6E76E5", minWidth: "200px" }}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for success/error messages */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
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

export default AddParkingDetails;
