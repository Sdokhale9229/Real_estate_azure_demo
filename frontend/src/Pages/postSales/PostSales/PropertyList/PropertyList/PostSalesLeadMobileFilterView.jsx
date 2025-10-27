import React, { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import "./PostSalesMobileFilter.css";
import {
  Grid,
  Select,
  MenuItem,
  Button,
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  ToggleButtonGroup,
  ToggleButton,
  Checkbox,
  ListItemText,
  Slider,
} from "@mui/material";
import API from "../../../../../call_api/BaseURL";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css"; // Main style file
import "react-date-range/dist/theme/default.css"; // Theme style file
import { format } from "date-fns";
import enUS from "date-fns/locale/en-US"; // Import locale
import { userInfo } from "../../../../../common_component/CurrentUserDetails";
import Selector from "../../../../PreSales/PresalesComponent/Selector";
import Dialog from "@mui/material/Dialog";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Slide from "@mui/material/Slide";
import EastIcon from "@mui/icons-material/East";
import { useClearContext } from "../../context/ClearContext";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const PostSalesMobileFilter = ({
  properties,
  onFilterChange,
  open,
  handleClose,
  setClearFilter,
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
        function formatOptions(propertyTypeOptions) {
          return propertyTypeOptions.map((name, index) => ({
            id: index + 1,
            name,
          }));
        }
        setLocationOptions(formatOptions(result.data.cityOptions));
        setPropertyTypeOptions(formatOptions(result.data.propertyTypeOptions));
        setBuilderOptions(formatOptions(result.data.builderOptions));
        setamenitiesOptions(result.data.amenitiesOptions);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Event Handlers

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
      // setIsFilterApplied(true);
      setClearFilter(true);
      handleClose();
    } catch (error) {
      console.error("Error submitting the filter request:", error);
    }
  };

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={handleClose}
      TransitionComponent={Transition}
    >
      <AppBar sx={{ position: "relative" }}>
        <Toolbar sx={{ bgcolor: "#6E76E5" }}>
          <IconButton
            edge="start"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
          >
            <CloseIcon />
          </IconButton>
          <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
            APPLY FILTERS
          </Typography>
          {/* <Button autoFocus color="inherit" onClick={handleClose}>
            save
          </Button> */}
        </Toolbar>
      </AppBar>
      <Box
        // border={2}
        padding={1}
        paddingX={2.5}
        paddingBottom={9}
        display={"flex"}
        flexDirection={"column"}
        justifyContent={"space-between"}
        height={"max-content"}
        gap={2}
        overflow={"auto"}
        sx={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Location
          </Typography>
          <Selector
            data={locationOptions}
            placeholder={"Select Location"}
            selected={location}
            setSelected={setLocation}
            backgroundColor="white"
            borderRadius="10px"
            width="100%"
          ></Selector>
        </Stack>
        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Property Type
          </Typography>
          <Selector
            data={propertyTypeOptions}
            placeholder={"Select Property Type"}
            selected={propertyType}
            setSelected={setPropertyType}
            backgroundColor="white"
            borderRadius="10px"
          ></Selector>
        </Stack>
        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Builder
          </Typography>
          <Selector
            data={builderOptions}
            placeholder={"Select Builder"}
            selected={builder}
            setSelected={setBuilder}
            backgroundColor="white"
            borderRadius="10px"
          ></Selector>
        </Stack>

        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Bedroom
          </Typography>
          <ToggleButtonGroup
            value={bedrooms}
            onChange={handleBedroomsChange}
            fullWidth
            exclusive={false} // Allows multiple selection
            sx={{ mb: 2 }}
            backgroundColor="white"
            borderRadius="10px"
          >
            <Grid container spacing={2}>
              {["1", "2", "3", "4", "5", "6"].map((value) => (
                <Grid item xs={6} sm={4} key={value.name}>
                  <ToggleButton
                    value={value}
                    fullWidth
                    sx={{
                      border: "1px solid #6E76E5",
                      background: "white",
                      borderRadius: "12px",
                      // padding: "12px 10px",
                      fontSize: "14px",
                      fontWeight: "500",
                      textTransform: "none",
                      color: "#000",
                      boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                      transition: "all 0.3s ease",
                      "&.Mui-selected": {
                        background: "linear-gradient(90deg, #6E76E5, #8E99F3)",
                        color: "#fff",
                        boxShadow: "0px 6px 8px rgba(110, 118, 229, 0.5)",
                      },
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  >
                    {value} BHK
                  </ToggleButton>
                </Grid>
              ))}
            </Grid>
          </ToggleButtonGroup>
        </Stack>

        <Stack>
          <Box sx={{ width: "100%", my: 2 }}>
            <Typography
              fontSize={"16px"}
              fontWeight={"600"}
              display={"flex"}
              alignItems={"center"}
              gap={1}
            >
              <EastIcon /> Price Range
            </Typography>

            {/* Range Slider */}
            <Slider
              value={priceRange}
              onChange={handlePriceRangeChange}
              min={0}
              max={50000000}
              step={10000}
              valueLabelDisplay="auto"
              sx={{ color: "#6E76E5", width: "100%" }}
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
              fontSize={"16px"}
              fontWeight={"600"}
              display={"flex"}
              alignItems={"center"}
              gap={1}
              mt={2}
            >
              <EastIcon /> Area Range(sqft)
            </Typography>
            {/* Range Slider */}
            <Slider
              value={areaRange}
              onChange={handleAreaRangeChange}
              min={0}
              max={2000}
              step={100}
              valueLabelDisplay="auto"
              sx={{ color: "#6E76E5", width: "100%" }}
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
        </Stack>

        <Stack gap={1} width={"100%"}>
          <Typography
            fontSize={"16px"}
            fontWeight={"600"}
            display={"flex"}
            alignItems={"center"}
            gap={1}
          >
            <EastIcon /> Accessibility Features
          </Typography>
          <ToggleButtonGroup
            value={accessibilityFeatures}
            onChange={handleAccessibilityChange}
            fullWidth
            exclusive={false} // Allows multiple selection
            sx={{ mb: 2 }}
            backgroundColor="white"
            borderRadius="10px"
          >
            <Grid container spacing={2}>
              {amentitiesOptions.map((value) => (
                <Grid item xs={6} sm={4} key={value.name}>
                  <ToggleButton
                    value={value}
                    fullWidth
                    sx={{
                      border: "1px solid #6E76E5",
                      background: "white",
                      borderRadius: "12px",
                      // padding: "12px 10px",
                      fontSize: "14px",
                      fontWeight: "500",
                      textTransform: "none",
                      color: "#000",
                      boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                      transition: "all 0.3s ease",
                      "&.Mui-selected": {
                        background: "linear-gradient(90deg, #6E76E5, #8E99F3)",
                        color: "#fff",
                        boxShadow: "0px 6px 8px rgba(110, 118, 229, 0.5)",
                      },
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  >
                    {value}
                  </ToggleButton>
                </Grid>
              ))}
            </Grid>
          </ToggleButtonGroup>
        </Stack>
      </Box>

      <Stack
        gap={1}
        width={"91%"}
        // border={2}
        position={"fixed"}
        bottom={0}
        left={0}
        right={0}
        padding={2}
        bgcolor={"white"}
        flexDirection={"row"}
        justifyContent={"end"}
        // borderTop={"2px solid #6E76E5"}
        boxShadow="rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset"
      >
        <Button
          variant="contained"
          sx={{
            backgroundColor: "red",
            borderRadius: "15px",
            color: "#fff",
            // "&:hover": { background: "#6E76E5" },
          }}
          onClick={handleResetFilter}
        >
          Reset
        </Button>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#6E76E5",
            borderRadius: "15px",
            color: "#fff",
            // "&:hover": { background: "#6E76E5" },
          }}
          type="submit"
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </Stack>
    </Dialog>
  );
};

export default PostSalesMobileFilter;
