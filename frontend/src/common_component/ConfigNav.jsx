import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Input,
  MenuItem,
  Select,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import API from "../call_api/BaseURL";
import React from "react";
import { theme } from "./Theme";

export default function ConfigNav() {
  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: theme.background, mr: "20px", mb: "12px" }}
    >
      <Toolbar sx={{ display: "flex" }}>
        <img
          src={`${API.assetPath}assets/images/Uponly-Technologies-logo-white.png`}
          alt="logo"
          style={{ padding: 10, width: "10%", marginRight: "20%" }}
          onClick={() => window.open(API.routerLink + "/dashboard")}
        />

        <Select
          defaultValue="Config Menu"
          sx={{
            width: "160px",
            bgcolor: "#fff",
            height: "40px",
            borderRadius: "6px",
            mr: "20px",
          }}
        >
          <MenuItem value="Config Menu" disabled sx={{ display: "none" }}>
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
              borderRadius: "6px",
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
              Uponly Technologies
            </Typography>
            <Typography fontSize={"12px"} fontWeight={"500"}>
              Admin
            </Typography>
          </Stack>

          {/* <IconButton
                    size="large"
                    aria-label="show 0 new notifications"
                    sx={{ color: theme.color }}
                >
                    <Badge badgeContent={0} color="error" >
                        <SettingsOutlinedIcon />
                    </Badge>

                </IconButton> */}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
