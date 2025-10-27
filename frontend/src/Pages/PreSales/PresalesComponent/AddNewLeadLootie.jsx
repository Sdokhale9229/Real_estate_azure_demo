import React, { useEffect, useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { Box, Typography } from "@mui/material";

const AddNewLeadLottie = ({ text, width, height, fontSize, src }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Initialize DotLottie when component mounts
    const dotLottieInstance = new DotLottie({
      autoplay: true,
      loop: true,
      canvas: canvasRef.current, // Attach the DotLottie animation to the canvas
      src: src, // Your .lottie file URL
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
    </Box>
  );
};

export default AddNewLeadLottie;
