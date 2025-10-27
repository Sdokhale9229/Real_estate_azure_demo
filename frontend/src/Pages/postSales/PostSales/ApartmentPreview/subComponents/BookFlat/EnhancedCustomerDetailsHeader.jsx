// components/CustomerDetailsHeader.jsx
import React from "react";
import { Grid, Typography, Box } from "@mui/material";
import { styled, useTheme, keyframes } from "@mui/system";

// Define keyframes for subtle animations (if needed)
const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  70% {
    transform: scale(1.02);
    opacity: 0.9;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

// Styled Components
const FormSection = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  textTransform: "none",
  textDecoration: "none",
}));

const RequiredAsterisk = styled("sup")(({ theme }) => ({
  color: theme.palette.error.main,
  marginLeft: "2px",
  animation: `${pulse} 0.6s ease-in-out`,
}));

const UnderlineBox = styled(Box)(({ theme }) => ({
  height: "4px",
  width: "80px",
  marginTop: theme.spacing(1),
  background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  borderRadius: "2px",
  transition: "width 0.3s",
  [theme.breakpoints.down("sm")]: {
    width: "60px",
  },
}));

// Enhanced Grid Item Component for Customer Details Header
const EnhancedCustomerHeader = () => {
  const theme = useTheme();

  return (
    <Grid
      item
      xs={12}
      px={{ xs: 3, sm: 5 }}
      py={{ xs: 2, sm: 3 }}
      sx={{
        // background: theme.palette.background.paper,
        borderRadius: 2,
        // boxShadow: theme.shadows[1],
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          //   transform: "scale(1.02)",
          //   boxShadow: theme.shadows[3],
        },
      }}
    >
      <FormSection variant="h5">
        Customer Details
        <RequiredAsterisk>*</RequiredAsterisk>
      </FormSection>
      <UnderlineBox />
    </Grid>
  );
};

export default EnhancedCustomerHeader;
