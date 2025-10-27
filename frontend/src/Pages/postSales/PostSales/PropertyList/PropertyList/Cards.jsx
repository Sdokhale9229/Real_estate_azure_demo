import { Box, Typography, Skeleton, Chip, Fade, alpha } from "@mui/material";
import { useEffect, useState, useMemo, memo, useCallback } from "react";
import BusinessIcon from "@mui/icons-material/Business";
import SellIcon from "@mui/icons-material/Sell";
import LabelOffIcon from "@mui/icons-material/LabelOff";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import BlockIcon from "@mui/icons-material/Block";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import API from "../../../../../call_api/BaseURL";
import { useWidthContext } from "../../../../../context/widthContext";
import CountUp from "react-countup";

const icons = [
  BusinessIcon,
  HomeWorkIcon,
  LabelOffIcon,
  SellIcon,
  BlockIcon,
  CurrencyRupeeIcon,
];

// Modern gradient color schemes
const COLOR_SCHEMES = [
  {
    primary: "#6366F1",
    secondary: "#818CF8",
    gradient: "linear-gradient(135deg, #6366F1 0%, #818CF8 100%)",
  },
  {
    primary: "#8B5CF6",
    secondary: "#A78BFA",
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
  },
  {
    primary: "#EC4899",
    secondary: "#F472B6",
    gradient: "linear-gradient(135deg, #EC4899 0%, #F472B6 100%)",
  },
  {
    primary: "#10B981",
    secondary: "#34D399",
    gradient: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
  },
  {
    primary: "#F59E0B",
    secondary: "#FBBF24",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
  },
  {
    primary: "#3B82F6",
    secondary: "#60A5FA",
    gradient: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
  },
];

