import { createContext, useContext, useState } from "react";

export const ImportContext = createContext(); //creating context
 
export const useImportContext = () => { //hook or consumer
  return useContext(ImportContext);
};

export const ImportContextProvider = ({ children }) => { //provider
    const [excelData, setExcelData] = useState([]); // Store selected lead IDs

  return (
    <ImportContext.Provider value={{ excelData,setExcelData}}>
      {children}
    </ImportContext.Provider>
  );
};