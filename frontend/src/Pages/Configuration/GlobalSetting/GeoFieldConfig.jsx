import React, { useState } from "react";
import ConfigNav from "../../../common_component/ConfigNav";
import {
  Checkbox,
  Box,
  Button,
  Stack,
  Typography,
  FormControlLabel,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import API from "../../../call_api/BaseURL";
import { theme } from "../../../common_component/Theme";

export default function GeoFieldConfig() {
  const [showGeoConfigForm, setShowGeoConfigForm] = useState(false);
  const [showNearbyForm, setShowNearbyForm] = useState(false);
  const [userRole, setUserRole] = useState("");

  const handleGeoConfigCheckboxChange = (event) => {
    setShowGeoConfigForm(event.target.checked);
  };

  const handleNearbyCheckboxChange = (event) => {
    setShowNearbyForm(event.target.checked);
  };

  const handleUserRoleChange = (event) => {
    setUserRole(event.target.value);
  };

  return (
    <>
      <ConfigNav />
      <Stack direction={"row"} spacing={1} ml={"10px"} mr={"10px"}>
        <Box
          boxShadow="rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;"
          width="30%"
          height="84vh"
          borderRadius="10px"
          display="flex"
          flexDirection="column"
          justifyContent="space-between"
        >
          <Box display="flex" justifyContent="center" my={2}>
            <Button
              sx={{ bgcolor: theme.background, color: "#fff", width: "60%" }}
            >
              Basic Settings
            </Button>
          </Box>

          <Box
            p={2}
            flexGrow={1}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <img
              src={`${API.assetPath}assets/images/geofence.png`}
              alt="Example"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                borderRadius: "10px",
              }}
            />
          </Box>
        </Box>

        <Box
          boxShadow="rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px"
          width={"68%"}
          p={1}
          borderRadius={"10px"}
        >
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <Typography fontWeight={"bold"} fontSize={"18px"} marginTop={"5px"}>
              Geo Fencing Configuration
            </Typography>
            <Box>
              <Button variant="outlined" sx={{ mr: 2, width: "100px" }}>
                Discard
              </Button>
              <Button
                variant="contained"
                color="error"
                sx={{ mr: 2, width: "100px" }}
              >
                Save
              </Button>
            </Box>
          </Box>

          <Box mb={"20px"}>
            <Typography
              fontSize={"20px"}
              fontWeight={"600"}
              color={"#6b6b6b"}
              mb={-0.7}
            >
              Select and Enable the Geo Configurations
            </Typography>
            <Box
              display="flex"
              flexDirection="column"
              mt="10%"
              justifyContent={"auto"}
              color={theme.background}
              fontWeight={"600"}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={showGeoConfigForm}
                    onChange={handleGeoConfigCheckboxChange}
                    color="primary"
                  />
                }
                label="Enable Geo Configuration"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={showNearbyForm}
                    onChange={handleNearbyCheckboxChange}
                    color="primary"
                  />
                }
                label="Enable Nearby"
              />
            </Box>
          </Box>

          {showGeoConfigForm && (
            <Box>
              <TextField
                label="Enter the Radius"
                variant="outlined"
                fullWidth
                margin="normal"
              />
              <FormControl variant="outlined" fullWidth margin="normal">
                <InputLabel>User Role</InputLabel>
                <Select
                  value={userRole}
                  onChange={handleUserRoleChange}
                  label="User Role"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="manager">Manager</MenuItem>
                  <MenuItem value="ah">AH</MenuItem>
                  <MenuItem value="vh">VH</MenuItem>
                  <MenuItem value="ch">CH</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}

          {showNearbyForm && (
            <Box>
              <TextField
                label="Enter Nearby Radius"
                variant="outlined"
                fullWidth
                margin="normal"
              />
              <FormControl variant="outlined" fullWidth margin="normal">
                <InputLabel>User Role</InputLabel>
                <Select
                  value={userRole}
                  onChange={handleUserRoleChange}
                  label="User Role"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="manager">Manager</MenuItem>
                  <MenuItem value="ah">AH</MenuItem>
                  <MenuItem value="vh">VH</MenuItem>
                  <MenuItem value="ch">CH</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}

          <Box mt={2}>
            <Typography variant="caption" color="textSecondary">
              * Please choose these values in meters. *
            </Typography>
          </Box>
        </Box>
      </Stack>
    </>
  );
}
