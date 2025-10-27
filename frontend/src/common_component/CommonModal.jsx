import { Box, Modal, Typography } from "@mui/material";
import React from "react";

function CommonModal({ onOpen, onClose, children }) {
  return (
    <Modal
      open={onOpen}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      sx={{
        "& .MuiBackdrop-root": {
          backgroundColor: "rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "#F3F4FF",
          width: { xl: "28%", lg: "30%", md: "30%", sm: "30%", xs: "30%" },
          height: { xl: "53%", lg: "58%", md: "58%", sm: "58%", xs: "%" },
          borderRadius: 2,
          outline: "none",
          boxShadow: 2,
          p: { xl: "25px", lg: "25px", md: "18px", sm: "14px", xs: "10px" },
        }}
      >
        {children}
      </Box>
    </Modal>
  );
}

export default CommonModal;
