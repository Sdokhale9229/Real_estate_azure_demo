import { Typography } from "@mui/material";
import React from "react";

const HeadingWithStar = ({
  fontWeight,
  fontSize,
  starColor,
  text,
  isStar,
  headingColor,
  marginBottom,
}) => {
  return (
    <Typography
      sx={{
        fontSize,
        fontWeight,
        position: "relative",
        width: "max-content",
        color: "black" && headingColor,
        marginBottom,
      }}
    >
      {text}
      {isStar && (
        <span
          style={{
            color: starColor,
            paddingLeft: "2px",
            position: "absolute",
            right: "-10px",
            top: "-3px",
          }}
        >
          *
        </span>
      )}
    </Typography>
  );
};

export default HeadingWithStar;
