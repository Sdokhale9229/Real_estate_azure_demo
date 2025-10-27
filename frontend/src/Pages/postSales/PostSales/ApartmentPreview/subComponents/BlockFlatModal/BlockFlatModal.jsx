// BlockFlatModal.jsx
import React, { useEffect, useState } from "react";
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
  InputAdornment,
  CircularProgress,
  Grid,
  Tooltip,
} from "@mui/material";
import Slide from "@mui/material/Slide";
import { styled, keyframes } from "@mui/system";
import ClearIcon from "@mui/icons-material/Clear";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import MoneyIcon from "@mui/icons-material/Money";
import CommentIcon from "@mui/icons-material/Comment";
import axios from "axios";
import Selector from "../../../../../PreSales/PresalesComponent/Selector"; // Ensure correct path
import BlockDotLottieComponent from "../CancelBookingModal/SubmitLootie";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

// Animation for success message
const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(110, 118, 229, 0.7);
  }
  70% {
      box-shadow: 0 0 0 10px rgba(110, 118, 229, 0);
  }
  100% {
      box-shadow: 0 0 0 0 rgba(110, 118, 229, 0);
  }
`;

// Transition component for smooth dialog animation
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// Styled components for consistent and enhanced styling
const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiPaper-root": {
    border: "2px solid #6E76E5",
    borderRadius: "20px",
    padding: theme.spacing(4),
    width: "100%",
    maxWidth: "800px",
    boxShadow: "0 12px 24px rgba(0, 0, 0, 0.2)",
    background: "linear-gradient(145deg, #FFFFFF, #F0F4FF)",
    position: "relative",
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "#6E76E5",
  color: "#fff",
  borderTopLeftRadius: "18px",
  borderTopRightRadius: "18px",
  paddingBottom: theme.spacing(1),
}));

const CustomButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(45deg, #6E76E5 30%, #8C8EF5 90%)",
  color: "#fff",
  padding: theme.spacing(1.2, 5),
  borderRadius: "12px",
  fontSize: "16px",
  fontWeight: "700",
  transition: "transform 0.2s, background 0.3s",
  "&:hover": {
    background: "linear-gradient(45deg, #8C8EF5 30%, #6E76E5 90%)",
    transform: "scale(1.05)",
  },
  "&:disabled": {
    background: "gray",
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(2),
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    backgroundColor: "#fff",
    "& fieldset": {
      borderColor: "#ccc",
    },
    "&:hover fieldset": {
      borderColor: "#6E76E5",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#6E76E5",
    },
  },
}));

const ErrorText = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
  marginBottom: theme.spacing(2),
}));

const SuccessBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "400px",
  animation: `${pulse} 2s infinite`,
}));

const BlockFlatModal = ({
  open,
  handleClose,
  property_id,
  wing_id,
  flat_id,
}) => {
  const [salesPerson, setSalesPerson] = useState("");
  const [customer, setCustomer] = useState("");
  const [blockDate, setBlockDate] = useState(dayjs());
  const [tokenAmount, setTokenAmount] = useState("");
  const [comments, setComments] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // For API call loading state
  const [error, setError] = useState(null); // To capture any API errors
  const [customerList, setCustomerList] = useState([]);
  const [isCustomerLoading, setIsCustomerLoading] = useState(false);
  const [customerError, setCustomerError] = useState(null);

  // API Endpoints
  const CUSTOMER_LIST_API =
    "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/get_customer.php"; // Replace with actual endpoint
  const BLOCK_FLAT_API =
    "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/flat_block.php";

  // Fetch customer list from API
  useEffect(() => {
    const fetchCustomerList = async () => {
      setIsCustomerLoading(true);
      setCustomerError(null);
      try {
        const response = await axios.get(CUSTOMER_LIST_API, {
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response.data.status === "success") {
          // Assuming the API returns an array of customers in response.data.customers
          const fetchedCustomers = response.data.customers.map((cust) => ({
            id: cust.id, // Ensure the API provides 'id'
            value: cust.name, // Ensure the API provides 'name'
          }));
          setCustomerList(fetchedCustomers);
        } else {
          setCustomerError(
            response.data.message ||
              "Failed to fetch customers. Please try again."
          );
        }
      } catch (err) {
        console.error("Error fetching customers:", err);
        setCustomerError(
          "An unexpected error occurred while fetching customers."
        );
      } finally {
        setIsCustomerLoading(false);
      }
    };

    if (open) {
      fetchCustomerList();
    }
  }, [open]);

  const handleSubmit = async () => {
    // Basic Frontend Validation
    if (!salesPerson) {
      setError("Please select a sales person.");
      return;
    }
    if (!customer) {
      setError("Please select a customer.");
      return;
    }
    if (!blockDate) {
      setError("Please select a block date.");
      return;
    }
    if (!tokenAmount) {
      setError("Please enter the token amount.");
      return;
    }
    if (!comments) {
      setError("Please enter your comments.");
      return;
    }

    setError(null); // Reset any existing errors
    setIsLoading(true);

    // Prepare the payload
    const payload = {
      customer_id: customer, // Assuming 'customer' holds the ID
      property_id: property_id,
      wing_id: wing_id,
      flat: flat_id,
      block_date: blockDate.format("YYYY-MM-DD"),
      token_amount: parseFloat(tokenAmount.replace(/,/g, "")), // Remove commas and convert to float
      remark: comments,
    };

    try {
      const response = await axios.post(BLOCK_FLAT_API, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      // Assuming the API returns a status field to indicate success
      if (response.data.status === "success") {
        setIsSubmitted(true);
        // Optionally reset form fields
        setSalesPerson("");
        setCustomer("");
        setBlockDate(dayjs());
        setTokenAmount("");
        setComments("");
      } else {
        // Handle API errors
        setError(
          response.data.message || "Failed to block the flat. Please try again."
        );
      }
    } catch (err) {
      console.error("Error submitting the form:", err);
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
      // Close the modal after a delay if submission is successful
      if (isSubmitted) {
        setTimeout(() => {
          setIsSubmitted(false);
          handleClose();
        }, 3000); // Adjust the delay as needed
      }
    }
  };

  // Reset error and submission states when modal is reopened
  useEffect(() => {
    if (open) {
      setError(null);
      setIsSubmitted(false);
    }
  }, [open]);

  return (
    <StyledDialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      aria-describedby="block-flat-dialog-description"
      fullWidth
      maxWidth="md"
    >
      <StyledDialogTitle>
        <Typography
          variant="h5"
          component="div"
          sx={{ fontFamily: "'Roboto Slab', serif" }}
        >
          Block Flat
        </Typography>
        <IconButton
          onClick={handleClose}
          aria-label="close modal"
          sx={{ color: "#fff" }}
        >
          <ClearIcon />
        </IconButton>
      </StyledDialogTitle>

      {isSubmitted ? (
        <DialogContent>
          <SuccessBox>
            <BlockDotLottieComponent text="Flat Blocked Successfully" />
            <Typography variant="h6" mt={2} color="#6E76E5">
              Thank you!
            </Typography>
          </SuccessBox>
        </DialogContent>
      ) : (
        <>
          <DialogContent>
            <Grid container spacing={3}>
              {/* Display error message if any */}
              {error && (
                <Grid item xs={12}>
                  <ErrorText variant="body2">{error}</ErrorText>
                </Grid>
              )}

              {/* Sales Person Field */}
              <Grid item xs={12} md={6}>
                <Tooltip title="Select the sales person responsible for this block.">
                  <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                    Sales Person
                  </Typography>
                </Tooltip>
                <Selector
                  data={
                    [] /* Replace with salesPersonData or fetch from API if available */
                  }
                  selected={salesPerson}
                  setSelected={setSalesPerson}
                  placeholder="Select Sales Person"
                  icon={<PersonIcon color="primary" />}
                  disabled={true} // Disable if salesPerson data is not dynamic
                />
                {/* If salesPerson data is dynamic, fetch and populate similarly to customerList */}
              </Grid>

              {/* Customer Field */}
              <Grid item xs={12} md={6}>
                <Tooltip title="Select the customer for whom the flat is being blocked.">
                  <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                    Customer
                  </Typography>
                </Tooltip>
                {isCustomerLoading ? (
                  <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    height={56}
                  >
                    <CircularProgress size={24} />
                  </Box>
                ) : customerError ? (
                  <Typography color="error">{customerError}</Typography>
                ) : (
                  <Selector
                    data={customerList}
                    selected={customer}
                    setSelected={setCustomer}
                    placeholder="Select Customer"
                    icon={<PersonIcon color="primary" />}
                  />
                )}
              </Grid>

              {/* Block Date Field */}
              <Grid item xs={12} md={6}>
                <Tooltip title="Select the date on which the flat will be blocked.">
                  <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                    Block Date
                  </Typography>
                </Tooltip>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <TextField
                    label="Select Block Date"
                    type="date"
                    value={blockDate.format("YYYY-MM-DD")}
                    onChange={(e) => setBlockDate(dayjs(e.target.value))}
                    fullWidth
                    InputLabelProps={{
                      shrink: true,
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarTodayIcon color="primary" />
                        </InputAdornment>
                      ),
                      style: { borderRadius: "10px" },
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: "#ccc",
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
                </LocalizationProvider>
              </Grid>

              {/* Token Amount Field */}
              <Grid item xs={12} md={6}>
                <Tooltip title="Enter the token amount for blocking the flat.">
                  <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                    Token Amount
                  </Typography>
                </Tooltip>
                <StyledTextField
                  variant="outlined"
                  label="Token Amount"
                  placeholder="Enter Token Amount"
                  required
                  value={tokenAmount}
                  onChange={(e) => {
                    const reg = /^[0-9.,]*$/;
                    if (reg.test(e.target.value) || e.target.value === "") {
                      setTokenAmount(e.target.value);
                    }
                  }}
                  size="medium"
                  error={tokenAmount !== "" && !/^[0-9.,]+$/.test(tokenAmount)}
                  helperText={
                    tokenAmount !== "" && !/^[0-9.,]+$/.test(tokenAmount)
                      ? "Only numbers, commas, and periods are allowed."
                      : " "
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MoneyIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Comments Field */}
              <Grid item xs={12}>
                <Tooltip title="Provide any additional comments or notes.">
                  <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                    Comments
                  </Typography>
                </Tooltip>
                <StyledTextField
                  variant="outlined"
                  label="Comments"
                  placeholder="Enter Comments"
                  required
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  size="medium"
                  multiline
                  minRows={3}
                  error={comments === ""}
                  helperText={comments === "" ? "Comments are required." : " "}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CommentIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions
            sx={{
              justifyContent: "center",
              padding: "24px 32px",
            }}
          >
            <CustomButton
              onClick={handleSubmit}
              variant="contained"
              disabled={isLoading || isCustomerLoading}
              aria-label="submit block flat"
            >
              {isLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Save"
              )}
            </CustomButton>
          </DialogActions>
        </>
      )}
    </StyledDialog>
  );
};

export default BlockFlatModal;
