import { createContext, useContext, useState } from "react";

export const ParkingContext = createContext();

export const useParkingContext = () => {
    return useContext(ParkingContext);
};

export const ParkingContextProvider = ({ children }) => {
    const [parkingGroups, setParkingGroups] = useState([]);
    return (
        <ParkingContext.Provider value={{parkingGroups, setParkingGroups}}>
            {children}
        </ParkingContext.Provider>
    );
};



