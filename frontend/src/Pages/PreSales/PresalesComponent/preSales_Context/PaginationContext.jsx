import { createContext, useContext, useState } from "react";

export const PaginationContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const usePaginationContext = () => {
  return useContext(PaginationContext);
};

export const PaginationContextProvider = ({ children }) => {
  const [leadsFilterData, setLeadsFilterData] = useState(null);

  return (
    <PaginationContext.Provider
      value={{
        leadsFilterData,
        setLeadsFilterData,
      }}
    >
      {children}
    </PaginationContext.Provider>
  );
};
