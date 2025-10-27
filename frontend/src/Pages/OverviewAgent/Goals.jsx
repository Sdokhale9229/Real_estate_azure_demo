import React from "react";
import { Box, Typography, Paper, Skeleton, Stack, Grid } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

// CSS for circular progress
const styles = `
.progress-ring {
  transform: rotate(-90deg);
  transform-origin: 50% 50%;
  transition: all 1.5s ease-in-out;
}

.progress-ring-circle {
  stroke-dasharray: 251.2;
  stroke-dashoffset: 251.2;
  stroke-linecap: round;
  transform-origin: 50% 50%;
  transition: stroke-dashoffset 1.5s ease-in-out;
}

.animate-circle {
  animation: progressAnimation 1.5s ease-out forwards;
}

@keyframes progressAnimation {
  to {
    stroke-dashoffset: var(--stroke-dashoffset);
  }
}

.income-card {
  transition: all 0.3s ease;
}

.income-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
}
`;

const Goals = ({ percentage = 0, incomeFromLastMonth = 0, incomeFromThisMonth = 0 }) => {
  // Calculate the stroke-dashoffset value based on the percentage
  const dashoffset = 251.2 - (251.2 * percentage) / 100;
  
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        bgcolor: "#fff",
        height: "100%",
        overflow: "hidden",
        transition: "transform 0.3s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        },
      }}
    >
      {/* Add the CSS */}
      <style>{styles}</style>
      
      {/* Header */}
      <Box mb={4}>
        <Typography variant="h6" fontWeight={600} color="text.primary">
          Goals
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Monthly progress
        </Typography>
      </Box>
      
      {/* Circular Progress */}
      {!percentage ? (
        <Box display="flex" justifyContent="center" mb={4}>
          <Skeleton variant="circular" width={180} height={180} />
        </Box>
      ) : (
        <Box display="flex" justifyContent="center" mb={4}>
          <Box sx={{ position: "relative", width: 180, height: 180 }}>
            {/* Background circle */}
            <svg width="180" height="180" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="rgba(0,0,0,0.05)"
                strokeWidth="8"
              />
              {/* Progress circle */}
              <circle
                className="progress-ring-circle animate-circle"
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#6860F5"
                strokeWidth="8"
                style={{ "--stroke-dashoffset": dashoffset }}
              />
            </svg>
            
            {/* Percentage text */}
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography 
                variant="h3" 
                fontWeight={700} 
                color="#6860F5"
                sx={{ lineHeight: 1 }}
              >
                {percentage}%
              </Typography>
              <Typography 
                variant="body2" 
                color="text.secondary"
                textAlign="center"
              >
                Achieved
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
      
      {/* Income Statistics */}
      <Grid container spacing={2}>
        {/* Last Month */}
        <Grid item xs={6}>
          <Box
            className="income-card"
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: "rgba(104, 96, 245, 0.04)",
            }}
          >
            {!incomeFromLastMonth ? (
              <>
                <Skeleton variant="text" width={60} height={20} />
                <Skeleton variant="text" width={80} height={30} sx={{ mt: 1 }} />
                <Skeleton variant="text" width={100} height={16} sx={{ mt: 0.5 }} />
              </>
            ) : (
              <>
                <Box 
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    bgcolor: "rgba(104, 96, 245, 0.1)",
                    mb: 1,
                  }}
                >
                  <Typography fontSize={16}>💼</Typography>
                </Box>
                <Typography 
                  variant="h6" 
                  fontWeight={700}
                  color="text.primary"
                >
                  ₹{incomeFromLastMonth}
                </Typography>
                <Typography 
                  variant="caption" 
                  color="text.secondary"
                >
                  From last month
                </Typography>
              </>
            )}
          </Box>
        </Grid>
        
        {/* This Month */}
        <Grid item xs={6}>
          <Box
            className="income-card"
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: "rgba(104, 96, 245, 0.04)",
            }}
          >
            {!incomeFromThisMonth ? (
              <>
                <Skeleton variant="text" width={60} height={20} />
                <Skeleton variant="text" width={80} height={30} sx={{ mt: 1 }} />
                <Skeleton variant="text" width={100} height={16} sx={{ mt: 0.5 }} />
              </>
            ) : (
              <>
                <Stack 
                  direction="row" 
                  spacing={1} 
                  alignItems="center" 
                  mb={1}
                >
                  <Box 
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      bgcolor: "rgba(104, 96, 245, 0.1)",
                    }}
                  >
                    <Typography fontSize={16}>💼</Typography>
                  </Box>
                  <TrendingUpIcon 
                    fontSize="small" 
                    color="success" 
                    sx={{ ml: "auto" }} 
                  />
                </Stack>
                <Typography 
                  variant="h6" 
                  fontWeight={700}
                  color="text.primary"
                >
                  ₹{incomeFromThisMonth}
                </Typography>
                <Typography 
                  variant="caption" 
                  color="text.secondary"
                >
                  For this month
                </Typography>
              </>
            )}
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Goals;