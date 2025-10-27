import React, { useState, useEffect } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
  Alert,
  Chip,
  Fade,
} from "@mui/material";
import { Box } from "@mui/system";
import { TrendingUp, AccountBalance } from "@mui/icons-material";

const MoreDetails = ({ customerId = "159" }) => {
  const [brokers, setBrokers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBrokers();
  }, [customerId]);

  const fetchBrokers = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/dashboard/get_brokers_by_customer.php?customer_id=${customerId}`
      );
      const result = await response.json();

      if (result.status && result.data) {
        setBrokers(result.data);
        setError(null);
      } else {
        setError("Failed to load broker data");
      }
    } catch (err) {
      setError("Error fetching broker information");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalBrokerage = () => {
    return brokers.reduce((sum, broker) => sum + (broker.brokerage || 0), 0);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatPercentage = (value) => {
    return `${value.toFixed(2)}%`;
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <CircularProgress size={50} sx={{ color: "#6E76E5" }} />
        <Typography variant="body1" color="text.secondary">
          Loading broker details...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 2 }}>
        <Alert severity="error" sx={{ borderRadius: "12px" }}>
          {error}
        </Alert>
      </Box>
    );
  }

  return (
    <Fade in={true} timeout={800}>
      <Box sx={{ p: 2 }}>
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <AccountBalance sx={{ fontSize: 40, color: "#6E76E5" }} />
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  background:
                    "linear-gradient(135deg, #6E76E5 0%, #8B5CF6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Broker Details
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Comprehensive brokerage information
              </Typography>
            </Box>
          </Box>

          {brokers.length > 0 && (
            <Box
              sx={{
                background: "linear-gradient(135deg, #6E76E5 0%, #8B5CF6 100%)",
                borderRadius: "16px",
                p: 2,
                boxShadow: "0 4px 20px rgba(110, 118, 229, 0.3)",
              }}
            >
              <Typography
                variant="caption"
                sx={{ color: "rgba(255,255,255,0.9)", display: "block" }}
              >
                Total Brokerage
              </Typography>
              <Typography variant="h5" sx={{ color: "white", fontWeight: 700 }}>
                {formatPercentage(calculateTotalBrokerage())}
              </Typography>
            </Box>
          )}
        </Box>

        {/* Statistics Cards */}
        {brokers.length > 0 && (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 2,
              mb: 3,
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: "12px",
                border: "1px solid #E0E0E0",
                background: "linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%)",
              }}
            >
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Total Brokers
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, color: "#6E76E5" }}
              >
                {brokers.length}
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: "12px",
                border: "1px solid #E0E0E0",
                background: "linear-gradient(135deg, #F5F7FA 0%, #FFFFFF 100%)",
              }}
            >
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Average Brokerage
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, color: "#8B5CF6" }}
              >
                {formatPercentage(calculateTotalBrokerage() / brokers.length)}
              </Typography>
            </Paper>
          </Box>
        )}

        {/* Table */}
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            border: "1px solid #E0E0E0",
          }}
        >
          <Table sx={{ minWidth: 650 }} aria-label="broker details table">
            <TableHead>
              <TableRow
                sx={{
                  background:
                    "linear-gradient(135deg, #6E76E5 0%, #8B5CF6 100%)",
                }}
              >
                <TableCell
                  sx={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "white",
                    textAlign: "center",
                    padding: "16px",
                    borderRight: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  Broker ID
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "white",
                    textAlign: "center",
                    padding: "16px",
                    borderRight: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  Broker Name
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "white",
                    textAlign: "center",
                    padding: "16px",
                    borderRight: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  Brokerage %
                </TableCell>
                <TableCell
                  sx={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "white",
                    textAlign: "center",
                    padding: "16px",
                  }}
                >
                  Status
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {brokers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} sx={{ textAlign: "center", py: 6 }}>
                    <Typography variant="body1" color="text.secondary">
                      No broker data available
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                brokers.map((broker, index) => (
                  <TableRow
                    key={broker.id}
                    sx={{
                      "&:nth-of-type(odd)": {
                        backgroundColor: "#F9FAFB",
                      },
                      "&:nth-of-type(even)": {
                        backgroundColor: "white",
                      },
                      "&:hover": {
                        backgroundColor: "#EEF2FF",
                        transition: "all 0.3s ease",
                        transform: "scale(1.005)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    <TableCell
                      sx={{
                        border: "1px solid #E0E0E0",
                        textAlign: "center",
                        padding: "16px",
                        fontWeight: 600,
                        color: "#6E76E5",
                      }}
                    >
                      #{broker.id}
                    </TableCell>
                    <TableCell
                      sx={{
                        border: "1px solid #E0E0E0",
                        textAlign: "center",
                        padding: "16px",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 1,
                        }}
                      >
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg, #6E76E5 0%, #8B5CF6 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontWeight: 700,
                            fontSize: "14px",
                          }}
                        >
                          {broker.name
                            ? broker.name.charAt(0).toUpperCase()
                            : "?"}
                        </Box>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {broker.salutation ? `${broker.salutation} ` : ""}
                          {broker.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell
                      sx={{
                        border: "1px solid #E0E0E0",
                        textAlign: "center",
                        padding: "16px",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 1,
                        }}
                      >
                        <TrendingUp sx={{ color: "#10B981", fontSize: 20 }} />
                        <Typography
                          variant="body1"
                          sx={{
                            fontWeight: 700,
                            color: "#10B981",
                            fontSize: "16px",
                          }}
                        >
                          {formatPercentage(broker.brokerage)}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell
                      sx={{
                        border: "1px solid #E0E0E0",
                        textAlign: "center",
                        padding: "16px",
                      }}
                    >
                      <Chip
                        label="Active"
                        size="small"
                        sx={{
                          backgroundColor: "#D1FAE5",
                          color: "#065F46",
                          fontWeight: 600,
                          borderRadius: "8px",
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Footer Info */}
        {brokers.length > 0 && (
          <Box
            sx={{
              mt: 2,
              p: 2,
              background: "linear-gradient(135deg, #F9FAFB 0%, #FFFFFF 100%)",
              borderRadius: "12px",
              border: "1px solid #E0E0E0",
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Last updated:{" "}
              {new Date(brokers[0].updated_at).toLocaleString("en-IN")}
            </Typography>
          </Box>
        )}
      </Box>
    </Fade>
  );
};

export default MoreDetails;
