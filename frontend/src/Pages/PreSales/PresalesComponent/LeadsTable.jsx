import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  Button,
  IconButton,
  Stack,
  Box,
  Skeleton,
  Chip,
  Avatar,
  Tooltip,
  Fade,
  Typography,
  alpha,
} from "@mui/material";
import {
  Call as CallIcon,
  Mail as MailIcon,
  WhatsApp as WhatsAppIcon,
  Update as UpdateIcon,
  Visibility as VisibilityIcon,
  Assignment as AssignmentIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Phone as PhoneIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Handshake as HandshakeIcon,
} from "@mui/icons-material";

// Color scheme for status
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

// Enhanced status color function
const getStatusColorScheme = (status) => {
  if (!status) return COLOR_SCHEME["Dead Lead"];

  const normalizedStatus = status.trim().toLowerCase();

  const statusMapping = {
    "follow up": "Follow Up",
    "new lead": "New Lead",
    decline: "Dead Lead",
    "site visit": "Site Visit Planned",
    "site visit planned": "Site Visit Planned",
    "site visit done": "Site Visit Done",
    booked: "Booked Lead",
    "booked lead": "Booked Lead",
    missed: "Inactive Lead",
    "other properties": "Other Properties",
    "resv / nego": "Hot Lead",
    revisit: "Follow Up",
    backlog: "Backlog",
    "inactive lead": "Inactive Lead",
    "dead lead": "Dead Lead",
    "hot lead": "Hot Lead",
  };

  const mappedStatus = statusMapping[normalizedStatus];
  return COLOR_SCHEME[mappedStatus] || COLOR_SCHEME["Dead Lead"];
};

// Enhanced DescriptionCell with modern design
const SmartDescriptionCell = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <TableCell
      sx={{
        borderRight: "1px solid #E5E7EB",
        minWidth: "200px",
        maxWidth: "300px",
        position: "relative",
        p: 2,
      }}
    >
      {description ? (
        <Box
          sx={{
            position: "relative",
            background: "linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)",
            borderRadius: "12px",
            p: 2,
            border: "1px solid #E2E8F0",
            transition: "all 0.2s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
              borderColor: "#C7D2FE",
              transform: "translateY(-1px)",
              boxShadow: "0 4px 12px rgba(99, 102, 241, 0.15)",
            },
          }}
        >
          <Typography
            variant="body2"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: isExpanded ? "normal" : "nowrap",
              fontSize: "13px",
              lineHeight: 1.5,
              color: "#374151",
              fontWeight: 400,
            }}
          >
            {description}
          </Typography>

          {description.length > 50 && (
            <Button
              variant="contained"
              size="small"
              onClick={() => setIsExpanded(!isExpanded)}
              startIcon={isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              sx={{
                position: "absolute",
                right: 6,
                bottom: 6,
                minWidth: "auto",
                px: 1.5,
                py: 0.5,
                fontSize: "10px",
                fontWeight: 600,
                background: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
                borderRadius: "8px",
                textTransform: "none",
                boxShadow: "0 2px 8px rgba(99, 102, 241, 0.3)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #5B61F0 0%, #7C3AED 100%)",
                  transform: "scale(1.05)",
                  boxShadow: "0 4px 12px rgba(99, 102, 241, 0.4)",
                },
                transition: "all 0.2s ease",
              }}
            >
              {isExpanded ? "Less" : "More"}
            </Button>
          )}
        </Box>
      ) : (
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          color="#9CA3AF"
          sx={{
            background: "#F9FAFB",
            borderRadius: "8px",
            p: 2,
            border: "1px dashed #D1D5DB",
          }}
        >
          <Typography variant="body2" color="inherit">
            —
          </Typography>
        </Box>
      )}
    </TableCell>
  );
};

