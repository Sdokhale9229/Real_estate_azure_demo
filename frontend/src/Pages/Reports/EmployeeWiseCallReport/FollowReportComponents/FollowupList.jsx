import React, { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  Grid,
  IconButton,
  Tooltip,
  ButtonGroup,
  Button,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import PhoneIcon from "@mui/icons-material/Phone";
import PhoneMissedIcon from "@mui/icons-material/PhoneMissed";
import { useCallingContext } from "../../../context/CallingContext";
import CircularProgress from "@mui/material/CircularProgress";
import CallIcon from "@mui/icons-material/Call";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import PersonIcon from "@mui/icons-material/Person";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import BarChartIcon from "@mui/icons-material/BarChart";
import PieChartIcon from "@mui/icons-material/PieChart";
import TimelineIcon from "@mui/icons-material/Timeline";
import DonutLargeIcon from "@mui/icons-material/DonutLarge";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

// Enhanced data for graphs
const getGraphData = () => {
  return [
    { month: "Jan", calls: 65, answered: 52, missed: 13, duration: 3.8 },
    { month: "Feb", calls: 59, answered: 45, missed: 14, duration: 3.2 },
    { month: "Mar", calls: 80, answered: 64, missed: 16, duration: 4.1 },
    { month: "Apr", calls: 81, answered: 71, missed: 10, duration: 4.5 },
    { month: "May", calls: 56, answered: 42, missed: 14, duration: 3.7 },
    { month: "Jun", calls: 55, answered: 44, missed: 11, duration: 4.0 },
    { month: "Jul", calls: 40, answered: 30, missed: 10, duration: 3.5 },
    { month: "Aug", calls: 70, answered: 58, missed: 12, duration: 4.2 },
    { month: "Sep", calls: 90, answered: 78, missed: 12, duration: 4.8 },
    { month: "Oct", calls: 75, answered: 60, missed: 15, duration: 4.3 },
    { month: "Nov", calls: 68, answered: 54, missed: 14, duration: 4.0 },
    { month: "Dec", calls: 85, answered: 72, missed: 13, duration: 4.6 },
  ];
};

// More appealing BarChart with gradient and animated bars
const EnhancedBarChart = () => {
  const data = getGraphData();
  const maxCalls = Math.max(...data.map((item) => item.calls));

  return (
    <Box
      sx={{
        height: "260px",
        display: "flex",
        alignItems: "flex-end",
        position: "relative",
        pt: 2,
        pb: 3,
      }}
    >
      {/* Y-axis label */}
      <Box
        sx={{
          position: "absolute",
          left: "-25px",
          top: "50%",
          transform: "rotate(-90deg) translateX(50%)",
        }}
      >
        <Typography
          variant="caption"
          fontWeight="medium"
          color="text.secondary"
        >
          Number of Calls
        </Typography>
      </Box>

      {/* Horizontal grid lines */}
      {[0.25, 0.5, 0.75, 1].map((ratio) => (
        <Box
          key={ratio}
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: `calc(${ratio * 200}px + 24px)`,
            borderBottom: "1px dashed rgba(0,0,0,0.1)",
            zIndex: 0,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              position: "absolute",
              left: "-20px",
              top: "-10px",
              color: "text.secondary",
            }}
          >
            {Math.round(maxCalls * (1 - ratio))}
          </Typography>
        </Box>
      ))}

      {data.map((item, index) => (
        <Box
          key={index}
          sx={{
            flex: 1,
            mx: 0.5,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Tooltip
            title={
              <Box sx={{ p: 1 }}>
                <Typography variant="body2" fontWeight="bold">
                  {item.month}: {item.calls} calls
                </Typography>
                <Typography variant="body2" color="success.main">
                  Answered: {item.answered}
                </Typography>
                <Typography variant="body2" color="error.main">
                  Missed: {item.missed}
                </Typography>
                <Typography variant="body2" color="info.main">
                  Avg Duration: {item.duration} min
                </Typography>
              </Box>
            }
            arrow
          >
            <Box
              sx={{
                height: `${(item.calls / maxCalls) * 200}px`,
                width: "80%",
                background: `linear-gradient(180deg, #6E76E5 0%, #A5ABFF 100%)`,
                borderTopLeftRadius: 4,
                borderTopRightRadius: 4,
                transition: "all 0.4s ease-in-out",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                "&:hover": {
                  transform: "translateY(-5px)",
                  background: `linear-gradient(180deg, #4A52E3 0%, #8A90FF 100%)`,
                  boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "30%",
                  background: "rgba(255,255,255,0.2)",
                  borderTopLeftRadius: 4,
                  borderTopRightRadius: 4,
                },
              }}
            />
          </Tooltip>
          <Typography
            variant="caption"
            color="textSecondary"
            sx={{ mt: 1, fontWeight: "medium" }}
          >
            {item.month}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

// Line Chart component
const LineChart = () => {
  const data = getGraphData();
  const maxDuration = Math.max(...data.map((item) => item.duration));
  const pointRadius = 6;

  return (
    <Box
      sx={{
        height: "260px",
        position: "relative",
        pt: 2,
        pb: 3,
        px: 2,
      }}
    >
      {/* Y-axis label */}
      <Box
        sx={{
          position: "absolute",
          left: "-25px",
          top: "50%",
          transform: "rotate(-90deg) translateX(50%)",
        }}
      >
        <Typography
          variant="caption"
          fontWeight="medium"
          color="text.secondary"
        >
          Avg Duration (min)
        </Typography>
      </Box>

      {/* Horizontal grid lines */}
      {[0.25, 0.5, 0.75, 1].map((ratio) => (
        <Box
          key={ratio}
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: `calc(${ratio * 200}px + 24px)`,
            borderBottom: "1px dashed rgba(0,0,0,0.1)",
            zIndex: 0,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              position: "absolute",
              left: "-20px",
              top: "-10px",
              color: "text.secondary",
            }}
          >
            {(maxDuration * (1 - ratio)).toFixed(1)}
          </Typography>
        </Box>
      ))}

      {/* Line path */}
      <svg
        width="100%"
        height="200px"
        style={{ position: "absolute", bottom: "24px" }}
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF9800" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF9800" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Area under the line */}
        <path
          d={`
            M ${(100 / (data.length - 1)) * 0}% ${
            200 - (data[0].duration / maxDuration) * 200
          }
            ${data
              .slice(1)
              .map(
                (item, i) =>
                  `L ${(100 / (data.length - 1)) * (i + 1)}% ${
                    200 - (item.duration / maxDuration) * 200
                  }`
              )
              .join(" ")}
            V 200
            H 0
            Z
          `}
          fill="url(#lineGradient)"
          opacity="0.7"
        />

        {/* The line itself */}
        <path
          d={`
            M ${(100 / (data.length - 1)) * 0}% ${
            200 - (data[0].duration / maxDuration) * 200
          }
            ${data
              .slice(1)
              .map(
                (item, i) =>
                  `L ${(100 / (data.length - 1)) * (i + 1)}% ${
                    200 - (item.duration / maxDuration) * 200
                  }`
              )
              .join(" ")}
          `}
          stroke="#FF9800"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {data.map((item, i) => (
          <circle
            key={i}
            cx={`${(100 / (data.length - 1)) * i}%`}
            cy={200 - (item.duration / maxDuration) * 200}
            r={pointRadius}
            fill="#FFFFFF"
            stroke="#FF9800"
            strokeWidth="2"
          />
        ))}

        {/* Data point values */}
        {data.map((item, i) => (
          <text
            key={i}
            x={`${(100 / (data.length - 1)) * i}%`}
            y={200 - (item.duration / maxDuration) * 200 - 10}
            textAnchor="middle"
            fontSize="10"
            fontWeight="bold"
            fill="#555"
          >
            {item.duration}
          </text>
        ))}
      </svg>

      {/* X-axis labels */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
        {data.map((item, i) => (
          <Typography
            key={i}
            variant="caption"
            color="textSecondary"
            sx={{
              position: "absolute",
              bottom: 0,
              left: `calc(${(100 / (data.length - 1)) * i}% - 10px)`,
              fontWeight: "medium",
              width: "20px",
              textAlign: "center",
            }}
          >
            {item.month}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

// Donut Chart component for call status distribution
const DonutChart = () => {
  const answered = 683;
  const missed = 164;
  const total = answered + missed;
  const answeredPercentage = (answered / total) * 100;
  const missedPercentage = (missed / total) * 100;

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const answeredOffset = circumference * (missedPercentage / 100);

  return (
    <Box
      sx={{
        height: "260px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <Typography variant="subtitle1" fontWeight="medium" sx={{ mb: 2 }}>
        Call Status Distribution
      </Typography>

      <Box sx={{ position: "relative" }}>
        <svg width="180" height="180" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#f1f1f1"
            strokeWidth="20"
          />
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#F44336"
            strokeWidth="20"
            strokeDasharray={circumference}
            strokeDashoffset="0"
            transform="rotate(-90 100 100)"
          />
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#4CAF50"
            strokeWidth="20"
            strokeDasharray={circumference}
            strokeDashoffset={answeredOffset}
            transform="rotate(-90 100 100)"
          />
          <text
            x="100"
            y="95"
            textAnchor="middle"
            fontSize="24"
            fontWeight="bold"
            fill="#333"
          >
            {Math.round(answeredPercentage)}%
          </text>
          <text x="100" y="120" textAnchor="middle" fontSize="12" fill="#666">
            Answered
          </text>
        </svg>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 2, gap: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#4CAF50",
              mr: 1,
            }}
          />
          <Typography variant="body2">Answered ({answered})</Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#F44336",
              mr: 1,
            }}
          />
          <Typography variant="body2">Missed ({missed})</Typography>
        </Box>
      </Box>
    </Box>
  );
};

// Enhanced Summary Cards component
const EnhancedSummaryCards = () => {
  const summaryData = [
    {
      title: "Total Calls",
      value: "847",
      icon: <CallIcon sx={{ color: "#FFF", fontSize: 36 }} />,
      change: "+12%",
      trend: <TrendingUpIcon sx={{ color: "#FFF", fontSize: 16 }} />,
      color: "#6E76E5",
      description: "Across all agents",
    },
    {
      title: "Answered Calls",
      value: "683",
      icon: <PhoneIcon sx={{ color: "#FFF", fontSize: 36 }} />,
      change: "+8%",
      trend: <TrendingUpIcon sx={{ color: "#FFF", fontSize: 16 }} />,
      color: "#4CAF50",
      description: "80.6% answer rate",
    },
    {
      title: "Missed Calls",
      value: "164",
      icon: <PhoneMissedIcon sx={{ color: "#FFF", fontSize: 36 }} />,
      change: "-5%",
      trend: <TrendingDownIcon sx={{ color: "#FFF", fontSize: 16 }} />,
      color: "#F44336",
      description: "Improved from last month",
    },
    {
      title: "Avg. Duration",
      value: "4:12",
      icon: <AccessTimeIcon sx={{ color: "#FFF", fontSize: 36 }} />,
      change: "+3%",
      trend: <TrendingUpIcon sx={{ color: "#FFF", fontSize: 16 }} />,
      color: "#FF9800",
      description: "Minutes per call",
    },
  ];

  return (
    <Grid container spacing={2}>
      {summaryData.map((card, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Paper
            elevation={3}
            sx={{
              p: 0,
              display: "flex",
              flexDirection: "column",
              borderRadius: "12px",
              height: "100%",
              overflow: "hidden",
              transition: "all 0.3s",
              "&:hover": {
                boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                transform: "translateY(-4px)",
              },
            }}
          >
            <Box
              sx={{
                bgcolor: card.color,
                p: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography variant="body2" fontWeight="medium" color="white">
                  {card.title}
                </Typography>
                <Typography variant="h4" fontWeight="bold" color="white">
                  {card.value}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(255,255,255,0.2)",
                  p: 1,
                  borderRadius: "50%",
                }}
              >
                {card.icon}
              </Box>
            </Box>
            <Box sx={{ p: 2, bgcolor: "white" }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    p: 0.5,
                    borderRadius: 1,
                    bgcolor: card.change.startsWith("+")
                      ? "rgba(76, 175, 80, 0.1)"
                      : "rgba(244, 67, 54, 0.1)",
                  }}
                >
                  {card.trend}
                  <Typography
                    variant="caption"
                    fontWeight="bold"
                    color={
                      card.change.startsWith("+")
                        ? "success.main"
                        : "error.main"
                    }
                    sx={{ ml: 0.5 }}
                  >
                    {card.change}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ ml: 1 }}
                >
                  {card.description}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

// Styled Table Components
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#6E76E5",
    color: theme.palette.common.white,
    fontWeight: "bold",
    fontSize: 14,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:hover": {
    backgroundColor: "rgba(110, 118, 229, 0.08)",
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

// Main Component
export default function FollowupList() {
  const { callingTableList, noListText, loading } = useCallingContext();
  const [activeChart, setActiveChart] = useState("bar");

  console.log("this is coming in callingTableList", callingTableList);

  // Chart selector handler
  const handleChartChange = (chartType) => {
    setActiveChart(chartType);
  };

  return (
    <>
      {/* Header Graph Section - Always visible */}
      {callingTableList.count > 0 && (
        <Box
          bgcolor={"#FFFFFF"}
          boxShadow={"0 4px 20px rgba(0, 0, 0, 0.08)"}
          borderRadius={"12px"}
          border={"0.1px solid #E0E0E0"}
          overflow="hidden"
          mb={3}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #f0f0f0",
              px: 3,
              py: 2,
            }}
          >
            <Box>
              <Typography fontSize={"22px"} fontWeight={"700"} color={"#333"}>
                Call Analytics Dashboard
              </Typography>
              <Typography fontSize={"14px"} color={"#767676"}>
                Overview of call activity and performance metrics
              </Typography>
            </Box>
            <ButtonGroup variant="outlined" size="small">
              <Tooltip title="Bar Chart">
                <Button
                  onClick={() => handleChartChange("bar")}
                  variant={activeChart === "bar" ? "contained" : "outlined"}
                  color="primary"
                  startIcon={<BarChartIcon />}
                >
                  Volume
                </Button>
              </Tooltip>
              <Tooltip title="Line Chart">
                <Button
                  onClick={() => handleChartChange("line")}
                  variant={activeChart === "line" ? "contained" : "outlined"}
                  color="primary"
                  startIcon={<TimelineIcon />}
                >
                  Duration
                </Button>
              </Tooltip>
              <Tooltip title="Donut Chart">
                <Button
                  onClick={() => handleChartChange("donut")}
                  variant={activeChart === "donut" ? "contained" : "outlined"}
                  color="primary"
                  startIcon={<DonutLargeIcon />}
                >
                  Distribution
                </Button>
              </Tooltip>
            </ButtonGroup>
          </Box>

          {/* Enhanced Summary Cards */}
          <Box sx={{ p: 3, pt: 2 }}>
            <EnhancedSummaryCards />
          </Box>

          {/* Dynamic Chart Container */}
          <Box
            sx={{
              p: 3,
              pt: 0,
              height: "320px",
              borderTop: "1px solid #f0f0f0",
              transition: "all 0.3s ease",
            }}
          >
            {activeChart === "bar" && <EnhancedBarChart />}
            {activeChart === "line" && <LineChart />}
            {activeChart === "donut" && <DonutChart />}
          </Box>
        </Box>
      )}

      {/* Original Table Section with enhanced styling */}
      {callingTableList.count > 0 ? (
        <Stack
          direction={["column", "row"]}
          spacing={2}
          justifyContent={"space-between"}
        >
          <Box
            bgcolor={"#FFFFFF"}
            boxShadow={"0 4px 20px rgba(0, 0, 0, 0.08)"}
            width={"100%"}
            borderRadius={"12px"}
            border={"0.1px solid #E0E0E0"}
            sx={{
              "@media (max-width: 600px)": {
                width: "90%",
              },
            }}
            minHeight={"80vh"}
            overflow="hidden"
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #f0f0f0",
                px: 3,
                py: 2,
              }}
            >
              <Box>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#333"}>
                  Agent Wise Call Records
                </Typography>
                <Typography
                  fontSize={"14px"}
                  color={"#767676"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Total Records - {callingTableList.count}
                </Typography>
              </Box>
              <Tooltip title="Export Data">
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  sx={{ borderRadius: "8px" }}
                >
                  Export CSV
                </Button>
              </Tooltip>
            </Box>
            <TableContainer component={Paper} elevation={0}>
              <Table sx={{ minWidth: 700 }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell>S.No</StyledTableCell>
                    <StyledTableCell align="center">Agent Name</StyledTableCell>
                    <StyledTableCell align="center">
                      Agent Number
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      Client Number
                    </StyledTableCell>
                    <StyledTableCell align="center">Call Time</StyledTableCell>
                    <StyledTableCell align="center">Call Date</StyledTableCell>
                    <StyledTableCell align="center">Status</StyledTableCell>
                    <StyledTableCell align="center">
                      Call Duration
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      Call Recording
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      Description
                    </StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {callingTableList.results.map((row, index) => (
                    <StyledTableRow key={index}>
                      <StyledTableCell component="th" scope="row">
                        {index + 1}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: "50%",
                              bgcolor: "#6E76E5",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              mr: 1,
                            }}
                          >
                            <PersonIcon sx={{ color: "white", fontSize: 16 }} />
                          </Box>
                          {row.agent_name || "Juhi Thakur"}
                        </Box>
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          {row.status.toLowerCase().includes("missed") ? (
                            <PhoneMissedIcon sx={{ color: "#F44336" }} />
                          ) : row.status.toLowerCase().includes("answered") ? (
                            <PhoneIcon sx={{ color: "#4CAF50" }} />
                          ) : (
                            ""
                          )}
                          <Typography>
                            {row.agent_number
                              ? row.agent_number
                              : "918879976361"}{" "}
                          </Typography>
                        </Box>
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.client_number}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.time}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.date}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        <Box
                          sx={{
                            display: "inline-block",
                            px: 1.5,
                            py: 0.5,
                            borderRadius: "4px",
                            fontSize: "0.75rem",
                            fontWeight: "medium",
                            bgcolor: row.status.toLowerCase().includes("missed")
                              ? "rgba(244, 67, 54, 0.1)"
                              : "rgba(76, 175, 80, 0.1)",
                            color: row.status.toLowerCase().includes("missed")
                              ? "#F44336"
                              : "#4CAF50",
                          }}
                        >
                          {row.status}
                        </Box>
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.call_duration}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.recording_url ? (
                          <audio
                            controls
                            style={{
                              height: "30px",
                              borderRadius: "15px",
                              outline: "none",
                            }}
                          >
                            <source src={row.recording_url} type="audio/mpeg" />
                            Your browser does not support the audio element.
                          </audio>
                        ) : (
                          <Typography color="text.secondary" fontSize="0.8rem">
                            No Recording Available
                          </Typography>
                        )}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.description || (
                          <Typography color="text.secondary" fontSize="0.8rem">
                            No description
                          </Typography>
                        )}
                      </StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Stack>
      ) : (
        <Box
          border={"2px solid #6E76E5"}
          borderRadius={"12px"}
          bgcolor={"white"}
          mt={1}
          minHeight={"80dvh"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
        >
          {loading ? (
            <CircularProgress color="primary" size={60} />
          ) : (
            <NoDataAvailable
              text={noListText === "" ? "Apply Filter To Get List" : noListText}
              width={300}
              height={300}
              fontSize={"1.4rem"}
            />
          )}
        </Box>
      )}
    </>
  );
}
