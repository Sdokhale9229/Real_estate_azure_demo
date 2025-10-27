import { createContext, useContext, useState } from "react";

export const GridViewContext = createContext(); //creating context
 
export const useGridViewContext = () => { //hook or consumer
  return useContext(GridViewContext);
};

export const GridViewContextProvider = ({ children }) => { //provider
    const [gridView, setGridView] = useState(false); // Store selected lead IDs

  return (
    <GridViewContext.Provider value={{ gridView, setGridView}}>
      {children}
    </GridViewContext.Provider>
  );
};