import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
  Button,
  Stack,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import DashboardLayout from "../../../../../component/DashboardLayout";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import ShareIcon from "@mui/icons-material/Share";
import PropertyFilter from "./PropertyFilter";
import Cards from "../PropertyList/Cards";
import TopBar from "../PropertyList/TopBar";
import { useGridViewContext } from "../../context/GridViewContext";
import PropertyTable from "../PropertyList/PropertyTable";
import combinedData from "../../constant/combinedData";
import API from "../../../../../call_api/BaseURL";
import NoDataAvailable from "../../../../PreSales/PresalesComponent/NoDataAvailable";
import { useNavigate } from "react-router-dom";

function PropertyCards() {
  const [mainData, setMainData] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [dataCount, setDataCount] = useState(0);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const response = await fetch(API.getInventoryFilter, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log("This is the main data-", result.data.propertyList);
      setMainData(result.data.propertyList);
      setPageCount(result.data.pageCount);
      setPageNumber(result.data.pageNumber);
      setDataCount(result.data.dataCount);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  // State to hold filtered properties
  const [filteredProperties, setFilteredProperties] = useState(mainData);
  const { gridView } = useGridViewContext();
  // console.log(gridView);
  const [selectedProperties, setSelectedProperties] = useState([]); //initially no selected properties
  const [selectAll, setSelectAll] = useState(false); //initially select all is set to false
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const handleFilter = () => {
    setIsFilterVisible(!isFilterVisible);
  };
  // Handle individual card selection
  const handleSelectProperty = (id) => {
    if (selectedProperties.includes(id)) {
      //if already id include remove it when again clicked on checkbox
      setSelectedProperties(
        selectedProperties.filter((propertyId) => propertyId !== id)
      );
    } else {
      setSelectedProperties([...selectedProperties, id]);
      // console.log(id);
    }
  };

  // useEffect to log the updated selectedProperties after it changes
  useEffect(() => {
    // console.log(selectedProperties.length);
  }, [selectedProperties]);

  // Handle "Select All" checkbox
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedProperties([]); // Deselect all properties
    } else {
      setSelectedProperties(properties.map((property) => property.id)); // Select all properties
    }
    setSelectAll(!selectAll); // Toggle select all state
  };

  // Callback to update the filtered properties
  const handleFilterChange = (filteredData) => {
    setIsFilterVisible(false);
    // console.log("Check karo kya hai filter",filteredData.data.propertyList);
    setFilteredProperties(filteredData.data.propertyList || []);
    setIsFilterVisible(false);
    fetchData();
    alert("filtered applied successfully");
  };

  const activeData =
    filteredProperties.length > 0 ? filteredProperties : mainData;

  return (
    <DashboardLayout>
      <TopBar />
      <Cards />

      {gridView ? (
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px",
              flexDirection: "row",
              border: "1px solid black ",
              borderRadius: "10px",
              alignItems: "center",
              backgroundColor: "white",
              boxShadow: "15px 5px #858585",
            }}
          >
            <Box sx={{ justifyContent: "space-around" }}>
              <Typography sx={{ fontWeight: "bold", fontSize: "30px" }}>
                Properties Grid
              </Typography>
              <Typography>Total Properties - {activeData.length}</Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "row", gap: "25px" }}>
              {/* Select All Checkbox */}
              {/* <FormControlLabel
                control={
                  <Checkbox checked={selectAll} onChange={handleSelectAll} />
                }
                label="Select All"
              /> */}

              {/* <Button
                sx={{
                  bgcolor: "#6E76E5",
                  color: "#fff",
                  height: "50px",
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "600",
                  width: "auto",
                  whiteSpace: "nowrap",
                  "&:hover": { bgcolor: "grey" },
                  label: "Filter",
                  "&:hover": {
                    bgcolor: "#4752C4", // Darker background on hover
                  },
                  "&:active": {
                    bgcolor: "#6E76E5", // Even darker background when clicked
                  },
                }}
              >
                Share
                <ShareIcon />
              </Button> */}

              {/* Button to toggle filter section */}
              <Button
                sx={{
                  bgcolor: "#6E76E5",
                  color: "#fff",
                  height: "50px",
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "600",
                  width: "auto",
                  whiteSpace: "nowrap",
                  label: "Filter",
                  "&:hover": {
                    bgcolor: "#4752C4", // Darker background on hover
                  },
                  "&:active": {
                    bgcolor: "#6E76E5", // Even darker background when clicked
                  },
                }}
                onClick={handleFilter}
              >
                Filter
                <FilterAltIcon />
              </Button>
            </Box>
            {/* Show PropertyFilter Component if the filter is visible */}
          </Box>
          {/* Show PropertyFilter Component if the filter is visible */}
          {isFilterVisible && (
            <PropertyFilter
              properties={mainData}
              onFilterChange={handleFilterChange}
              fetchLeadList={fetchData}
            />
          )}

          {activeData.length > 0 ? (
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: activeData.length > 3 ? "center" : "flex-start",
                gap: "20px",
                padding: "20px",
              }}
            >
              {activeData.map((property) => (
                <Card
                  key={property.id}
                  sx={{
                    maxWidth: 330,
                    borderRadius: "10px",
                    boxShadow: "2px 5px #858585",
                  }}
                >
                  <Box sx={{ position: "relative" }}>
                    <img
                      src={property.cover}
                      alt={property.title}
                      style={{
                        height: "200px",
                        objectFit: "cover",
                        width: "100%",
                      }}
                    />
                    {/* <Chip
                label={property.status}
                color="primary"
                sx={{ position: 'absolute', top: 10, right: 10, backgroundColor: '#6E76E5'}}
              /> */}
                  </Box>

                  <CardContent>
                    {/* Individual Checkbox */}
                    {/* <Checkbox
                    checked={selectedProperties.includes(property.id)}
                    onChange={() => handleSelectProperty(property.id)}
                    color="primary"
                  /> */}

                    <Typography
                      fontSize={"30px"}
                      variant="h6"
                      fontWeight={"bold"}
                      component="div"
                    >
                      {property.title}
                    </Typography>
                    <Typography
                      fontSize={"20px"}
                      variant="body2"
                      color="textSecondary"
                    >
                      {property.location}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginTop: "10px",
                      }}
                    >
                      <Typography fontSize={"15px"} variant="body2">
                        🛏{" "}
                        {property.configuration === null
                          ? "No Configuration Added"
                          : property.configuration}
                      </Typography>

                      <Typography fontSize={"15px"} variant="body2">
                        📏 {property.sqft[0] + "-" + property.sqft[1]}sqft
                      </Typography>
                    </Box>
                    <Typography
                      fontSize={"15px"}
                      variant="body2"
                      sx={{ marginTop: "10px" }}
                    >
                      {property.description.length > 20
                        ? `${property.description.slice(0, 40)}....`
                        : property.description}
                    </Typography>
                    <br />
                    <hr width="100%" size="2" />
                    <Stack
                      display={"flex"}
                      flexDirection={"row"}
                      justifyContent={"space-between"}
                    >
                      <Typography
                        variant="h6"
                        sx={{ marginTop: "10px", fontWeight: "bold" }}
                      >
                        ₹{property.price[0] + " - " + property.price[1]}
                      </Typography>
                      <Button
                        size="small"
                        sx={{
                          color: "#1976d2",
                          textTransform: "none",
                          marginTop: "10px",
                        }}
                        onClick={() =>
                          navigate(
                            API.routerLink +
                              `/inventory/propertyOverview/${property.id}`
                          )
                        }
                      >
                        Know More →
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Box>
          ) : (
            <NoDataAvailable />
          )}
        </Box>
      ) : (
        <Box bgcolor={"#fff"}>
          <PropertyTable />
        </Box>
      )}
    </DashboardLayout>
  );
}

export default PropertyCards;
