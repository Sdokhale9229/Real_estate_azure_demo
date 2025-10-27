import React, { memo } from "react";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import CustomIcon from "../CustomIcon/CustomIcon";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";

const FlatDataContainer = memo(
  ({
    item,
    height,
    iconContainerBorderRadius,
    activeIndex,
    index,
    setActiveIndex,
  }) => {
    const handleClick = () => {
      setActiveIndex(index);
    };

    return (
      <Box
        height={height}
        bgcolor="white"
        borderRadius="10px"
        display="flex"
        justifyContent="start"
        paddingX={2}
        paddingTop={1}
        alignItems="start"
        flexDirection="column"
        marginBottom={2}
        width="21%"
        fontFamily="Poppins"
        boxShadow="rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset"
        onClick={handleClick}
        sx={{ cursor: "pointer" }}
      >
        <Box
          borderBottom="0.1px solid #000000"
          width="100%"
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          paddingBottom={1.5}
        >
          <Typography
            variant="body1"
            color="black"
            fontSize="18px"
            fontWeight={600}
            fontFamily="Poppins"
          >
            {item.status}
            <span>&nbsp; Flat</span>
          </Typography>
          <CustomIcon
            width="43px"
            height="43px"
            borderRadius={iconContainerBorderRadius}
            bgColor={
              item.status === "Total"
                ? "#6E76E5"
                : item.status === "Booked"
                ? "#FF0000"
                : item.status === "Available"
                ? "#37CD2A"
                : "#858585"
            }
          >
            <ApartmentRoundedIcon sx={{ color: "white" }} />
          </CustomIcon>
        </Box>

        <Box
          display="flex"
          width="100%"
          height="50%"
          justifyContent="center"
          alignItems="center"
        >
          <Typography
            fontSize="25.61px"
            fontWeight="600"
            fontFamily="Poppins"
            color="#000000"
          >
            {item.count}
          </Typography>
        </Box>
      </Box>
    );
  },
  (prevProps, nextProps) =>
    prevProps.item === nextProps.item &&
    prevProps.height === nextProps.height &&
    prevProps.activeIndex === nextProps.activeIndex &&
    prevProps.index === nextProps.index
);

export default FlatDataContainer;
