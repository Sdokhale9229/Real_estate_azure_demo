import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import AddHomeWorkIcon from "@mui/icons-material/AddHomeWork";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import HolidayVillageIcon from "@mui/icons-material/HolidayVillage";
import AppsIcon from "@mui/icons-material/Apps";
import IosShareIcon from "@mui/icons-material/IosShare";
import { useEffect, useRef, useState } from "react";
import PropertyType from "./PropertyType";
import PropertyCategory from "./PropertyCategory";
import Amenities from "./Amenities";
import AddProperty from "../../../postSales/PostSales/AddProject/AddProperties/AddProperties";

export default function PropertyManagement() {
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [showPropertyType, setShowPropertyType] = useState(false);
  const [showPropertyCategory, setShowPropertyCategory] = useState(false);
  const [amenities, setShowAmentities] = useState(false);
  const [disabled, setDisabled] = useState(true); // Example state

  const [propertyTypeData, setPropertyTypeData] = useState([]);
  const [propertyCategoryData, setPropertyCategoryData] = useState([]);
  const [amenitiesData, setAmenitiesData] = useState([]);
  const addPropertyRef = useRef(null);

  useEffect(() => {
    if (showAddProperty && addPropertyRef.current) {
      addPropertyRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showAddProperty]);

  const handleAddProperty = () => {
    setShowAddProperty(!showAddProperty);
    setShowPropertyType(false);
    setShowPropertyCategory(false);
    setShowAmentities(false);
  };

  const handlePropertyType = () => {
    console.log("click");
    setShowAddProperty(false);
    setShowPropertyType(!showPropertyType);
    setShowPropertyCategory(false);
    setShowAmentities(false);
  };
  const handlePropertyCategory = () => {
    setShowAddProperty(false);
    setShowPropertyCategory(!showPropertyCategory);
    setShowPropertyType(false);
    setShowAmentities(false);
  };
  const handleAmenities = () => {
    setShowAmentities(!amenities);
    setShowPropertyCategory(false);
    setShowPropertyType(false);
  };

  const handleSavePropertyType = (data) => {
    setPropertyTypeData(data);
    console.log("This is the property data", propertyTypeData);
  };

  const handleSavePropertyCategory = (data) => {
    setPropertyCategoryData(data);
    console.log("This is the property category data", propertyCategoryData);
  };

  const handleSaveAmenities = (data) => {
    setAmenitiesData(data);
    console.log("This is the amenities data", amenitiesData);
  };

  return (
    <>
      <Box
        // boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        borderRadius={2}
        bgcolor={"#fff"}
        mt={"10px"}
        padding={"2rem"}
        sx={{
          overflowX: "auto", // Enable horizontal scrolling
          maxWidth: "100%",
        }}
      >
        <Stack
          sx={{
            display: "flex",
            justifyContent: "start",
            flexDirection: "row",
            flexWrap: "nowrap",
            width: "100%",
            // margin: "20px",
            gap: "3.5rem",
            whiteSpace: "nowrap", // Prevent content from wrapping to the next line
          }}
        >
          {/* Lead configuration Card code starts */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              width: "300px", // Fixed width
              minWidth: "300px", // Prevent shrinking below this width
              height: "160px", // Fixed height
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
            }}
            onClick={handleAddProperty}
          >
            <CardActionArea>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AddHomeWorkIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Add Property
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Add New Property
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>

          {/* Lead configuration Card code ends */}
          {/* Lead status Card code starts */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              width: "300px", // Fixed width
              minWidth: "300px", // Prevent shrinking below this width
              height: "160px", // Fixed height
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
            }}
            onClick={handlePropertyType}
          >
            <CardActionArea>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <HomeWorkIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Property Type
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Manage Your Property Types
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Lead status Card code ends */}
          {/* Lead source Card code starts */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              width: "300px", // Fixed width
              minWidth: "300px", // Prevent shrinking below this width
              height: "160px", // Fixed height
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
            }}
            onClick={handlePropertyCategory}
          >
            <CardActionArea>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <HolidayVillageIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Property Category
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Manage Your Property Category
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Lead source Card code ends */}
          {/* Customize Your Lead Form Card code starts */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              width: "300px", // Fixed width
              minWidth: "300px", // Prevent shrinking below this width
              height: "160px", // Fixed height
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
            }}
            onClick={handleAmenities}
          >
            <CardActionArea>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AppsIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Amenities
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Manage Your Property Amenities
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Customize Your Lead Form Card code ends */}
          {/* Export Leads Card code starts */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              width: "300px",
              minWidth: "300px",
              height: "160px",
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              pointerEvents: "none", // Disable pointer events
              opacity: 0.7, // Make it semi-transparent
            }}
          >
            <CardActionArea disabled>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <IosShareIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Export Properties
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Download your Property data in bulk
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>

          {/* Customize Your Lead Form Card code ends */}
        </Stack>
      </Box>

      {showAddProperty && (
        <div ref={addPropertyRef}>
          <AddProperty />
        </div>
      )}
      {showPropertyType && <PropertyType />}

      {showPropertyCategory && <PropertyCategory />}

      {amenities && <Amenities />}
    </>
  );
}
