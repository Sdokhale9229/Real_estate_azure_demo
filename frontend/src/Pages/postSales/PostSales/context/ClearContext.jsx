import { createContext, useContext, useState } from "react";

export const ClearContext = createContext(); //creating context
 
export const useClearContext = () => { //hook or consumer
  return useContext(ClearContext);
};

export const ClearContextProvider = ({ children }) => { //provider
    const [clear, setClear] = useState(false); // Store selected lead IDs

  return (
    <ClearContext.Provider value={{clear, setClear}}>
      {children}
    </ClearContext.Provider>
  );
};