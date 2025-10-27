// components/AddressDetailsHeader.jsx
import React from "react";
import { Grid, Typography, Box } from "@mui/material";
import { styled, useTheme, keyframes } from "@mui/system";

// Define keyframes for subtle underline animation
const underlineAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 100% 50%;
  }
`;

// Styled Components
const FormSection = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  textTransform: "none",
  fontSize: "1.5rem",
}));

const RequiredAsterisk = styled("sup")(({ theme }) => ({
  color: theme.palette.error.main,
  marginLeft: "2px",
  // Optional: Add a subtle animation to draw attention
  animation: `${underlineAnimation} 3s linear infinite`,
}));

const UnderlineBox = styled(Box)(({ theme }) => ({
  height: "4px",
  width: "80px",
  marginTop: theme.spacing(1),
  background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  borderRadius: "2px",
  backgroundSize: "200% 200%",
  animation: `${underlineAnimation} 3s linear infinite`,
  [theme.breakpoints.down("sm")]: {
    width: "60px",
  },
}));

// Enhanced Address Details Header Component
const AddressDetailsHeader = () => {
  const theme = useTheme();

  return (
    <Grid item xs={12} px={{ xs: 3, sm: 5 }} py={{ xs: 2, sm: 3 }}>
      <FormSection variant="h5">
        Address Details <RequiredAsterisk>*</RequiredAsterisk>
      </FormSection>
      <UnderlineBox />
    </Grid>
  );
};

export default AddressDetailsHeader;
