import { createContext, useContext, useState } from "react";
import { bookingSchemaList } from "../constants";

export const BookingMenuContext = createContext();

export const useBookingMenuContext = () => {
  return useContext(BookingMenuContext);
};

export const BookingMenuContextProvider = ({ children }) => {
  const [bookingSchema, setBookingSchema] = useState(bookingSchemaList);

  return (
    <BookingMenuContext.Provider value={{ bookingSchema, setBookingSchema }}>
      {children}
    </BookingMenuContext.Provider>
  );
};
