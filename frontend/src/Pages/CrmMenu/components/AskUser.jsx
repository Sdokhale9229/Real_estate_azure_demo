import React, { useState } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  FormLabel,
  TextField,
} from "@mui/material";
import { get } from "../../../call_api/Services";
import API from "../../../call_api/BaseURL";

const AskUser = ({ open, handleClose }) => {
  const [certificateId, setCertificateId] = useState("");
  const [dateOfIssue, setDateOfIssue] = useState("");

  const sendIssuanceData = async () => {
    const params = {
      certificateId: certificateId,
      dateOfIssue: dateOfIssue,
    };
    console.log(params);
    return;
    try {
      const response = await get(API.GetInvestmentRecord);
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Issue Certificate</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column" }}>
        <FormLabel sx={{ marginTop: "5px", fontSize: "14px" }}>
          Certificate Id / Client Id :
        </FormLabel>
        <TextField
          id="outlined-basic"
          variant="outlined"
          sx={{ marginTop: "8px" }}
          value={certificateId}
          onChange={(e) => setCertificateId(e.target.value)}
        />
        <FormLabel sx={{ marginTop: "20px", fontSize: "14px" }}>
          Date Of Issue :
        </FormLabel>
        <TextField
          type="date"
          id="outlined-number"
          variant="outlined"
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
          sx={{ marginTop: "8px" }}
          value={dateOfIssue}
          onChange={(e) => setDateOfIssue(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} sx={{ color: "red" }}>
          Close
        </Button>
        <Button onClick={sendIssuanceData}>Submit</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AskUser;
