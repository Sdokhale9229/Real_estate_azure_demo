import React from "react";
import {
  Box,
  Grid,
  Typography,
  LinearProgress,
  Skeleton,
  Stack,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import { useFetchCustomerContext } from "./FetchCustomerContext";

// Helper function moved outside to avoid recreation on each render
const getProgress = (totalCustomers, goal) => (totalCustomers / goal) * 100;

// Extracted card component for better reusability
const CustomerCard = ({ card }) => {
  const isNegativeGrowth = card.todayGrowth < 0;
  const growthColor = isNegativeGrowth ? "error.main" : "success.main";

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
        bgcolor: "white",
        height: 200,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header Section */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
      >
        {/* City Info */}
        <Box>
          <img
            src={card.image}
            style={{ height: 40, marginBottom: 4 }}
            alt={card.city}
          />
          <Typography variant="h6" fontWeight="bold">
            {card.city}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ₹ {card.monthlyIncome.toLocaleString()} Per Month
          </Typography>
        </Box>

        {/* Growth Indicator */}
        <Box textAlign="right">
          <Typography variant="body2" color="text.secondary">
            Today
          </Typography>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            {isNegativeGrowth ? (
              <TrendingDownIcon sx={{ color: growthColor, fontSize: 18 }} />
            ) : (
              <TrendingUpIcon sx={{ color: growthColor, fontSize: 18 }} />
            )}
            <Typography fontWeight="bold" sx={{ color: growthColor }}>
              {isNegativeGrowth ? card.todayGrowth : `+${card.todayGrowth}`}
            </Typography>
          </Stack>
        </Box>
      </Stack>

      {/* Progress Section - pushed to bottom with mt:auto */}
      <Box sx={{ mt: "auto" }}>
        <Typography variant="body2" color="text.secondary">
          Total Customer
        </Typography>
        <LinearProgress
          variant="determinate"
          value={getProgress(card.totalCustomers, card.goal)}
          sx={{
            height: 8,
            borderRadius: 1,
            bgcolor: "#E0E0E0",
            my: 1,
          }}
        />
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" fontWeight="bold">
            {card.totalCustomers.toLocaleString()}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Goal: {card.goal.toLocaleString()}
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
};

// Separate skeleton component for better organization
const SkeletonCard = () => (
  <Box
    sx={{
      p: 2,
      borderRadius: 2,
      boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
      bgcolor: "white",
      height: 200,
      display: "flex",
      flexDirection: "column",
      gap: 1,
    }}
  >
    <Skeleton variant="rectangular" height={40} width={40} />
    <Skeleton variant="text" width="80%" />
    <Skeleton variant="text" width="60%" />
    <Skeleton variant="rectangular" height={8} width="100%" />
    <Skeleton variant="text" width="40%" />
  </Box>
);

export default function CitiesAndPropertyInvestor() {
  const { cardData, loading } = useFetchCustomerContext();
  // Keep console log for debugging as in original code
  console.log("kya mila bata-", cardData);

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={2}>
        Customer
      </Typography>

      <Grid container spacing={2}>
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={`skeleton-${index}`}>
                <SkeletonCard />
              </Grid>
            ))
          : cardData?.map((card, index) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={`card-${card.city}-${index}`}
              >
                <CustomerCard card={card} />
              </Grid>
            ))}
      </Grid>
    </Box>
  );
}
