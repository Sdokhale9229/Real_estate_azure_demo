import { createContext, useContext, useState } from "react";

export const CurrentScrollingWing = createContext();

export const useCurrentScrollingWing = () => {
  return useContext(CurrentScrollingWing);
};

export const CurrentScrollingWingProvider = ({ children }) => {
  const [currentScrollWing, setCurrentScrollWing] = useState("A");

  return (
    <CurrentScrollingWing.Provider
      value={{ currentScrollWing, setCurrentScrollWing }}
    >
      {children}
    </CurrentScrollingWing.Provider>
  );
};
