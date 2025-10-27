import { createContext, useContext, useState } from "react";

export const FilteredDataContext = createContext();

export const useFilteredDataContext = () => {
  return useContext(FilteredDataContext);
};

export const FilteredDataContextProvider = ({ children }) => {
  const [filteredData, setFilteredData] = useState([]);

  return (
    <FilteredDataContext.Provider value={{ filteredData, setFilteredData }}>
      {children}
    </FilteredDataContext.Provider>
  );
};
