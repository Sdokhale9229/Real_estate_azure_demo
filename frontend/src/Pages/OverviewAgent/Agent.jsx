import React from "react";
import DashboardLayout from "../../component/DashboardLayout";
import AgentOverviewCards from "./AgentOverviewCards";
import { Box, Grid, Container, useTheme, useMediaQuery } from "@mui/material";
import EarningOfMonth from "./EarningOfTheMonth/EarningOfMonth";
import RevenueGenerated from "./EarningOfTheMonth/RevenueGenerated";
import TopAgentsCard from "./EarningOfTheMonth/TopAgentsCard";
import RecentAgentStatus from "./RecentAgentStatus";
import RentCollection from "./RentCollection";
import CustomMap from "./CustomMap";
import RecentJoinAgent from "./RecentJoinAgent";
import AgentStatusChart from "./EarningOfTheMonth/MultiAreaChart";
import { useFetchAgentContext } from "./FetchAgentContext";

function Agent() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { isLoading } = useFetchAgentContext();
  
  return (
    <DashboardLayout>
      {isLoading ? (
        <div style={loaderStyles.container}>
          <div style={loaderStyles.content}>
            {/* Animated buildings */}
            <div style={loaderStyles.buildingsContainer}>
              <div style={{...loaderStyles.building, ...loaderStyles.building1}}>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
              </div>
              <div style={{...loaderStyles.building, ...loaderStyles.building2}}>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
              </div>
              <div style={{...loaderStyles.building, ...loaderStyles.building3}}>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
                <div style={loaderStyles.window}></div>
              </div>
            </div>
            
            {/* Floating agent icons */}
            <div style={loaderStyles.agentContainer}>
              <div style={loaderStyles.agent}>👤</div>
              <div style={{...loaderStyles.agent, ...loaderStyles.agent2}}>👥</div>
              <div style={{...loaderStyles.agent, ...loaderStyles.agent3}}>🏢</div>
            </div>
            
            {/* Loading text */}
            <h2 style={loaderStyles.title}>Loading Agent Dashboard</h2>
            <p style={loaderStyles.subtitle}>Gathering agent performance and activity data...</p>
            
            {/* Progress bar */}
            <div style={loaderStyles.progressBar}>
              <div style={loaderStyles.progressFill}></div>
            </div>
          </div>
        </div>
      ) : (
        <Container maxWidth={false} style={{backgroundColor:"white"}} >
          {/* Overview Cards */}
          <Box mb={3}>
            <AgentOverviewCards />
          </Box>
          
          {/* First Row - Three Cards */}
          <Grid container spacing={3} mb={9}>
            <Grid item xs={12} md={5}>
              <EarningOfMonth />
            </Grid>
            <Grid item xs={12} md={4}>
              <RevenueGenerated />
            </Grid>
            <Grid item xs={12} md={3}>
              <TopAgentsCard />
            </Grid>
          </Grid>
          
          {/* Second Row - Charts and Data */}
          <Grid container spacing={3} mb={6}>
            {/* Left Section (Charts and Main Data) */}
            <Grid item xs={12} lg={8}>
              <Grid container spacing={3}>
                <Grid item xs={12} mb={6}>
                  <AgentStatusChart />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RentCollection />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CustomMap />
                </Grid>
              </Grid>
            </Grid>
            
            {/* Right Section (Recent Activity and Join) */}
            <Grid item xs={12} lg={4}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <RecentAgentStatus />
                </Grid>
                <Grid item xs={12}>
                  <RecentJoinAgent />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      )}
    </DashboardLayout>
  );
}

const loaderStyles = {
  container: {
    width: '100%',
    height: '90vh',
    background: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
  },
  content: {
    textAlign: 'center',
    color: '#2d3748',
    padding: '40px',
  },
  buildingsContainer: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: '20px',
    gap: '8px',
  },
  building: {
    backgroundColor: '#f7fafc',
    border: '2px solid #e2e8f0',
    borderRadius: '4px 4px 0 0',
    display: 'flex',
    flexDirection: 'column',
    padding: '8px',
    gap: '4px',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
  },
  building1: {
    width: '40px',
    height: '60px',
    animation: 'buildingGlow 2s ease-in-out infinite',
    animationDelay: '0s',
  },
  building2: {
    width: '35px',
    height: '80px',
    animation: 'buildingGlow 2s ease-in-out infinite',
    animationDelay: '0.5s',
  },
  building3: {
    width: '45px',
    height: '70px',
    animation: 'buildingGlow 2s ease-in-out infinite',
    animationDelay: '1s',
  },
  window: {
    width: '8px',
    height: '8px',
    backgroundColor: '#4299e1',
    borderRadius: '1px',
    animation: 'windowFlicker 1.5s ease-in-out infinite',
  },
  agentContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '30px',
  },
  agent: {
    fontSize: '32px',
    animation: 'agentFloat 3s ease-in-out infinite',
    display: 'inline-block',
  },
  agent2: {
    animationDelay: '1s',
    fontSize: '28px',
  },
  agent3: {
    animationDelay: '2s',
    fontSize: '24px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '600',
    margin: '0 0 10px 0',
    color: '#2d3748',
  },
  subtitle: {
    fontSize: '16px',
    opacity: 0.7,
    margin: '0 0 30px 0',
    fontWeight: '400',
    color: '#4a5568',
  },
  progressBar: {
    width: '300px',
    height: '4px',
    backgroundColor: '#e2e8f0',
    borderRadius: '2px',
    overflow: 'hidden',
    margin: '0 auto',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #4299e1, #63b3ed, #4299e1)',
    borderRadius: '2px',
    animation: 'progressSlide 2s ease-in-out infinite',
  },
};

// Add these CSS animations to your global CSS file or style tag
const styleSheet = document.createElement('style');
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
  
  @keyframes agentFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    25% { transform: translateY(-8px) rotate(1deg); }
    50% { transform: translateY(-4px) rotate(0deg); }
    75% { transform: translateY(-6px) rotate(-1deg); }
  }
  
  @keyframes progressSlide {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(300px); }
  }
`;

if (!document.querySelector('#agent-loader-styles')) {
  styleSheet.id = 'agent-loader-styles';
  document.head.appendChild(styleSheet);
}

export default Agent;