// Ultra Modern Action Button
const ModernActionButton = ({
  onClick,
  icon,
  color,
  tooltip,
  disabled = false,
  href,
  target,
}) => {
  const buttonContent = (
    <Tooltip title={tooltip} arrow placement="top">
      <IconButton
        onClick={onClick}
        disabled={disabled}
        sx={{
          width: 44,
          height: 44,
          borderRadius: "12px",
          background: "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)",
          border: `2px solid ${alpha(color, 0.1)}`,
          color: color,
          transition: "all 0.2s ease",
          willChange: "transform, box-shadow",

          "&:hover": {
            background: `linear-gradient(135deg, ${alpha(
              color,
              0.05
            )} 0%, ${alpha(color, 0.1)} 100%)`,
            border: `2px solid ${alpha(color, 0.3)}`,
            transform: "translateY(-2px) scale(1.05)",
            boxShadow: `0 8px 25px ${alpha(color, 0.25)}`,
            color: color,
          },

          "&:active": {
            transform: "translateY(0) scale(0.95)",
            transition: "all 0.1s ease",
          },

          "&:disabled": {
            color: "#9CA3AF",
            background: "linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)",
            border: "2px solid #E5E7EB",
            transform: "none",
            boxShadow: "none",
          },
        }}
      >
        {icon}
      </IconButton>
    </Tooltip>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel="noopener noreferrer"
        style={{ textDecoration: "none" }}
      >
        {buttonContent}
      </a>
    );
  }

  return buttonContent;
};

