import React, { useEffect, useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { Box, Typography } from "@mui/material";
import { useWidthContext } from "../../context/widthContext";

const ChannelPartnerDeletedPage = () => {
  const canvasRef = useRef(null);
  const { screenWidth, setScreenWidth } = useWidthContext();

  useEffect(() => {
    // Initialize DotLottie when component mounts
    const dotLottieInstance = new DotLottie({
      autoplay: true,
      loop: true,
      canvas: canvasRef.current, // Attach the DotLottie animation to the canvas
      src: "https://lottie.host/6582c2eb-f3c0-439c-832e-fecef5eab7ac/lYyaaw5o2J.json", // Your .lottie file URL
    });

    // Cleanup: Destroy the DotLottie instance when the component unmounts
    return () => {
      dotLottieInstance.destroy();
    };
  }, []);
  return (
    <Box
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      flexDirection={"column"}
    >
      <canvas
        ref={canvasRef}
        id="dotlottie-canvas"
        style={{ width: "200px", height: "200px" }}
      >
        Submitted Successfully
      </canvas>
      <Typography variant={screenWidth < 600 ? "h6" : "h6"} sx={{ mb: "1rem" }}>
        Broker Deleted Successfully
      </Typography>
    </Box>
  );
};

export default ChannelPartnerDeletedPage;
