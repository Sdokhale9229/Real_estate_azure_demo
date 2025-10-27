import { createContext, useState } from "react";

const FilterContext = createContext();

const FilterProvider = ({ children }) => {
  const [isFiltered, setIsFiltered] = useState(false);
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [bedrooms, setBedrooms] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [areaRange, setAreaRange] = useState([0, 10000]);
  const [accessibilityFeatures, setAccessibilityFeatures] = useState([]);

  const handleFilterChange = (filterName, value) => {
    // console.log(filterName);
    switch (filterName) {
      case "location":
        setLocation(value);
        break;
      case "propertyType":
        setPropertyType(value);
        break;
      case "searchQuery":
        setSearchQuery(value);
        break;
      case "bedrooms":
        setBedrooms(value);
        break;
      case "priceRange":
        setPriceRange(value);
        break;
      case "areaRange":
        setAreaRange(value);
        break;
      case "accessibilityFeatures":
        setAccessibilityFeatures(value);
        break;
      case "submit":
        // console.log("inside the submit");
        setIsFiltered(true);
        break;
      case "reset":
        setIsFiltered(false);
        break;
      default:
        break;
    }
  };

  return (
    <FilterContext.Provider
      value={{
        location,
        propertyType,
        searchQuery,
        bedrooms,
        priceRange,
        areaRange,
        accessibilityFeatures,
        handleFilterChange,
        isFiltered,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export { FilterContext };
export default FilterProvider;
