import * as React from "react";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import AgentWiseGoal from "./GoalCards/AgentWiseGoal";
import TeamWiseGoal from "./GoalCards/TeamWiseGoal";

export default function Goal() {
  const [showAgentWiseGoal, setShowAgentWiseGoal] = React.useState(false);
  const [showTeamWiseGoal, setShowTeamWiseGoal] = React.useState(false);

  const handleAgentWiseGoalClick = () => {
    console.log("Agent Wise Goal Clicked");
    setShowAgentWiseGoal(!showAgentWiseGoal);
    setShowTeamWiseGoal(false);
  };

  const handleTeamWiseGoalClick = () => {
    console.log("Team Wise Goal Clicked");
    setShowTeamWiseGoal(!showTeamWiseGoal);
    setShowAgentWiseGoal(false);
  };
  return (
    <>
      <Box
        borderRadius={2}
        bgcolor={"#fff"}
        mt={"10px"}
        padding={"2rem"}
        // mb={"0.5rem"}
        sx={{
          overflowX: "auto", // Enable horizontal scrolling
          maxWidth: "100%",
        }}
      >
        <Stack
          sx={{
            display: "flex",
            justifyContent: "start",
            flexDirection: "row",
            flexWrap: "nowrap", // Ensure no wrapping to allow horizontal scroll
            width: "100%",
            gap: "3.5rem",
            whiteSpace: "nowrap", // Prevent content from wrapping to the next line
          }}
        >
          {/* Agent Goal Card code starts here */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              // maxWidth: 300,
              width: "300px",
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
              pointerEvents: "none", // Disable pointer events
              opacity: 0.7, // Make it semi-transparent
            }}
            onClick={handleAgentWiseGoalClick}
          >
            <CardActionArea disabled>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <QueryStatsIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Agent Goal
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Manage your Agent Goals
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Agent Goal Card code ends here */}
          {/* Team Goal Card code starts here */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              // maxWidth: 300,
              width: "300px",
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
              pointerEvents: "none", // Disable pointer events
              opacity: 0.7, // Make it semi-transparent
            }}
            onClick={handleTeamWiseGoalClick}
          >
            <CardActionArea disabled>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AutoGraphIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Team Goal
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Manage your Team Goals
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Team Goal Card code ends here */}
        </Stack>
      </Box>
      {showAgentWiseGoal && <AgentWiseGoal title={"Agent Goal"} />}
      {showTeamWiseGoal && <TeamWiseGoal title={"Team Goal"} />}
    </>
  );
}
