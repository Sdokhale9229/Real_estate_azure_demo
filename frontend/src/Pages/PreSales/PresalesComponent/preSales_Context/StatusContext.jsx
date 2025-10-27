import { createContext, useContext, useState } from "react";

export const StatusContext = createContext(); //creating context
 
export const useStatusContext = () => { //hook or consumer
  return useContext(StatusContext);
};

export const StatusContextProvider = ({ children }) => { //provider
    const [selectedStatus, setSelectedStatus] = useState(""); // Store selected lead IDs

  return (
    <StatusContext.Provider value={{ selectedStatus, setSelectedStatus}}>
      {children}
    </StatusContext.Provider>
  );
};