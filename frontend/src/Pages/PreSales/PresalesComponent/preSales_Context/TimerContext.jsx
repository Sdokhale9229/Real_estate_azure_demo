import { createContext, useContext, useState } from "react";

export const TimerContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useTimerContext = () => {
  return useContext(TimerContext);
};

export const TimerContextProvider = ({ children }) => {
  const [time, setTime] = useState(null);

  return (
    <TimerContext.Provider
      value={{
        time,
        setTime,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};
