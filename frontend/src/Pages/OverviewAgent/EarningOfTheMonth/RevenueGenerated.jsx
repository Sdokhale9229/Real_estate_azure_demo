import React from "react";
import { 
  Box, 
  Typography, 
  Grid, 
  LinearProgress, 
  Skeleton, 
  Paper,
  Stack,
  Divider
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { useFetchAgentContext } from "../FetchAgentContext";

const RevenueGenerated = () => {
  const { isLoading, revenue } = useFetchAgentContext();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        bgcolor: "#fff",
        height: "100%",
        transition: "transform 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        },
      }}
    >
      {/* Title */}
      <Typography 
        variant="h6" 
        fontWeight={600} 
        color="text.primary"
        mb={3}
      >
        Total Revenue Generated
      </Typography>

      {/* Total Revenue and Gain */}
      {isLoading || revenue?.sources?.length === 0 ? (
        <Box mb={4}>
          <Skeleton variant="text" width={150} height={42} />
          <Skeleton variant="text" width={100} height={24} sx={{ mt: 1 }} />
        </Box>
      ) : (
        <Box mb={4}>
          <Typography
            variant="h3"
            fontWeight={700}
            color="text.primary"
            sx={{ fontSize: { xs: '28px', sm: '36px' } }}
          >
            ₹{revenue.totalRevenue}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
            <TrendingUpIcon color="success" fontSize="small" />
            <Typography 
              variant="body2" 
              fontWeight={500}
              color="success.main"
            >
              Gained ₹{revenue.gained} this month
            </Typography>
          </Stack>
        </Box>
      )}

      <Divider sx={{ mb: 3 }} />

      {/* Revenue Sources */}
      <Typography 
        variant="subtitle2" 
        fontWeight={600} 
        color="text.secondary" 
        mb={2}
      >
        Revenue Sources
      </Typography>

      <Stack spacing={2.5}>
        {isLoading || !revenue?.sources?.length
          ? Array.from({ length: 4 }).map((_, index) => (
              <Box key={index}>
                <Grid container justifyContent="space-between" alignItems="center" mb={1}>
                  <Grid item xs={8}>
                    <Skeleton variant="text" width="80%" height={24} />
                  </Grid>
                  <Grid item xs={4}>
                    <Skeleton variant="text" width="60%" height={24} sx={{ ml: "auto" }} />
                  </Grid>
                </Grid>
                <Skeleton variant="rectangular" width="100%" height={10} sx={{ borderRadius: 5 }} />
              </Box>
            ))
          : revenue.sources.map((source, index) => (
              <Box key={index}>
                <Grid container justifyContent="space-between" alignItems="center" mb={1}>
                  <Grid item>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          bgcolor: source.color,
                          borderRadius: "50%",
                        }}
                      />
                      <Typography 
                        variant="body2" 
                        fontWeight={500}
                      >
                        {source.name}
                      </Typography>
                    </Stack>
                  </Grid>
                  <Grid item>
                    <Typography 
                      variant="body2" 
                      fontWeight={600}
                    >
                      ₹{source.amount}
                    </Typography>
                  </Grid>
                </Grid>

                {/* Progress Bar */}
                <LinearProgress
                  variant="determinate"
                  value={source.progress}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: "rgba(0,0,0,0.05)",
                    "& .MuiLinearProgress-bar": {
                      bgcolor: source.color,
                      borderRadius: 4,
                      transition: "transform 1s ease-in-out",
                    },
                  }}
                />
              </Box>
            ))}
      </Stack>
    </Paper>
  );
};

export default RevenueGenerated;