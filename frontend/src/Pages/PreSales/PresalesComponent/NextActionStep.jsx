import React from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  CalendarToday as CalendarIcon,
  Dashboard as DashboardIcon,
  EventAvailable as BookingIcon,
  Assignment as ApprovalIcon,
} from "@mui/icons-material";

// Alternative with Lucide React icons (more modern)
// import { Calendar, LayoutDashboard, CheckCircle } from 'lucide-react';

export const NextActionStep = ({ onActionSelect, selectedAction }) => {
  const actions = [
    {
      id: "booking",
      title: "Proceed to Booking",
      description: "Start the booking process for this lead",
      icon: <BookingIcon />,
      color: "#059669",
      gradient: "linear-gradient(135deg, #059669 0%, #10B981 100%)",
    },
    {
      id: "approval",
      title: "Go to Approval Dashboard",
      description: "Send to approval workflow for review",
      icon: <ApprovalIcon />,
      color: "#4F46E5",
      gradient: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
    },
  ];

  return (
    <Box sx={{ mt: 3 }}>
      <Typography
        variant="h5"
        sx={{
          mb: 4,
          color: "#111827",
          fontWeight: 700,
          letterSpacing: "-0.025em",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            background: "linear-gradient(135deg, #F59E0B 0%, #F97316 100%)",
            borderRadius: "50%",
            p: 0.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 28,
            height: 28,
            fontSize: "14px",
          }}
        >
          🎯
        </Box>
        Choose Next Action
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {actions.map((action) => (
          <Card
            key={action.id}
            sx={{
              cursor: "pointer",
              border: "1px solid",
              borderColor:
                selectedAction === action.id ? action.color : "#E5E7EB",
              borderRadius: "16px",
              background:
                selectedAction === action.id
                  ? `linear-gradient(135deg, ${action.color}06 0%, ${action.color}12 100%)`
                  : "#FFFFFF",
              boxShadow:
                selectedAction === action.id
                  ? `0 8px 25px -5px ${action.color}25, 0 4px 10px -3px ${action.color}10`
                  : "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
              transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              transform:
                selectedAction === action.id
                  ? "translateY(-2px)"
                  : "translateY(0px)",
              "&:hover": {
                borderColor: action.color,
                background: `linear-gradient(135deg, ${action.color}08 0%, ${action.color}15 100%)`,
                boxShadow: `0 12px 32px -8px ${action.color}20, 0 8px 16px -6px ${action.color}15`,
                transform: "translateY(-4px)",
              },
            }}
            onClick={() => onActionSelect(action.id)}
          >
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                <Box
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    p: 2,
                    borderRadius: "16px",
                    background:
                      selectedAction === action.id
                        ? action.gradient
                        : `${action.color}10`,
                    color:
                      selectedAction === action.id ? "#FFFFFF" : action.color,
                    transition: "all 0.3s ease",
                    "& svg": {
                      fontSize: "1.5rem",
                      filter: selectedAction === action.id ? "none" : "none",
                    },
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: action.gradient,
                      opacity: selectedAction === action.id ? 1 : 0,
                      transition: "opacity 0.3s ease",
                      zIndex: 0,
                    },
                    "& > *": {
                      position: "relative",
                      zIndex: 1,
                    },
                  }}
                >
                  {action.icon}
                </Box>

                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "#111827",
                      letterSpacing: "-0.025em",
                      mb: 0.5,
                      lineHeight: 1.2,
                    }}
                  >
                    {action.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#6B7280",
                      lineHeight: 1.5,
                      fontWeight: 500,
                    }}
                  >
                    {action.description}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    opacity: selectedAction === action.id ? 1 : 0,
                    transform:
                      selectedAction === action.id ? "scale(1)" : "scale(0.8)",
                    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                >
                  <Box
                    sx={{
                      background: action.gradient,
                      borderRadius: "50%",
                      p: 0.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFFFFF",
                      boxShadow: `0 4px 12px ${action.color}30`,
                    }}
                  >
                    <CheckCircleIcon sx={{ fontSize: "1.25rem" }} />
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};
