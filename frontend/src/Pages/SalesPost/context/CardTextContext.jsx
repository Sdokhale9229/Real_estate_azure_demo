import { createContext, useContext, useState } from "react";

export const CardTextContext = createContext(); //creating context
 
export const useCardTextContext = () => { //hook or consumer
  return useContext(CardTextContext);
};

export const CardTextContextProvider = ({ children }) => { //provider
    const [itemText, setItemText] = useState(""); // Store selected lead IDs

  return (
    <CardTextContext.Provider value={{itemText, setItemText}}>
      {children}
    </CardTextContext.Provider>
  );
};