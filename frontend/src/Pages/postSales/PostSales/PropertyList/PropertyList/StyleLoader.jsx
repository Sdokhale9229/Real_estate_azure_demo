import React from "react";
import { Box, Typography } from "@mui/material";
import HomeWorkIcon from "@mui/icons-material/HomeWork";

const StyleLoader = ({ 
  message = "Loading...", 
  gradient = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  showIcon = true,
  loaderType = "pulse" // Options: "pulse", "spin", "dots", "bars"
}) => {
  // Pulse Loader Animation
  const PulseLoader = () => (
    <Box
      style={{
        position: "relative",
        width: "120px",
        height: "120px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Outer Ring */}
      <Box
        style={{
          position: "absolute",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          border: "4px solid rgba(255, 255, 255, 0.2)",
          animation: "pulse 2s ease-in-out infinite",
        }}
      />
      {/* Middle Ring */}
      <Box
        style={{
          position: "absolute",
          width: "90px",
          height: "90px",
          borderRadius: "50%",
          border: "4px solid rgba(255, 255, 255, 0.4)",
          animation: "pulse 2s ease-in-out 0.3s infinite",
        }}
      />
      {/* Inner Ring */}
      <Box
        style={{
          position: "absolute",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          border: "4px solid rgba(255, 255, 255, 0.6)",
          animation: "pulse 2s ease-in-out 0.6s infinite",
        }}
      />
      {/* Center Icon */}
      {showIcon && (
        <HomeWorkIcon
          style={{
            fontSize: "36px",
            color: "#fff",
            zIndex: 1,
            animation: "float 3s ease-in-out infinite",
          }}
        />
      )}
    </Box>
  );

  // Spin Loader Animation
  const SpinLoader = () => (
    <Box
      style={{
        position: "relative",
        width: "100px",
        height: "100px",
      }}
    >
      <Box
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          border: "8px solid rgba(255, 255, 255, 0.1)",
          borderTopColor: "#fff",
          animation: "spin 1s linear infinite",
        }}
      />
      {showIcon && (
        <Box
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <HomeWorkIcon
            style={{
              fontSize: "40px",
              color: "#fff",
            }}
          />
        </Box>
      )}
    </Box>
  );

  // Dots Loader Animation
  const DotsLoader = () => (
    <Box
      style={{
        display: "flex",
        gap: "16px",
        alignItems: "flex-end",
        height: "60px",
      }}
    >
      {[0, 1, 2, 3].map((index) => (
        <Box
          key={index}
          style={{
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            backgroundColor: "#fff",
            animation: `bounce 1.4s ease-in-out ${index * 0.16}s infinite`,
          }}
        />
      ))}
    </Box>
  );

  // Bars Loader Animation
  const BarsLoader = () => (
    <Box
      style={{
        display: "flex",
        gap: "8px",
        alignItems: "center",
        height: "60px",
      }}
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <Box
          key={index}
          style={{
            width: "8px",
            height: "40px",
            backgroundColor: "#fff",
            borderRadius: "4px",
            animation: `bars 1.2s ease-in-out ${index * 0.1}s infinite`,
          }}
        />
      ))}
    </Box>
  );

  const renderLoader = () => {
    switch (loaderType) {
      case "spin":
        return <SpinLoader />;
      case "dots":
        return <DotsLoader />;
      case "bars":
        return <BarsLoader />;
      case "pulse":
      default:
        return <PulseLoader />;
    }
  };

  return (
    <>
      {/* Keyframe Animations */}
      <style>
        {`
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.5;
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          @keyframes bounce {
            0%, 80%, 100% {
              transform: scaleY(0.5);
              opacity: 0.5;
            }
            40% {
              transform: scaleY(1.2);
              opacity: 1;
            }
          }

          @keyframes bars {
            0%, 100% {
              transform: scaleY(0.5);
            }
            50% {
              transform: scaleY(1);
            }
          }

          @keyframes shimmer {
            0% {
              background-position: -200% center;
            }
            100% {
              background-position: 200% center;
            }
          }
        `}
      </style>

      <Box
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          width: "100vw",
          background: gradient,
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 9999,
        }}
      >
        {/* Animated Background Circles */}
        <Box
          style={{
            position: "absolute",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.05)",
            top: "10%",
            left: "10%",
            animation: "float 6s ease-in-out infinite",
          }}
        />
        <Box
          style={{
            position: "absolute",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.05)",
            bottom: "15%",
            right: "15%",
            animation: "float 8s ease-in-out infinite reverse",
          }}
        />
        <Box
          style={{
            position: "absolute",
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.05)",
            top: "60%",
            left: "5%",
            animation: "float 7s ease-in-out infinite",
          }}
        />

        {/* Main Loader Container */}
        <Box
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "32px",
            zIndex: 1,
          }}
        >
          {/* Loader Animation */}
          {renderLoader()}

          {/* Loading Text */}
          <Box
            style={{
              textAlign: "center",
            }}
          >
            <Typography
              style={{
                color: "#fff",
                fontSize: "28px",
                fontWeight: "700",
                marginBottom: "8px",
                letterSpacing: "1px",
              }}
            >
              {message}
            </Typography>
            <Box
              style={{
                width: "200px",
                height: "4px",
                background: "rgba(255, 255, 255, 0.2)",
                borderRadius: "2px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <Box
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  height: "100%",
                  width: "50%",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)",
                  animation: "shimmer 1.5s infinite",
                  backgroundSize: "200% 100%",
                }}
              />
            </Box>
            <Typography
              style={{
                color: "rgba(255, 255, 255, 0.7)",
                fontSize: "14px",
                marginTop: "12px",
                fontWeight: "500",
              }}
            >
              Please wait while we prepare everything...
            </Typography>
          </Box>
        </Box>

        {/* Bottom Brand Text (Optional) */}
        <Box
          style={{
            position: "absolute",
            bottom: "40px",
            textAlign: "center",
          }}
        >
          <Typography
            style={{
              color: "rgba(255, 255, 255, 0.5)",
              fontSize: "12px",
              fontWeight: "500",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Real Estate Portal
          </Typography>
        </Box>
      </Box>
    </>
  );
};

export default StyleLoader;

// ==========================================
// USAGE EXAMPLES
// ==========================================

// Example 1: Basic Usage
// <StyleLoader />

// Example 2: Custom Message
// <StyleLoader message="Loading Property Details..." />

// Example 3: Different Loader Types
// <StyleLoader loaderType="pulse" />
// <StyleLoader loaderType="spin" />
// <StyleLoader loaderType="dots" />
// <StyleLoader loaderType="bars" />

// Example 4: Custom Gradient
// <StyleLoader 
//   gradient="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
// />

// Example 5: Without Icon
// <StyleLoader showIcon={false} />

// Example 6: Full Custom
// <StyleLoader 
//   message="Fetching Data..."
//   loaderType="spin"
//   gradient="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
//   showIcon={true}
// />

// ==========================================
// INTEGRATION IN YOUR COMPONENT
// ==========================================

/*
import StyleLoader from './path/to/StyleLoader';

const PropertyOverview = () => {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <StyleLoader 
        message="Loading Property..."
        loaderType="pulse"
      />
    );
  }

  return (
    // Your component JSX
  );
};
*/