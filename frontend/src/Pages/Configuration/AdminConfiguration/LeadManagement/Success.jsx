import React, { useEffect, useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";
import { Box, Typography } from "@mui/material";
import { useWidthContext } from "../../../../context/widthContext";

const Success = () => {
  const canvasRef = useRef(null);
  const { screenWidth } = useWidthContext();

  useEffect(() => {
    // Initialize DotLottie when component mounts
    const dotLottieInstance = new DotLottie({
      autoplay: true,
      loop: true, // Start with looping
      canvas: canvasRef.current, // Attach the DotLottie animation to the canvas
      src: "https://lottie.host/6582c2eb-f3c0-439c-832e-fecef5eab7ac/lYyaaw5o2J.json", // Your .lottie file URL
    });

    // Set a timeout to stop the animation after 3 seconds
    const timer = setTimeout(() => {
      dotLottieInstance.setLoop(false); // Disable looping
      dotLottieInstance.stop(); // Stop the animation
    }, 3000);

    // Cleanup: Destroy the DotLottie instance and clear the timer when the component unmounts
    return () => {
      clearTimeout(timer);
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
       Leads Downloaded Successfully
      </canvas>
      <Typography variant={screenWidth < 600 ? "h6" : "h6"} sx={{ mb: "1rem" }}>
      Leads Downloaded Successfully
      </Typography>
    </Box>
  );
};

export default Success;
