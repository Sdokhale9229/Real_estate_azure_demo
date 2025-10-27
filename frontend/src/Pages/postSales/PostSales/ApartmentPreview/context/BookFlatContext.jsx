import { createContext, useContext, useState } from "react";

export const BookFlatContext = createContext();

export const useBookFlatContext = () => {
  return useContext(BookFlatContext);
};

export const BookFlatContextProvider = ({ children }) => {
  const [showBookFlatForm, setShowBookFlatForm] = useState(false);

  return (
    <BookFlatContext.Provider value={{ showBookFlatForm, setShowBookFlatForm }}>
      {children}
    </BookFlatContext.Provider>
  );
};