const SalesCard = memo(({ item, onClick, index, activeIndex }) => {
  const { screenWidth } = useWidthContext();
  const [isHovered, setIsHovered] = useState(false);

  const isRevenue = item.text.toLowerCase().includes("revenue");
  const isSelected = activeIndex === index;
  const colorScheme = COLOR_SCHEMES[index % COLOR_SCHEMES.length];

  const trendColor = item.salesPercentage >= 0 ? "#10B981" : "#EF4444";
  const TrendIcon =
    item.salesPercentage >= 0 ? TrendingUpIcon : TrendingDownIcon;

  const baseCardStyle = {
    background: isSelected
      ? `linear-gradient(135deg, ${alpha(
          colorScheme.primary,
          0.05
        )} 0%, ${alpha(colorScheme.secondary, 0.08)} 100%)`
      : "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    border: isSelected
      ? `2px solid ${colorScheme.primary}`
      : `1px solid ${alpha("#E2E8F0", 0.5)}`,
    borderRadius: "20px",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    boxShadow: isSelected
      ? `0 20px 40px ${alpha(colorScheme.primary, 0.15)}, 0 0 0 1px ${alpha(
          colorScheme.primary,
          0.1
        )}`
      : isHovered
      ? `0 20px 40px ${alpha("#000", 0.1)}, 0 0 0 1px ${alpha(
          colorScheme.primary,
          0.2
        )}`
      : `0 4px 20px ${alpha("#000", 0.06)}`,
    transform: isHovered
      ? "translateY(-4px)"
      : isSelected
      ? "translateY(-2px)"
      : "translateY(0px)",

    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: colorScheme.gradient,
      opacity: isSelected ? 0.03 : 0,
      transition: "opacity 0.3s ease",
      pointerEvents: "none",
    },

    "&::after": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-100%",
      width: "100%",
      height: "100%",
      background:
        "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)",
      transition: "left 0.6s ease",
      pointerEvents: "none",
    },
  };

  const hoverEffect = {
    "&:hover::after": {
      left: "100%",
    },
  };

  if (screenWidth <= 480) {
    return (
      <Fade in timeout={300}>
        <Box
          onClick={onClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          sx={{
            ...baseCardStyle,
            ...hoverEffect,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            p: 2,
            width: "47%",
            minHeight: "100px",
          }}
        >
          <Box
            sx={{
              p: 1.2,
              borderRadius: "12px",
              background: colorScheme.gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 4px 12px ${alpha(colorScheme.primary, 0.3)}`,
              transform: isHovered
                ? "rotate(5deg) scale(1.05)"
                : "rotate(0deg) scale(1)",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <item.icon style={{ fontSize: "24px", color: "white" }} />
          </Box>

          <Box flex={1}>
            <Typography
              sx={{
                fontWeight: 700,
                color: "#1E293B",
                fontSize: "11px",
                lineHeight: 1.2,
                mb: 0.5,
              }}
            >
              {item.text}
            </Typography>
            <Typography
              sx={{
                fontWeight: 800,
                background: colorScheme.gradient,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "20px",
                mb: 0.5,
              }}
            >
              {isRevenue ? "₹" : ""}
              <CountUp end={item.salesFigure} duration={2} separator="," />
            </Typography>
            <Box display="flex" alignItems="center" gap={0.5}>
              <TrendIcon sx={{ fontSize: "14px", color: trendColor }} />
              <Typography
                sx={{
                  fontSize: "10px",
                  color: trendColor,
                  fontWeight: 600,
                }}
              >
                {Math.abs(item.salesPercentage)}%
              </Typography>
            </Box>
          </Box>
        </Box>
      </Fade>
    );
  }

  return (
    <Fade in timeout={300}>
      <Box
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        sx={{
          ...baseCardStyle,
          ...hoverEffect,
          display: "flex",
          flexDirection: "column",
          width: "24%",
          minWidth: "240px",
          p: 3,
          minHeight: "200px",
        }}
      >
        {/* Header */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          mb={2}
        >
          <Box flex={1}>
            <Typography
              sx={{
                fontWeight: 700,
                color: "#1E293B",
                fontSize: "15px",
                mb: 0.5,
                lineHeight: 1.3,
              }}
            >
              {item.text}
            </Typography>
            <Box display="flex" alignItems="center" gap={0.5} mt={0.5}>
              <CalendarTodayIcon sx={{ fontSize: "11px", color: "#94A3B8" }} />
              <Typography
                sx={{
                  fontSize: "10px",
                  color: "#64748B",
                  fontWeight: 500,
                }}
              >
                This Week
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              p: 1.8,
              borderRadius: "16px",
              background: colorScheme.gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 8px 20px ${alpha(colorScheme.primary, 0.25)}`,
              transform: isHovered
                ? "rotate(5deg) scale(1.05)"
                : "rotate(0deg) scale(1)",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <item.icon style={{ fontSize: "28px", color: "white" }} />
          </Box>
        </Box>

        {/* Main Content */}
        <Box
          flex={1}
          display="flex"
          flexDirection="column"
          justifyContent="space-between"
        >
          <Box>
            <Typography
              sx={{
                fontWeight: 800,
                background: colorScheme.gradient,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "42px",
                lineHeight: 1,
                mb: 1,
              }}
            >
              {isRevenue ? "₹" : ""}
              <CountUp end={item.salesFigure} duration={2.5} separator="," />
            </Typography>

            <Box display="flex" alignItems="center" gap={0.5}>
              <TrendIcon sx={{ fontSize: "18px", color: trendColor }} />
              <Typography
                sx={{
                  fontSize: "14px",
                  color: trendColor,
                  fontWeight: 700,
                }}
              >
                {Math.abs(item.salesPercentage)}%
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  color: "#64748B",
                  fontWeight: 500,
                  ml: 0.5,
                }}
              >
                vs last week
              </Typography>
            </Box>
          </Box>

          {/* Last Week Comparison */}
          <Box
            sx={{
              mt: 2,
              pt: 2,
              borderTop: `1px solid ${alpha("#E2E8F0", 0.8)}`,
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography
                sx={{
                  fontSize: "11px",
                  color: "#64748B",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Last Week
              </Typography>
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#475569",
                }}
              >
                {isRevenue ? "₹" : ""}
                {item.lastWeekFigure.toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Fade>
  );
});

// Modern loading skeleton with shimmer effect
const LoadingSkeleton = memo(() => {
  const { screenWidth } = useWidthContext();

  const shimmerKeyframes = {
    "@keyframes shimmer": {
      "0%": { backgroundPosition: "-1000px 0" },
      "100%": { backgroundPosition: "1000px 0" },
    },
  };

  const shimmerStyle = {
    background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
    backgroundSize: "1000px 100%",
    animation: "shimmer 2s infinite linear",
    ...shimmerKeyframes,
  };

  if (screenWidth <= 480) {
    return (
      <Box
        display="flex"
        flexWrap="wrap"
        gap={2}
        p={2}
        bgcolor="rgba(255, 255, 255, 0.95)"
        backdropFilter="blur(20px)"
        borderRadius="20px"
        border="1px solid rgba(226, 232, 240, 0.5)"
        boxShadow="0 4px 20px rgba(0,0,0,0.06)"
      >
        {[...Array(6)].map((_, index) => (
          <Box
            key={index}
            sx={{
              width: "47%",
              height: "100px",
              borderRadius: "20px",
              ...shimmerStyle,
            }}
          />
        ))}
      </Box>
    );
  }

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      gap={3}
      flexWrap="nowrap"
      overflow="auto"
    >
      {[...Array(6)].map((_, index) => (
        <Box
          key={index}
          sx={{
            width: "24%",
            minWidth: "240px",
            height: "200px",
            borderRadius: "20px",
            ...shimmerStyle,
          }}
        />
      ))}
    </Box>
  );
});

const Cards = () => {
  const [selected, setSelected] = useState(false);
  const [itemText, setItemText] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);
  const [salesData, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { screenWidth } = useWidthContext();

  useEffect(() => {
    if (selected) {
      // Do something when a card is selected
    } else {
      setActiveIndex(null);
    }
  }, [selected]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(API.getInventoryCard, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();

        if (result.success && result.data?.salesData) {
          // Transform the data to include icons
          const transformedData = result.data.salesData.map((item, index) => ({
            ...item,
            icon: icons[index % icons.length],
          }));

          setData(transformedData);
        } else {
          throw new Error("Invalid data format received");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCardClick = useCallback((item, index) => {
    setItemText((prev) => (prev === item.text ? "" : item.text));
    setSelected((prev) => !prev);
    setActiveIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <Box
      sx={{
        mb: 2,
        position: "relative",
        overflow: "visible",
      }}
    >
      {/* Cards Container */}
      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <Box
          sx={{
            p: 4,
            textAlign: "center",
            bgcolor: "rgba(239, 68, 68, 0.05)",
            borderRadius: "20px",
            border: "1px solid rgba(239, 68, 68, 0.2)",
          }}
        >
          <Typography color="error" fontWeight={600}>
            Error loading data: {error}
          </Typography>
        </Box>
      ) : (
        <Box
          display="flex"
          justifyContent="space-between"
          flexWrap={{ xs: "wrap", md: "nowrap" }}
          gap={{ xs: 2, md: 3 }}
          sx={{
            overflowX: { md: "auto" },
            overflowY: "visible",
            pb: { xs: 2, md: 1 },
            pt: 1.5,
            px: 1,
          }}
        >
          {salesData.map((item, index) => (
            <SalesCard
              key={`${item.text}-${index}`}
              item={item}
              index={index}
              activeIndex={activeIndex}
              onClick={() => handleCardClick(item, index)}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Cards;
