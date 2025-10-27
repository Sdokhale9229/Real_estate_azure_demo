import React from "react";
import API from "../../call_api/BaseURL";
import { Box, Typography } from "@mui/material";

export default function PageNotFound() {
  return (
    <>
      <Box mt={"50px"}>
        <Box display={"flex"} justifyContent={"center"}>
          <img
            src={`${API.assetPath}assets/images/notFound.png`}
            alt="Page not found"
          />
        </Box>
        <Typography
          fontSize={"25px"}
          fontWeight={"600"}
          color={"red"}
          textAlign={"center"}
        >
          404 Error: Page Not Found
        </Typography>
      </Box>
    </>
  );
}
