import {
  Box,
  Stack,
  Button,
  Typography,
  Select,
  MenuItem,
} from "@mui/material";
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import ApartmentFloors from "./ApartmentFloors/ApartmentFloors";
import FlatDataContainer from "./FlatDataContainer/FlatDataContainer";
import { BookingMenuContextProvider } from "../context/BookingMenuContext";
import CustomFunctionalButton from "./CustomFunctionalButton/CustomFunctionalButton";
import NoDataAvailable from "../../../../PreSales/PresalesComponent/NoDataAvailable";
import FilterListTwoToneIcon from "@mui/icons-material/FilterListTwoTone";
import { ScaleLoader } from "react-spinners";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import {
  getCardData,
  getCurrentProperty,
  getCurrentWing,
  getSelectedPropertyId,
  propertyActions,
} from "../../../../../redux/slices/property.slice";
import API from "../../../../../call_api/BaseURL";
import toast from "react-hot-toast";

const ManageFlat = () => {
  const dispatch = useDispatch();
  const [activeIndex, setActiveIndex] = useState(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [flatDisplayData, setFlatDisplayData] = useState({
    wing: "",
  });
  // console.log("Ram Ram Bhaio::::::::", flatDisplayData);
  const [wingOptions, setWingOptions] = useState([]);
  const [loadingDropdown, setLoadingDropdown] = useState(false);
  const [error, setError] = useState(null);

  const propertyId = useSelector(getSelectedPropertyId);
  const selectedProperty = useSelector(getCurrentProperty);
  const cardDetails = useSelector(getCardData);
  const currentWing = useSelector(getCurrentWing);

  // console.log("GHvgcd : ", selectedProperty);

  // Ref for the floors container
  const floorsRef = useRef(null);

  // Fetch property details on mount or when wing changes
  useEffect(() => {
    const fetchPropertyDetails = async () => {
      if (!flatDisplayData.wing) return; // Do not fetch if no wing is selected

      dispatch(propertyActions.fetchPropertyStart());
      try {
        const response = await fetch(API.fetchInventoryPropertyDetails, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            property_id: parseInt(propertyId),
            wing_id: flatDisplayData.wing,
          }),
        });

        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        // console.log("Property details for selected wing:", data);
        dispatch(propertyActions.fetchPropertySuccess(data.data));
      } catch (error) {
        toast.error("Something went wrong");
        dispatch(propertyActions.fetchPropertyError());
      }
    };

    fetchPropertyDetails();
  }, [dispatch, propertyId, flatDisplayData.wing]);

  // Simulate loading effect for initial load
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Fetch Dropdown Data on component mount
  useEffect(() => {
    const fetchDropdownData = async () => {
      setLoadingDropdown(true);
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
        setLoadingDropdown(false);
      }
    };

    fetchDropdownData();
  }, [propertyId]);

  // Handle Dropdown Selection
  const handleDropDown = async (event) => {
    const selectedWingId = event.target.value;

    // Update the selected wing in local state
    setFlatDisplayData((prev) => ({ ...prev, wing: selectedWingId }));

    // If no wing is selected, reset the selectedProperty
    if (!selectedWingId) {
      dispatch(propertyActions.fetchPropertySuccess([]));
      // dispatch(propertyActions.resetCurrentWing());
    }
  };

  // Export data to Excel
  // const handleExportClick = useCallback(() => {
  //   const wb = XLSX.utils.book_new();

  //   selectedProperty?.forEach((wing) => {
  //     const sheetData = [];
  //     wing.floors.forEach((floor) => {
  //       floor.flats.forEach((flat) => {
  //         sheetData.push({
  //           Wing: wing.wing,
  //           Floor: floor.floorNumber,
  //           FlatNumber: flat.flatNumber,
  //           Status: flat.status,
  //         });
  //       });
  //     });

  //     const ws = XLSX.utils.json_to_sheet(sheetData);
  //     XLSX.utils.book_append_sheet(wb, ws, `Wing ${wing.wing}`);
  //   });

  //   XLSX.writeFile(wb, "Available_Flats.xlsx");
  // }, [selectedProperty]);

  // // Handle scrolling and change current wing
  // const handleScroll = () => {
  //   const scrollPosition = floorsRef.current.scrollTop;
  //   const floorHeight =
  //     floorsRef.current.offsetHeight / selectedProperty.length;

  //   const currentWingIndex = Math.floor(scrollPosition / floorHeight);
  //   setCurrentWingIndex(currentWingIndex);
  // };

  // // Listen for scroll events
  // useEffect(() => {
  //   if (floorsRef.current) {
  //     floorsRef.current.addEventListener("scroll", handleScroll);
  //   }
  //   return () => {
  //     if (floorsRef.current) {
  //       floorsRef.current.removeEventListener("scroll", handleScroll);
  //     }
  //   };
  // }, [selectedProperty]);

  return (
    <Box
      sx={{
        minHeight: "78vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 2,
        p: 2,
      }}
    >
      {/* Flat Data Cards */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          gap: 1,
        }}
      >
        {cardDetails?.map((item, index) => (
          <FlatDataContainer
            key={index}
            item={item}
            index={index}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            boxBorderRadius={2}
            height="22vh"
            countVariant="h4"
            iconContainerBorderRadius="50%"
            iconContainerWidth={40}
            iconContainerHeight={40}
          />
        ))}
      </Box>

      {/* Wing Dropdown */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: "18px",
            fontWeight: 700,
          }}
        >
          Select Wing:
        </Typography>
        {loadingDropdown ? (
          <ScaleLoader color="#6E76E5" height={20} />
        ) : (
          <Select
            variant="outlined"
            size="small"
            value={flatDisplayData.wing}
            onChange={handleDropDown}
            sx={{ width: "200px" }}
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
        )}
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          // border: "2px solid red",
          display: "flex",
          flexDirection: "row",
          gap: "1rem",
        }}
      >
        <Box
          sx={{
            flex: 1,
            bgcolor: "White",
            borderRadius: "10px",
            boxShadow:
              "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Flats Preview Section Top Bar */}
          <BookingMenuContextProvider>
            <Box
              sx={{
                // border: "2px solid red",
                display: "flex",
                alignItems: "right",
                justifyContent: "space-between",
                px: 2,
                py: 1,
                bgcolor: "#eafafe",
              }}
            >
              <Stack>
                <Typography variant="h6" fontSize="1rem" fontWeight="600">
                  Wing - {currentWing?.wingName || "Select Wing"}
                </Typography>
                <Typography fontWeight={600} fontSize="12px" color="#858585">
                  Total Floor:{" "}
                  {currentWing?.floors
                    ? Object.keys(currentWing.floors).length
                    : 0}
                </Typography>
              </Stack>
              <Box sx={{ display: "flex", gap: 3 }}>
                {/* <Button
                  variant="contained"
                  sx={{ bgcolor: "#6E76E5" }}
                  startIcon={<AddRoundedIcon />}
                  // onClick={handleExportClick}
                >
                  Export Details
                </Button> */}
                {/* Filter Button */}
                {/* <Button
                  variant="contained"
                  sx={{ bgcolor: "#6E76E5", alignItems: "left" }}
                  startIcon={<FilterListTwoToneIcon />}
                  // Add your filter functionality here
                >
                  Filter
                </Button> */}
              </Box>
            </Box>

            {/* Content Below Top Bar */}
            {isLoading ? (
              // Loader Section
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ScaleLoader color="#6E76E5" />
              </Box>
            ) : flatDisplayData.wing &&
              selectedProperty &&
              selectedProperty.length > 0 ? (
              <Box
                sx={{
                  height: "60vh",
                  overflowY: "scroll",
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  p: 1,
                }}
              >
                {selectedProperty &&
                  selectedProperty.map((item, index) => (
                    <ApartmentFloors key={index} wing={item} />
                  ))}
              </Box>
            ) : flatDisplayData.wing ? (
              // When a wing is selected but no flat data is available
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 2,
                }}
              >
                <NoDataAvailable
                  text="No flat data available for the selected wing."
                  fontSize="1.2rem"
                  width="200px"
                  height="200px"
                />
                {/* <Typography variant="h6" color="textSecondary" align="center">
                  No flat data available for the selected wing.
                </Typography> */}
              </Box>
            ) : (
              // Initial State: No wing selected
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  // p: 2,
                }}
              >
                <img
                  src="https://static.vecteezy.com/system/resources/previews/000/352/287/non_2x/office-vector-icon.jpg"
                  alt="No Parking Selected"
                  style={{ width: "300px", height: "250px" }}
                />
                <Typography sx={{ fontSize: "25px", fontWeight: "500" }}>
                  Please Select a wing to see flat data
                </Typography>
                {/* <NoDataAvailable
                  text="Please Select a wing to see flat data"
                  fontSize="1.2rem"
                  width="200px"
                  height="200px"
                /> */}
              </Box>
            )}
          </BookingMenuContextProvider>
        </Box>
        {/* <CustomFunctionalButton /> */}
      </Box>
    </Box>
  );
};

export default React.memo(ManageFlat);
