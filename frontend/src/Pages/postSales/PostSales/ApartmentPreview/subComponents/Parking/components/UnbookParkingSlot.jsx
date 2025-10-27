import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Slide,
  Stack,
  Typography,
  CircularProgress,
  Backdrop,
  Snackbar,
  Alert,
} from "@mui/material";
import React, { useState } from "react";
import ClearIcon from "@mui/icons-material/Clear";
import { useParkingContext } from "../ParkingContext";
import API from "../../../../../../../call_api/BaseURL";
import { useSelector } from "react-redux";
import { getSelectedPropertyId } from "../../../../../../../redux/slices/property.slice";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const UnbookParkingSlot = ({
  open,
  handleClose,
  parkingId,
  customerId, // NEW: Receive customer_id
  selectedWingId,
}) => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { parkingGroups, setParkingGroups } = useParkingContext();
  const propertyId = useSelector(getSelectedPropertyId);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Handle the initial closure of the dialog
  const handleDialogClose = () => {
    setShowConfirmation(false);
    handleClose(null);
  };

  // Handle clicking the initial Confirm button (show confirmation)
  const handleInitialConfirm = () => {
    setShowConfirmation(true);
  };

  // Handle unbooking confirmation
  const handleFinalConfirm = async () => {
    setLoading(true);
    try {
      // NEW: Use the new unbooking API
      const response = await fetch(
        "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/customer/update_parking_status.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            customer_id: customerId,
            parking_id: parkingId,
            status: "Unbooked",
          }),
        }
      );

      const result = await response.json();

      if (result.status === 200) {
        setSnackbar({
          open: true,
          message: result.message || "Parking unbooked successfully.",
          severity: "success",
        });

        handleFinalClose();
      } else {
        throw new Error(result.message || "Failed to unbook parking slot.");
      }
    } catch (error) {
      console.error("Error unbooking parking slot:", error);
      setSnackbar({
        open: true,
        message: error.message || "Something went wrong.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle closing after successful unbooking
  const handleFinalClose = () => {
    setShowConfirmation(false);
    handleClose("Unbooked successfully");
    fetchParkingGrid();
  };

  // Handle closing the snackbar
  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const fetchParkingGrid = async () => {
    try {
      const response = await fetch(API.getParkingGrid, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          property_id: propertyId,
          wing_id: selectedWingId,
        }),
      });

      const result = await response.json();
      if (result.status && result.statusCode === 200) {
        const transformedData = transformGroupedParkingData(result.data.grouped_parking_data);
        setParkingGroups(transformedData);
      } else {
        throw new Error(result.message || "Failed to fetch parking slots");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const transformGroupedParkingData = (groupedData) => {
    return Object.entries(groupedData).map(([key, value]) => ({
      wing_id: value.wing_id,
      name: key,
      blocks: value.parking_slots,
    }));
  };

  return (
    <>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleDialogClose}
        aria-describedby="alert-dialog-slide-unbook-parking"
        PaperProps={{
          sx: {
            border: "1px solid #6E76E5",
            borderTop: "16px solid #6E76E5",
            borderRadius: "10px",
            fontFamily: "Montserrat",
            width: "670px",
          },
        }}
      >
        <DialogTitle
          id="unbook-parking-slot-dialog-title"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "#F3F4FF",
          }}
        >
          <Typography fontSize={"25px"} fontWeight={"600"}>
            Unbook Parking Slot
          </Typography>
          <IconButton onClick={handleDialogClose}>
            <ClearIcon sx={{ cursor: "pointer" }} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {showConfirmation ? (
            <Stack spacing={2} sx={{ mt: 2 }}>
              <Typography variant="h6" color="error" textAlign={"center"}>
                This action cannot be undone. Are you sure you want to unbook
                the allocated parking slot?
              </Typography>
            </Stack>
          ) : (
            <Stack
              sx={{ display: "flex", flexDirection: "column", mt: 2 }}
            >
              <Typography
                sx={{
                  fontSize: "20px",
                  fontWeight: "500",
                }}
              >
                Do you really want to unbook the parking slot?
              </Typography>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", mb: "1rem" }}>
          {showConfirmation ? (
            <>
              <Button
                onClick={() => setShowConfirmation(false)}
                autoFocus
                variant="contained"
                sx={{
                  paddingX: "1rem",
                  bgcolor: "#6E76E5",
                  width: "200px",
                  "&:hover": { bgcolor: "#5c64d1" },
                }}
              >
                No
              </Button>
              <Button
                onClick={handleFinalConfirm}
                autoFocus
                variant="contained"
                sx={{
                  paddingX: "1rem",
                  bgcolor: "#F32013",
                  width: "200px",
                  "&:hover": { bgcolor: "#CA0B00" },
                }}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : "Yes"}
              </Button>
            </>
          ) : (
            <Button
              onClick={handleInitialConfirm}
              autoFocus
              variant="contained"
              sx={{ 
                paddingX: "1rem", 
                bgcolor: "#6E76E5", 
                width: "226px",
                "&:hover": { bgcolor: "#5c64d1" },
              }}
            >
              Confirm
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Backdrop for Loading */}
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loading}
      >
        <CircularProgress color="inherit" />
      </Backdrop>

      {/* Snackbar for Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default UnbookParkingSlot;