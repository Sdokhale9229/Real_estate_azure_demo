import DashboardLayout from "../../../component/DashboardLayout";
import API from "../../../call_api/BaseURL";
import { Box, Button, Stack } from "@mui/material";
import { ProjectLevelContextProvider } from "../../context/ProjectLevelContext";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ProjectLevelReportHeader from "./ProjectLevelReportHeader";
import ProjectList from "./ProjectList";

export default function ProjectLevelReport() {
  const navigate = useNavigate();
  return (
    <DashboardLayout>
      <Button
        onClick={() => {
          navigate(API.routerLink + "/reports");
        }}
        startIcon={<ArrowBackIcon />}
        variant="contained"
        sx={{
          mb: "0.5rem",
          fontSize: "16px",
          fontWeight: "bold",
          backgroundColor: "#6E76E5",
          color: "#fff",
          textTransform: "none",
          padding: "8px 16px",
          borderRadius: "8px",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          "&:hover": {
            backgroundColor: "#5a64d1",
          },
        }}
      >
        Back to Reports
      </Button>
      <ProjectLevelContextProvider>
        <ProjectLevelReportHeader />
        <Stack direction={"row"} spacing={0.5}>
          <Box width={"100%"}>
            <ProjectList />
          </Box>
        </Stack>
      </ProjectLevelContextProvider>
    </DashboardLayout>
  );
}
