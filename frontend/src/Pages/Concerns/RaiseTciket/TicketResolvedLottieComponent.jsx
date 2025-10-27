import React from "react";
import { useEffect, useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";

const TicketResolvedLottieComponent = ({ text }) => {
  const canvasRef = useRef(null);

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
    <div>
      <canvas
        ref={canvasRef}
        id="dotlottie-canvas"
        style={{ width: "300px", height: "300px" }}
      ></canvas>
      <div
        style={{
          // position: "absolute",
          // top: "50%",
          // left: "50%",
          // transform: "translate(-50%, -50%)",
          color: "black",
          fontSize: "25px",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export default TicketResolvedLottieComponent;
