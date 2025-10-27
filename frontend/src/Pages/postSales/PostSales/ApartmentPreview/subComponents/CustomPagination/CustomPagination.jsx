import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Pagination from "@mui/material/Pagination";
import useCurrentWing from "../../hooks/useCurrentWing";
import { useApartmentsCountContext } from "../../context/ApartmentsCountContext";
import { useApartmentsContext } from "../../context/ApartmentContext";
import { useCurrentApartmentsContext } from "../../context/CurrentApartmentContext";
import useWidth from "../../hooks/useWidth";

const CustomPagination = ({ position, padding, paginationColor }) => {
  const { handleWingChange } = useCurrentWing();
  const { totalApartmentCountDetails } = useApartmentsCountContext();
  const { apartments } = useApartmentsContext();
  const { currentWing } = useCurrentApartmentsContext();
  const width = useWidth();

  return (
    <Box
      position={position || "relative"}
      display={"flex"}
      // border={2}
      p={0}
      // bottom={width === "xs" || width === "sm" ? "-90px" : "-55px"}
      direction="row"
      justifyContent={
        width === "xs" || width === "sm" ? "center" : "space-between"
      }
      alignItems="center"
      width="97%"
      padding={padding || 1}
      spacing={1}
      paddingX={2}
    >
      {totalApartmentCountDetails && (
        <Typography variant="body1">
          Showing: {currentWing.totalFlatNumber[0].number} out of{" "}
          {totalApartmentCountDetails.flats}
        </Typography>
      )}
      <Pagination
        count={apartments.length}
        page={currentWing.id || 1}
        onChange={handleWingChange}
        color={paginationColor || "primary"}
      />
    </Box>
  );
};

export default CustomPagination;
