import {
  Box,
  Typography,
  Skeleton,
  Fade,
  useTheme,
  alpha,
} from "@mui/material";
import {
  Handshake,
  Clock,
  TrendingDown,
  MapPin,
  UserPlus,
  Calendar,
  RotateCcw,
  Building,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { useEffect, useState, useCallback, useMemo, memo } from "react";
import CountUp from "react-countup";
import API from "../../../call_api/BaseURL.jsx";
import Cookies from "js-cookie";
import { useWidthContext } from "../../../context/widthContext.jsx";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext.jsx";

// Modern icon mapping with enhanced iconography
const ICON_MAP = {
  "Follow Up": Handshake,
  Missed: Clock,
  "Other Properties": Building,
  Decline: TrendingDown,
  "Site Visit": MapPin,
  "New Lead": UserPlus,
  Booked: Calendar,
  "ReSV / Nego": RotateCcw,
  Revisit: RotateCcw,
  Meet: Handshake,
};

// Modern gradient color schemes
const COLOR_SCHEME = {
  "Follow Up": {
    primary: "#10B981",
    secondary: "#34D399",
    gradient: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
    bg: "rgba(16, 185, 129, 0.08)",
  },
  "Site Visit Planned": {
    primary: "#F59E0B",
    secondary: "#FBBF24",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
    bg: "rgba(245, 158, 11, 0.08)",
  },
  "Other Properties": {
    primary: "#8B5CF6",
    secondary: "#A78BFA",
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
    bg: "rgba(139, 92, 246, 0.08)",
  },
  Backlog: {
    primary: "#EF4444",
    secondary: "#F87171",
    gradient: "linear-gradient(135deg, #EF4444 0%, #F87171 100%)",
    bg: "rgba(239, 68, 68, 0.08)",
  },
  "Site Visit Done": {
    primary: "#3B82F6",
    secondary: "#60A5FA",
    gradient: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
    bg: "rgba(59, 130, 246, 0.08)",
  },
  "New Lead": {
    primary: "#06B6D4",
    secondary: "#22D3EE",
    gradient: "linear-gradient(135deg, #06B6D4 0%, #22D3EE 100%)",
    bg: "rgba(6, 182, 212, 0.08)",
  },
  "Booked Lead": {
    primary: "#84CC16",
    secondary: "#A3E635",
    gradient: "linear-gradient(135deg, #84CC16 0%, #A3E635 100%)",
    bg: "rgba(132, 204, 22, 0.08)",
  },
  "Inactive Lead": {
    primary: "#F97316",
    secondary: "#FB923C",
    gradient: "linear-gradient(135deg, #F97316 0%, #FB923C 100%)",
    bg: "rgba(249, 115, 22, 0.08)",
  },
  "Dead Lead": {
    primary: "#8B7355",
    secondary: "#A1896B",
    gradient: "linear-gradient(135deg, #8B7355 0%, #A1896B 100%)",
    bg: "rgba(139, 115, 85, 0.08)",
  },
  "Hot Lead": {
    primary: "#64748B",
    secondary: "#94A3B8",
    gradient: "linear-gradient(135deg, #64748B 0%, #94A3B8 100%)",
    bg: "rgba(100, 116, 139, 0.08)",
  },
};

// Enhanced weekly chart with modern design
const WeeklyChart = memo(({ salesData, maxSales, cardColor }) => {
  const weekDays = ["S", "M", "T", "W", "T", "F", "S"];
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const chartData = useMemo(
    () =>
      salesData.map((sales, index) => ({
        sales,
        percentage: maxSales > 0 ? (sales / maxSales) * 100 : 0,
        isMax: sales === maxSales,
        day: weekDays[index],
      })),
    [salesData, maxSales, weekDays]
  );

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="end"
      sx={{
        width: "100%",
        height: "60px",
        gap: 0.5,
        position: "relative",
      }}
    >
      {chartData.map((data, index) => (
        <Box
          key={index}
          display="flex"
          flexDirection="column"
          alignItems="center"
          sx={{ flex: 1, position: "relative" }}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Tooltip */}
          {hoveredIndex === index && data.sales > 0 && (
            <Box
              sx={{
                position: "absolute",
                bottom: "100%",
                mb: 1,
                bgcolor: "rgba(0,0,0,0.8)",
                color: "white",
                px: 1,
                py: 0.5,
                borderRadius: 1,
                fontSize: "10px",
                fontWeight: 600,
                zIndex: 10,
                animation: "slideUp 0.2s ease-out",
                "@keyframes slideUp": {
                  from: { opacity: 0, transform: "translateY(5px)" },
                  to: { opacity: 1, transform: "translateY(0)" },
                },
              }}
            >
              {data.sales}
            </Box>
          )}

          {/* Bar */}
          <Box
            sx={{
              width: "12px",
              height: `${Math.max(data.percentage * 0.4, 4)}px`,
              background:
                data.isMax || hoveredIndex === index
                  ? cardColor.gradient
                  : `linear-gradient(to top, ${alpha(
                      cardColor.primary,
                      0.3
                    )}, ${alpha(cardColor.primary, 0.6)})`,
              borderRadius: "6px",
              transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
              position: "relative",
              overflow: "hidden",
              transform: hoveredIndex === index ? "scaleY(1.1)" : "scaleY(1)",
              "&::after": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)",
                opacity: data.isMax || hoveredIndex === index ? 1 : 0,
                transition: "opacity 0.3s ease",
              },
            }}
          />

          {/* Day label */}
          <Typography
            variant="caption"
            sx={{
              fontSize: "9px",
              color: hoveredIndex === index ? cardColor.primary : "#94A3B8",
              mt: 0.5,
              fontWeight: hoveredIndex === index ? 600 : 500,
              transition: "all 0.2s ease",
            }}
          >
            {data.day}
          </Typography>
        </Box>
      ))}
    </Box>
  );
});

