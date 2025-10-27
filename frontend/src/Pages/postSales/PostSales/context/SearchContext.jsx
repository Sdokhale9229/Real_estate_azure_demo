import { createContext, useContext, useState } from "react";

export const SearchContext = createContext(); //creating context
 
export const useSearchContext = () => { //hook or consumer
  return useContext(SearchContext);
};

export const SearchContextProvider = ({ children }) => { //provider
    const [searchQuery, setSearchQuery] = useState(""); // Store selected lead IDs

  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery}}>
      {children}
    </SearchContext.Provider>
  );
};