import {
  AppBar,
  Avatar,
  Box,
  Grid,
  IconButton,
  Input,
  MenuItem,
  Select,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  Link as MuiLink,
} from "@mui/material";
import API from "../../../../../../../../call_api/BaseURL";
import { Link } from "react-router-dom";
import { useState } from "react";
import { theme } from "../../../../../../../../common_component/Theme";
import HideTheModule from "../HideTheModule";

export default function LeadFlowPermissions() {
  const [activeComponent, setActiveComponent] = useState(null);

  const renderComponent = () => {
    switch (activeComponent) {
      case "HideModule":
        return <HideTheModule />;
      default:
        return <div>Select a permission to view details.</div>;
    }
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{ backgroundColor: theme.background, mr: "20px" }}
      >
        <Toolbar sx={{ display: "flex" }}>
          <img
            src={`${API.assetPath}assets/images/Uponly-Technologies-logo-white.png`}
            alt="logo"
            style={{ padding: 10, width: "10%", marginRight: "20%" }}
            onClick={() => window.open("/dashboard")}
          />
          <Select
            defaultValue="Config Menu"
            sx={{
              width: "160px",
              bgcolor: "#fff",
              height: "40px",
              borderRadius: "12px",
              mr: "20px",
            }}
          >
            <MenuItem value="Config Menu" disabled>
              Config Menu
            </MenuItem>
            <MenuItem value="Module level config">Module Level Config</MenuItem>
            <MenuItem value="Global config">Global Settings</MenuItem>
            <MenuItem value="User config">User Config</MenuItem>
          </Select>
          <Box mr={"auto"}>
            <Input
              placeholder="Search Configuration"
              sx={{
                color: "#4A4A4A",
                fontWeight: 600,
                padding: 0.5,
                bgcolor: theme.color,
                borderRadius: "12px",
                width: "400px",
                pl: "16px",
              }}
            />
          </Box>
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            <Tooltip title="Profile">
              <IconButton>
                <Avatar
                  alt="Remy Sharp"
                  sx={{ width: 45, height: 45, color: theme.color }}
                  src={`${API.assetPath}assets/images/Ellipse 48.png`}
                />
              </IconButton>
            </Tooltip>
            <Stack sx={{ whiteSpace: "nowrap", mt: "10px" }}>
              <Typography fontSize={"14px"} fontWeight={"600"}>
                Shubham Yadhav
              </Typography>
              <Typography fontSize={"12px"} fontWeight={"500"}>
                Admin
              </Typography>
            </Stack>
          </Box>
        </Toolbar>
      </AppBar>
      <Grid marginTop={"0px"} container spacing={2}>
        <Grid item xs={3} height={"100vh"} bgcolor={"#D3D3D3"} sx={{ p: 2 }}>
          <Box
            sx={{
              bgcolor: "#fff",
              borderRadius: "12px",
              p: 2,
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Typography
              color={"black"}
              fontWeight={"bold"}
              fontSize={"20px"}
              marginBottom={"10px"}
            >
              Permissions
            </Typography>

            <Typography
              color={"black"}
              fontWeight={"400"}
              fontSize={"16px"}
              marginBottom={"15px"}
            >
              Web Permissions
            </Typography>
            <Box paddingLeft={"5%"}>
              <MuiLink
                component={Link}
                to="/"
                underline="none"
                sx={{ display: "flex", color: "inherit", marginY: "5px" }}
              >
                Add a lead
              </MuiLink>
              <MuiLink
                component={Link}
                to="/"
                underline="none"
                sx={{ display: "block", color: "inherit", marginY: "5px" }}
              >
                Edit a lead
              </MuiLink>
              <MuiLink
                component={Link}
                to="/"
                underline="none"
                sx={{ display: "block", color: "inherit", marginY: "5px" }}
              >
                Bulk Upload
              </MuiLink>
              <MuiLink
                component={Link}
                to="/"
                underline="none"
                sx={{ display: "block", color: "inherit", marginY: "5px" }}
              >
                Download
              </MuiLink>
              <MuiLink
                component={Link}
                to="/"
                underline="none"
                sx={{ display: "block", color: "inherit", marginY: "5px" }}
              >
                Reassign
              </MuiLink>
              <MuiLink
                component={Link}
                underline="none"
                sx={{ display: "block", color: "inherit", marginY: "5px" }}
                onClick={() => setActiveComponent("HideModule")}
              >
                Hide a module
              </MuiLink>
            </Box>
            <Typography
              color={"black"}
              fontWeight={"400"}
              fontSize={"16px"}
              marginBottom={"15px"}
              marginTop={"25px"}
            >
              App Permissions
            </Typography>
            <Box paddingLeft={"5%"}>
              <MuiLink
                component={Link}
                to="/"
                underline="none"
                sx={{ display: "block", color: "inherit", marginY: "5px" }}
              >
                Add a lead
              </MuiLink>
              <MuiLink
                component={Link}
                to="/"
                underline="none"
                sx={{ display: "block", color: "inherit", marginY: "5px" }}
              >
                Edit a lead
              </MuiLink>
              <MuiLink
                component={Link}
                to="/"
                underline="none"
                sx={{ display: "block", color: "inherit", marginY: "5px" }}
              >
                Reassign a lead
              </MuiLink>
            </Box>
          </Box>
        </Grid>
        <Grid item xs={9}>
          {renderComponent()}
        </Grid>
      </Grid>
    </>
  );
}
