import { createContext, useContext, useState } from "react";

export const LeadIDContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useLeadIDContext = () => {
  return useContext(LeadIDContext);
};

export const LeadIDContextProvider = ({ children }) => {
  const [selectedLeadId, setSelectedLeadId] = useState(null);

  return (
    <LeadIDContext.Provider
      value={{
        selectedLeadId,
        setSelectedLeadId,
      }}
    >
      {children}
    </LeadIDContext.Provider>
  );
};
