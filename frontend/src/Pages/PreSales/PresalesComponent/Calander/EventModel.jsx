import React, { useState } from "react";
import {
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Autocomplete,
  Box,
  Typography,
} from "@mui/material";
import { Stack } from "@mui/system";

const AddEventModal = ({
  open,
  handleClose,
  eventFormData,
  setEventFormData,
  onAddEvent,
  todos,
}) => {
  const { title, remark } = eventFormData;

  const onClose = () => handleClose();
  // console.log(eventFormData);

  const onChange = (event) => {
    setEventFormData((prevState) => ({
      ...prevState,
      [event.target.name]: event.target.value,
    }));
  };

  // const handleTodoChange = (e, value) => {
  //   setEventFormData((prevState) => ({
  //     ...prevState,
  //     todoId: value ? value._id : undefined,
  //   }));
  // };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDialog-paper": {
          backgroundColor: "#f0f0f0", // Set the dialog background color
          borderRadius: "10px", // Add rounded corners
          // padding: "16px", // Adjust padding
        },
      }}
    >
      <Box sx={{ borderTop: "12px solid #6E76E5", borderRadius: "10px" }}>
        <DialogTitle>Add event</DialogTitle>
        <DialogContent>
          <DialogContentText>
            To add an event, please fill in the information below.
          </DialogContentText>
          <Box component="form" mt={2}>
            <Stack>
              <Typography fontWeight={550}>
                Event Title<sup style={{ color: "red" }}>*</sup>
              </Typography>
              <TextField
                name="title"
                value={title}
                margin="dense"
                id="title"
                // label="title"
                type="text"
                fullWidth
                variant="outlined"
                onChange={onChange}
                size="small"
                placeholder="Enter Event Title"
              />
            </Stack>
            <Stack>
              <Typography fontWeight={550}>
                Remarks<sup style={{ color: "red" }}>*</sup>
              </Typography>
              <TextField
                name="remark"
                value={remark}
                margin="dense"
                id="remark"
                // label="title"
                type="text"
                fullWidth
                variant="outlined"
                onChange={onChange}
                size="small"
                placeholder="Enter Event Title"
              />
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button color="error" onClick={onClose}>
            Cancel
          </Button>
          <Button
            disabled={title === "" || eventFormData.remark === ""}
            color="success"
            onClick={onAddEvent}
          >
            Add
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default AddEventModal;
