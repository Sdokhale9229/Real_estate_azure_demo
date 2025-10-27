import React from "react";
import {
  Avatar,
  Box,
  Typography,
  Stack,
  Divider,
  Skeleton,
  Paper,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import API from "../../call_api/BaseURL";
import { useFetchAgentContext } from "./FetchAgentContext";

export default function RecentJoinAgent() {
  const { agent } = useFetchAgentContext();

  const skeletonPlaceholder = (
    <Box mb={2.5}>
      <Stack direction="row" spacing={2} alignItems="flex-start">
        <Skeleton variant="circular" width={40} height={40} />
        <Box flex={1}>
          <Skeleton variant="text" width="70%" height={20} />
          <Skeleton variant="text" width="90%" height={16} sx={{ mt: 0.5 }} />
          <Skeleton variant="text" width="40%" height={16} sx={{ mt: 0.5 }} />
        </Box>
      </Stack>
      <Divider sx={{ mt: 2 }} />
    </Box>
  );

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 2,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        bgcolor: "#fff",
        height: "100%",
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={1}
      >
        <Box>
          <Typography variant="h6" fontWeight={600} color="text.primary">
            Recent Joined Agents
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
            <Typography variant="body2" color="text.secondary">
              {agent.length} New Agents
            </Typography>
            <Chip
              label="This Month"
              size="small"
              sx={{
                backgroundColor: "rgba(104, 96, 245, 0.1)",
                color: "#6860F5",
                fontSize: "0.7rem",
                fontWeight: 600,
                height: 20,
              }}
            />
          </Stack>
        </Box>
        <Tooltip title="Add New Agent">
          <IconButton
            size="small"
            sx={{
              bgcolor: "rgba(104, 96, 245, 0.1)",
              color: "#6860F5",
              "&:hover": {
                bgcolor: "#6860F5",
                color: "#fff",
              },
            }}
          >
            <PersonAddAltIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>

      {/* Divider */}
      <Divider sx={{ mt: 1, mb: 2 }} />

      {/* Agents List */}
      <Box
        sx={{
          maxHeight: "calc(100% - 80px)",
          overflowY: "auto",
          pr: 1,
          mr: -1,
          "&::-webkit-scrollbar": {
            width: "6px",
          },
          "&::-webkit-scrollbar-track": {
            background: "rgba(0,0,0,0.03)",
            borderRadius: 10,
          },
          "&::-webkit-scrollbar-thumb": {
            background: "rgba(0,0,0,0.1)",
            borderRadius: 10,
          },
        }}
      >
        {agent.length === 0
          ? Array.from({ length: 6 }).map((_, index) => (
              <React.Fragment key={index}>
                {skeletonPlaceholder}
              </React.Fragment>
            ))
          : agent.map((agent, index) => (
              <Box key={index} mb={2.5}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Avatar
                    src={API.profileImgPath + agent.imgSrc}
                    alt={agent.name}
                    sx={{
                      width: 44,
                      height: 44,
                      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                      border: "2px solid #fff",
                    }}
                  />
                  <Box>
                    <Typography
                      fontWeight={600}
                      color="text.primary"
                      sx={{ lineHeight: 1.4 }}
                    >
                      {agent.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 0.5 }}
                    >
                      {agent.email}
                    </Typography>
                    <Chip
                      label={agent.date}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: "0.7rem",
                        bgcolor: "rgba(0,0,0,0.05)",
                        fontWeight: 500,
                      }}
                    />
                  </Box>
                </Stack>
                {index < agent.length - 1 && <Divider sx={{ mt: 2 }} />}
              </Box>
            ))}
      </Box>
    </Paper>
  );
}