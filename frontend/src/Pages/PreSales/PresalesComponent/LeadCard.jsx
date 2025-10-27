import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  Collapse,
  Typography,
  styled,
  IconButton,
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return (
    <Typography sx={{ fontSize: "0.8rem", color: "#6E76E5" }}>
      Show More
      <IconButton {...other} sx={{ color: "#6E76E5" }} />
    </Typography>
  );
})(({ theme }) => ({
  marginLeft: "-5px",
  // border: "2px solid black",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: "rotate(0deg)",
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: "rotate(180deg)",
      },
    },
  ],
}));

const LeadCard = ({
  lead,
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
  handleReassignClick,
  expanded,
  handleExpandClick,
}) => {
  return (
    <Card
      sx={{
        width: "100%",
        borderRadius: "10px",
        border: `2px solid ${getStatusColor(lead.Status)}`,
        boxShadow:
          "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
      }}
    >
      <CardHeader
        sx={{ fontSize: "0.3rem", py: 1 }}
        action={
          <span
            style={{
              backgroundColor: getStatusColor(lead.Status),
              color: "white",
              borderRadius: "10px",
              padding: "10px 20px",
              fontSize: "12px",
              textWrap: "nowrap",
              margin: "0 -1rem 0 0",
            }}
          >
            {lead.Status}
          </span>
        }
        title={lead.Name}
        titleTypographyProps={{
          sx: { fontSize: "0.9rem", fontWeight: "600" },
        }}
      />

      <CardContent sx={{ paddingY: 0 }}>
        <Typography
          variant="body2"
          gap={3}
          sx={{
            color: "text.secondary",
            fontSize: "0.8rem",
            display: "flex",
          }}
        >
          <span>
            <b>LeadID</b>: {lead.LeadID}
          </span>
          <span>
            <b>AssignedTo</b>: {lead.AssignedToName}
          </span>
        </Typography>

        <ExpandMore
          expand={expanded}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          <ExpandMoreIcon />
        </ExpandMore>

        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <CardContent sx={{ padding: 0 }}>
            <Typography
              variant="body2"
              gap={3}
              sx={{
                color: "text.secondary",
                fontSize: "0.8rem",
                display: "flex",
              }}
            >
              <span>
                <b>Mobile Number</b>: {maskPhoneNumber(lead.Mobile)}
              </span>
              <span>
                <b>Source</b>: {lead.Source}
              </span>
            </Typography>

            <Typography
              variant="body2"
              gap={3}
              sx={{
                color: "text.secondary",
                fontSize: "0.8rem",
                display: "flex",
              }}
            >
              <span>
                <b>Description</b>: {lead.Description}
              </span>
            </Typography>

            <Typography
              variant="body2"
              gap={3}
              sx={{
                color: "text.secondary",
                fontSize: "0.8rem",
                display: "flex",
              }}
            >
              <span>
                <b>Next Call Date</b>: {lead.NextCallDate}
              </span>
            </Typography>

            <Typography
              variant="body2"
              gap={3}
              sx={{
                color: "text.secondary",
                fontSize: "0.8rem",
                display: "flex",
              }}
            >
              <span>
                <b>City</b>: {lead.City}
              </span>
              <span>
                <b>Project</b>: {lead.Project}
              </span>
            </Typography>
          </CardContent>
        </Collapse>
      </CardContent>

      <StylishCardActions
        currentCallStatus={callConnectedStatus}
        screenWidth={screenWidth}
        handleCallClick={handleCallClick}
        handleMobileCallClick={handleMobileCallClick}
        handleSave={handleSave}
        handleViewClick={handleViewClick}
        lead={lead}
        leads={leads}
        selectedLeadId={selectedLeadId}
        isEditing={isEditing}
        openUpdateModal={openUpdateModal}
        handleMailClick={handleMailClick}
        handleReassignClick={handleReassignClick}
      />
    </Card>
  );
};

export default LeadCard;
