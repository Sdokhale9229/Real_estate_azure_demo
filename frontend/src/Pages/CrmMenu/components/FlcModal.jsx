import React, { useState } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { get } from "../../../call_api/Services";
import API from "../../../call_api/BaseURL";
import DoneAllIcon from "@mui/icons-material/DoneAll";

const FlcModal = ({ isOpen, onClose, crmDataFetchedLoan, resetForm }) => {
  const [selectedFLC, setSelectedFLC] = useState("");
  const [remark, setRemark] = useState("");
  const [cancelledDate, setCancelledDate] = useState("");
  const [isLoadingFLS, setIsLoadingFLS] = useState(false); // Loading state
  const [isUpdated, setIsUpdated] = useState(false); // Success state

  const handleSelectChange = (event) => {
    setSelectedFLC(event.target.value);
  };

  const handleRemarkInputChange = (event) => {
    setRemark(event.target.value);
  };

  const handleCancelledDateChange = (event) => {
    setCancelledDate(event.target.value);
  };

  const handleUpdateClick = async () => {
    setIsLoadingFLS(true); // Start loading
    const params = {
      type: "FLC_Update",
      clinvest_id: crmDataFetchedLoan.clinvest_id,
      lead_id: crmDataFetchedLoan.lead_id,
      flc_status: selectedFLC,
      DOL: cancelledDate,
      Remarks: remark,
    };

    try {
      const response = await get(API.GetInvestmentRecord, params);

      setTimeout(() => {
        setIsLoadingFLS(false); // End loading
      }, 2000);
      setTimeout(() => {
        setIsUpdated(true);
      }, 1000);
      setTimeout(() => {
        onClose(); // Close modal on success
      }, 1000);
    } catch (error) {
      console.log(error);
      setIsLoadingFLS(false); // End loading
      isOpen();
    }
  };

  React.useEffect(() => {
    if (resetForm) {
      setSelectedFLC("");
      setRemark("");
      setCancelledDate("");
      setIsUpdated(false);
    }
  }, [resetForm]);

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm" inert>
      <DialogTitle>FLC</DialogTitle>
      <DialogContent>
        <FormControl fullWidth margin="normal">
          <InputLabel id="flc-select-label">FLC</InputLabel>
          <Select
            labelId="flc-select-label"
            value={selectedFLC}
            onChange={handleSelectChange}
            label="FLC"
          >
            <MenuItem value="">Select Option</MenuItem>
            <MenuItem value="FLC Over">FLC Over</MenuItem>
            <MenuItem value="FLC Cancelled">FLC Cancelled</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth margin="normal">
          <TextField
            label="Remark"
            variant="outlined"
            value={remark}
            onChange={handleRemarkInputChange}
          />
        </FormControl>

        <FormControl fullWidth margin="normal">
          <TextField
            label="Cancelled Date / Next Due Date"
            type="date"
            variant="outlined"
            InputLabelProps={{
              shrink: true,
            }}
            value={cancelledDate}
            onChange={handleCancelledDateChange}
          />
        </FormControl>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onClose}
          sx={{
            color: "red",
          }}
          disabled={isLoadingFLS}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          sx={{
            bgcolor: isUpdated ? "#28a745" : "#6E76E5",
            ":hover": {
              bgcolor: isUpdated ? "#6E76E5" : "#5C68D0", // Adjust hover color accordingly
            },
          }}
          onClick={handleUpdateClick}
          disabled={isLoadingFLS || isUpdated}
          startIcon={
            isUpdated ? (
              <DoneAllIcon />
            ) : (
              isLoadingFLS && <CircularProgress size={20} />
            )
          }
        >
          {isUpdated ? "Updated" : isLoadingFLS ? "Updating..." : "Update"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FlcModal;
