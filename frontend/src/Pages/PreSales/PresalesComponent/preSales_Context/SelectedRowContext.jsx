import { createContext, useContext, useState } from "react";

export const SelectedRowContext = createContext(); //creating context
 
export const useSelectedRowContext = () => { //hook or consumer
  return useContext(SelectedRowContext);
};

export const SelectedRowContextProvider = ({ children }) => { //provider
    const [selectedRows, setSelectedRows] = useState([]); // Store selected lead IDs

  return (
    <SelectedRowContext.Provider value={{ selectedRows, setSelectedRows }}>
      {children}
    </SelectedRowContext.Provider>
  );
};