// Modern sales card with glassmorphism and enhanced interactions
const SalesCard = memo(({ item, salesData, onClick, isSelected, isActive }) => {
  const { screenWidth } = useWidthContext();
  const theme = useTheme();
  const [isHovered, setIsHovered] = useState(false);

  const maxSales = useMemo(() => Math.max(...salesData), [salesData]);
  const IconComponent = ICON_MAP[item.text] || UserPlus;
  const cardColors = COLOR_SCHEME[item.text] || COLOR_SCHEME["New Lead"];

  // Calculate trend (mock data - replace with actual trend calculation)
  const trend = useMemo(() => {
    const currentWeek = salesData.reduce((a, b) => a + b, 0);
    const mockPreviousWeek = currentWeek * (0.8 + Math.random() * 0.4);
    const difference = currentWeek - mockPreviousWeek;
    return {
      direction: difference > 0 ? "up" : difference < 0 ? "down" : "stable",
      percentage: Math.abs((difference / mockPreviousWeek) * 100).toFixed(1),
    };
  }, [salesData]);

  const getTrendIcon = () => {
    switch (trend.direction) {
      case "up":
        return <ArrowUp size={12} />;
      case "down":
        return <ArrowDown size={12} />;
      default:
        return <Minus size={12} />;
    }
  };

  const getTrendColor = () => {
    switch (trend.direction) {
      case "up":
        return "#10B981";
      case "down":
        return "#EF4444";
      default:
        return "#64748B";
    }
  };

  const baseCardStyle = {
    background: isSelected
      ? `linear-gradient(135deg, ${alpha(cardColors.primary, 0.05)} 0%, ${alpha(
          cardColors.secondary,
          0.08
        )} 100%)`
      : "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    border: isSelected
      ? `2px solid ${cardColors.primary}`
      : `1px solid ${alpha("#E2E8F0", 0.5)}`,
    borderRadius: "20px",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    boxShadow: isSelected
      ? `0 20px 40px ${alpha(cardColors.primary, 0.15)}, 0 0 0 1px ${alpha(
          cardColors.primary,
          0.1
        )}`
      : isHovered
      ? `0 20px 40px ${alpha("#000", 0.1)}, 0 0 0 1px ${alpha(
          cardColors.primary,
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
      background: cardColors.gradient,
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
            minHeight: "80px",
          }}
        >
          <Box
            sx={{
              p: 1.2,
              borderRadius: "12px",
              background: cardColors.gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 4px 12px ${alpha(cardColors.primary, 0.3)}`,
              position: "relative",
            }}
          >
            <IconComponent size={20} color="white" strokeWidth={2.5} />
          </Box>

          <Box flex={1}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 700,
                color: "#1E293B",
                fontSize: "11px",
                lineHeight: 1.2,
                mb: 0.5,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              {item.text}
            </Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  background: cardColors.gradient,
                  backgroundClip: "text",
                  textFillColor: "transparent",
                  fontSize: "18px",
                }}
              >
                <CountUp end={item.salesFigure} duration={2} />
              </Typography>
              <Box
                display="flex"
                alignItems="center"
                sx={{
                  color: getTrendColor(),
                  fontSize: "9px",
                  fontWeight: 600,
                }}
              >
                {getTrendIcon()}
                <Typography sx={{ fontSize: "8px", ml: 0.2 }}>
                  {trend.percentage}%
                </Typography>
              </Box>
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
          minWidth: "280px",
          p: 3,
          minHeight: "180px",
        }}
      >
        {/* Header with enhanced styling */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          mb={2}
        >
          <Box flex={1}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "#1E293B",
                fontSize: "16px",
                mb: 0.5,
                lineHeight: 1.2,
              }}
            >
              {item.text}
            </Typography>
            {/* <Box display="flex" alignItems="center" gap={0.5}>
              <Box
                display="flex"
                alignItems="center"
                sx={{
                  color: getTrendColor(),
                  fontSize: "12px",
                  fontWeight: 600,
                  opacity: 0.8,
                }}
              >
                {getTrendIcon()}
                <Typography sx={{ fontSize: "11px", ml: 0.5 }}>
                  {trend.percentage}% vs last week
                </Typography>
              </Box>
            </Box> */}
          </Box>

          <Box
            sx={{
              p: 1.8,
              borderRadius: "16px",
              background: cardColors.gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 8px 20px ${alpha(cardColors.primary, 0.25)}`,
              transform: isHovered
                ? "rotate(5deg) scale(1.05)"
                : "rotate(0deg) scale(1)",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <IconComponent size={24} color="white" strokeWidth={2.5} />
          </Box>
        </Box>

        {/* Main Content with enhanced layout */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="end"
          flex={1}
        >
          <Box flex={1}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                background: cardColors.gradient,
                backgroundClip: "text",
                textFillColor: "transparent",
                fontSize: "36px",
                lineHeight: 0.9,
                mb: 1,
              }}
            >
              <CountUp end={item.salesFigure} duration={2.5} />
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: "#64748B",
                fontSize: "12px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Total Leads
            </Typography>
          </Box>

          <Box sx={{ width: "45%", ml: 2 }}>
            <Typography
              variant="caption"
              sx={{
                color: "#64748B",
                fontSize: "10px",
                fontWeight: 600,
                mb: 0.5,
                display: "block",
                textAlign: "center",
              }}
            >
              This Week
            </Typography>
            <WeeklyChart
              salesData={salesData}
              maxSales={maxSales}
              cardColor={cardColors}
            />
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
      "0%": {
        backgroundPosition: "-1000px 0",
      },
      "100%": {
        backgroundPosition: "1000px 0",
      },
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
              height: "80px",
              borderRadius: "20px",
              ...shimmerStyle,
            }}
          />
        ))}
      </Box>
    );
  }

  return (
    <Box display="flex" justifyContent="space-between" gap={3}>
      {[...Array(4)].map((_, index) => (
        <Box
          key={index}
          sx={{
            width: "24%",
            height: "180px",
            borderRadius: "20px",
            ...shimmerStyle,
          }}
        />
      ))}
    </Box>
  );
});

const DataCard = () => {
  const {
    setFinalData,
    setPageCount,
    setDataCount,
    changePage,
    salesData,
    cardSalesData,
    itemText,
    setItemText,
    currentPage,
    selected,
    setSelected,
    activeIndex,
    setActiveIndex,
    selectedLeadId,
    searchQuery,
    leadsFilterData,
  } = useFinalDataContext();

  const handleCardFilter = useCallback(async () => {
    try {
      const userData = JSON.parse(Cookies.get("user_data"));
      const postData = {
        emp_ids: userData.emp_id,
        page_number: currentPage,
        ...(searchQuery && { searchQuery }),
        ...(leadsFilterData && {
          filters: {
            ...leadsFilterData,
            ...(leadsFilterData.source && {
              source: Object.values(leadsFilterData.source),
            }),
          },
        }),
        ...(itemText && {
          filters: {
            ...(leadsFilterData || {}),
            status:
              itemText === "Booked Lead"
                ? "Booked"
                : itemText === "Inactive Lead"
                ? "Inactive"
                : itemText,
          },
        }),
      };

      const response = await fetch(API.getLead, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.error) {
        console.error("API Error:", result.error);
        return;
      }

      const { LeadsData, PageCount, DataCount } = result.data;
      setFinalData(LeadsData);
      setPageCount(PageCount);
      setDataCount(DataCount);
    } catch (error) {
      console.error("Error fetching lead data:", error);
    }
  }, [
    currentPage,
    searchQuery,
    leadsFilterData,
    itemText,
    setFinalData,
    setPageCount,
    setDataCount,
  ]);

  useEffect(() => {
    if (selected || itemText) {
      handleCardFilter();
    } else {
      setActiveIndex(null);
      changePage(currentPage);
    }
  }, [selected, itemText]);

  const handleCardClick = useCallback(
    (item, index) => {
      const newItemText = itemText === item.text ? "" : item.text;

      setItemText(newItemText);
      setSelected(!!newItemText);
      setActiveIndex(newItemText ? index : null);
    },
    [itemText, setItemText, setSelected, setActiveIndex]
  );

  if (selectedLeadId) {
    return null;
  }

  return (
    <Box
      sx={{
        // mb: 4,
        // mt: 1, // Add top margin
        position: "relative",
        overflow: "visible", // Ensure nothing gets clipped
      }}
    >
      {salesData.length > 0 ? (
        <Box
          display="flex"
          justifyContent="space-between"
          flexWrap={{ xs: "wrap", md: "nowrap" }}
          gap={{ xs: 2, md: 3 }}
          sx={{
            overflowX: { md: "auto" },
            overflowY: "visible",
            pb: { xs: 2, md: 1 },
            pt: 1.5, // Increase top padding for hover effect
            px: 1,
            // scrollbarWidth: "none",
            // "&::-webkit-scrollbar": {
            //   display: "none",
            // },
          }}
        >
          {salesData.map((item, index) => (
            <SalesCard
              key={`${item.text}-${index}`}
              item={item}
              salesData={cardSalesData[item.text] || [0, 0, 0, 0, 0, 0, 0]}
              isSelected={itemText === item.text}
              isActive={activeIndex === index}
              onClick={() => handleCardClick(item, index)}
            />
          ))}
        </Box>
      ) : (
        <LoadingSkeleton />
      )}
    </Box>
  );
};

export default DataCard;
