import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  useTheme,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import dayjs from "dayjs";

const EnhancedFlatDetails = ({ flatDetailsConfig, flat_details }) => {
  const theme = useTheme();

  return (
    <Grid container spacing={3}>
      {flatDetailsConfig.map((detail, index) => (
        <Grid item xs={12} sm={6} md={4} key={detail.key}>
          <Card
            sx={{
              display: "flex",
              alignItems: "center",
              padding: 1,
              borderRadius: 6,
              background:
                index % 2 === 0
                  ? `linear-gradient(135deg, ${theme.palette.primary.light} 30%, ${theme.palette.primary.main} 90%)`
                  : `linear-gradient(135deg, ${"#6E76E5"} 30%, ${" #6E76E5"} 90%)`,
              color: "#fff",
              boxShadow: 3,
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6,
              },
            }}
          >
            {/* Icon with Avatar */}
            <Avatar
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.2)",
                color: "#fff",
                marginRight: 2,
                width: 56,
                height: 56,
                transition: "background-color 0.3s",
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.4)",
                },
              }}
            >
              <InfoIcon fontSize="large" />
            </Avatar>

            {/* Detail Content */}
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                {detail.label}
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {flat_details && flat_details[detail.key] !== null ? (
                  [
                    "dob",
                    "booking_date",
                    "registration_date",
                    "application_date",
                  ].includes(detail.key) ? (
                    dayjs(flat_details[detail.key]).format("DD MMM YYYY")
                  ) : (
                    flat_details[detail.key]
                  )
                ) : (
                  <Typography
                    component="span"
                    sx={{
                      color: "rgba(255, 255, 255, 0.8)",
                      fontStyle: "italic",
                    }}
                  >
                    N/A
                  </Typography>
                )}
              </Typography>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default EnhancedFlatDetails;
