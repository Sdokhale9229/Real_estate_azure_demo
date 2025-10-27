import { useState } from "react";
import { useCallingContext } from "../preSales_Context/CallingContext";
import { useCallStatusWebSocket } from "../preSales_Context/CallStatusWebSocket";

const useGetCallStatus = () => {
  const [loading, setLoading] = useState(false);
  const {} = useCallingContext();

  const callStatusApiCall = async () => {
    try {
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return { loading, callStatusApiCall };
};
export default useGetCallStatus;
