import React from "react";
import {
  CardActions,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
  styled,
} from "@mui/material";
import CallIcon from "@mui/icons-material/Call";
import MailIcon from "@mui/icons-material/Mail";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import UpdateIcon from "@mui/icons-material/Update";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn"; // Icon for Reassign
import LeadDetailView from "./LeadDetailView"; // Ensure this path is correct
import { user, userInfo } from "../../../common_component/CurrentUserDetails";

// Styled IconButton with enhanced styles
const StyledIconButton = styled(IconButton)(({ theme, bgcolor }) => ({
  color: "#fff",
  background: bgcolor || theme.palette.primary.gradient,
  boxShadow: `0 4px 10px rgba(0,0,0,0.25)`,
  transition: "transform 0.3s, box-shadow 0.3s, background 0.3s",
  position: "relative",
  "&:hover": {
    transform: "scale(1.15)",
    boxShadow: `0 8px 20px rgba(0,0,0,0.3)`,
    background: bgcolor
      ? `linear-gradient(135deg, ${darkenColor(bgcolor, 0.1)}, ${lightenColor(
          bgcolor,
          0.1
        )})`
      : theme.palette.primary.gradientHover,
  },
  "&:active": {
    transform: "scale(1.1)",
  },
  // Pulse animation for added eye-catching effect
  "&::after": {
    content: '""',
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    top: 0,
    left: 0,
    background: "rgba(255,255,255,0.2)",
    opacity: 0,
    transition: "opacity 0.3s",
  },
  "&:hover::after": {
    opacity: 1,
    animation: "pulse 1.5s infinite",
  },
  "@keyframes pulse": {
    "0%": {
      transform: "scale(1)",
      opacity: 0.5,
    },
    "50%": {
      transform: "scale(1.2)",
      opacity: 0,
    },
    "100%": {
      transform: "scale(1)",
      opacity: 0.5,
    },
  },
}));

// Utility functions to lighten and darken colors
const lightenColor = (color, percent) => {
  const num = parseInt(color.replace("#", ""), 16),
    amt = Math.round(2.55 * percent * 100),
    R = (num >> 16) + amt,
    G = ((num >> 8) & 0x00ff) + amt,
    B = (num & 0x0000ff) + amt;
  return (
    "#" +
    (
      0x1000000 +
      (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 1 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)
  );
};

const darkenColor = (color, percent) => {
  return lightenColor(color, -percent);
};

const StylishCardActions = ({
  currentCallStatus,
  handleCallClick,
  handleMobileCallClick,
  handleMailClick,
  openUpdateModal,
  handleReassignClick, // New prop for Reassign action
  selectedLeadId,
  leads,
  setSelectedLeadId,
  isEditing,
  handleSave,
  handleViewClick,
  lead,
  screenWidth,
}) => {
  const theme = useTheme();
  //   const screenWidth = useMediaQuery(theme.breakpoints.down("sm")); // Adjust breakpoint as needed

  // Define specific colors for each action
  const actionColors = {
    call: "#4CAF50", // Green
    email: "#F44336", // Red
    whatsapp: "#25D366", // WhatsApp green
    update: "#FF9800", // Orange
    view: "#2196F3", // Blue
    reassign: "#9C27B0", // Purple for Reassign
  };

  console.log(lead, " Lead");

  return (
    <CardActions>
      {/* Call Button */}
      <Tooltip title="Call" arrow>
        <StyledIconButton
          aria-label="Call"
          bgcolor={actionColors.call}
          color={currentCallStatus === "not-initiated" ? "#fff" : "#9E9E9E"}
          //   disabled={currentCallStatus !== "not-initiated"}
          onClick={() => {
            screenWidth
              ? handleMobileCallClick(lead.Mobile, lead.LeadID, lead.Name)
              : handleCallClick(lead);
          }}
        >
          <CallIcon style={{ fontSize: 18 }} />
        </StyledIconButton>
      </Tooltip>

      {/* Mail Button */}
      <Tooltip title="Send Email" arrow>
        <StyledIconButton
          aria-label="Send Email"
          bgcolor={actionColors.email}
          onClick={() => handleMailClick(lead.email)}
        >
          <MailIcon style={{ fontSize: 18 }} />
        </StyledIconButton>
      </Tooltip>

      {/* WhatsApp Button */}
      <Tooltip title="WhatsApp" arrow>
        <StyledIconButton
          aria-label="WhatsApp"
          bgcolor={actionColors.whatsapp}
          component="a"
          href={`https://wa.me/${lead.Mobile}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon style={{ fontSize: 18 }} />
        </StyledIconButton>
      </Tooltip>

      {/* Update Button */}
      <Tooltip title="Update" arrow>
        <StyledIconButton
          aria-label="Update"
          bgcolor={actionColors.update}
          onClick={() => openUpdateModal(lead)}
        >
          <UpdateIcon style={{ fontSize: 18 }} />
        </StyledIconButton>
      </Tooltip>

      {/* View Button */}
      <Tooltip title="View Details" arrow>
        <StyledIconButton
          aria-label="View Details"
          bgcolor={actionColors.view}
          onClick={() => handleViewClick(lead.LeadID)}
        >
          <VisibilityIcon style={{ fontSize: 18 }} />
        </StyledIconButton>
      </Tooltip>

      {/* Reassign Button */}
      {JSON.parse(userInfo).department == "Admin" && ( <Tooltip title="Reassign" arrow>
            <StyledIconButton
              aria-label="Reassign"
              bgcolor={actionColors.reassign}
              onClick={() => handleReassignClick(lead.LeadID)}
            >
              <AssignmentReturnIcon style={{ fontSize: 18 }} />
            </StyledIconButton>
          </Tooltip>)}
        

      {/* Lead Detail View */}
      {selectedLeadId && (
        <LeadDetailView
          leads={leads}
          selectedLeadId={selectedLeadId}
          onBack={() => setSelectedLeadId(null)}
          isEditing={isEditing}
          onSave={handleSave}
        />
      )}
    </CardActions>
  );
};

export default StylishCardActions;
