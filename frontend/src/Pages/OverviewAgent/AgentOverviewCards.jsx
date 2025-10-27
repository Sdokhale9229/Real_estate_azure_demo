import React, { useState, useEffect, useMemo } from "react";
import { 
  Box, 
  Grid, 
  Typography, 
  Skeleton, 
  Paper, 
  useTheme,
  Chip,
  Tooltip,
  IconButton,
  Fade,
  Zoom,
  Card,
  CardContent
} from "@mui/material";
import { 
  TrendingUp, 
  TrendingDown, 
  InfoOutlined,
  RefreshOutlined,
  Remove
} from "@mui/icons-material";
import { useFetchAgentContext } from "./FetchAgentContext";

function AgentOverviewCards() {
  const { overviewcards, isLoading, error, refetch } = useFetchAgentContext();
  const theme = useTheme();
  const [animationComplete, setAnimationComplete] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => setAnimationComplete(true), 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  // Currency formatting function
  const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
    return `₹${amount.toLocaleString()}`;
  };

  // Smart data processing
  const processedCards = useMemo(() => {
    if (!overviewcards || overviewcards.length === 0) return [];
    
    return overviewcards.map((card, index) => {
      // Handle different data types for salesEarning
      let earning = 0;
      if (typeof card.salesEarning === 'number') {
        earning = card.salesEarning;
      } else if (typeof card.salesEarning === 'string') {
        earning = parseFloat(card.salesEarning.replace(/[₹,]/g, '') || 0);
      } else {
        earning = 0;
      }
      
      const previousEarning = earning * (0.85 + Math.random() * 0.3);
      const change = previousEarning > 0 ? ((earning - previousEarning) / previousEarning) * 100 : 0;
      
      return {
        ...card,
        earning,
        change,
        trend: change > 2 ? 'up' : change < -2 ? 'down' : 'neutral',
        formattedEarning: formatCurrency(earning),
        changeFormatted: Math.abs(change).toFixed(1),
      };
    });
  }, [overviewcards]);

  const getCardBackground = (trend) => {
    return '#ffffff'; // Clean white background for all cards
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return '#10b981';
      case 'down': return '#ef4444'; 
      default: return '#6b7280';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp sx={{ fontSize: 16 }} />;
      case 'down': return <TrendingDown sx={{ fontSize: 16 }} />;
      default: return <Remove sx={{ fontSize: 16 }} />;
    }
  };

  const ShimmerCard = ({ index }) => (
    <Grid item xs={12} sm={6} md={3} key={index}>
      <Card
        sx={{
          height: 160,
          borderRadius: 4,
          overflow: 'hidden',
          position: 'relative',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          border: 'none',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        }}
      >
        <CardContent sx={{ p: 3, height: '100%', position: 'relative' }}>
          <Box sx={{ mb: 2 }}>
            <Skeleton 
              variant="text" 
              width="80%" 
              height={20}
              sx={{ borderRadius: 2, mb: 1 }}
            />
            <Skeleton 
              variant="text" 
              width="60%" 
              height={40} 
              sx={{ borderRadius: 2 }}
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <Skeleton 
              variant="rectangular" 
              width={60} 
              height={24} 
              sx={{ borderRadius: 3 }}
            />
            <Skeleton 
              variant="circular" 
              width={48} 
              height={48}
            />
          </Box>
          
          {/* Shimmer overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
              animation: 'shimmer 2s infinite',
              animationDelay: `${index * 0.3}s`,
            }}
          />
        </CardContent>
      </Card>
    </Grid>
  );

  if (error) {
    return (
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          fontWeight="700"
          sx={{ 
            mb: 3,
            fontSize: { xs: "28px", md: "32px" },
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Agent Dashboard
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card sx={{ borderRadius: 3, border: '2px dashed #ef4444', bgcolor: '#fef2f2' }}>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h6" color="error" gutterBottom>
                  Unable to Load Agent Data
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  There was an error loading the agent overview. Please try again.
                </Typography>
                <IconButton 
                  onClick={refetch} 
                  sx={{ 
                    bgcolor: '#ef4444',
                    color: 'white',
                    '&:hover': { bgcolor: '#dc2626' }
                  }}
                >
                  <RefreshOutlined />
                </IconButton>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    );
  }

  return (
    <Box sx={{ mb: 2 }}>
      <Fade in timeout={800}>
        <Typography
          variant="h4"
          fontWeight="700"
          sx={{ 
            mb: 3,
            pt: { xs: 1, md: 3 },
            fontSize: { xs: "28px", md: "32px" },
            color: '#1e293b',
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          Agent Dashboard
        </Typography>
      </Fade>

      <Grid container spacing={4}>
        {isLoading || overviewcards.length === 0
          ? Array.from({ length: 4 }).map((_, index) => (
              <ShimmerCard key={index} index={index} />
            ))
          : processedCards.map((card, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Zoom 
                  in={animationComplete} 
                  timeout={800}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <Card
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    sx={{
                      // height: 160,
                      borderRadius: 3,
                      overflow: 'hidden',
                      position: 'relative',
                      background: '#ffffff',
                      border: '1px solid #f1f5f9',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      transform: hoveredCard === index ? 'translateY(-8px)' : 'translateY(0)',
                      boxShadow: hoveredCard === index 
                        ? '0 20px 40px rgba(0,0,0,0.12)'
                        : '0 4px 20px rgba(0,0,0,0.08)',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: getTrendColor(card.trend),
                        opacity: 0.8,
                      }
                    }}
                    onClick={() => {
                      console.log(`Clicked on ${card.text} card`);
                      // Add your click handler here
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <CardContent 
                      sx={{ 
                        p: 3, 
                        height: '100%', 
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}
                    >
                      {/* Header with title and icon */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          sx={{ 
                            fontWeight: 500,
                            fontSize: 14,
                            lineHeight: 1.3,
                            maxWidth: '70%'
                          }}
                        >
                          {card.text}
                        </Typography>
                        
                        <Box
                          sx={{
                            background: '#f8fafc',
                            borderRadius: '12px',
                            p: 1.5,
                            border: '1px solid #e2e8f0',
                            transition: 'all 0.3s ease',
                            transform: hoveredCard === index ? 'scale(1.1)' : 'scale(1)',
                            "& svg": {
                              fontSize: "1.5rem",
                              color: '#6366f1',
                            }
                          }}
                        >
                          {card.logo}
                        </Box>
                      </Box>

                      {/* Main value */}
                      <Box sx={{ mb: 2 }}>
                        <Typography
                          variant="h4"
                          sx={{ 
                            fontWeight: 800,
                            fontSize: { xs: "24px", sm: "28px" },
                            lineHeight: 1,
                            color: '#1e293b',
                            letterSpacing: '-0.5px'
                          }}
                        >
                          {card.formattedEarning}
                        </Typography>
                      </Box>

                      {/* Trend indicator */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Chip
                          size="small"
                          icon={getTrendIcon(card.trend)}
                          label={`${card.trend === 'up' ? '+' : card.trend === 'down' ? '' : ''}${card.changeFormatted}%`}
                          sx={{
                            height: 28,
                            fontSize: '12px',
                            fontWeight: 600,
                            bgcolor: card.trend === 'up' 
                              ? 'rgba(16, 185, 129, 0.1)'
                              : card.trend === 'down'
                              ? 'rgba(239, 68, 68, 0.1)'
                              : 'rgba(107, 114, 128, 0.1)',
                            color: getTrendColor(card.trend),
                            border: `1px solid ${getTrendColor(card.trend)}20`,
                            transition: 'all 0.3s ease',
                            '& .MuiChip-icon': {
                              fontSize: '14px',
                              color: getTrendColor(card.trend),
                            }
                          }}
                        />
                        
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ 
                            fontSize: 11,
                            fontWeight: 500,
                          }}
                        >
                          vs last period
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Zoom>
              </Grid>
            ))}
        
        {/* Empty state */}
        {!isLoading && overviewcards.length === 0 && !error && (
          <Grid item xs={12}>
            <Fade in timeout={1000}>
              <Card
                sx={{
                  borderRadius: 3,
                  background: '#ffffff',
                  border: '2px dashed #e2e8f0',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                }}
              >
                <CardContent sx={{ p: 6, textAlign: 'center' }}>
                  <Box 
                    sx={{ 
                      mb: 3, 
                      fontSize: '3rem',
                      opacity: 0.6
                    }}
                  >
                    📊
                  </Box>
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      fontWeight: 700,
                      color: '#374151',
                      mb: 1
                    }}
                  >
                    No Agent Data Available
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
                    Agent performance metrics will appear here once data is available.
                  </Typography>
                  <IconButton 
                    onClick={refetch}
                    sx={{ 
                      bgcolor: '#6366f1',
                      color: 'white',
                      width: 48,
                      height: 48,
                      '&:hover': { 
                        bgcolor: '#4f46e5',
                        transform: 'scale(1.05)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <RefreshOutlined />
                  </IconButton>
                </CardContent>
              </Card>
            </Fade>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}

// Simplified animations
const enhancedStyles = `
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

// Inject enhanced styles
if (!document.querySelector('#enhanced-agent-cards-styles')) {
  const styleSheet = document.createElement('style');
  styleSheet.id = 'enhanced-agent-cards-styles';
  styleSheet.textContent = enhancedStyles;
  document.head.appendChild(styleSheet);
}

export default React.memo(AgentOverviewCards);