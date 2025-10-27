import { createContext, useContext, useState } from "react";
import { useLocation } from "react-router-dom";

export const ApartmentsMenuContext = createContext();

export const useApartmentsMenuContext = () => {
  return useContext(ApartmentsMenuContext);
};

export const ApartmentsMenuContextProvider = ({ children }) => {
  const { pathname } = useLocation();
  console.log("Path name : ", pathname);
  // const [currentMenuItem, setCurrentMenuItem] = useState(() => {
  //   return pathname === "/uponly_one_cornerstone_realestate/inventory/building"
  //     ? "Manage Flat"
  //     : pathname ===
  //       "/uponly_one_cornerstone_realestate/building/manage-payment"
  //     ? "Payment Plan"
  //     : "Manage Parking";
  // });
  const [currentMenuItem, setCurrentMenuItem] = useState("Manage Flat"); // Initialize to "Manage Flat"
  return (
    <ApartmentsMenuContext.Provider
      value={{ currentMenuItem, setCurrentMenuItem }}
    >
      {children}
    </ApartmentsMenuContext.Provider>
  );
};
