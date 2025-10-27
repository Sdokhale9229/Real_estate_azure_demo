import { createContext, useContext, useState } from "react";

export const CallingContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCallingContext = () => {
  return useContext(CallingContext);
};

export const CallingContextProvider = ({ children }) => {
  const [leg1Status, setLeg1Status] = useState("not-initiated");
  const [leg2Status, setLeg2Status] = useState("not-initiated");
  const [leg2, setLeg2] = useState({});
  const [leg1, setLeg1] = useState({});
  const [conversationDuration, setConversationDuration] = useState(0);
  const [duration, setDuration] = useState(0);
  const [sid, setSID] = useState(null);
  const [currentCallStatus, seCurrentCallStatus] = useState("not-initiated");
  const [startTimer, setStartTimer] = useState(false);
  const [callState, setCallState] = useState(null);
  const [agentNumber, setAgentNumber] = useState(null);

  return (
    <CallingContext.Provider
      value={{
        leg1Status,
        setLeg1Status,
        leg2Status,
        setLeg2Status,
        leg2,
        setLeg2,
        leg1,
        setLeg1,
        conversationDuration,
        setConversationDuration,
        duration,
        setDuration,
        sid,
        setSID,
        currentCallStatus,
        seCurrentCallStatus,
        startTimer,
        setStartTimer,
        callState,
        setCallState,
        agentNumber,
        setAgentNumber,
      }}
    >
      {children}
    </CallingContext.Provider>
  );
};
