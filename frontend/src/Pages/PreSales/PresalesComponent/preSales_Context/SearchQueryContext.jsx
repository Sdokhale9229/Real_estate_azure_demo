import { createContext, useContext, useState } from "react";

export const SearchQueryContext = createContext(); //creating context
 
export const useSearchContext = () => { //hook or consumer
  return useContext(SearchQueryContext);
};

export const SearchQueryContextProvider = ({ children }) => { //provider
    const [searchQuery, setSearchQuery] = useState(""); // Store selected lead IDs

  return (
    <SearchQueryContext.Provider value={{ searchQuery, setSearchQuery}}>
      {children}
    </SearchQueryContext.Provider>
  );
};