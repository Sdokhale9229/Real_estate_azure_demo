import React, { useState } from "react";
import { Box } from "@mui/material";
import LeadCard from "./LeadCard";

const LeadCardsContainer = ({
  paginatedData,
  getStatusColor,
  maskPhoneNumber,
  StylishCardActions,
  callConnectedStatus,
  screenWidth,
  handleCallClick,
  handleMobileCallClick,
  handleSave,
  handleViewClick,
  leads,
  selectedLeadId,
  isEditing,
  openUpdateModal,
  handleMailClick,
  handleReassignForFilter,
}) => {
  const [expanded, setExpanded] = useState(-1);

  const handleExpandClick = (index) => {
    setExpanded(expanded === index ? -1 : index);
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        marginTop: "0.5rem",
        // border:"2px solid black"
      }}
      gap={1}
    >
      {paginatedData.map((lead, index) => (
        <LeadCard
          key={lead.LeadID}
          lead={lead}
          index={index}
          getStatusColor={getStatusColor}
          maskPhoneNumber={maskPhoneNumber}
          StylishCardActions={StylishCardActions}
          callConnectedStatus={callConnectedStatus}
          screenWidth={screenWidth}
          handleCallClick={handleCallClick}
          handleMobileCallClick={handleMobileCallClick}
          handleSave={handleSave}
          handleViewClick={handleViewClick}
          leads={leads}
          selectedLeadId={selectedLeadId}
          isEditing={isEditing}
          openUpdateModal={openUpdateModal}
          handleMailClick={handleMailClick}
          handleReassignClick={handleReassignForFilter}
          expanded={expanded === index}
          handleExpandClick={() => handleExpandClick(index)}
        />
      ))}
    </Box>
  );
};

export default LeadCardsContainer;
