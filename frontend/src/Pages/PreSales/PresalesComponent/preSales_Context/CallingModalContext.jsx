import { createContext, useContext, useState } from "react";

export const CallingModalContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCallingModalContext = () => {
  return useContext(CallingModalContext);
};

export const CallingModalContextProvider = ({ children }) => {
  const [isCallingModalOpen, setIsCallingModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCallingModalOpen = () => {
    setIsCallingModalOpen(true);
  };

  const handleCallingModalClose = () => {
    setIsCallingModalOpen(false);
    setIsModalOpen(true);
  };

  return (
    <CallingModalContext.Provider
      value={{
        isCallingModalOpen,
        setIsCallingModalOpen,
        handleCallingModalOpen,
        handleCallingModalClose,
        isModalOpen,
        setIsModalOpen,
      }}
    >
      {children}
    </CallingModalContext.Provider>
  );
};
