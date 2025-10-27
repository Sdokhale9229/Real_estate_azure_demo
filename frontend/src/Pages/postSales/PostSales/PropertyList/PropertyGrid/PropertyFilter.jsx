import React, { useState, useEffect } from "react";

import {
  Grid,
  Select,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Slider,
  Button,
  Box,
  Typography,
  Stack,
  InputLabel,
} from "@mui/material";
import { useClearContext } from "../../context/ClearContext";
import API from "../../../../../call_api/BaseURL";

const FilterComponent = ({
  properties,
  onFilterChange,
  fetchLeadList,
  setIsFilterApplied,
}) => {
  const { clear, setClear } = useClearContext();
  // Define state variables
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [priceRange, setPriceRange] = useState([0, 50000000]);
  const [areaRange, setAreaRange] = useState([0, 2000]);
  const [accessibilityFeatures, setAccessibilityFeatures] = useState([]);
  const [builder, setBuilder] = useState("");

  const [locationOptions, setLocationOptions] = useState([]);
  const [propertyTypeOptions, setPropertyTypeOptions] = useState([]);
  const [builderOptions, setBuilderOptions] = useState([]);
  const [amentitiesOptions, setamenitiesOptions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API.getInventoryFilter, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        // console.log("This is the filter data from backend : ", result.data);
        setLocationOptions(result.data.cityOptions);
        setPropertyTypeOptions(result.data.propertyTypeOptions);
        setBuilderOptions(result.data.builderOptions);
        setamenitiesOptions(result.data.amenitiesOptions);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Event Handlers
  const handleLocationChange = (event) => {
    setLocation(event.target.value);
  };

  const handlePropertyTypeChange = (event) => {
    setPropertyType(event.target.value);
  };

  const handleBuilderChange = (event) => {
    setBuilder(event.target.value);
  };

  const handleBedroomsChange = (event, value) => {
    setBedrooms(value);
  };

  const handlePriceRangeChange = (event, newValue) => {
    setPriceRange(newValue);
  };

  const handleAreaRangeChange = (event, value) => {
    setAreaRange(value);
  };

  const handleAccessibilityChange = (event, value) => {
    setAccessibilityFeatures(value);
  };

  const handleResetFilter = () => {
    console.log("Resetting the filter");
    setLocation("");
    setPriceRange("");
    setAreaRange("");
    setBedrooms("");
    setPropertyType("");
    setAccessibilityFeatures("");
    // console.log('The clear is',clear);
    setClear(!clear);
    onFilterChange([]);
    setIsFilterApplied(false);
  };

  // Handle filter submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Create the filters object dynamically
    const filters = {};

    if (location) filters.city = location;
    if (propertyType) filters.propertyType = propertyType;
    if (searchQuery) filters.category = searchQuery;
    if (builder) filters.builder = builder;
    // if (areaRange?.length) filters.area = { left: areaRange[0], right: areaRange[1] };
    // if (priceRange?.length) filters.price = { left: priceRange[0], right: priceRange[1] };
    if (accessibilityFeatures?.length)
      filters.amenities = accessibilityFeatures;
    if (bedrooms) filters.config = bedrooms;

    // Construct the payload
    const payload = {
      page_size: 10,
      page_number: 1,
      filters, // Use the dynamically created filters object
    };

    // console.log("This is the payload", payload);

    try {
      // Perform the POST request
      const response = await fetch(API.getInventoryFilter, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload), // Convert the payload to a JSON string
      });

      // Check if the response is OK
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Parse the JSON response
      const results = await response.json();
      // console.log('API Response:', results);

      // Call the onFilterChange with the results
      onFilterChange(results);
      setIsFilterApplied(true);
    } catch (error) {
      console.error("Error submitting the filter request:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid
        container
        spacing={2}
        sx={{
          padding: 2,
          mt: 2,
          ml: 0.5,
          backgroundColor: "#F3F4FF",
          border: "1px solid black",
          borderRadius: "10px",
          boxShadow: "15px 5px #858585",
        }}
      >
        <Grid item xs={12} sm={4}>
          <Select
            labelId="location-label"
            id="location"
            value={location}
            onChange={handleLocationChange}
            fullWidth
            sx={{ backgroundColor: "#fff", mb: 2, mt: 2 }}
            displayEmpty
            renderValue={(selected) => {
              if (!selected) {
                return (
                  <Typography color="textSecondary">Select Location</Typography>
                );
              }
              return selected;
            }}
          >
            <MenuItem disabled value="">
              <em>Select Location</em>
            </MenuItem>
            {locationOptions.map((location) => (
              <MenuItem key={location} value={location}>
                {location}
              </MenuItem>
            ))}
          </Select>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Select
            labelId="property-type-label"
            id="property-type"
            value={propertyType}
            onChange={handlePropertyTypeChange}
            fullWidth
            sx={{ backgroundColor: "#fff", mb: 2, color: "#000", mt: 2 }}
            displayEmpty
            renderValue={(selected) => {
              if (!selected) {
                return (
                  <Typography color="textSecondary">Property Type</Typography>
                );
              }
              return selected;
            }}
          >
            <MenuItem disabled value="">
              <em>Property Type</em>
            </MenuItem>

            {propertyTypeOptions.map((propertyType) => (
              <MenuItem key={propertyType} value={propertyType}>
                {propertyType}
              </MenuItem>
            ))}
          </Select>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Select
            labelId="builder-label"
            id="builder-type"
            value={builder}
            onChange={handleBuilderChange}
            fullWidth
            sx={{ backgroundColor: "#fff", mt: 2 }}
            displayEmpty
            renderValue={(selected) => {
              if (!selected) {
                return (
                  <Typography color="textSecondary">Select Builder</Typography>
                );
              }
              return selected;
            }}
          >
            <MenuItem disabled value="">
              <em>Select Builder</em>
            </MenuItem>
            {builderOptions.map((builder) => (
              <MenuItem key={builder} value={builder}>
                {builder}
              </MenuItem>
            ))}
          </Select>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box sx={{ width: "100%", my: 2 }}>
            <Typography sx={{ fontSize: "18px", fontWeight: "bold" }}>
              Bedroom
            </Typography>
            <br />
            <ToggleButtonGroup
              value={bedrooms}
              onChange={handleBedroomsChange}
              fullWidth
              sx={{ backgroundColor: "", mb: 2 }}
            >
              <Grid container spacing={1}>
                {["1", "2", "3", "4", "5", "6"].map((value) => (
                  <Grid item xs={4} key={value} sx={{ mb: "10px", mr: 10 }}>
                    <ToggleButton
                      value={value}
                      fullWidth
                      sx={{
                        border: "none",
                        borderRadius: "10px",

                        background: bedrooms.includes(value)
                          ? "#6E76E5"
                          : "#fff",
                        color: "#000",
                        "&.Mui-selected": {
                          background: "#6E76E5",
                          color: "white",
                        },
                        "&:hover": {
                          background: "#F3F4FF",
                          color: "black",
                        },
                      }}
                    >
                      {value} BHK
                    </ToggleButton>
                  </Grid>
                ))}
              </Grid>
            </ToggleButtonGroup>
          </Box>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box sx={{ width: "100%", my: 2 }}>
            <Typography
              gutterBottom
              sx={{
                fontSize: "18px",
                fontWeight: "bold",
                marginBottom: "15px",
              }}
            >
              Price Range
            </Typography>

            {/* Range Slider */}
            <Slider
              value={priceRange}
              onChange={handlePriceRangeChange}
              min={0}
              max={50000000}
              step={10000}
              valueLabelDisplay="auto"
              sx={{ color: "#6E76E5", width: "300px" }}
            />
            {/* Min and Max Price Input Boxes */}
            <Box display={"flex"} justifyContent={"space-between"} mt={2}>
              {/* Min Price Input */}
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => {
                  const newMin = Number(e.target.value);
                  setPriceRange([newMin, priceRange[1]]);
                }}
                style={{
                  backgroundColor: "#fff",
                  color: "#000",
                  border: "1px solid #6E76E5",
                  padding: "8px",
                  width: "45%",
                  borderRadius: "4px",
                }}
                placeholder="Min Price"
              />

              {/* Max Price Input */}
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => {
                  const newMax = Number(e.target.value);
                  setPriceRange([priceRange[0], newMax]);
                }}
                style={{
                  backgroundColor: "#fff",
                  color: "#000",
                  border: "1px solid #6E76E5",
                  padding: "8px",
                  width: "45%",
                  borderRadius: "4px",
                }}
                placeholder="Max Price"
              />
            </Box>

            {/* ------------------------------------------------------------------------------------------------------ */}

            <Typography
              gutterBottom
              sx={{
                fontSize: "18px",
                marginLeft: "5px",
                marginTop: "10px",
                fontWeight: "bold",
              }}
            >
              Area Range (sqft)
            </Typography>
            {/* Range Slider */}
            <Slider
              value={areaRange}
              onChange={handleAreaRangeChange}
              min={0}
              max={2000}
              step={100}
              valueLabelDisplay="auto"
              sx={{ color: "#6E76E5", width: "300px" }}
            />
            {/* Min and Max Price Input Boxes */}
            <Box display={"flex"} justifyContent={"space-between"} mt={2}>
              {/* Min Price Input */}
              <input
                type="number"
                value={areaRange[0]}
                onChange={(e) => {
                  const newMin = Number(e.target.value);
                  if (newMin <= areaRange[1]) {
                    setAreaRange([newMin, areaRange[1]]);
                  }
                }}
                style={{
                  backgroundColor: "#fff",
                  color: "#000",
                  border: "1px solid #6E76E5",
                  padding: "8px",
                  width: "45%",
                  borderRadius: "4px",
                }}
                placeholder="Min Price"
              />

              {/* Max Price Input */}
              <input
                type="number"
                value={areaRange[1]}
                onChange={(e) => {
                  const newMax = Number(e.target.value);
                  if (newMax >= areaRange[0]) {
                    setAreaRange([areaRange[0], newMax]);
                  }
                }}
                style={{
                  backgroundColor: "#fff",
                  color: "#000",
                  border: "1px solid #6E76E5",
                  padding: "8px",
                  width: "45%",
                  borderRadius: "4px",
                }}
                placeholder="Max Price"
              />
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box sx={{ width: "100%", my: 2 }}>
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: "bold",
                marginBottom: "15px",
              }}
            >
              Accessibility Features
            </Typography>
            <ToggleButtonGroup
              value={accessibilityFeatures}
              onChange={handleAccessibilityChange}
              fullWidth
              sx={{ mb: 2 }}
            >
              <Grid container spacing={1}>
                {amentitiesOptions.map((value) => (
                  <Grid item xs={4} key={value}>
                    <ToggleButton
                      value={value}
                      fullWidth
                      sx={{
                        border: "none",
                        background: accessibilityFeatures.includes(value)
                          ? "#6E76E5"
                          : "#fff",
                        color: "#000",
                        "&.Mui-selected": {
                          background: "#6E76E5",
                          color: "white",
                        },
                        "&:hover": {
                          background: "#6E76E5",
                          color: "#fff",
                        },
                      }}
                    >
                      {value}
                    </ToggleButton>
                  </Grid>
                ))}
              </Grid>
            </ToggleButtonGroup>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Box
            sx={{
              display: "flex", // Ensure flex layout
              justifyContent: "space-around", // Space items apart
              width: "100%", // Ensure Box spans the full width
            }}
          >
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#6E76E5",
                color: "#fff",
                "&:hover": {
                  background: "#6E76E5",
                  color: "#fff",
                },
              }}
              onClick={handleResetFilter}
            >
              Reset Filter
            </Button>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#6E76E5",
                color: "#fff",
                "&:hover": {
                  background: "#6E76E5",
                  color: "#fff",
                },
              }}
              type="submit"
            >
              Submit
            </Button>
          </Box>
        </Grid>
      </Grid>
    </form>
  );
};

export default FilterComponent;
