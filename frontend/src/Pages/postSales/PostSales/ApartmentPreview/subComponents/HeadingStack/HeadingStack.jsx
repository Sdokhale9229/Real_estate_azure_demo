import { Box, Typography } from "@mui/material";
import React from "react";

const HeadingStack = ({
  gridPadding,
  mainHeadingVariant,
  subHeadingVariant,
  subHeadingFontWeight,
  subHeadingFontSize,
  subHeadingColor,
  heading,
  subHeading,
  headingFontSize,
  width,
}) => {
  return (
    <Box padding={gridPadding} sx={{ width: width }}>
      <Typography
        variant={mainHeadingVariant}
        fontSize={headingFontSize}
        fontWeight={"600"}
        component="h2"
      >
        {heading}
      </Typography>
      <Typography
        component={subHeadingVariant}
        fontWeight={subHeadingFontWeight}
        fontSize={subHeadingFontSize}
        color={subHeadingColor}
      >
        {subHeading}
      </Typography>
    </Box>
  );
};

export default HeadingStack;
