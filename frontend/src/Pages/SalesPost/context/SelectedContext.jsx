import { createContext, useContext, useState } from "react";

export const SelectContext = createContext(); //creating context
 
export const useSelectContext = () => { //hook or consumer
  return useContext(SelectContext);
};

export const SelectContextProvider = ({ children }) => { //provider
    const [selected, setSelected] = useState(false); // Store selected lead IDs

  return (
    <SelectContext.Provider value={{selected, setSelected}}>
      {children}
    </SelectContext.Provider>
  );
};