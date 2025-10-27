import { createContext, useContext, useState } from "react";

export const CallStatusWebSocket = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCallStatusWebSocket = () => {
  return useContext(CallStatusWebSocket);
};

export const CallStatusWebSocketProvider = ({ children }) => {
  const [isPolling, setIsPolling] = useState(false);

  return (
    <CallStatusWebSocket.Provider
      value={{
        isPolling,
        setIsPolling,
      }}
    >
      {children}
    </CallStatusWebSocket.Provider>
  );
};
