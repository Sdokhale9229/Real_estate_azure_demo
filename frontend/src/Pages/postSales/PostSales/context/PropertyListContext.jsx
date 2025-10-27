import { createContext, useContext, useEffect, useState } from "react";

export const PropertyListContext = createContext(); //creating context

export const usePropertyListContext = () => {
  //hook or consumer
  return useContext(PropertyListContext);
};

export const PropertyListContextProvider = ({ children }) => {
  //provider
  const [cityOptions, setCityOptions] = useState([]); // Store selected lead IDs
  const [loading, setLoading] = useState(false);
  const [propertyTypeOptions, setPropertyTypeOptions] = useState([]);
  const [builderOptions, setBuilderOptions] = useState([]);
  const [amenitiesOptions, setAmenitiesOptions] = useState([]);
  const [configurationOptions, setConfigurationOptions] = useState([]);
  const [priceRangeOptions, setPriceRangeOptions] = useState({
    min: "0.00",
    max: "0.00",
  });
  const [propertyList, setPropertyList] = useState([]);
  const [totalPageCount, setTotalPageCount] = useState(0);
  const [currentPageNumber, setCurrentPageNumber] = useState(0);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [noListText, setNoListText] = useState("");

  const fetchBookingList = async () => {
    setLoading(true);
    try {
      const response = await fetch(API.bookingReport);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // console.log("This is my Employee Wise lead results", data);
      setBookingList([...data.data.propertyList]);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingList();
  }, []);

  const fetchBookingListData = async (BookingData) => {
    setLoading(true);
    try {
      const response = await fetch(API.bookingReport, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify({
          ...BookingData,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // console.log("This is my Post lead results", data);
      if (data.statusCode === 404) {
        setNoListText(data.message);
      }
      setBookingTableList([...data.data.data]);
      //   changePage(1);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PropertyListContext.Provider
      value={{
        bookingList,
        setBookingList,
        fetchBookingList,
        loading,
        setLoading,
        fetchBookingListData,
        bookingTableList,
        setBookingTableList,
        currentSelected,
        setCurrentSelected,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        noListText,
        setNoListText,
      }}
    >
      {children}
    </PropertyListContext.Provider>
  );
};
