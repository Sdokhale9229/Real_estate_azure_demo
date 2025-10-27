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
  Chip,
  IconButton,
  Stack,
  Box,
  Typography,
  Tooltip,
  Fade,
  alpha,
  Avatar,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import MailIcon from "@mui/icons-material/Mail";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import FileEditIcon from "@mui/icons-material/Edit";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ArticleIcon from "@mui/icons-material/Article";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ApartmentIcon from "@mui/icons-material/Apartment";

// Color scheme for booking status
const STATUS_COLOR_SCHEME = {
  Pending: {
    primary: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
  },
  "In Progress": {
    primary: "#3B82F6",
    gradient: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
  },
  Completed: {
    primary: "#10B981",
    gradient: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
  },
  Cancelled: {
    primary: "#EF4444",
    gradient: "linear-gradient(135deg, #EF4444 0%, #F87171 100%)",
  },
};

const getStatusColorScheme = (status) => {
  return STATUS_COLOR_SCHEME[status] || STATUS_COLOR_SCHEME["Pending"];
};

// Modern Action Button Component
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
          width: 36,
          height: 36,
          borderRadius: "10px",
          background: "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)",
          border: `2px solid ${alpha(color, 0.1)}`,
          color: color,
          transition: "all 0.2s ease",

          "&:hover": {
            background: `linear-gradient(135deg, ${alpha(
              color,
              0.05
            )} 0%, ${alpha(color, 0.1)} 100%)`,
            border: `2px solid ${alpha(color, 0.3)}`,
            transform: "translateY(-2px) scale(1.05)",
            boxShadow: `0 6px 20px ${alpha(color, 0.25)}`,
            color: color,
          },

          "&:active": {
            transform: "translateY(0) scale(0.95)",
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

// Main PropertyTable Component
const PropertyTable = ({
  paginatedData = [],
  selectedRows = [],
  handleCheckboxChange,
  getTokenPaidDisplay,
  getTokenPaidColor,
  getStatusColor,
  handleCallClick,
  handleMailClick,
  getActionButtons,
  handleStartManualBooking,
  handleCompleteManualBooking,
  handleContinueDigitalBooking,
  handleNocIconClick,
  handleParkingClick,
  handleViewClick,
}) => {
  const headerBg = "#6E76E5";
  const selectColumnWidth = 70;
  const actionColumnWidth = 360;

  return (
    <Fade in timeout={800}>
      <Paper
        elevation={0}
        sx={{
          marginTop: 3,
          borderRadius: "20px",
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

            "&::-webkit-scrollbar": {
              width: "10px",
              height: "10px",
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
          <Table sx={{ minWidth: 1600 }} stickyHeader>
            <TableHead>
              <TableRow>
                {/* Select Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    position: "sticky",
                    left: 0,
                    zIndex: 12,
                    width: `${selectColumnWidth}px`,
                    minWidth: `${selectColumnWidth}px`,
                    boxShadow: "4px 0 8px rgba(0, 0, 0, 0.1)",
                    textAlign: "center",
                    py: 2,
                  }}
                >
                  Select
                </TableCell>

                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "100px",
                    py: 2,
                  }}
                >
                  ID
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "160px",
                    py: 2,
                  }}
                >
                  Client Name
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "200px",
                    py: 2,
                  }}
                >
                  Contact Details
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "140px",
                    py: 2,
                  }}
                >
                  Property
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "120px",
                    py: 2,
                  }}
                >
                  Token Amount
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "110px",
                    py: 2,
                  }}
                >
                  Token Paid
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "110px",
                    py: 2,
                  }}
                >
                  Method
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "130px",
                    textAlign: "center",
                    py: 2,
                  }}
                >
                  Booking Status
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "140px",
                    textAlign: "center",
                    py: 2,
                  }}
                >
                  Unit Details
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "120px",
                    py: 2,
                  }}
                >
                  Fund Source
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "120px",
                    py: 2,
                  }}
                >
                  Pending
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "110px",
                    py: 2,
                  }}
                >
                  Next Call
                </TableCell>
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    borderRight: "1px solid rgba(255, 255, 255, 0.1)",
                    minWidth: "180px",
                    py: 2,
                  }}
                >
                  Remark
                </TableCell>

                {/* Actions Column */}
                <TableCell
                  sx={{
                    background: headerBg,
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "13px",
                    textAlign: "center",
                    position: "sticky",
                    right: 0,
                    zIndex: 12,
                    width: `${actionColumnWidth}px`,
                    minWidth: `${actionColumnWidth}px`,
                    boxShadow: "-4px 0 8px rgba(0, 0, 0, 0.1)",
                    py: 2,
                  }}
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedData.map((property, index) => {
                const currentRowBg = index % 2 === 0 ? "#FFFFFF" : "#FAFAFC";

                return (
                  <TableRow
                    key={property.id}
                    sx={{
                      background: currentRowBg,
                      "&:hover": {
                        background: "#F3F4F6",
                        "& .MuiTableCell-root": {
                          background: "#F3F4F6",
                        },
                      },
                      transition: "all 0.2s ease",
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
                        boxShadow: "2px 0 4px rgba(0, 0, 0, 0.05)",
                        textAlign: "center",
                        p: 1.5,
                      }}
                    >
                      <Checkbox
                        checked={selectedRows.includes(property.id)}
                        onChange={() => handleCheckboxChange(property.id)}
                        sx={{
                          color: "#6366F1",
                          "&.Mui-checked": { color: "#6366F1" },
                          "&:hover": { background: "rgba(99, 102, 241, 0.1)" },
                          "& .MuiSvgIcon-root": { fontSize: 18 },
                        }}
                      />
                    </TableCell>

                    {/* Customer ID */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Chip
                        label={`#${property.id}`}
                        size="small"
                        sx={{
                          background:
                            "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
                          color: "#4F46E5",
                          fontWeight: 700,
                          fontSize: "11px",
                          border: "1px solid #C7D2FE",
                          borderRadius: "8px",
                          height: 26,
                        }}
                      />
                    </TableCell>

                    {/* Client Name */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Avatar
                          sx={{
                            width: 32,
                            height: 32,
                            fontSize: "13px",
                            fontWeight: 600,
                            background:
                              "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            border: "2px solid #E0E7FF",
                          }}
                        >
                          {property.clientName.charAt(0).toUpperCase()}
                        </Avatar>
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          color="#111827"
                          sx={{ fontSize: "13px" }}
                        >
                          {property.clientName}
                        </Typography>
                      </Stack>
                    </TableCell>

                    {/* Contact Details (Email + Phone Combined) */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Stack spacing={0.5}>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.8}
                        >
                          <PhoneIcon sx={{ fontSize: 14, color: "#10B981" }} />
                          <Typography
                            variant="body2"
                            color="#374151"
                            sx={{ fontSize: "12px", fontWeight: 500 }}
                          >
                            {property.contact}
                          </Typography>
                        </Stack>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.8}
                        >
                          <MailIcon sx={{ fontSize: 14, color: "#EF4444" }} />
                          <Typography
                            variant="body2"
                            color="#6B7280"
                            sx={{ fontSize: "11px" }}
                          >
                            {property.email}
                          </Typography>
                        </Stack>
                      </Stack>
                    </TableCell>

                    {/* Property */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        color="#374151"
                        sx={{ fontSize: "13px" }}
                      >
                        {property.propertyName}
                      </Typography>
                    </TableCell>

                    {/* Token Amount */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Chip
                        label={`₹${
                          property.configurations
                            ? property.configurations
                            : 0.0
                        }`}
                        size="small"
                        sx={{
                          background:
                            "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
                          color: "#92400E",
                          fontWeight: 700,
                          fontSize: "11px",
                          height: 24,
                          border: "1px solid #F59E0B",
                        }}
                      />
                    </TableCell>

                    {/* Token Paid */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Chip
                        label={getTokenPaidDisplay(property.tokenAmountPaid)}
                        size="small"
                        sx={{
                          backgroundColor: `${getTokenPaidColor(
                            property.tokenAmountPaid
                          )}20`,
                          color: getTokenPaidColor(property.tokenAmountPaid),
                          fontWeight: 700,
                          fontSize: "10px",
                          height: 24,
                          border: `1px solid ${getTokenPaidColor(
                            property.tokenAmountPaid
                          )}`,
                        }}
                      />
                    </TableCell>

                    {/* Method */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Chip
                        label={property.bookingMethod}
                        size="small"
                        sx={{
                          background:
                            property.bookingMethod === "digital"
                              ? "linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)"
                              : "linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)",
                          color:
                            property.bookingMethod === "digital"
                              ? "#1E40AF"
                              : "#374151",
                          fontWeight: 600,
                          fontSize: "10px",
                          textTransform: "capitalize",
                          height: 24,
                          border: `1px solid ${
                            property.bookingMethod === "digital"
                              ? "#3B82F6"
                              : "#9CA3AF"
                          }`,
                        }}
                      />
                    </TableCell>

                    {/* Booking Status */}
                    <TableCell
                      sx={{
                        borderRight: "1px solid #E5E7EB",
                        p: 1.5,
                        textAlign: "center",
                      }}
                    >
                      <Chip
                        label={property.bookstatus}
                        sx={{
                          background: getStatusColorScheme(property.bookstatus)
                            .gradient,
                          color: "white",
                          fontWeight: 700,
                          fontSize: "10px",
                          height: 28,
                          borderRadius: "14px",
                          boxShadow: `0 4px 12px ${alpha(
                            getStatusColorScheme(property.bookstatus).primary,
                            0.3
                          )}`,
                        }}
                      />
                    </TableCell>

                    {/* Unit Details (Wing, Flat, Floor Combined) */}
                    <TableCell
                      sx={{
                        borderRight: "1px solid #E5E7EB",
                        p: 1.5,
                        textAlign: "center",
                      }}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.5}
                        justifyContent="center"
                      >
                        <ApartmentIcon
                          sx={{ fontSize: 16, color: "#6366F1" }}
                        />
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          color="#374151"
                          sx={{ fontSize: "12px" }}
                        >
                          {property.wing}-{property.flatno}
                        </Typography>
                        <Chip
                          label={`F${property.floor}`}
                          size="small"
                          sx={{
                            background: "#EEF2FF",
                            color: "#4F46E5",
                            fontWeight: 600,
                            fontSize: "10px",
                            height: 20,
                            minWidth: 30,
                          }}
                        />
                      </Stack>
                    </TableCell>

                    {/* Fund Source */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      {property.location === "bank-loan" ? (
                        <Chip
                          icon={<AccountBalanceIcon sx={{ fontSize: 12 }} />}
                          label="Bank"
                          size="small"
                          sx={{
                            background:
                              "linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%)",
                            color: "#991B1B",
                            fontWeight: 600,
                            fontSize: "10px",
                            height: 24,
                            border: "1px solid #EF4444",
                          }}
                        />
                      ) : (
                        <Typography
                          variant="body2"
                          color="#6B7280"
                          sx={{ fontSize: "12px" }}
                        >
                          {property.location}
                        </Typography>
                      )}
                    </TableCell>

                    {/* Pending Amount */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Typography
                        variant="body2"
                        fontWeight={700}
                        sx={{
                          color:
                            parseFloat(property.pendingAmount) > 0
                              ? "#DC2626"
                              : "#059669",
                          fontSize: "13px",
                        }}
                      >
                        ₹{property.pendingAmount}
                      </Typography>
                    </TableCell>

                    {/* Next Call */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      {property.nextCallDate ? (
                        <Box
                          sx={{
                            p: 1,
                            background:
                              "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
                            borderRadius: "8px",
                            border: "1px solid #F59E0B",
                            textAlign: "center",
                          }}
                        >
                          <Typography
                            variant="caption"
                            fontWeight={700}
                            color="#92400E"
                            sx={{ fontSize: "10px" }}
                          >
                            {property.nextCallDate}
                          </Typography>
                        </Box>
                      ) : (
                        <Typography
                          variant="body2"
                          color="#9CA3AF"
                          textAlign="center"
                        >
                          —
                        </Typography>
                      )}
                    </TableCell>

                    {/* Latest Remark */}
                    <TableCell
                      sx={{ borderRight: "1px solid #E5E7EB", p: 1.5 }}
                    >
                      <Typography
                        variant="body2"
                        color="#6B7280"
                        sx={{
                          fontSize: "12px",
                          maxWidth: "180px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                        title={property.comment}
                      >
                        {property.comment || "—"}
                      </Typography>
                    </TableCell>

                    {/* Actions Cell */}
                    <TableCell
                      sx={{
                        position: "sticky",
                        right: 0,
                        background: currentRowBg,
                        zIndex: 10,
                        width: `${actionColumnWidth}px`,
                        minWidth: `${actionColumnWidth}px`,
                        boxShadow: "-2px 0 4px rgba(0, 0, 0, 0.05)",
                        p: 1.5,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1}
                        justifyContent="center"
                        alignItems="center"
                        sx={{ flexWrap: "wrap", gap: "6px" }}
                      >
                        <ModernActionButton
                          onClick={() => handleCallClick(property.contact)}
                          icon={<PhoneIcon sx={{ fontSize: 16 }} />}
                          color="#10B981"
                          tooltip="Call"
                          disabled={true}
                        />

                        <ModernActionButton
                          onClick={() => handleMailClick(property.email)}
                          icon={<MailIcon sx={{ fontSize: 16 }} />}
                          color="#EF4444"
                          tooltip="Email"
                        />

                        {property.contact && property.contact !== "-" ? (
                          <ModernActionButton
                            href={`https://wa.me/${property.contact}`}
                            target="_blank"
                            icon={<WhatsAppIcon sx={{ fontSize: 16 }} />}
                            color="#25D366"
                            tooltip="WhatsApp"
                          />
                        ) : (
                          <ModernActionButton
                            icon={<WhatsAppIcon sx={{ fontSize: 16 }} />}
                            color="#9CA3AF"
                            tooltip="No contact"
                            disabled
                          />
                        )}

                        {(() => {
                          const actions = getActionButtons(property);

                          if (actions.showStartManual) {
                            return (
                              <ModernActionButton
                                onClick={() =>
                                  handleStartManualBooking(property)
                                }
                                icon={<FileEditIcon sx={{ fontSize: 16 }} />}
                                color="#F59E0B"
                                tooltip="Start Manual"
                              />
                            );
                          }

                          if (actions.showCompleteManual) {
                            return (
                              <ModernActionButton
                                onClick={() =>
                                  handleCompleteManualBooking(property)
                                }
                                icon={<UploadFileIcon sx={{ fontSize: 16 }} />}
                                color="#F59E0B"
                                tooltip="Complete"
                              />
                            );
                          }

                          if (actions.showContinueDigital) {
                            return (
                              <ModernActionButton
                                onClick={() =>
                                  handleContinueDigitalBooking(property)
                                }
                                icon={<PlayArrowIcon sx={{ fontSize: 16 }} />}
                                color="#3B82F6"
                                tooltip="Continue"
                              />
                            );
                          }

                          return null;
                        })()}

                        {property.location === "bank-loan" && (
                          <ModernActionButton
                            onClick={() => handleNocIconClick(property)}
                            icon={<ArticleIcon sx={{ fontSize: 16 }} />}
                            color="#DC2626"
                            tooltip="NOC"
                          />
                        )}

                        {property.bookstatus === "Completed" && (
                          <>
                            <ModernActionButton
                              onClick={() => handleParkingClick(property)}
                              icon={<LocalParkingIcon sx={{ fontSize: 16 }} />}
                              color="#F59E0B"
                              tooltip="Parking"
                            />
                            <ModernActionButton
                              onClick={() => handleViewClick(property)}
                              icon={<VisibilityIcon sx={{ fontSize: 16 }} />}
                              color="#6366F1"
                              tooltip="View"
                            />
                          </>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Fade>
  );
};

export default PropertyTable;
