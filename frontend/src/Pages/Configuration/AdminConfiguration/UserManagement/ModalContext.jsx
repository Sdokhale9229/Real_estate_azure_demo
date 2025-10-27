import { createContext, useContext, useEffect, useState } from "react";

export const ModalContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useModalContext = () => {
  return useContext(ModalContext);
};

export const ModalContextProvider = ({ children }) => {
  const [selectedRow, setSelectedRow] = useState();
  const [isEditing, setIsEditing] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [cardData, setCardData] = useState([]);
const [open, setOpen] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        selectedRow, setSelectedRow,isEditing, setIsEditing,open, setOpen,tableData, setTableData, cardData, setCardData
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};