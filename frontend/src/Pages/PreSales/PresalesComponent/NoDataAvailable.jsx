import React, { useEffect, useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { Box, Typography } from "@mui/material";

const NoDataAvailable = ({ text, width, height, fontSize }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Initialize DotLottie when component mounts
    const dotLottieInstance = new DotLottie({
      autoplay: true,
      loop: true,
      canvas: canvasRef.current, // Attach the DotLottie animation to the canvas
      src: "https://lottie.host/f58ec882-5f69-4d09-beb1-ec9a07363626/0jsU7xmHzv.json", // Your .lottie file URL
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

export default NoDataAvailable;
