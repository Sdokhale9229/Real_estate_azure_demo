import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  Typography,
  Box,
  ToggleButtonGroup,
  ToggleButton,
  Stack,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import HeadingWithStar from "./HeadingWithStar";
import UploadIcon from "@mui/icons-material/Upload";

export default function AddVisitModal({ open, handleClose }) {
  const [visitDate, setVisitDate] = useState(new Date());
  const [status, setStatus] = useState("executed");
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleDateChange = (newValue) => {
    setVisitDate(newValue);
  };

  const handleStatusChange = (event, newStatus) => {
    setStatus(newStatus);
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          bgcolor: "#F3F4FF",
          borderTop: "1rem solid #6E76E5",
          borderRadius: "4px",
        }}
      >
        Add Visit
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ position: "absolute", right: 15, top: 28 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Typography variant="body1" gutterBottom>
          Lead Name: <span style={{ fontWeight: 600 }}>Testing</span>
        </Typography>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Box display="flex" justifyContent="space-between" gap={2} my={2}>
            <Stack>
              <HeadingWithStar
                fontSize={"1rem"}
                fontWeight={600}
                starColor={"red"}
                text="Visit Date"
                isStar
              />
              <DesktopDatePicker
                inputFormat="MM/dd/yyyy"
                sx={{ marginTop: "0.5rem" }}
                onChange={handleDateChange}
                slotProps={{
                  openPickerIcon: { fontSize: "1.2rem" },
                  openPickerButton: {
                    color: "primary",
                  },
                }}
                renderInput={(params) => (
                  <TextField {...params} fullWidth required />
                )}
              />
            </Stack>
            <Stack>
              <HeadingWithStar
                fontSize={"1rem"}
                fontWeight={600}
                starColor={"red"}
                text="Visit Form"
                isStar
              />
              <TextField
                label=""
                placeholder="Choose File"
                value={file ? file.name : ""}
                fullWidth
                InputProps={{
                  readOnly: true, // Prevent user typing
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton component="label">
                        <UploadIcon sx={{ color: "#686DFF" }} />
                        <input type="file" hidden onChange={handleFileChange} />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  marginTop: "0.5rem",
                  "& .MuiOutlinedInput-root": { borderRadius: "8px" },
                }} // Styling for rounded corners
              />
            </Stack>
          </Box>
        </LocalizationProvider>
        <HeadingWithStar
          fontSize={"1rem"}
          fontWeight={600}
          starColor={"red"}
          text=" Visit Status"
          isStar
        />
        <ToggleButtonGroup
          value={status}
          exclusive
          onChange={handleStatusChange}
          fullWidth
          color="primary"
          sx={{ mb: 2, mt: "0.5rem" }}
        >
          <ToggleButton
            value="executed"
            sx={{ "&:hover": { bgcolor: "#6E76E5" } }}
          >
            Is Visit Executed
          </ToggleButton>
          <ToggleButton
            value="postponed"
            sx={{ "&:hover": { bgcolor: "#6E76E5" } }}
          >
            Is Postponed
          </ToggleButton>
          <ToggleButton
            value="canceled"
            sx={{ "&:hover": { bgcolor: "#6E76E5" } }}
          >
            Is Canceled
          </ToggleButton>
        </ToggleButtonGroup>
        <Stack>
          <HeadingWithStar
            fontSize={"1rem"}
            fontWeight={600}
            starColor={"red"}
            text=" Visit Comments"
            isStar
          />
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Type comment here"
            required
            sx={{ mt: "0.5rem" }}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button
          variant="contained"
          sx={{ backgroundColor: "#686DFF", color: "white" }}
        >
          Save
        </Button>
        <Button
          variant="contained"
          sx={{ backgroundColor: "#FF4444", color: "white" }}
          onClick={handleClose}
        >
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
}
