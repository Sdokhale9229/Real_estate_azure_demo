import * as React from "react";
import { Box, Button, TextField, Typography, Stack } from "@mui/material";
import DashboardLayout from "../../../../../../component/DashboardLayout";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/system";
import { PropagateLoader } from "react-spinners";

const RecordTransaction = () => {
  const [recordTransactionDetails, setRecordTransactionDetails] =
    React.useState({
      accountNumber: "",
      transactionType: "",
      paymentType: "",
      amount: "",
      taxAmount: "",
      instrumentDate: "",
      clearingDate: "",
      paymentMode: "",
      bankName: "",
      chequeNumber: "",
      customeraccountNumber: "",
    });
  const [isUploading, setIsUploading] = React.useState(false);
  const navigate = useNavigate();

  const CustomButton = styled((props) => <Button {...props} size="small" />)(
    ({ theme, color, width }) => ({
      backgroundColor: color, // Adjust color to match your screenshot
      color: "white",
      "&:hover": {
        backgroundColor: "#7d6bc1",
      },
      // height: "50px",
      width: width,
      borderRadius: "10px",
      fontSize: "16px",
    })
  );

  const handleRecordTransactionChange = (e) => {
    const { id, value } = e.target;
    setRecordTransactionDetails((prevDetails) => ({
      ...prevDetails,
      [id]: value,
    }));
    console.log(`Record Transaction Details: ${value}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsUploading(true);

    console.log(
      "Submitted Record Transaction Details:",
      recordTransactionDetails
    );

    setTimeout(() => {
      setIsUploading(false);
      alert("Transaction Recorded Successfully!");
    }, 2000);
  };

  return (
    <DashboardLayout>
      <Box position={"relative"}>
        <Button
          onClick={() => {
            navigate(-1);
          }}
          startIcon={<ArrowBackIcon />}
          variant="contained"
          sx={{
            mb: "0.5rem",
            fontSize: "16px",
            fontWeight: "bold",
            backgroundColor: "#6E76E5",
            color: "#fff",
            textTransform: "none",
            padding: "8px 16px",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
            "&:hover": {
              backgroundColor: "#5a64d1",
            },
          }}
        >
          Back
        </Button>
        <Box
          position={"sticky"}
          width={"auto"}
          sx={{
            borderRadius: "10px",
            boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
            px: 3,
            py: 2,
            display: "flex",
            flexDirection: "column",
            // borderTop: "8px solid #6E76E5",
          }}
        >
          <Typography
            sx={{
              fontSize: "25px",
              fontWeight: "600",
              fontFamily: "Montserrat",
              lineHeight: "30px",
            }}
          >
            Record Transaction
          </Typography>
        </Box>
      </Box>
      <form>
        <Box
          sx={{
            borderRadius: "10px",
            mt: "0.5rem",
            backgroundColor: "#ffffff",
            padding: "1rem 2rem 1rem 2rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Account No. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="number"
              variant="outlined"
              placeholder="Enter Account No."
              size="small"
              id="accountNumber"
              value={recordTransactionDetails.accountNumber}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Transaction Type. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="text"
              variant="outlined"
              placeholder="Enter Transaction Type."
              size="small"
              id="transactionType"
              value={recordTransactionDetails.transactionType}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Payment Type. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="text"
              variant="outlined"
              placeholder="Enter Payment Type."
              size="small"
              id="paymentType"
              value={recordTransactionDetails.paymentType}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Amount. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="number"
              variant="outlined"
              placeholder="Enter Amount."
              size="small"
              id="amount"
              value={recordTransactionDetails.amount}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Tax Amount. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="number"
              variant="outlined"
              placeholder="Enter Tax Amount."
              size="small"
              id="taxAmount"
              value={recordTransactionDetails.taxAmount}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Instrument Date. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="text"
              variant="outlined"
              placeholder="Enter Date."
              size="small"
              id="instrumentDate"
              value={recordTransactionDetails.instrumentDate}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Clearing Date. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="text"
              variant="outlined"
              placeholder="Enter Date."
              size="small"
              id="clearingDate"
              value={recordTransactionDetails.clearingDate}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Payment Mode. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="text"
              variant="outlined"
              placeholder="Enter Payment Mode."
              size="small"
              id="paymentMode"
              value={recordTransactionDetails.paymentMode}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Bank Name. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="text"
              variant="outlined"
              placeholder="Enter Bank Name"
              size="small"
              id="bankName"
              value={recordTransactionDetails.bankName}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Cheque/NEFT/ECS No. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="number"
              variant="outlined"
              placeholder="Enter Cheque/NEFT/ECS No."
              size="small"
              id="chequeNumber"
              value={recordTransactionDetails.chequeNumber}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
          <Stack sx={{ width: "45%", mt: "1rem" }}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: "600",
                mb: "0.4rem",
                fontFamily: "Monsterrat",
              }}
            >
              Customer Account Number. <sup style={{ color: "red" }}>*</sup>
            </Typography>
            <TextField
              required
              type="number"
              variant="outlined"
              placeholder="Enter Customer Account Number."
              size="small"
              id="customeraccountNumber"
              value={recordTransactionDetails.customeraccountNumber}
              onChange={handleRecordTransactionChange}
            />
          </Stack>
        </Box>
        <Box
          // border={2}
          sx={{
            display: "flex",
            justifyContent: "center",
            backgroundColor: "#ffffff",
          }}
        >
          {isUploading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "1rem",
              }}
            >
              <PropagateLoader color="#6E76E5" />
            </Box>
          ) : (
            <CustomButton
              sx={{ mt: "2rem", mb: "2rem" }}
              variant="contained"
              onClick={handleSubmit}
              color="#6E76E5"
              width="300px"
            >
              Save Changes
            </CustomButton>
          )}
        </Box>
      </form>
    </DashboardLayout>
  );
};

export default RecordTransaction;
