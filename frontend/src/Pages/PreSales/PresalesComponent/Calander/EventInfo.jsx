import { Box, Stack, Typography } from "@mui/material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";

const EventInfo = ({ event, handleSelectEvent, handleEventViewModel }) => {
  // console.log(event);
  const eventStartDate = new Date(event.startDate); // Replace `event.startDate` with the actual property name for the start date
  const isPastEvent = eventStartDate < new Date(); // Compare with the current date

  console.log("EventInfo -> event", event);
  return (
    <Box
      width="100%"
      border={2}
      sx={{
        background: isPastEvent
          ? "linear-gradient(to right, #e0e0e0, #f5f5f5)" // Subtle gradient for past events
          : "linear-gradient(to right, #6E76E5, #1e90ff)", // Vibrant gradient for upcoming events
        boxShadow:
          "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
        padding: "1rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        Radius: "12px", // Softer rounded corners
        height: "100%",
        transition: "transform 0.3s ease, box-shadow 0.3s ease", // Smooth hover effect
        "&:hover": {
          transform: "scale(1.02)", // Slight zoom effect on hover
          boxShadow:
            "rgba(50, 50, 93, 0.4) 0px 60px 110px -20px, rgba(0, 0, 0, 0.5) 0px 40px 70px -30px, rgba(10, 37, 64, 0.4) 0px -2px 6px 0px inset",
        },
      }}
    >
      <Typography
        sx={{
          fontSize: "1rem", // Slightly larger font for better readability
          fontWeight: "500", // Medium font weight for emphasis
          color: isPastEvent ? "#555555" : "#ffffff", // Dark grey for past events, white for upcoming
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        {event["lead_name"] || event["title"] || "Task Assigned"}
      </Typography>
    </Box>
  );
};

export default EventInfo;
