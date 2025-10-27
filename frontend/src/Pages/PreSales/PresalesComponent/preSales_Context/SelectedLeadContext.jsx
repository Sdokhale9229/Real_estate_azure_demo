import { createContext, useContext, useState } from "react";

export const SelectedLeadContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useSelectedLeadContext = () => {
  return useContext(SelectedLeadContext);
};

export const SelectedLeadContextProvider = ({ children }) => {
  const [selectedLead, setSelectedLead] = useState(null);

  return (
    <SelectedLeadContext.Provider
      value={{
        selectedLead,
        setSelectedLead,
      }}
    >
      {children}
    </SelectedLeadContext.Provider>
  );
};
