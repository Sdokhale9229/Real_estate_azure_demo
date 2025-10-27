import { createContext, useContext, useState } from "react";

export const ShowExportTableContext = createContext();

export const useShowExportTableContext = () => {
  return useContext(ShowExportTableContext);
};

export const ShowExportTableContextProvider = ({ children }) => {
  const [showTable, setShowTable] = useState(false);

  return (
    <ShowExportTableContext.Provider value={{ showTable, setShowTable }}>
      {children}
    </ShowExportTableContext.Provider>
  );
};
