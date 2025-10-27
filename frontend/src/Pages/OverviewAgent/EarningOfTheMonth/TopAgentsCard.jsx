import React from "react";
import { Box, Typography, IconButton, Paper } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import API from "../../../call_api/BaseURL";

const TopAgentsCard = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        height: "100%",
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.3)), url(${`${API.assetPath}assets/images/indianmenimage.png`})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        transition: "transform 0.3s",
        "&:hover": {
          transform: "scale(1.02)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
          "& .overlay-card": {
            transform: "translateY(-5px)",
          },
          "& .cta-button": {
            backgroundColor: "#5048e5",
          },
        },
      }}
    >
      {/* Content Overlay */}
      <Box
        className="overlay-card"
        sx={{
          position: "absolute",
          bottom: "20px",
          left: "20px",
          right: "20px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
          borderRadius: "16px",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          transition: "transform 0.3s ease",
        }}
      >
        <Typography
          sx={{
            color: "#333",
            fontSize: { xs: "13px", sm: "15px" },
            fontWeight: "500",
            lineHeight: 1.6,
          }}
        >
          The top-rated agents
          <br />
          to help you buy or
          <br />
          sell your home
        </Typography>
        <IconButton
          className="cta-button"
          sx={{
            backgroundColor: "#6860F5",
            color: "#FFF",
            borderRadius: "50%",
            width: "44px",
            height: "44px",
            transition: "all 0.2s ease",
            boxShadow: "0 4px 12px rgba(104, 96, 245, 0.3)",
            "&:hover": {
              backgroundColor: "#5048e5",
              transform: "translateX(3px)",
            },
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
      
      {/* Top badge */}
      <Box
        sx={{
          position: "absolute",
          top: "20px",
          right: "20px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          borderRadius: "20px",
          padding: "6px 12px",
          backdropFilter: "blur(5px)",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: "600",
            color: "#6860F5",
          }}
        >
          TOP PERFORMERS
        </Typography>
      </Box>
    </Paper>
  );
};

export default TopAgentsCard;