// Premium Loading Skeleton
const ModernLoadingSkeleton = ({ isAdmin }) => {
  return (
    <TableBody>
      {[...Array(5)].map((_, index) => (
        <TableRow key={index}>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="rectangular"
              width={20}
              height={20}
              sx={{
                borderRadius: 2,
                background:
                  "linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%)",
              }}
            />
          </TableCell>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="text"
              width={80}
              height={28}
              sx={{ borderRadius: 2 }}
            />
          </TableCell>
          {isAdmin && (
            <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
              <Skeleton
                variant="text"
                width={120}
                height={28}
                sx={{ borderRadius: 2 }}
              />
            </TableCell>
          )}
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="text"
              width={140}
              height={28}
              sx={{ borderRadius: 2 }}
            />
          </TableCell>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="text"
              width={100}
              height={28}
              sx={{ borderRadius: 2 }}
            />
          </TableCell>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="rounded"
              width={80}
              height={32}
              sx={{ borderRadius: 3 }}
            />
          </TableCell>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="rounded"
              width={80}
              height={32}
              sx={{ borderRadius: 3 }}
            />
          </TableCell>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="text"
              width={120}
              height={28}
              sx={{ borderRadius: 2 }}
            />
          </TableCell>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="rectangular"
              width="100%"
              height={60}
              sx={{ borderRadius: 3 }}
            />
          </TableCell>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="text"
              width={100}
              height={28}
              sx={{ borderRadius: 2 }}
            />
          </TableCell>
          <TableCell sx={{ borderRight: "1px solid #E5E7EB", p: 2 }}>
            <Skeleton
              variant="text"
              width={120}
              height={28}
              sx={{ borderRadius: 2 }}
            />
          </TableCell>
          <TableCell sx={{ p: 2 }}>
            <Stack direction="row" spacing={1.5}>
              {[...Array(isAdmin ? 6 : 5)].map((_, btnIndex) => (
                <Skeleton
                  key={btnIndex}
                  variant="rounded"
                  width={44}
                  height={44}
                  sx={{ borderRadius: 2 }}
                />
              ))}
            </Stack>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

// Main LeadTable Component
const LeadTable = ({
  isAdmin = false,
  leadDataLoading = false,
  paginatedData = [],
  selectedRows = [],
  handleRowSelect,
  handleViewClick,
  handleCallClick,
  handleMobileCallClick,
  handleMailClick,
  openUpdateModal,
  setIsCommentModalOpen,
  setCurrentLeadIDForComment,
  formatDateString,
  formatTime,
  NoDataAvailable,
  screenWidth = 1024,
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const selectColumnWidth = 100;
  const leadIdColumnWidth = 130;
  const actionColumnWidth = 380;

  const isRowSelected = (leadId) => {
    return selectedRows.includes(leadId);
  };

  const headerBg = "#6E76E5";
  const rowBg = "#FFFFFF";
  const rowBgAlt = "#FAFAFC";

  return (
    <Fade in timeout={800}>
      <Paper
        elevation={0}
        sx={{
          marginTop: 3,
          borderRadius: "24px",
          background: "#FFFFFF",
          border: "1px solid #E2E8F0",
          boxShadow:
            "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          overflow: "hidden",
          position: "relative",

          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background:
              "linear-gradient(90deg, #6366F1, #8B5CF6, #EC4899, #EF4444, #F59E0B, #10B981)",
            backgroundSize: "300% 100%",
            animation: "gradient-flow 6s ease infinite",
            "@keyframes gradient-flow": {
              "0%": { backgroundPosition: "0% 50%" },
              "50%": { backgroundPosition: "100% 50%" },
              "100%": { backgroundPosition: "0% 50%" },
            },
          },
        }}
      >
        <TableContainer
          sx={{
            maxHeight: "600px",
            overflowX: "auto",
            overflowY: "auto",
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",

            "&::-webkit-scrollbar": {
              width: "12px",
              height: "12px",
            },
            "&::-webkit-scrollbar-track": {
              background: "#F1F5F9",
              borderRadius: "10px",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
              borderRadius: "10px",
              border: "2px solid #F1F5F9",
              "&:hover": {
                background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
              },
            },
          }}
        >
          <Table sx={{ minWidth: 1800 }} stickyHeader>
            <TableHead>
              <TableRow>
                {/* Select Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    position: "sticky",
                    left: 0,
                    zIndex: 12,
                    width: `${selectColumnWidth}px`,
                    minWidth: `${selectColumnWidth}px`,
                    maxWidth: `${selectColumnWidth}px`,
                    boxShadow: "4px 0 8px rgba(0, 0, 0, 0.1)",
                    textAlign: "center",
                    py: 3,
                  }}
                >
                  Select
                </TableCell>

                {/* Lead ID Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    position: "sticky",
                    left: `${selectColumnWidth}px`,
                    zIndex: 11,
                    boxShadow: "4px 0 8px rgba(0, 0, 0, 0.1)",
                    py: 3,
                  }}
                >
                  Lead ID
                </TableCell>

                {/* Conditionally Rendered "Assigned To" Column for Admin */}
                {isAdmin && (
                  <TableCell
                    sx={{
                      background: headerBg,
                      color: "#FFFFFF",
                      fontWeight: 700,
                      fontSize: "14px",
                      borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                      minWidth: "180px",
                      py: 3,
                    }}
                  >
                    Assigned To
                  </TableCell>
                )}

                {/* Lead Name Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "180px",
                    py: 3,
                  }}
                >
                  Lead Name
                </TableCell>

                {/* Mobile Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "140px",
                    py: 3,
                  }}
                >
                  Mobile
                </TableCell>

                {/* Status Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "120px",
                    textAlign: "center",
                    py: 3,
                  }}
                >
                  Status
                </TableCell>

                {/* Property Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "180px",
                    py: 3,
                  }}
                >
                  Property
                </TableCell>

                {/* Description Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "220px",
                    py: 3,
                  }}
                >
                  Description
                </TableCell>

                {/* Next Call Date Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "170px",
                    py: 3,
                  }}
                >
                  Next Call Date
                </TableCell>

                {/* Broker Details Column - NEW */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "180px",
                    py: 3,
                  }}
                >
                  Broker Details
                </TableCell>

                {/* Action Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    textAlign: "center",
                    position: "sticky",
                    right: 0,
                    zIndex: 12,
                    width: `${actionColumnWidth}px`,
                    minWidth: `${actionColumnWidth}px`,
                    maxWidth: `${actionColumnWidth}px`,
                    boxShadow: "-4px 0 8px rgba(0, 0, 0, 0.1)",
                    py: 3,
                  }}
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            {/* Loading State */}
            {leadDataLoading && <ModernLoadingSkeleton isAdmin={isAdmin} />}

            {/* Data Rows */}
            {!leadDataLoading && paginatedData.length > 0 && (
              <TableBody>
                {paginatedData.map((lead, index) => {
                  const currentRowBg = index % 2 === 0 ? rowBg : rowBgAlt;

                  return (
                    <TableRow
                      key={lead.LeadID || index}
                      sx={{
                        background: currentRowBg,
                        position: "relative",
                      }}
                    >
                      {/* Select Cell */}
                      <TableCell
                        sx={{
                          borderRight: "1px solid #E5E7EB",
                          position: "sticky",
                          left: 0,
                          background: currentRowBg,
                          zIndex: 10,
                          width: `${selectColumnWidth}px`,
                          minWidth: `${selectColumnWidth}px`,
                          maxWidth: `${selectColumnWidth}px`,
                          boxShadow: "2px 0 4px rgba(0, 0, 0, 0.05)",
                          textAlign: "center",
                          p: 2,
                        }}
                      >
                        <Checkbox
                          checked={isRowSelected(lead.LeadID)}
                          onChange={() => handleRowSelect(lead.LeadID)}
                          sx={{
                            color: "#6366F1",
                            "&.Mui-checked": {
                              color: "#6366F1",
                            },
                            "&:hover": {
                              background: "rgba(99, 102, 241, 0.1)",
                            },
                            "& .MuiSvgIcon-root": {
                              fontSize: 20,
                            },
                          }}
                        />
                      </TableCell>

                      {/* Lead ID Cell */}
                      <TableCell
                        sx={{
                          borderRight: "1px solid #E5E7EB",
                          position: "sticky",
                          left: `${selectColumnWidth}px`,
                          background: currentRowBg,
                          zIndex: 9,
                          boxShadow: "2px 0 4px rgba(0, 0, 0, 0.05)",
                          p: 2,
                        }}
                      >
                        <Chip
                          label={lead.LeadID || lead.lead_id || "-"}
                          size="medium"
                          sx={{
                            background:
                              "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
                            color: "#4F46E5",
                            fontWeight: 700,
                            fontSize: "12px",
                            border: "1px solid #C7D2FE",
                            borderRadius: "10px",
                            height: 32,
                            "& .MuiChip-label": {
                              px: 2,
                            },
                          }}
                        />
                      </TableCell>

                      {/* Conditionally Rendered "Assigned To" Cell for Admin */}
                      {isAdmin && (
                        <TableCell
                          sx={{
                            borderRight: "1px solid #E5E7EB",
                            minWidth: "180px",
                            p: 2,
                          }}
                        >
                          {lead.AssignedToName ? (
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={1.5}
                            >
                              <Avatar
                                sx={{
                                  width: 36,
                                  height: 36,
                                  fontSize: "14px",
                                  fontWeight: 600,
                                  background:
                                    "linear-gradient(135deg, #6366F1, #8B5CF6)",
                                  border: "2px solid #E0E7FF",
                                }}
                              >
                                {lead.AssignedToName.charAt(0).toUpperCase()}
                              </Avatar>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                color="#374151"
                              >
                                {lead.AssignedToName}
                              </Typography>
                            </Stack>
                          ) : (
                            <Box
                              display="flex"
                              alignItems="center"
                              justifyContent="center"
                              sx={{
                                background: "#F9FAFB",
                                borderRadius: "8px",
                                p: 2,
                                border: "1px dashed #D1D5DB",
                              }}
                            >
                              <Typography variant="body2" color="#9CA3AF">
                                Unassigned
                              </Typography>
                            </Box>
                          )}
                        </TableCell>
                      )}

                      {/* Lead Name Cell */}
                      <TableCell
                        sx={{
                          borderRight: "1px solid #E5E7EB",
                          minWidth: "180px",
                          cursor: "pointer",
                          p: 2,
                        }}
                        onClick={() => handleViewClick(lead.LeadID)}
                      >
                        {lead.Name || lead.name ? (
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                          >
                            <Avatar
                              sx={{
                                width: 40,
                                height: 40,
                                fontSize: "14px",
                                fontWeight: 600,
                                background:
                                  "linear-gradient(135deg, #10B981, #34D399)",
                                border: "2px solid #D1FAE5",
                              }}
                            >
                              {(lead.Name || lead.name).charAt(0).toUpperCase()}
                            </Avatar>
                            <Box>
                              <Typography
                                variant="body1"
                                fontWeight={600}
                                color="#111827"
                                sx={{ lineHeight: 1.2 }}
                              >
                                {lead.Name || lead.name}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="#6B7280"
                                sx={{ display: "block", mt: 0.5 }}
                              >
                                Click to view details
                              </Typography>
                            </Box>
                          </Stack>
                        ) : (
                          <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            sx={{
                              background: "#F9FAFB",
                              borderRadius: "8px",
                              p: 2,
                              border: "1px dashed #D1D5DB",
                            }}
                          >
                            <Typography variant="body2" color="#9CA3AF">
                              No name provided
                            </Typography>
                          </Box>
                        )}
                      </TableCell>

                      {/* Mobile Cell */}
                      <TableCell
                        sx={{
                          borderRight: "1px solid #E5E7EB",
                          minWidth: "140px",
                          p: 2,
                        }}
                      >
                        {lead.Mobile || lead.contact ? (
                          <Chip
                            icon={<PhoneIcon sx={{ fontSize: 16 }} />}
                            label={lead.Mobile || lead.contact}
                            size="medium"
                            variant="outlined"
                            sx={{
                              borderColor: "#10B981",
                              color: "#065F46",
                              backgroundColor: "#ECFDF5",
                              fontWeight: 600,
                              fontSize: "12px",
                              borderRadius: "10px",
                              height: 32,
                              "& .MuiChip-icon": {
                                color: "#10B981",
                              },
                            }}
                          />
                        ) : (
                          <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            sx={{
                              background: "#F9FAFB",
                              borderRadius: "8px",
                              p: 2,
                              border: "1px dashed #D1D5DB",
                            }}
                          >
                            <Typography variant="body2" color="#9CA3AF">
                              —
                            </Typography>
                          </Box>
                        )}
                      </TableCell>

                      {/* Status Cell */}
                      <TableCell
                        sx={{
                          borderRight: "1px solid #E5E7EB",
                          minWidth: "120px",
                          textAlign: "center",
                          p: 2,
                        }}
                      >
                        <Chip
                          label={lead.Status || lead.status}
                          sx={{
                            background: getStatusColorScheme(
                              lead.Status || lead.status
                            ).gradient,
                            color: "white",
                            fontWeight: 700,
                            fontSize: "11px",
                            height: 36,
                            borderRadius: "18px",
                            boxShadow: `0 4px 12px ${alpha(
                              getStatusColorScheme(lead.Status || lead.status)
                                .primary,
                              0.3
                            )}`,
                            "& .MuiChip-label": {
                              px: 2.5,
                            },
                          }}
                        />
                      </TableCell>

                      {/* Property Cell */}
                      <TableCell
                        sx={{
                          borderRight: "1px solid #E5E7EB",
                          minWidth: "180px",
                          p: 2,
                        }}
                      >
                        {lead.Project || lead.property ? (
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                          >
                            <Box
                              sx={{
                                width: 32,
                                height: 32,
                                borderRadius: "8px",
                                background:
                                  "linear-gradient(135deg, #F59E0B, #F97316)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <BusinessIcon
                                sx={{ fontSize: 16, color: "white" }}
                              />
                            </Box>
                            <Typography
                              variant="body2"
                              fontWeight={500}
                              color="#374151"
                            >
                              {lead.Project || lead.property}
                            </Typography>
                          </Stack>
                        ) : (
                          <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            sx={{
                              background: "#F9FAFB",
                              borderRadius: "8px",
                              p: 2,
                              border: "1px dashed #D1D5DB",
                            }}
                          >
                            <Typography variant="body2" color="#9CA3AF">
                              —
                            </Typography>
                          </Box>
                        )}
                      </TableCell>

                      {/* Description Cell */}
                      <SmartDescriptionCell description={lead.Description} />

                      {/* Next Call Date Cell */}
                      <TableCell
                        sx={{
                          borderRight: "1px solid #E5E7EB",
                          minWidth: "170px",
                          p: 2,
                        }}
                      >
                        {lead.NextCallDate ? (
                          <Box
                            sx={{
                              p: 2,
                              background:
                                "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
                              borderRadius: "12px",
                              border: "1px solid #F59E0B",
                              textAlign: "center",
                              position: "relative",
                              overflow: "hidden",

                              "&::before": {
                                content: '""',
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "2px",
                                background:
                                  "linear-gradient(90deg, #F59E0B, #F97316)",
                              },
                            }}
                          >
                            <Typography
                              variant="caption"
                              fontWeight={700}
                              color="#92400E"
                              display="block"
                              sx={{ fontSize: "11px" }}
                            >
                              {formatDateString(lead.NextCallDate)}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="#A16207"
                              sx={{ fontSize: "10px" }}
                            >
                              {formatTime(lead.NextCallDate)}
                            </Typography>
                          </Box>
                        ) : (
                          <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            sx={{
                              background: "#F9FAFB",
                              borderRadius: "8px",
                              p: 2,
                              border: "1px dashed #D1D5DB",
                            }}
                          >
                            <Typography variant="body2" color="#9CA3AF">
                              —
                            </Typography>
                          </Box>
                        )}
                      </TableCell>

                      {/* Broker Details Cell - UPDATED */}
                      <TableCell
                        sx={{
                          borderRight: "1px solid #E5E7EB",
                          minWidth: "180px",
                          p: 2,
                        }}
                      >
                        {lead.brokerDetails?.name ||
                        lead.brokerDetails?.firmName ? (
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                          >
                            <Box
                              sx={{
                                width: 36,
                                height: 36,
                                borderRadius: "8px",
                                background:
                                  "linear-gradient(135deg, #3B82F6, #2563EB)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                border: "2px solid #DBEAFE",
                              }}
                            >
                              <HandshakeIcon
                                sx={{ fontSize: 18, color: "white" }}
                              />
                            </Box>
                            <Box>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                color="#1E40AF"
                                sx={{ lineHeight: 1.3 }}
                              >
                                {lead.brokerDetails.name ||
                                  lead.brokerDetails.firmName}
                              </Typography>
                              {lead.brokerDetails.contact && (
                                <Typography
                                  variant="caption"
                                  color="#6B7280"
                                  sx={{ display: "block", fontSize: "11px" }}
                                >
                                  {lead.brokerDetails.contact}
                                </Typography>
                              )}
                            </Box>
                          </Stack>
                        ) : (
                          <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            sx={{
                              background: "#F9FAFB",
                              borderRadius: "8px",
                              p: 2,
                              border: "1px dashed #D1D5DB",
                            }}
                          >
                            <Typography variant="body2" color="#9CA3AF">
                              No broker
                            </Typography>
                          </Box>
                        )}
                      </TableCell>

                      {/* Action Cell */}
                      <TableCell
                        sx={{
                          position: "sticky",
                          right: 0,
                          background: currentRowBg,
                          zIndex: 10,
                          width: `${actionColumnWidth}px`,
                          minWidth: `${actionColumnWidth}px`,
                          maxWidth: `${actionColumnWidth}px`,
                          boxShadow: "-2px 0 4px rgba(0, 0, 0, 0.05)",
                          p: 2,
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={1.5}
                          justifyContent="center"
                          alignItems="center"
                        >
                          <ModernActionButton
                            onClick={() =>
                              screenWidth > 480
                                ? handleCallClick(lead)
                                : handleMobileCallClick(lead.Mobile)
                            }
                            icon={<CallIcon sx={{ fontSize: 18 }} />}
                            color="#10B981"
                            tooltip="Make a Call"
                            disabled={true}
                          />

                          <ModernActionButton
                            onClick={() => handleMailClick(lead.Email)}
                            icon={<MailIcon sx={{ fontSize: 18 }} />}
                            color="#EF4444"
                            tooltip="Send Email"
                          />

                          <ModernActionButton
                            href={`https://wa.me/${lead.Mobile}`}
                            target="_blank"
                            icon={<WhatsAppIcon sx={{ fontSize: 18 }} />}
                            color="#25D366"
                            tooltip="WhatsApp"
                          />

                          <ModernActionButton
                            onClick={() => openUpdateModal(lead)}
                            icon={<UpdateIcon sx={{ fontSize: 18 }} />}
                            color="#F59E0B"
                            tooltip="Update Lead"
                          />

                          <ModernActionButton
                            onClick={() => handleViewClick(lead.LeadID)}
                            icon={<VisibilityIcon sx={{ fontSize: 18 }} />}
                            color="#6366F1"
                            tooltip="View Details"
                          />

                          {isAdmin && (
                            <ModernActionButton
                              onClick={() => {
                                setIsCommentModalOpen(true);
                                setCurrentLeadIDForComment(lead.LeadID);
                              }}
                              icon={<AssignmentIcon sx={{ fontSize: 18 }} />}
                              color="#8B5CF6"
                              tooltip="Assign Task"
                            />
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            )}

            {/* No Data Available */}
            {!leadDataLoading && paginatedData.length === 0 && (
              <TableBody>
                <TableRow>
                  <TableCell
                    colSpan={isAdmin ? 13 : 12}
                    sx={{
                      textAlign: "center",
                      py: 8,
                      border: "none",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 3,
                      }}
                    >
                      <Box
                        sx={{
                          width: 80,
                          height: 80,
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg, #6366F1, #8B5CF6)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          opacity: 0.1,
                        }}
                      >
                        <PersonIcon sx={{ fontSize: 40, color: "white" }} />
                      </Box>
                      <Box textAlign="center">
                        <Typography
                          variant="h6"
                          color="#374151"
                          fontWeight={600}
                          sx={{ mb: 1 }}
                        >
                          No Leads Available
                        </Typography>
                        <Typography variant="body2" color="#6B7280">
                          There are no leads to display at the moment.
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </TableContainer>
      </Paper>
    </Fade>
  );
};

export default LeadTable;
