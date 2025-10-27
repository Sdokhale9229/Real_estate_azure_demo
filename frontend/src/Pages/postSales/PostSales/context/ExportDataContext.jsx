import { createContext, useContext, useState } from "react";

export const ExportDataContext = createContext(); //creating context

export const useExportDataContext = () => {
  //hook or consumer
  return useContext(ExportDataContext);
};

export const ExportDataContextProvider = ({ children }) => {
  //provider
  const [ExportData, setExportData] = useState([]); // Store selected lead IDs
  const [mainData, setMainData] = useState([]);

  return (
    <ExportDataContext.Provider
      value={{ ExportData, setExportData, mainData, setMainData }}
    >
      {children}
    </ExportDataContext.Provider>
  );
};
