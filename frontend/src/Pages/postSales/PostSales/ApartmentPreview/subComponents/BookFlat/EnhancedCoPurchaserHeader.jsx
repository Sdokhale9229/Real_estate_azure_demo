// Import necessary modules and components
import React from "react";
import { Grid, Typography, IconButton, Tooltip, Box } from "@mui/material";
import { AddCircle } from "@mui/icons-material";
import { styled, useTheme, keyframes } from "@mui/system";

// Define keyframes for subtle animations
const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  70% {
    transform: scale(1.05);
    opacity: 0.7;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

// Styled Components
const FormSection = styled(Typography)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  color: theme.palette.primary.main,
  fontWeight: 700,
  textTransform: "none",
  textDecoration: "none",
  "& .MuiTypography-root": {
    display: "flex",
    alignItems: "center",
  },
}));

const StyledAddButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.success.main,
  transition: "transform 0.3s, color 0.3s",
  "&:hover": {
    color: theme.palette.success.dark,
    transform: "scale(1.1)",
  },
  "&:active": {
    animation: `${pulse} 0.6s`,
  },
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

// Enhanced Grid Item Component
const EnhancedCoPurchaserHeader = ({ handleAddCoPurchaser }) => {
  const theme = useTheme();

  return (
    <Grid item xs={12} px={{ xs: 3, sm: 5 }} py={{ xs: 2, sm: 3 }}>
      <FormSection variant="h5">
        <Typography variant="h5" component="span">
          Co-Purchaser Details
        </Typography>
        <Tooltip title="Add Co-Purchaser" arrow>
          <StyledAddButton
            color="success"
            onClick={handleAddCoPurchaser}
            aria-label="add co-purchaser"
          >
            <AddCircle fontSize="large" />
          </StyledAddButton>
        </Tooltip>
      </FormSection>
      <UnderlineBox />
    </Grid>
  );
};

export default EnhancedCoPurchaserHeader;
