import { Badge, Button, Typography } from "@mui/material";
import { Box, Stack } from "@mui/system";
import React, { useState } from "react";

const ReleaseButton = () => {
  const handleButtonClick = () => {
    // Increment the badge count on button click
    //   setCount((prevCount) => prevCount + 1);
    alert("Validating throught OTP");
    sessionStorage.clear();
    window.location.reload();
  };

  // const getCount = () => {
  //     // Retrieve each count from sessionStorage and parse them
  //     const leadChangesCount = parseInt(sessionStorage.getItem("Lead Configuration Changes Count")) || 0;
  //     const sourceChangesCount = parseInt(sessionStorage.getItem("Source Changes Count")) || 0;
  //     const statusChangesCount = parseInt(sessionStorage.getItem("Status Changes Count")) || 0;
  //     const formChangesCount = parseInt(sessionStorage.getItem("Form Changes Count")) || 0;

  //     // Return the sum of all the counts
  //     return leadChangesCount + sourceChangesCount + statusChangesCount + formChangesCount;
  //   };

  return (
    <>
      <Box
        mb={2}
        bgcolor={"#FFFFFF"}
        // mr={"3px"}
        padding={2}
        borderRadius={"10px"}
        position={"sticky"} // Make the box fixed
        left={0}
        right={0}
        top={-7} // 0; /* Stick to the top of the container */
        z-index={10} /* Ensure it stays above other content */
        boxShadow="rgba(0, 0, 0, 0.4) 0px 2px 4px, hsla(0, 0.00%, 0.00%, 0.30) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset"
        sx={{
          marginTop: { xs: 0, sm: -1.5 },
          background: "rgba(255, 255, 255, 0.2)", // Semi-transparent background
          backdropFilter: "blur(10px)", // Blur effect
          WebkitBackdropFilter: "blur(10px)", // Safari support
          border: "1px solid rgba(255, 255, 255, 0.3)", // Subtle white border
          borderRadius: "12px", // Rounded corners
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", // Soft shadow for depth
          padding: "10px 20px",
          zIndex: 10,
          // borderTop: "8px solid #6E76E5",
        }}
        border={2}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          // border={2}
          alignContent={"center"}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: "16px", sm: "19px" },
                fontWeight: "600",
                color: "#000",
              }}
            >
              Admin Panel
            </Typography>
            <Typography
              fontSize={"14px"}
              sx={{ fontSize: { xs: "12px", sm: "14px" } }}
              fontWeight={"600"}
              color={"#858585"}
            >
              Monitor and control all the leads and sales process from here
            </Typography>
          </Box>
        </Stack>
      </Box>

      <Box position={"relative"} display={"none"}>
        <Button
          onClick={handleButtonClick}
          sx={{
            position: "fixed",
            right: "-79px", // Adjust to compensate for button width after rotation
            top: "50%", // Center vertically
            transform: "translateY(-50%) rotate(90deg)", // Rotate and center vertically
            transformOrigin: "center center", // Rotate around the button's center
            backgroundColor: "#6E76E5",
            color: "white",
            padding: "10px 20px",
            boxShadow:
              "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
            "&:hover": {
              backgroundColor: "#3f51b5",
            },
            zIndex: 1000,
            border: "2px solid navy",
          }}
        >
          <Badge
            badgeContent={sessionStorage.length} // Dynamic badge count
            color="secondary"
            sx={{
              "& .MuiBadge-badge": {
                right: -10, // Adjust position horizontally
                top: 10, // Adjust position vertically
                backgroundColor: "red",
                color: "white",
                fontSize: "1.3rem", // Increase the font size
                width: "30px", // Increase the width
                height: "30px", // Increase the height
                borderRadius: "50%", // Ensure it's circular
                display: "flex", // Center the badge content
                justifyContent: "center", // Center the text inside the badge
                alignItems: "center", // Center the text inside the badge
              },
            }}
          >
            Release Changes &nbsp; &nbsp;
          </Badge>
          &nbsp; &nbsp;
        </Button>
      </Box>

      {/* <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={"bold"}
          padding={"5px"}
          sx={{ textDecoration: "underline" }}
        >
          Admin Panel
        </Typography>
      
      </Box> */}
    </>
  );
};

export default ReleaseButton;
