import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

export const SideBarContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useSideBarContext = () => {
  return useContext(SideBarContext);
};

export const SideBarContextProvider = ({ children }) => {
  const [isSidebarClosed, setIsSidebarClosed] = useState(true);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const sidebarRef = useRef();
  const [openDialog, setOpenDialog] = useState(false);
  const [openSubSubMenu, setOpenSubSubMenu] = useState(null);
  const [lock, setLock] = useState(false);

  return (
    <SideBarContext.Provider
      value={{
        isSidebarClosed,
        setIsSidebarClosed,
        openSubMenu,
        setOpenSubMenu,
        sidebarRef,
        openDialog,
        setOpenDialog,
        openSubSubMenu,
        setOpenSubSubMenu,
        lock,
        setLock,
      }}
    >
      {children}
    </SideBarContext.Provider>
  );
};
