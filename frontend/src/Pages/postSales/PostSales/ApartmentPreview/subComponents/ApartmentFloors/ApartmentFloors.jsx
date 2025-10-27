import React, { useEffect, useRef, useCallback } from "react";
import ApartmentFloor from "../ApartmentFloor/ApartmentFloor";
import { useApartmentsContext } from "../../context/ApartmentContext";
import { useCurrentScrollingWing } from "../../context/CurrentScrollingWingContext";
import { Box } from "@mui/material";
import { useSelector } from "react-redux";
import { getCurrentProperty } from "../../../../../../redux/slices/property.slice";

const ApartmentFloors = ({ wing }) => {
  const { apartments } = useApartmentsContext();
  const { currentScrollWing, setCurrentScrollWing } = useCurrentScrollingWing();
  const wingRefs = useRef([]);
  const containerRef = useRef(null); // Ref for the scrollable container
  const selectedProperty = useSelector(getCurrentProperty);

  console.log("Wing : ", wing);

  const handleScroll = useCallback(() => {
    let newWing = null;

    wingRefs.current.forEach((section) => {
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
          newWing = section.getAttribute("data-name");
        }
      }
    });

    if (newWing && newWing !== currentScrollWing) {
      setCurrentScrollWing(newWing);
    }
  }, [currentScrollWing, setCurrentScrollWing]);

  useEffect(() => {
    const container = containerRef.current;

    if (container) {
      container.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, [handleScroll]);

  return (
    <div
      ref={containerRef} // Attach the ref to the scrollable container
      style={{
        display: "flex",
        padding: "20px",
        flexDirection: "column",
        gap: "10px",
        // overflowY: "auto",
        // maxHeight: "83.5%",
      }}
    >
      {wing.floors &&
        Object.entries(wing.floors).map(([floorNumber, floorData], index) => (
          <Box
           
            key={floorNumber}
            data-name={wing.name} // Add `data-name` for identifying sections
            ref={(el) => (wingRefs.current[index] = el)} // Track refs for each floor
          >
            <ApartmentFloor
              flats={floorData.flats}
              floorNumber={floorData.floorNumber}
              wingId={wing.wingID}
            />
          </Box>
        ))}
    </div>
  );
};

export default React.memo(ApartmentFloors);
