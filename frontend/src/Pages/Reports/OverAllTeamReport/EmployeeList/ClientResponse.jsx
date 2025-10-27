import { Box, Typography, Grid } from "@mui/material";
import React from "react";

const topclientResponsedata = [
  { text: "Follow-Up", value: "76.42%", bgcolor: "#7A81FF" },
  { text: "Ready For Meeting", value: "65.42%", bgcolor: "#38E84D" },
  { text: "Negative Response", value: "65.42%", bgcolor: "#FFDD55" },
  { text: "Not Interested", value: "65.42%", bgcolor: "#FF2222" },
  { text: "CB With Presentation", value: "65.42%", bgcolor: "#FFA547" },
];

const ClientResponseUI = () => (
  <Box
    bgcolor={"#FFFFFF"}
    padding={2}
    borderRadius={"6px"}
    display="flex"
    justifyContent="space-between"
    flexWrap="wrap"
    sx={{
      maxWidth: 800, // Set a max-width for better control over layout
      margin: "auto", // Center the box
      "@media (max-width: 600px)": {
        flexDirection: "column",
      },
    }}
  >
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6}>
        {topclientResponsedata.slice(0, 3).map((item, index) => (
          <ClientResponseItem key={index} item={item} />
        ))}
      </Grid>
      <Grid item xs={12} sm={6}>
        {topclientResponsedata.slice(3, 5).map((item, index) => (
          <ClientResponseItem key={index} item={item} />
        ))}
      </Grid>
    </Grid>
  </Box>
);

const ClientResponseItem = ({ item }) => (
  <Box>
    <Typography
      fontSize={"16px"}
      fontWeight={"500"}
      color={"#333"}
      textAlign={"center"}
    >
      {item.text}
    </Typography>
    <Box
      width="100%"
      height="20px"
      bgcolor={item.bgcolor}
      borderRadius="5px"
      my={1}
      sx={{
        position: "relative",
        "&::after": {
          content: `"${item.value}"`,
          position: "absolute",
          right: 10,
          top: "50%",
          transform: "translateY(-50%)",
          color: "#ffffff",
          fontSize: "12px",
        },
      }}
    />
  </Box>
);

export default ClientResponseUI;
