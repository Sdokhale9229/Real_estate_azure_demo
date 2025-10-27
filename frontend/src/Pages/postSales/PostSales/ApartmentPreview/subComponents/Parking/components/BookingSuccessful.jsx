import { Dialog, DialogContent, DialogTitle, IconButton } from "@mui/material";
import React from "react";
import ClearIcon from "@mui/icons-material/Clear";
import Lottie from "react-lottie";

const BookingSuccessful = () => {
  return (
    <Dialog
      open={open}
      keepMounted
      TransitionComponent={Transition}
      onClose={handleClose}
      aria-describedby="alert-booking-successful"
      PaperProps={{
        sx: {
          border: "1px solid #6E76E5",
          borderTop: "16px solid #6E76E5",
          borderRadius: "10px",
          fontFamily: "Montserrat",
          width: "670px",
        },
      }}
    >
      <DialogTitle
        id="alert-dialog-booking-successful"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          bgcolor: "#F3F4FF",
        }}
      >
        <Typography fontSize={"25px"} fontWeight={"600"}>
          Booking Successful
        </Typography>
        <IconButton onClick={handleClose}>
          <ClearIcon sx={{ cursor: "pointer" }} />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Lottie options={defaultOptions} height={150} width={150} />
      </DialogContent>
    </Dialog>
  );
};

export default BookingSuccessful;
