import React, { useEffect, useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { Box, Typography } from "@mui/material";

const LogoutLogo = ({ text, width, height, fontSize }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Initialize DotLottie when component mounts
    const dotLottieInstance = new DotLottie({
      autoplay: true,
      loop: true,
      canvas: canvasRef.current, // Attach the DotLottie animation to the canvas
      src: "https://lottie.host/30c28e17-2e88-42f4-9f11-f321adcf4ae6/ZgclLr9pJC.lottie", // Your .lottie file URL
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
        style={{ width: width || "200px", height: height || "200px" }}
      ></canvas>
      <Typography
        variant={"h6"}
        sx={{ color: "gray" }}
        fontSize={fontSize || "16px"}
      >
        {text}
      </Typography>
    </Box>
  );
};

export default LogoutLogo;
