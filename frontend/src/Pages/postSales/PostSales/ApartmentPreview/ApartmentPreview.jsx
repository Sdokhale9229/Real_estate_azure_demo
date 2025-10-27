import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { CircularProgress } from "@mui/material";
import useFetchApartmentCount from "./hooks/useApartmentsCount";
import { useApartmentsContext } from "./context/ApartmentContext";
import useFetchApartment from "./hooks/useApartmentFetch";
import useCurrentWing from "./hooks/useCurrentWing";
import MainHeader from "./subComponents/MainHeader/MainHeader";
import { RingLoader } from "react-spinners";
import { Outlet } from "react-router-dom";

const ApartmentPreview = () => {
  const { fetchApartmentsCount } = useFetchApartmentCount();
  const { apartments } = useApartmentsContext();
  const { fetchApartments } = useFetchApartment();
  const { setInitialValue } = useCurrentWing();
  const [isLoading, setIsLoading] = useState(true);

  // Simulate an async operation (e.g., fetching data, waiting for API response)
  useEffect(() => {
    // Simulating a loading state with a timeout
    setTimeout(() => {
      setIsLoading(false); // Set loading to false after data is "loaded"
    }, 2000); // Assume data loads in 2 seconds
  }, []);

  useEffect(() => {
    fetchApartments();
  }, []);

  useEffect(() => {
    if (apartments) {
      setInitialValue();
    }
  }, [apartments]);

  useEffect(() => {
    fetchApartmentsCount();
  }, []);

  return (
    <>
      {!isLoading ? (
        <Box>
          <MainHeader />
          <Outlet />
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            width: "100vw",
            height: "90vh",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <RingLoader color="#6e76e5" loading={isLoading} />
        </Box>
      )}
    </>
  );
};

export default ApartmentPreview;
