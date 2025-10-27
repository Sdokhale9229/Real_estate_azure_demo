import { createContext, useContext, useState } from "react";

export const EditContext = createContext(); //creating context

export const useEditContext = () => {
  //hook or consumer
  return useContext(EditContext);
};

export const EditContextProvider = ({ children }) => {
  //provider
  const [edit, setEdit] = useState({
    name: "",
    description: "",
    photo: "",
    building: [],
  }); // Store selected lead IDs

  const [currentSelectedId, setCurrentSelectedId] = useState(null);

  return (
    <EditContext.Provider value={{ edit, setEdit ,currentSelectedId, setCurrentSelectedId}}>
      {children}
    </EditContext.Provider>
  );
};
