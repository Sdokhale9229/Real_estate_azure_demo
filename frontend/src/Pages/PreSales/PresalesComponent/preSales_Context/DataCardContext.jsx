import { createContext, useContext, useState } from "react";

export const DataCardContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useDataCardContext = () => {
  return useContext(DataCardContext);
};

export const DataCardContextProvider = ({ children }) => {
  const [cardSalesData, setCardSalesData] = useState({
    "Follow Up": [],
    Backlog: [],
    "Hot Lead": [],
    "New Lead": [],
    "Booked Lead": [],
    "Inactive Lead": [],
  });

  const [salesData, setSalesData] = useState([]);

  return (
    <DataCardContext.Provider
      value={{
        salesData,
        setSalesData,
        cardSalesData,
        setCardSalesData,
      }}
    >
      {children}
    </DataCardContext.Provider>
  );
};
