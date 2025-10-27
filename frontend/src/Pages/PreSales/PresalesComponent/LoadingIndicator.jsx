import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

/**
 * LoadingIndicator component displays a centered loading spinner with optional text
 *
 * @param {Object} props
 * @param {string} [props.message="Loading leads..."] - Custom loading message
 * @param {number} [props.size=40] - Size of the circular progress indicator
 * @param {string} [props.color="#6E76E5"] - Color of the spinner matching app theme
 * @returns {JSX.Element} Loading indicator component
 */
function LoadingIndicator({
  message = "Loading leads...",
  size = 40,
  color = "#6E76E5",
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 4,
        minHeight: "200px",
        backgroundColor: "#FFFFFF",
        borderRadius: 1,
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.05)",
        margin: "16px 0",
      }}
    >
      <CircularProgress size={size} thickness={4} sx={{ color: color }} />
      <Typography
        variant="body1"
        sx={{
          mt: 2,
          color: "#858585",
          fontWeight: "500",
        }}
      >
        {message}
      </Typography>
    </Box>
  );
}

export default LoadingIndicator;
