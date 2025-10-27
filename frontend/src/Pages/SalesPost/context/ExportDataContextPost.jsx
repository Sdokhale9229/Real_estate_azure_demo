import { createContext, useContext, useState } from "react";

export const ExportDataContextPost = createContext(); //creating context
 
export const useExportDataContextPost = () => { //hook or consumer
  return useContext(ExportDataContextPost);
};

export const ExportDataContextProvider = ({ children }) => { //provider
    const [ExportData, setExportData] = useState([]); // Store selected lead IDs

  return (
    <ExportDataContextPost.Provider value={{ ExportData, setExportData}}>
      {children}
    </ExportDataContextPost.Provider>
  );
};