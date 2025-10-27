import { createContext, useContext, useState } from "react";

export const EmpCodeContext = createContext(); //creating context
 
export const useEmpCodeContext = () => { //hook or consumer
  return useContext(EmpCodeContext);
};

export const EmpCodeContextProvider = ({ children }) => { //provider
    const [empCode, setEmpCode] = useState(''); // Store selected lead IDs

  return (
    <EmpCodeContext.Provider value={{ empCode, setEmpCode}}>
      {children}
    </EmpCodeContext.Provider>
  );
};