import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";
import { 
  Box, 
  Typography, 
  Grid, 
  Paper, 
  Skeleton,
  Stack,
  Chip,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { useFetchAgentContext } from "../FetchAgentContext";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export default function AgentStatusChart() {
  const { loading, multiAreaChart, performance } = useFetchAgentContext();

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          boxWidth: 12,
          usePointStyle: true,
          pointStyle: "circle",
          padding: 20,
          font: {
            size: 12,
            family: "'Poppins', sans-serif",
          },
        },
      },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        titleColor: "#333",
        bodyColor: "#666",
        borderColor: "rgba(0, 0, 0, 0.1)",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || "";
            if (label) {
              label += ": ";
            }
            if (context.raw !== null) {
              label += new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(context.raw);
            }
            return label;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(0, 0, 0, 0.05)",
          drawBorder: false,
        },
        ticks: {
          callback: function (value) {
            return "₹" + value;
          },
          stepSize: 20,
          font: {
            size: 11,
          },
        },
      },
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
    elements: {
      line: {
        tension: 0.4,
      },
      point: {
        radius: 4,
        hoverRadius: 6,
        borderWidth: 2,
      },
    },
    interaction: {
      mode: "index",
      intersect: false,
    },
    animation: {
      duration: 1000,
    },
  };

  // Status card component to avoid repetition
  const StatusCard = ({ title, value, trend, isLoading }) => (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        textAlign: "center",
        borderRadius: 2,
        border: "1px solid rgba(0,0,0,0.08)",
        bgcolor: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
        transition: "transform 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 16px rgba(0,0,0,0.08)",
        },
      }}
    >
      {isLoading ? (
        <>
          <Skeleton variant="text" width="60%" height={24} sx={{ mx: "auto", mb: 1 }} />
          <Skeleton variant="rectangular" width="80%" height={36} sx={{ mx: "auto" }} />
        </>
      ) : (
        <>
          <Typography 
            variant="body2" 
            color="text.secondary"
            mb={1}
          >
            {title}
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            justifyContent="center"
          >
            <Typography 
              variant="h6" 
              fontWeight={700}
              sx={{ fontSize: { xs: '18px', sm: '20px' } }}
            >
              ₹{value}
              {title === "This Year" ? "M" : ""}
            </Typography>
            {trend && (
              <Chip
                size="small"
                icon={<TrendingUpIcon fontSize="small" />}
                label={trend}
                color="success"
                variant="outlined"
                sx={{ 
                  height: 22, 
                  "& .MuiChip-icon": { fontSize: 14, color: "inherit", ml: 0.5 },
                  "& .MuiChip-label": { px: 0.5, fontSize: 11, fontWeight: 600 },
                }}
              />
            )}
          </Stack>
        </>
      )}
    </Paper>
  );

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        bgcolor: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        overflow: "hidden",
        height: "100%",
      }}
    >
      <Typography
        variant="h6"
        fontWeight={600}
        color="text.primary"
        mb={3}
      >
        Agent Performance
      </Typography>

      {/* Status Cards */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={4}>
          <StatusCard
            title="Today"
            value={performance?.today || 0}
            isLoading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatusCard
            title="This Month"
            value={performance?.this_month || 0}
            trend="0.2%"
            isLoading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatusCard
            title="This Year"
            value={performance?.this_year || 0}
            trend="0.1%"
            isLoading={loading}
          />
        </Grid>
      </Grid>

      {/* Multi Area Chart */}
      <Box 
        sx={{ 
          width: "100%", 
          height: 300,
          mt: 2,
          position: "relative",
        }}
      >
        {loading ? (
          <Skeleton
            variant="rectangular"
            width="100%"
            height="100%"
            sx={{ borderRadius: 2 }}
          />
        ) : (
          <Line data={multiAreaChart} options={options} />
        )}
      </Box>
    </Paper>
  );
}