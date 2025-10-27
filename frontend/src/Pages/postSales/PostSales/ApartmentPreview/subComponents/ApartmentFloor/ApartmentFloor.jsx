import React, { memo, useMemo } from "react";
import { Divider, Box, Stack, Typography } from "@mui/material";
import CustomIcon from "../CustomIcon/CustomIcon";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import AccountMenu from "../ApartmentMenu/ApartmentMenu";

// Helper function for ordinal suffixes
const addOrdinalSuffix = (number) => {
  const remainder10 = number % 10;
  const remainder100 = number % 100;

  if (remainder10 === 1 && remainder100 !== 11) return `${number}st`;
  if (remainder10 === 2 && remainder100 !== 12) return `${number}nd`;
  if (remainder10 === 3 && remainder100 !== 13) return `${number}rd`;
  return `${number}th`;
};

// ApartmentFloor Component
const ApartmentFloor = ({ flats, floorNumber, wingId }) => {
  console.log(flats);
  // Memoized floor label to avoid recalculating
  const floorLabel = useMemo(
    () => addOrdinalSuffix(floorNumber),
    [floorNumber]
  );

  return (
    <Box width="100%">
      <Typography fontSize={16} sx={{ fontWeight: "lighter" }}>
        {floorLabel} - Floor
      </Typography>
      <Divider sx={{ my: "0.5rem" }} />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          flexWrap: "wrap",
          gap: "2rem",
        }}
      >
        {flats.map((flat) => (
          <FlatItem key={flat.flatNumber} flat={flat} wingId={wingId} />
        ))}
      </Box>

      <Divider sx={{ my: "1rem" }} />
    </Box>
  );
};

// Extracted FlatItem Component
const FlatItem = memo(({ flat, wingId }) => {
  console.log("Wing ID : ", wingId);
  const statusColor = useMemo(() => {
    switch (flat.status) {
      case "Available":
        return "green";
      case "Booked":
        return "red";
      case "Blocked":
        return "grey";
      case "On Rent Booked":
        return "#D91656";
      default:
        return "#15B392";
    }
  }, [flat.status]);

  return (
    <Stack direction="column" sx={{ position: "relative" }}>
      <CustomIcon>
        <ApartmentRoundedIcon
          sx={{
            fontSize: "2rem",
            color: statusColor,
            width: "56px",
            height: "56px",
          }}
        />
        <AccountMenu flat={flat} wingId={wingId} />
      </CustomIcon>
      <Typography
        sx={{
          fontSize: "0.7rem",
        }}
      >
        Flat No. - {flat.flatNumber}
      </Typography>
    </Stack>
  );
});

export default memo(ApartmentFloor);
