import {
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    Grid,
    Typography,
  } from "@mui/material";
  import React from "react";
  
  const HideTheModule = () => {
    const roles = [
      "AH",
      "BDR",
      "bdr__deprecated",
      "Central Team",
      "central_team__deprecated",
      "CH",
      "FH",
      "hiderole",
      "NSH",
      "RH",
      "SM",
      "SUPER CENTRAL TEAM",
      "super_central_team",
      "UAM CHECKER",
      "UAM MAKER",
      "UAM REVIEW",
      "VH",
      "ZH",
    ];
  
    const systemroles = [
      "ADMIN",
      "AGENT",
      "ALL",
      "MANAGER",
      "SELFSERVE_ADMIN",
      "SU",
    ];
    return (
      <Box>
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Typography fontWeight={"bold"} fontSize={"18px"} marginTop={"5px"}>
            Hide The Module (Web)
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
  
        <Typography color={"gray"} fontSize={"13px"}>
          Select the roles that should not see the module
        </Typography>
        <Typography fontWeight={"bold"} fontSize={"14px"} marginTop={"25px"}>
          Roles
        </Typography>
        <hr />
        <Box>
          <Grid container spacing={2}>
            {roles.map((role, index) => (
              <Grid item xs={3} key={index}>
                <FormControlLabel
                  control={
                    <Checkbox
                      sx={{
                        transform: "scale(0.8)", // Adjust this value as needed
                      }}
                    />
                  }
                  label={role}
                  sx={{ "& .MuiTypography-root": { fontSize: "12px" } }}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
        <Typography fontWeight={"bold"} fontSize={"14px"} marginTop={"25px"}>
          System Roles
        </Typography>
        <hr />
        <Box>
          <Grid container spacing={2}>
            {systemroles.map((role, index) => (
              <Grid item xs={3} key={index}>
                <FormControlLabel
                  control={
                    <Checkbox
                      sx={{
                        transform: "scale(0.8)", // Adjust this value as needed
                      }}
                    />
                  }
                  label={role}
                  sx={{ "& .MuiTypography-root": { fontSize: "12px" } }}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    );
  };
  
  export default HideTheModule;
  