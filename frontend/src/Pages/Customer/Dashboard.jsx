import React, { useEffect, useState } from "react";
import {
  Box,
  Stack,
  Typography,
  Button,
  Avatar,
  Divider,
  Skeleton,
} from "@mui/material";
import "./Dashboard.css";
import CustomerVisitByDevice from "./CustomerVisitByDevice";
import API from "../../call_api/BaseURL";
import { useFetchCustomerContext } from "./FetchCustomerContext";
import NoDataAvailable from "../PreSales/PresalesComponent/NoDataAvailable";

export default function Dashboard() {
  const { customerData, setCustomerData } = useFetchCustomerContext();
  const { propertyData, setPropertyData } = useFetchCustomerContext();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <Stack direction="row" spacing={2} className="dashboard-container" mt={2}>
      {/* Top Customer Section */}
      <Box className="dashboard-box" height="100%" p={2}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Top Customers
        </Typography>
        <Typography variant="subtitle2">
          {customerData.length}+ Customers
        </Typography>
        <Box mt={2}>
          {loading ? (
            <>
              <Skeleton
                variant="rectangular"
                width="100%"
                height={220}
                sx={{ mb: 2 }}
              />
              <Skeleton
                variant="rectangular"
                width="100%"
                height={50}
                sx={{ mb: 2 }}
              />
              <Skeleton
                variant="rectangular"
                width="100%"
                height={50}
                sx={{ mb: 2 }}
              />
            </>
          ) : customerData.length === 0 ? (
            // Skeleton loader for Top Customers
            <Box
              // border={2}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              height={"360px"}
            >
              <NoDataAvailable
                text={"No Customers Found"}
                width={"100px"}
                height={"100px"}
              />
            </Box>
          ) : (
            customerData.map((customer) => (
              <Box key={customer.id} display="flex" alignItems="center" mb={2}>
                <Avatar
                  src="https://img.freepik.com/free-psd/3d-illustration-human-avatar-profile_23-2150671142.jpg"
                  alt={customer.name}
                >
                  {customer.name} {/* Fallback for Avatar */}
                </Avatar>
                <Box ml={2} flexGrow={1}>
                  <Typography variant="body1" fontWeight="600">
                    {customer.name}
                  </Typography>
                  <Typography variant="body2">{customer.email}</Typography>
                </Box>
                <Typography ml="auto" fontWeight="600">
                  ₹{customer.amount}
                </Typography>
              </Box>
            ))
          )}
        </Box>
        <Button
          sx={{
            bgcolor: "#5865F2",
            color: "white",
            mt: 1,
            fontSize: "16px",
            fontWeight: "bold",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
            "&:hover": {
              bgcolor: "#4752C4",
            },
            "&:active": {
              bgcolor: "#3A46A3",
            },
          }}
          variant="contained"
          disabled={customerData.length === 0}
        >
          View All
        </Button>
      </Box>

      {/* Customer Visit by Device Section */}
      <CustomerVisitByDevice />

      {/* Property Section */}
      <Box className="dashboard-box" height="auto" p={2} width="350px">
        {loading ? (
          <>
            <Skeleton
              variant="rectangular"
              width="100%"
              height={220}
              sx={{ mb: 2 }}
            />
            <Skeleton variant="text" width="80%" height={30} sx={{ mb: 1 }} />
            <Skeleton variant="text" width="60%" height={30} sx={{ mb: 1 }} />
            <Skeleton variant="text" width="40%" height={30} />
          </>
        ) : propertyData.length === 0 ? (
          // Skeleton loader for Property
          <>
            <Box
              mt={1.3}
              sx={{
                fontWeight: "550",
                fontSize: "20px",
                fontFamily: "Poppins",
              }}
            >
              Top Property
            </Box>
            <Box
              // border={2}
              mt={2}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              height={"360px"}
            >
              <NoDataAvailable
                text={"No Property Found"}
                width={"100px"}
                height={"100px"}
              />
            </Box>
          </>
        ) : (
          propertyData.map((property, index) => (
            <Box key={index} mb={4}>
              <Box
                component="img"
                src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg"
                alt="Property"
                sx={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <Typography variant="h6" mt={2}>
                {property.property_name}
              </Typography>
              <Typography variant="subtitle2" color="textSecondary">
                {property.location}
              </Typography>
              <Typography variant="h5" mt={1}>
                ₹{parseFloat(property.price).toLocaleString("en-IN")}
              </Typography>
              <Box mt={1} display="flex" justifyContent="space-between">
                <Typography>• {property.configuration}</Typography>
                <Typography>• {property.area}</Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box display="flex" alignItems="center">
                <Avatar
                  src="https://static.vecteezy.com/system/resources/thumbnails/024/183/525/small/avatar-of-a-man-portrait-of-a-young-guy-illustration-of-male-character-in-modern-color-style-vector.jpg"
                  alt={property.owner.name}
                />
                <Box ml={2}>
                  <Typography variant="body1">{property.owner.name}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {property.owner.email}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))
        )}
      </Box>
    </Stack>
  );
}
