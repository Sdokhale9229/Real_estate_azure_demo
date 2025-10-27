import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  LinearProgress,
  Stack,
  AvatarGroup,
  Avatar,
  Paper,
  Skeleton,
  useTheme,
} from "@mui/material";
import { useFetchAgentContext } from "./FetchAgentContext";

const RentCollection = () => {
  const theme = useTheme();
  const { rent, isloading, totalRent, collected } = useFetchAgentContext();
  const [pending, setPending] = useState(0);
  const [progressValue, setProgressValue] = useState(0);

  useEffect(() => {
    if (rent) {
      const total = rent.totalRent || 0;
      const collectedAmount = rent.collected || 0;

      // Calculate pending rent and progress percentage
      setPending(total - collectedAmount);
      const value = (collectedAmount / total) * 100;
      setProgressValue(value);
    }
  }, [rent]);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        height: "100%",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        bgcolor: "#fff",
        transition: "transform 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h6" fontWeight={600} color="text.primary">
          Collection of Rent
        </Typography>
      </Stack>

      {/* Total Rent */}
      {isloading ? (
        <Skeleton width="140px" height="60px" />
      ) : (
        <Typography 
          variant="h3" 
          fontWeight={700} 
          color="text.primary" 
          mb={3}
          sx={{ fontSize: { xs: '28px', sm: '36px' } }}
        >
          ₹ {totalRent}K
        </Typography>
      )}

      {/* Progress Bar */}
      {isloading ? (
        <Skeleton
          variant="rectangular"
          animation="wave"
          height={12}
          width="100%"
          sx={{ borderRadius: "10px", mb: 2 }}
        />
      ) : (
        <Box sx={{ mb: 2 }}>
          <LinearProgress
            variant="determinate"
            value={progressValue}
            sx={{
              height: 12,
              borderRadius: 10,
              backgroundColor: "rgba(0,0,0,0.05)",
              mb: 1,
              "& .MuiLinearProgress-bar": {
                backgroundColor: "#5865f2",
                borderRadius: 10,
                backgroundImage: "linear-gradient(90deg, #5865f2, #7b86f7)",
                boxShadow: "0px 2px 8px rgba(88, 101, 242, 0.3)",
              },
            }}
          />
          <Typography 
            variant="caption" 
            color="text.secondary"
            sx={{ display: 'block', textAlign: 'right' }}
          >
            {Math.round(progressValue)}% collected
          </Typography>
        </Box>
      )}

      {/* Collected and Pending Amounts */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
        mb={4}
        sx={{
          px: 1,
          py: 1.5,
          bgcolor: 'rgba(0,0,0,0.02)',
          borderRadius: 2,
        }}
      >
        {/* Collected */}
        <Box>
          <Typography 
            variant="body2" 
            fontWeight={600} 
            color="#5865f2"
            sx={{ mb: 0.5 }}
          >
            Collected
          </Typography>
          <Typography 
            variant="h6" 
            fontWeight={700} 
            color="#5865f2"
          >
            {isloading ? <Skeleton width="60px" /> : `₹ ${collected}K`}
          </Typography>
        </Box>

        {/* Pending */}
        <Box>
          <Typography 
            variant="body2" 
            fontWeight={600} 
            color="text.secondary"
            sx={{ mb: 0.5, textAlign: 'right' }}
          >
            Pending
          </Typography>
          <Typography 
            variant="h6" 
            fontWeight={700} 
            color="text.secondary"
          >
            {isloading ? <Skeleton width="60px" /> : `₹ ${pending}K`}
          </Typography>
        </Box>
      </Stack>

      {/* Tenants With Invoice Section */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 2,
          bgcolor: "rgba(245, 245, 247, 0.6)",
          border: "1px solid rgba(0,0,0,0.05)",
        }}
      >
        <Typography 
          variant="subtitle2" 
          fontWeight={600} 
          color="text.primary" 
          align="center"
          sx={{ mb: 2 }}
        >
          Tenants With Invoice
        </Typography>

        {/* Avatar Group */}
        {isloading ? (
          <Skeleton
            variant="rectangular"
            height={60}
            width="100%"
            sx={{ borderRadius: 2, mb: 2 }}
          />
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 2,
            }}
          >
            <AvatarGroup
              max={5}
              sx={{
                '& .MuiAvatar-root': {
                  width: 48,
                  height: 48,
                  fontSize: 18,
                  border: '3px solid #fff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'scale(1.1)',
                    zIndex: 10
                  }
                }
              }}
            >
              <Avatar
                alt="Person 1"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWHqFL_XoLC7x1onY_BcwSLskANCrxFYFUxen4UwrqhJeDujbhN70xXCTr4r4Ewc_2lro&usqp=CAU"
              />
              <Avatar
                alt="Person 2"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvVFvvUuAm58l28erbR3XBHFMY5g1WN6s3uw&s"
              />
              <Avatar
                alt="Person 3"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt-bkkR_cjSimFzzUHFwHi1a2yfVfd4IWVic00mBuJctqV1CB8TJMh8dyCoQiYLU-e5F4&usqp=CAU"
              />
              <Avatar
                alt="Person 4"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsTDF9-JOxFlWBJm9bttcXDq0TmdaggHE4xg&s"
              />
              <Avatar
                alt="Person 5"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQgjjSF3aoRIyWuM6LPjJ7Cot8LNp3nGRd_g&s"
              />
            </AvatarGroup>
          </Box>
        )}

        {/* Button - commented out in original */}
        {isloading ? (
          <Skeleton
            variant="rectangular"
            height={50}
            width="100%"
            sx={{ borderRadius: 2 }}
          />
        ) : null}
      </Paper>
    </Paper>
  );
};

export default RentCollection;