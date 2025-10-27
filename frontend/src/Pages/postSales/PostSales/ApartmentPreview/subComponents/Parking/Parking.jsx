import React from "react";
import ParkingOverview from "./components/ParkingOverview";
import { ParkingContextProvider } from "./ParkingContext";

const Parking = () => {
  return (
    <>
    <ParkingContextProvider>
    <ParkingOverview />
    </ParkingContextProvider>
    </>
    
  );
};

export default Parking;
