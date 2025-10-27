import DashboardLayout from "./DashboardLayout";
import SummaryOfLeads from "./SummaryOfLeads";
import TotalLeadsAndSalesActivity from "./TotalLeadsAndSalesActivity";
import TopLeadsAndLeadsbyCountry from "./TopLeadsAndLeadsbyCountry";
import { useAnalyticsContext } from "../Pages/context/AnalyticContext";

export default function DashboardContent() {
  const { loading } = useAnalyticsContext();

  return (
    <DashboardLayout>
      {loading ? (
        <div style={loaderStyles.container}>
          <div style={loaderStyles.content}>
            {/* Animated buildings */}
            <div style={loaderStyles.buildingsContainer}>
              <div
                style={{ ...loaderStyles.building, ...loaderStyles.building1 }}
              >
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
              </div>
              <div
                style={{ ...loaderStyles.building, ...loaderStyles.building2 }}
              >
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
              </div>
              <div
                style={{ ...loaderStyles.building, ...loaderStyles.building3 }}
              >
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
              </div>
            </div>

            {/* Spinning house icon */}
            <div style={loaderStyles.houseContainer}>
              <div style={loaderStyles.house}>🏡</div>
            </div>

            {/* Loading text */}
            {/* <h2 style={loaderStyles.title}>Loading Your Real Estate Dashboard</h2>
            <p style={loaderStyles.subtitle}>Analyzing market trends and lead data...</p> */}

            {/* Progress bar */}
            <div style={loaderStyles.progressBar}>
              <div style={loaderStyles.progressFill}></div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <SummaryOfLeads />
          <TotalLeadsAndSalesActivity />
          <TopLeadsAndLeadsbyCountry />
        </>
      )}
    </DashboardLayout>
  );
}

const loaderStyles = {
  container: {
    width: "100%",
    height: "90vh",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "400px",
  },
  content: {
    textAlign: "center",
    color: "#2d3748",
    padding: "40px",
  },
  buildingsContainer: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    marginBottom: "30px",
    gap: "8px",
  },
  building: {
    backgroundColor: "#f7fafc",
    border: "2px solid #e2e8f0",
    borderRadius: "4px 4px 0 0",
    display: "flex",
    flexDirection: "column",
    padding: "8px",
    gap: "4px",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
  },
  building1: {
    width: "40px",
    height: "60px",
    animation: "buildingGlow 2s ease-in-out infinite",
    animationDelay: "0s",
  },
  building2: {
    width: "35px",
    height: "80px",
    animation: "buildingGlow 2s ease-in-out infinite",
    animationDelay: "0.5s",
  },
  building3: {
    width: "45px",
    height: "70px",
    animation: "buildingGlow 2s ease-in-out infinite",
    animationDelay: "1s",
  },
  window: {
    width: "8px",
    height: "8px",
    backgroundColor: "#4299e1",
    borderRadius: "1px",
    animation: "windowFlicker 1.5s ease-in-out infinite",
  },
  houseContainer: {
    marginBottom: "20px",
  },
  house: {
    fontSize: "48px",
    animation: "houseFloat 3s ease-in-out infinite",
    display: "inline-block",
  },
  title: {
    fontSize: "28px",
    fontWeight: "600",
    margin: "0 0 10px 0",
    color: "#2d3748",
  },
  subtitle: {
    fontSize: "16px",
    opacity: 0.7,
    margin: "0 0 30px 0",
    fontWeight: "400",
    color: "#4a5568",
  },
  progressBar: {
    width: "300px",
    height: "4px",
    backgroundColor: "#e2e8f0",
    borderRadius: "2px",
    overflow: "hidden",
    margin: "0 auto",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #4299e1, #63b3ed, #4299e1)",
    borderRadius: "2px",
    animation: "progressSlide 2s ease-in-out infinite",
  },
};

// Add these CSS animations to your global CSS file or style tag
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes buildingGlow {
    0%, 100% { 
      transform: translateY(0); 
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    }
    50% { 
      transform: translateY(-5px); 
      box-shadow: 0 8px 20px rgba(66, 153, 225, 0.2);
    }
  }
  
  @keyframes windowFlicker {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }
  
  @keyframes houseFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    25% { transform: translateY(-10px) rotate(2deg); }
    75% { transform: translateY(-5px) rotate(-2deg); }
  }
  
  @keyframes progressSlide {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(300px); }
  }
`;

if (!document.querySelector("#real-estate-loader-styles")) {
  styleSheet.id = "real-estate-loader-styles";
  document.head.appendChild(styleSheet);
}
