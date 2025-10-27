import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

const ApprovalDialog = ({
  open,
  handleClose,
  handleSubmit, // Function to call on submission
}) => {
  const [numFields, setNumFields] = useState(1);
  const [fieldValues, setFieldValues] = useState([""]);

  useEffect(() => {
    setFieldValues((prevValues) => {
      const newValues = [...prevValues];
      while (newValues.length < numFields) {
        newValues.push("");
      }
      while (newValues.length > numFields) {
        newValues.pop();
      }
      return newValues;
    });
  }, [numFields]);

  const handleNumberChange = (event) => {
    const value = event.target.value;
    if (value > 5) {
      setNumFields();
    } else {
      setNumFields(value);
    }
  };

  const handleFieldChange = (index, event) => {
    const newFieldValues = [...fieldValues];
    newFieldValues[index] = event.target.value; // Update specific field value
    setFieldValues(newFieldValues); // Set updated array to state
  };

  const handleDialogSubmit = () => {
    handleSubmit(fieldValues, numFields); // Pass field values to parent component
    handleClose(); // Close dialog after submission
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Select Number of Fields(1 to 5)</DialogTitle>
      <DialogContent>
        <TextField
          label="Number of Fields"
          type="number"
          value={numFields}
          onChange={handleNumberChange}
          inputProps={{ min: 1, max: 5, inputMode: "numeric" }}
          fullWidth
          margin="normal"
          sx={{
            "& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button":
              {
                display: "none",
              },
            "& input[type=number]": {
              MozAppearance: "textfield",
            },
          }}
        />
        {Array.from({ length: numFields }, (_, index) => (
          <TextField
            key={index}
            label={`Reason ${index + 1}`}
            value={fieldValues[index] || ""}
            onChange={(e) => handleFieldChange(index, e)}
            fullWidth
            margin="normal"
          />
        ))}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleDialogSubmit}
          color="primary"
          variant="contained"
        >
          Submit
        </Button>
        <Button onClick={handleClose} color="secondary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ApprovalDialog;
