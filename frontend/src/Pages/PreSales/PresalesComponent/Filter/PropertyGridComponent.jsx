import React, { useContext } from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FilterProvider, { FilterContext } from "./FilterContext";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
  Divider,
  Link,
} from "@mui/material";

const PropertyGridComponent = () => {
  const {
    location,
    propertyType,
    searchQuery,
    bedrooms,
    priceRange,
    areaRange,
    accessibilityFeatures,
    isFiltered,
  } = useContext(FilterContext);

  const properties = [
    {
      id: 1,
      location: "Kharghar Sector 18-410209",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH9AhFzZo3x5N7xfL8hcC7JCdOGdFRqB4Dkg&s",
      propertyType: "Apartment",
      searchQuery: "Bhoomy Harmony",
      bedrooms: [3],
      price: 100000,
      area: 1000,
      accessibilityFeatures: ["Balcony", "Pool"],
    },
    {
      id: 2,
      location: "Taloja Phase 1-410208",
      image:
        "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      propertyType: "House",
      searchQuery: "Arihant Anaika",
      bedrooms: [1, 2],
      price: 200000,
      area: 2000,
      accessibilityFeatures: ["Parking", "Spa"],
    },
    {
      id: 3,
      location: "Taloja Phase 1-410208",
      image:
        "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      propertyType: "House",
      searchQuery: "Arihant Anaika",
      bedrooms: [1, 2],
      price: 200000,
      area: 2000,
      accessibilityFeatures: ["Balcony", "Pool"],
    },
    {
      id: 4,
      location: "Taloja Phase 1-410208",
      image:
        "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      propertyType: "House",
      searchQuery: "Arihant Anaika",
      bedrooms: [1, 2],
      price: 200000,
      area: 2000,
      accessibilityFeatures: ["Garden", "Gym"],
    },
    {
      id: 5,
      location: "Taloja Phase 1-410208",
      image:
        "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500",
      propertyType: "House",
      searchQuery: "Arihant Anaika",
      bedrooms: ["1 BHK", "2 BHK"],
      price: 200000,
      area: 2000,
      accessibilityFeatures: ["Spa", "Balcony"],
    },
    {
      id: 6,
      location: "Kharghar Sector 18-410209",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH9AhFzZo3x5N7xfL8hcC7JCdOGdFRqB4Dkg&s",
      propertyType: "Apartment",
      searchQuery: "Bhoomy Harmony",
      bedrooms: ["3 BHK"],
      price: 100000,
      area: 1000,
      accessibilityFeatures: ["Balcony", "Pool"],
    },
  ];

  const filteredProperties = isFiltered
    ? properties.filter((property) => {
        const matchesLocation = location
          ? property.location === location
          : true;
        // console.log(location, "location", property.location);
        const matchesPropertyType = propertyType
          ? property.propertyType === propertyType
          : true;
        // console.log(propertyType, "propertyType", property.propertyType);
        const matchesSearchQuery = searchQuery
          ? property.searchQuery
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
          : true;
        // console.log(searchQuery, "searchQuery", property.searchQuery);
        const matchesBedrooms = bedrooms.length
          ? bedrooms.some((bed) => property.bedrooms.includes(bed))
          : true;
        // console.log(bedrooms, "bedrooms", property.bedrooms);
        const matchesPrice =
          property.price >= priceRange[0] && property.price <= priceRange[1];
        // console.log(
        //   priceRange[0],
        //   "price",
        //   property.price,
        //   "priceRange[1]-",
        //   priceRange[1]
        // );
        const matchesArea =
          property.area >= areaRange[0] && property.area <= areaRange[1];
        // console.log(
        //   property.area,
        //   "areaRange[0]",
        //   areaRange[0],
        //   "areaRange[1]-",
        //   areaRange[1]
        // );
        const matchesFeatures = accessibilityFeatures.length
          ? accessibilityFeatures.every((feature) =>
              property.accessibilityFeatures.includes(feature)
            )
          : true;
        // console.log(
        //   accessibilityFeatures,
        //   "accessibilityFeatures",
        //   property.accessibilityFeatures
        // );
        // console.log("-------------------");
        // console.log(
        //   "matchesLocation",
        //   matchesLocation,
        //   "matchesPropertyType",
        //   matchesPropertyType,
        //   "matchesSearchQuery",
        //   matchesSearchQuery,
        //   "matchesBedrooms",
        //   matchesBedrooms,
        //   "matchesPrice",
        //   matchesPrice,
        //   "matchesArea",
        //   matchesArea,
        //   "matchesFeatures",
        //   matchesFeatures
        // );
        return (
          matchesLocation &&
          matchesPropertyType &&
          matchesSearchQuery &&
          matchesBedrooms &&
          matchesPrice &&
          matchesArea &&
          matchesFeatures
        );
      })
    : properties;

  return (
    <FilterProvider>
      <Grid
        container
        spacing={2}
        sx={{ padding: 2, backgroundColor: "darkslateblue" }}
      >
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => (
            <Grid item key={property.id} xs={12} sm={6} md={4} lg={4}>
              <Card sx={{ borderRadius: "16px", overflow: "hidden", mb: 5 }}>
                <CardMedia
                  image={property.image}
                  title={property.searchQuery} // Changed from property.name
                  style={{ height: 140 }}
                />
                <CardContent>
                  <Typography variant="h5" component="h2" mb={1}>
                    {property.searchQuery} {/* Changed from property.name */}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    component="p"
                    mb={1}
                  >
                    {property.location}
                  </Typography>
                  <Grid container spacing={2} mb={1}>
                    <Grid item xs={4}>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        component="p"
                      >
                        {property.bedrooms.join(", ")}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        component="p"
                      >
                        1 Bath {/* Static value, adjust as necessary */}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        component="p"
                      >
                        {property.area} sqft
                      </Typography>
                    </Grid>
                  </Grid>

                  {property.accessibilityFeatures.map(
                    (
                      feature // Changed from property.features to property.accessibilityFeatures
                    ) => (
                      <Chip
                        key={feature}
                        label={feature}
                        color="primary"
                        style={{
                          marginRight: 4,
                          marginTop: 4,
                          marginBottom: 7,
                        }}
                      />
                    )
                  )}
                  <Divider sx={{ my: 2 }} />
                  <Grid container spacing={15} mb={1}>
                    <Grid item xs={6}>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        component="p"
                      >
                        ${property.price.toLocaleString()}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Link
                        href={`https://www.example.com/property/${property.id}`}
                        color="primary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Know More
                        <ArrowForwardIcon
                          fontSize="small"
                          style={{ verticalAlign: "middle", marginLeft: 5 }}
                        />
                      </Link>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Typography variant="h6" color="textSecondary" align="center">
              No properties found matching your criteria.
            </Typography>
          </Grid>
        )}
      </Grid>
    </FilterProvider>
  );
};

export default PropertyGridComponent;
