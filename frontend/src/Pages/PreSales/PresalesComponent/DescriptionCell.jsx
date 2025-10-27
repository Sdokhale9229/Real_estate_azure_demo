import React, { useState } from "react";
import {
  TableCell,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  IconButton,
  Box,
  Backdrop,
  Fade,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { minWidth, styled } from "@mui/system";

// Styled components

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  borderRight: "1px solid #ddd",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  maxWidth: "auto", // Adjust as needed
}));

const StyledButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  marginLeft: theme.spacing(1),
  color: theme.palette.primary.main,
  backgroundColor: "transparent",
  //   border: `1px solid ${theme.palette.primary.main}`,
  borderRadius: "4px",
  padding: "2px 6px",
  fontSize: "0.7rem",
  "&:hover": {
    backgroundColor: theme.palette.primary.light,
    borderColor: theme.palette.primary.dark,
    color: "white",
  },
}));

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: "16px",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    boxShadow: theme.shadows[5],
    padding: theme.spacing(2),
    position: "relative",
    minWidth: "400px",
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  fontWeight: "bold",
  fontSize: "1.2rem",
  position: "relative",
  padding: theme.spacing(2),
}));

const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  backdropFilter: "blur(5px)",
  backgroundColor: "rgba(0, 0, 0, 0.2)", // Slight dark overlay
  zIndex: theme.zIndex.modal - 1, // Ensure it stays below the modal
}));

const DescriptionCell = ({ description }) => {
  const [open, setOpen] = useState(false);
  const truncateLength = 20; // Adjust the length as needed

  // Function to open the modal
  const handleOpen = () => {
    setOpen(true);
  };

  // Function to close the modal
  const handleClose = () => {
    setOpen(false);
  };

  // Check if the description needs to be truncated
  const isLong = description.length > truncateLength;
  const truncatedDescription = isLong
    ? `${description.substring(0, truncateLength)}...`
    : description;

  return (
    <>
      <StyledTableCell>
        <Box display="flex" alignItems="center">
          <Typography variant="body2" sx={{ flexGrow: 1 }}>
            {isLong ? truncatedDescription : description}
          </Typography>
          {isLong && (
            <StyledButton onClick={handleOpen} variant="outlined" size="small">
              Show More
            </StyledButton>
          )}
        </Box>
      </StyledTableCell>

      <StyledDialog
        open={open}
        onClose={handleClose}
        aria-labelledby="description-dialog-title"
        TransitionComponent={Fade}
        BackdropComponent={StyledBackdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <StyledDialogTitle id="description-dialog-title">
          Description Details
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: 16,
              top: 16,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </StyledDialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
            {description}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            variant="contained"
            sx={{ bgcolor: "#6E76E5" }}
          >
            Close
          </Button>
        </DialogActions>
      </StyledDialog>
    </>
  );
};

export default DescriptionCell;
