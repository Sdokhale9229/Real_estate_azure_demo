import { createContext, useContext, useState } from "react";

export const CallingConnectedContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCallingConnectedContext = () => {
  return useContext(CallingConnectedContext);
};

export const CallingConnectedContextProvider = ({ children }) => {
  const [callConnectedStatus, setCallConnectedStatus] = useState(false);

  return (
    <CallingConnectedContext.Provider
      value={{
        callConnectedStatus,
        setCallConnectedStatus,
      }}
    >
      {children}
    </CallingConnectedContext.Provider>
  );
};
