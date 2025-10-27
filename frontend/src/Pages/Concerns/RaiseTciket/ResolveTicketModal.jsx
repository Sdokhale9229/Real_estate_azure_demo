import * as React from "react";
import { useEffect } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
  Box,
  Select,
  MenuItem,
} from "@mui/material";
import Slide from "@mui/material/Slide";

import ClearIcon from "@mui/icons-material/Clear";
import TicketResolvedLottieComponent from "./TicketResolvedLottieComponent";
import { Stack } from "@mui/system";
import API from "../../../call_api/BaseURL";
import toast from "react-hot-toast";
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const ResolveTicketModal = ({ open, handleClose, selectedRowIds }) => {
  const [comment, setComment] = React.useState("");
  const [status, setStatus] = React.useState("");
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [statusOptions, setStatusOptions] = React.useState([]);
  const [error, setError] = React.useState(null);

  useEffect(() => {
    console.log("running the modal");
    const fetchStatusOptions = async () => {
      try {
        const response = await fetch(API.getstatusOptions);
        const data = await response.json();
        console.log("this is the data-", data);
        if (data.status && data.data?.statusOptions) {
          setStatusOptions(data.data.statusOptions);
        }
      } catch (error) {
        console.error("Error status options:", error);
      }
    };

    fetchStatusOptions();
  }, []);

  const handleSubmit = async () => {
    try {
      const requestBody = {
        ids: selectedRowIds,
        status,
        comment,
      };

      if (status === "Pending" || status === "pending") {
        toast.error("Status is already Pending");
        return;
      }

      const response = await fetch(API.getstatusOptions, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (data.status) {
        setIsSubmitted(true);
        // console.log("Ticket resolved successfully!");
        // fetchData();
        window.location.reload();
      } else {
        setError(data.message);
        console.error("Error resolving ticket:", data.message);
      }
    } catch (error) {
      setError("Error resolving ticket: Please try again later.");
      console.error("Error resolving ticket:", error);
    } finally {
      setTimeout(() => {
        setIsSubmitted(false);
        handleClose();
        setStatus("");
        setComment("");
        setError(null);
      }, 3000);
    }
  };

  return (
    <React.Fragment>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide"
        PaperProps={{
          sx: {
            border: "1px solid #6E76E5",
            borderTop: "16px solid #6E76E5",
            borderRadius: "10px",
            fontFamily: "Montserrat",
            width: "1000px",
          },
        }}
      >
        <DialogTitle
          id="alert-dialog-slide-title"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "#F3F4FF",
          }}
        >
          <Typography fontWeight={"900"} fontSize={"25px"}>
            Resolve Ticket
          </Typography>
          <IconButton onClick={handleClose}>
            <ClearIcon sx={{ cursor: "pointer" }} />
          </IconButton>
        </DialogTitle>

        {isSubmitted ? (
          <DialogContent>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              height={"400px"}
            >
              <TicketResolvedLottieComponent
                text={"Ticket Resolved Successfully"}
              />
            </Box>
          </DialogContent>
        ) : (
          <>
            <DialogContent>
              <Stack>
                <Typography fontWeight={"600"} mb={"0.5rem"} mt={"1rem"}>
                  Status
                </Typography>
                <Select
                  required
                  variant="outlined"
                  size="small"
                  name="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  displayEmpty
                >
                  {statusOptions.map((option, index) => (
                    <MenuItem key={index} value={option.toLowerCase()}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </Stack>
              <Typography fontWeight={"600"} mb={"0.5rem"} mt={"1rem"}>
                Comment
              </Typography>
              <TextField
                variant="outlined"
                multiline
                minRows={3}
                maxRows={6}
                placeholder="Enter Comment"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                size="small"
                sx={{
                  width: "100%",
                  borderRadius: 5,
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "black",
                    },
                    "&:hover fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#6E76E5",
                    },
                  },
                }}
              />
              {error && (
                <Typography color="error" sx={{ mt: 1 }}>
                  {error}
                </Typography>
              )}
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", mb: "1rem" }}>
              <Button
                onClick={handleSubmit}
                autoFocus
                variant="contained"
                sx={{
                  padding: "1rem",
                  bgcolor: "#6E76E5",
                  width: "225.79px",
                }}
              >
                Save
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </React.Fragment>
  );
};

export default ResolveTicketModal;
