import { useState } from "react";
import { useCallingContext } from "../preSales_Context/CallingContext";
import { useCallStatusWebSocket } from "../preSales_Context/CallStatusWebSocket";
import API from "../../../../call_api/BaseURL";

const useCall = () => {
  const [loading, setLoading] = useState(false);
  const {
    setLeg1Status,
    setSID,
    seCurrentCallStatus,
    callState,
    setCallState,
    agentNumber,
    setAgentNumber,
  } = useCallingContext();
  const { setIsPolling } = useCallStatusWebSocket();

  const calling = async (fromNumber, toNumber) => {
    console.log("Calling : ", fromNumber, " To : ", toNumber);
    setLoading(true);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        agentNumber: fromNumber,
        destNumber: toNumber,
      }),
    };
    setCallState("Dialing");
    setAgentNumber(fromNumber);
    try {
      const response = await fetch(API.initiateCall, options); // Update the URL to your PHP script
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const body = await response.json();
      // setCallState(body.data.call_state);
      setTimeout(() => setIsPolling(true), 10000);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
      setCallState("Disconnected");
      setIsPolling(false);
      setAgentNumber(null);
    } finally {
      setLoading(false);
    }
  };

  return { loading, calling };
};

export default useCall;
