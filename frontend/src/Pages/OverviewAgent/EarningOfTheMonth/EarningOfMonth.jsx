import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  FormControl,
  Skeleton,
  Paper,
  useTheme,
} from "@mui/material";
import { Line } from "react-chartjs-2";
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { useFetchAgentContext } from "../FetchAgentContext";

// Register Chart.js components
Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title, 
  Tooltip,
  Legend,
  Filler
);

const EarningOfMonth = () => {
  const theme = useTheme();
  const { monthlyData, yearlyData, isloading } = useFetchAgentContext();
  const [data, setData] = useState({
    referral: 0,
    socialMedia: 0,
    websiteEnquiry: 0,
    direct: 0,
    chartData: [0, 0, 0, 0],
  });

  // Update data when fetched data changes
  useEffect(() => {
    setData(monthlyData);
  }, [monthlyData]);

  const sourceLabels = ["Referral", "Social Media", "Website Enquiry", "Direct"];
  const sourceValues = [data.referral, data.socialMedia, data.websiteEnquiry, data.direct];
  
  // Define gradient for chart
  const getGradient = (ctx) => {
    if (!ctx) return null;
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(104, 104, 246, 0.4)');
    gradient.addColorStop(1, 'rgba(104, 104, 246, 0.0)');
    return gradient;
  };

  const chartData = {
    labels: sourceLabels,
    datasets: [
      {
        label: "Leads Sources",
        data: data.chartData,
        borderColor: "#6868f6",
        backgroundColor: function(context) {
          const chart = context.chart;
          const {ctx, chartArea} = chart;
          if (!chartArea) return null;
          return getGradient(ctx);
        },
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#6868f6",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          drawBorder: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#333',
        bodyColor: '#666',
        borderColor: 'rgba(0, 0, 0, 0.1)',
        borderWidth: 1,
        padding: 10,
        boxPadding: 5,
        usePointStyle: true,
        bodyFont: {
          size: 12,
        },
        titleFont: {
          size: 14,
          weight: 'bold',
        },
      },
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    animation: {
      duration: 1000,
    },
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        height: "100%",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        bgcolor: "#fff",
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h6" fontWeight={600} color="text.primary">
          Leads from Different Sources
        </Typography>
        <FormControl size="small">
          {isloading ? (
            <Skeleton variant="text" width={100} height={40} />
          ) : (
            null /* Dropdown removed as commented in original code */
          )}
        </FormControl>
      </Box>
      
      <Box sx={{ height: 280, mb: 3 }}>
        {isloading || !data.chartData ? (
          <Skeleton variant="rectangular" width="100%" height={280} sx={{ borderRadius: 1 }} />
        ) : (
          <Line data={chartData} options={chartOptions} />
        )}
      </Box>
      
      <Grid container spacing={2}>
        {sourceLabels.map((label, index) => (
          <Grid item xs={6} sm={3} key={index}>
            {isloading ? (
              <Box sx={{ textAlign: "center" }}>
                <Skeleton variant="text" width="80%" height={30} sx={{ mx: "auto" }} />
                <Skeleton variant="text" width="60%" height={20} sx={{ mx: "auto" }} />
              </Box>
            ) : (
              <Box
                sx={{
                  textAlign: "center",
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: index === 0 ? 'rgba(104, 104, 246, 0.08)' : 'transparent',
                  transition: 'all 0.2s',
                  '&:hover': {
                    bgcolor: 'rgba(104, 104, 246, 0.08)',
                    transform: 'translateY(-2px)',
                  }
                }}
              >
                <Typography 
                  fontWeight={600} 
                  color="text.primary"
                  sx={{ fontSize: { xs: 14, sm: 16 } }}
                >
                  {label}
                </Typography>
                <Typography 
                  fontWeight={700} 
                  color="primary.main"
                  sx={{ fontSize: { xs: 16, sm: 20 }, mt: 0.5 }}
                >
                  {sourceValues[index]}k
                </Typography>
              </Box>
            )}
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

export default EarningOfMonth;