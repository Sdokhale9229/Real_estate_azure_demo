import React, { useEffect, useState } from "react";
import {
  Grid,
  Select,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Button,
  Box,
  Typography,
  Stack,
} from "@mui/material";
import { useCardTextContext } from "../context/CardTextContext";
import API from "../../../call_api/BaseURL";

const PostFilter = ({ properties, onFilterChange }) => {
  // Define state variables for filters and API data
  const [propertyName, setPropertyName] = useState("");
  const [location, setLocation] = useState("");
  const [configuration, setConfiguration] = useState("");
  const [propertyOptions, setPropertyOptions] = useState([]);
  const [locationOptions, setLocationOptions] = useState([]);
  const [configurationOptions, setConfigurationOptions] = useState([]);
  const { itemText } = useCardTextContext();

  // console.log("This is coming in filter", itemText);

  // Fetch initial filter options from the API
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const response = await fetch(API.fetchPostSalesLeadView);

        const data = await response.json();

        if (data.status && data.statusCode === 200) {
          setPropertyOptions(data.data.propertyOptions || []);
          setLocationOptions(data.data.locationOptions || []);
          setConfigurationOptions(data.data.configurationOptions || []);
        } else {
          console.error("Failed to fetch options:", data.message);
        }
      } catch (error) {
        console.error("Error fetching options:", error);
      }
    };

    fetchOptions();
  }, []);

  // Event Handlers
  const handlePropertyNameChange = (event) => {
    setPropertyName(event.target.value);
  };

  const handleLocationChange = (event) => {
    setLocation(event.target.value);
  };

  const handleConfigurationChange = (event) => {
    setConfiguration(event.target.value);
  };

  const handleResetFilter = () => {
    setPropertyName("");
    setLocation("");
    setConfiguration("");
    setFilteredProperties(properties); // Reset to original properties on reset
    onFilterChange(properties);
  };

  // State to hold filtered results for search or filter
  const [filteredProperties, setFilteredProperties] = useState(properties);

  // Update filteredProperties when properties (from parent) change
  useEffect(() => {
    setFilteredProperties(properties);
  }, [properties]);

  // Submit handler to make the API call
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Prepare the request body
    const requestBody = {
      search_query: "",
      filters: {
        property_id: propertyName || undefined,
        configurations: configuration || undefined,
        location: location || undefined,
      },
    };

    try {
      const response = await fetch(API.fetchPostSalesLeadView, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const responseData = await response.json();

      if (responseData.status && responseData.statusCode === 200) {
        const activeData = Array.isArray(responseData.data)
          ? responseData.data
          : [];
        console.log("Filtered Data:", activeData);
        setFilteredProperties(activeData); // Update the component state
        onFilterChange(activeData); // Update the parent component
      } else {
        console.error("API Error:", responseData.message);
      }
    } catch (error) {
      console.error("Error during API call:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Box>
        <Box
          sx={{
            backgroundColor:
              "linear-gradient(to bottom right, #ffffff, #f0f0f0)",
            border: "1px solid black",
            borderRadius: "12px",
            marginTop: "10px",
            width: "100%",
            padding: "24px",
            display: "flex",
            flexDirection: "row",
            gap: "16px",
          }}
        >
          {/* First Column: Property, Location */}
          <Stack spacing={3} sx={{ width: "50%" }}>
            <Select
              id="propertyName"
              value={propertyName}
              onChange={handlePropertyNameChange}
              sx={{ backgroundColor: "#fff", mb: 2, mt: 2 }}
              displayEmpty
              renderValue={(selected) =>
                selected || (
                  <Typography color="textSecondary">Select Property</Typography>
                )
              }
            >
              <MenuItem disabled value="">
                <em>Select Property</em>
              </MenuItem>
              {propertyOptions.map((property) => (
                <MenuItem key={property.id} value={property.id}>
                  {property.name}
                </MenuItem>
              ))}
            </Select>

            <Select
              id="location"
              value={location}
              onChange={handleLocationChange}
              fullWidth
              sx={{ backgroundColor: "#fff", mb: 2, mt: 2 }}
              displayEmpty
              renderValue={(selected) =>
                selected || (
                  <Typography color="textSecondary">Select Location</Typography>
                )
              }
            >
              <MenuItem disabled value="">
                <em>Select Location</em>
              </MenuItem>
              {locationOptions.map((loc) => (
                <MenuItem key={loc.name} value={loc.name}>
                  {loc.name}
                </MenuItem>
              ))}
            </Select>
          </Stack>

          {/* Second Column: Configuration */}
          <Stack spacing={3} sx={{ width: "50%" }}>
            <Box sx={{ width: "100%", my: 2 }}>
              <Typography sx={{ fontSize: "18px", fontWeight: "400" }}>
                Select Configuration
              </Typography>
              <br />
              <ToggleButtonGroup
                value={configuration}
                onChange={handleConfigurationChange}
                fullWidth
                sx={{ backgroundColor: "", mb: 2 }}
              >
                <Box
                  sx={{ display: "flex", flexWrap: "wrap", gap: "7px", my: 1 }}
                >
                  {configurationOptions.map((config) => (
                    <Box
                      key={config.name}
                      sx={{
                        width: "10%",
                        minWidth: "100px",
                        mb: "10px",
                      }}
                    >
                      <ToggleButton
                        value={config.name}
                        fullWidth
                        sx={{
                          border: "none",
                          borderRadius: "10px",
                          background:
                            configuration === config.name ? "#6E76E5" : "#fff",
                          color: "#000",
                          "&.Mui-selected": {
                            background: "#6E76E5",
                            color: "white",
                          },
                          "&:hover": { color: "black" },
                        }}
                      >
                        {config.name}
                      </ToggleButton>
                    </Box>
                  ))}
                </Box>
              </ToggleButtonGroup>
            </Box>
          </Stack>
        </Box>

        {/* Reset and Submit Buttons */}
        <Box
          sx={{
            justifyContent: "space-between",
            display: "flex",
            marginTop: "20px",
          }}
        >
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#6E76E5",
              color: "#fff",
              "&:hover": { background: "#6E76E5" },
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
              "&:hover": { background: "#6E76E5" },
            }}
            type="submit"
          >
            Submit
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default PostFilter;
