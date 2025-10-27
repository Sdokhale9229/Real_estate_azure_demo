import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

export default function CustomerVisitByDevice() {
  // Fake data for demonstration
  const customerSourcesData = {
    totalCustomers: 12850,
    customerSources: [
      { type: "Direct", count: 5268, percentage: 41 },
      { type: "Referral", count: 3727, percentage: 29 },
      { type: "Social Media", count: 2570, percentage: 20 },
      { type: "Search Engine", count: 1285, percentage: 10 },
    ],
  };

  const data = {
    labels: customerSourcesData.customerSources.map((source) => source.type),
    datasets: [
      {
        data: customerSourcesData.customerSources.map((source) =>
          parseFloat(source.percentage)
        ),
        backgroundColor: ["#8884d8", "#FFDD33", "#82CA9D", "#FF6565"],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: "80%", // Controls the inner radius for the doughnut
    plugins: {
      legend: {
        display: false, // Hides the legend above the chart
      },
    },
  };

  return (
    <Box
      sx={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "24px",
        textAlign: "center",
        border: "1px solid #e0e0e0",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        height: "460px",
      }}
    >
      {/* Header */}
      <Typography
        variant="h6"
        fontWeight="600"
        color="text.primary"
        sx={{ mb: 1 }}
      >
        Customer from Sources
      </Typography>
      <Typography
        variant="body2"
        fontWeight="600"
        color="text.secondary"
        sx={{ mb: 2 }}
      >
        {customerSourcesData.totalCustomers.toLocaleString()} (Total Customers)
      </Typography>

      {/* Circular Chart */}
      <Box
        sx={{
          height: "180px",
          marginBottom: "24px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Doughnut data={data} options={options} />
      </Box>

      {/* Device statistics */}
      <Box>
        {customerSourcesData.customerSources.map((source, index) => (
          <Stack
            key={index}
            direction="row"
            alignItems="center"
            spacing={2}
            sx={{ mb: 2 }}
          >
            <Box
              sx={{
                backgroundColor: data.datasets[0].backgroundColor[index],
                height: "12px",
                width: "12px",
                borderRadius: "50%",
              }}
            />
            <Typography fontWeight="600" color="text.primary" sx={{ flex: 1 }}>
              {source.type}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {source.count.toLocaleString()} ({source.percentage}%)
            </Typography>
            <Box sx={{ flexGrow: 1 }}>
              <Box
                sx={{
                  height: "8px",
                  backgroundColor: "#f0f0f0",
                  borderRadius: "4px",
                  overflow: "hidden",
                  marginLeft: "12px",
                }}
              >
                <Box
                  sx={{
                    height: "100%",
                    width: `${source.percentage}%`,
                    backgroundColor: data.datasets[0].backgroundColor[index],
                  }}
                />
              </Box>
            </Box>
          </Stack>
        ))}
      </Box>
    </Box>
  );
}
