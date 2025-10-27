import { createContext, useContext, useEffect, useState } from "react";

export const WidthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useWidthContext = () => {
  return useContext(WidthContext);
};

export const WidthContextProvider = ({ children }) => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    // Update width on window resize
    window.addEventListener("resize", handleResize);

    // Cleanup on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <WidthContext.Provider
      value={{
        screenWidth,
        setScreenWidth,
      }}
    >
      {children}
    </WidthContext.Provider>
  );
};
