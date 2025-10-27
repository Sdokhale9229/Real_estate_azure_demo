// ManagePayment.js
import React, { useState, useEffect } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
  Snackbar,
  Alert,
  IconButton,
  TextField,
  InputAdornment,
  Tooltip,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Badge,
} from "@mui/material";
import {
  Box,
  Stack,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Chip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import SearchIcon from "@mui/icons-material/Search";
import { styled, keyframes } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import AddPaymentPlan from "./AddPaymentPlan/AddPaymentPlan";
import DeletePaymentPlan from "./DeletePaymentPlan/DeletePaymentPlan";
import EditPaymentPlan from "./EditPaymentPlan/EditPaymentPlan";
import { useSelector } from "react-redux";
import { getSelectedPropertyId } from "../../../../../redux/slices/property.slice";
import API from "../../../../../call_api/BaseURL";
import StarIcon from "@mui/icons-material/Star";

// Styled components
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  "&.MuiTableCell-head": {
    background: "linear-gradient(45deg, #6E76E5 30%, #8E8EF5 90%)",
    color: theme.palette.common.white,
    fontWeight: 700,
    fontSize: 16,
  },
  "&.MuiTableCell-body": {
    fontSize: 14,
    [theme.breakpoints.down("sm")]: {
      fontSize: 12,
    },
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: "#f9f9f9",
  },
  "&:hover": {
    backgroundColor: "#f1f1f1",
  },
  // Hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const gradientAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  
  50% {
    background-position: 100% 50%;
  }
  
  100% {
    background-position: 0% 50%;
  }
`;

const HighlightedChip = styled(Chip)(({ theme }) => ({
  background: "linear-gradient(45deg, #6E76E5, #8A8FF3, #6E76E5)",
  backgroundSize: "200% 200%",
  color: "#fff",
  fontWeight: "600",
  fontSize: "0.5rem",
  fontFamily: "'Roboto', sans-serif",
  borderRadius: "20px",
  padding: "2px 6px",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  border: "2px solid rgba(255, 255, 255, 0.3)",
  animation: `${gradientAnimation} 5s ease infinite`,

  // Hover Effects
  transition:
    "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease, background-position 0.5s ease",
  "&:hover": {
    transform: "scale(1.05)",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.2)",
    backgroundPosition: "100% 50%",
    border: "2px solid rgba(255, 255, 255, 0.5)",
  },

  // Responsive Padding and Font Size
  [theme.breakpoints.up("sm")]: {
    padding: "4px 8px",
    fontSize: "0.5rem",
  },

  [theme.breakpoints.up("md")]: {
    padding: "3px 6px",
    fontSize: "0.7rem",
  },

  // Cursor and Active State for Interactivity
  cursor: "pointer",
  "&:active": {
    transform: "scale(0.98)",
  },

  // Icon and label styling
  "& .MuiChip-label": {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
}));

const ManagePayment = () => {
  const [paymentDetails, setPaymentDetails] = useState([]);
  const [filteredPaymentDetails, setFilteredPaymentDetails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [openAddModal, setOpenAddModal] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPaymentPlan, setSelectedPaymentPlan] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const [searchQuery, setSearchQuery] = useState("");

  // const propertyNewId = ;
  // console.log("................. : ",propertyNewId);

  const propertyId = useSelector(getSelectedPropertyId); // Replace with dynamic value as needed

  // Fetch payment plans from the API
  const fetchPaymentPlans = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${API.getBuilderPaymentPlan}?property_id=${propertyId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.status === "success") {
        setPaymentDetails(data.data);
        setFilteredPaymentDetails(data.data);
      } else {
        throw new Error(data.message || "Failed to fetch payment plans.");
      }
    } catch (err) {
      setError(err.message);
      setPaymentDetails([]);
      setFilteredPaymentDetails([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (propertyId) {
      fetchPaymentPlans();
    }
  }, [propertyId]);

  // Handlers for modals
  const handleEditModalClickOpen = (paymentPlan) => {
    console.log(paymentPlan);
    setSelectedPaymentPlan(paymentPlan);
    setEditModalOpen(true);
  };

  const handleEditModalClose = () => {
    setSelectedPaymentPlan(null);
    setEditModalOpen(false);
  };

  const handleDeleteModalClickOpen = (paymentPlan) => {
    setSelectedPaymentPlan(paymentPlan);
    setDeleteModalOpen(true);
  };

  const handleDeleteModalClose = () => {
    setSelectedPaymentPlan(null);
    setDeleteModalOpen(false);
  };

  const handleClickOpenAdd = () => {
    setOpenAddModal(true);
  };

  const handleCloseAdd = () => {
    setOpenAddModal(false);
  };

  // Handlers after successful operations
  const handleAddPaymentPlanSuccess = () => {
    fetchPaymentPlans();
    handleCloseAdd();
    setSnackbar({
      open: true,
      message: "🎉 Payment plan added successfully.",
      severity: "success",
    });
  };

  const handleEditPaymentPlanSuccess = () => {
    fetchPaymentPlans();
    handleEditModalClose();
    setSnackbar({
      open: true,
      message: "✏️ Payment plan updated successfully.",
      severity: "success",
    });
  };

  const handleDeletePaymentPlanSuccess = () => {
    fetchPaymentPlans();
    handleDeleteModalClose();
    setSnackbar({
      open: true,
      message: "🗑️ Payment plan deleted successfully.",
      severity: "success",
    });
  };

  // Snackbar handlers
  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  // Search functionality
  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);
    if (query === "") {
      setFilteredPaymentDetails(paymentDetails);
    } else {
      const filtered = paymentDetails.filter((plan) =>
        plan.plan_name.toLowerCase().includes(query)
      );
      setFilteredPaymentDetails(filtered);
    }
  };

  return (
    <>
      <Box container marginBottom={4} fontFamily={"Montserrat, sans-serif"}>
        <Card elevation={3}>
          <CardHeader
            title={
              <Typography variant="h5" component="div" color="primary.main">
                🎉 Payment Plans
              </Typography>
            }
            action={
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                color="primary"
                onClick={handleClickOpenAdd}
                sx={{
                  background:
                    "linear-gradient(45deg, #6E76E5 30%, #8E8EF5 90%)",
                  "&:hover": {
                    background:
                      "linear-gradient(45deg, #8E8EF5 30%, #6E76E5 90%)",
                  },
                }}
              >
                Add Payment Plan
              </Button>
            }
          />
          <Divider />
          <CardContent>
            <Grid container spacing={2} mb={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="body1" color="text.secondary">
                  Manage your property’s payment plans efficiently. Organize and
                  customize payment slabs to suit your needs.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder="🔍 Search Payment Plans"
                  value={searchQuery}
                  onChange={handleSearch}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>

            {/* Loading State */}
            {loading && (
              <Box display="flex" justifyContent="center" my={4}>
                <CircularProgress color="primary" />
              </Box>
            )}

            {/* Error State */}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {/* No Data State */}
            {!loading && !error && filteredPaymentDetails.length === 0 && (
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                mt={4}
              >
                <Typography
                  variant="h6"
                  align="center"
                  color="text.secondary"
                  gutterBottom
                >
                  No payment plans available.
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  color="primary"
                  onClick={handleClickOpenAdd}
                  sx={{
                    borderColor: "#6E76E5",
                    color: "#6E76E5",
                    "&:hover": {
                      background: "#6E76E5",
                      color: "#fff",
                      borderColor: "#6E76E5",
                    },
                  }}
                >
                  Create Your First Payment Plan
                </Button>
              </Box>
            )}

            {/* Payment Plans List */}
            {!loading &&
              !error &&
              filteredPaymentDetails.map((item) => (
                <Card
                  key={item.id}
                  variant="outlined"
                  sx={{
                    mb: 3,
                    borderTop: "4px solid #6E76E5",
                  }}
                >
                  <CardHeader
                    title={
                      <Typography variant="h6" color="primary.main">
                        {item.plan_name}{" "}
                        <HighlightedChip
                          label={item.payment_scheme_type.toUpperCase()}
                          // icon={<StarIcon />}
                        />
                      </Typography>
                    }
                    action={
                      <Stack direction="row" spacing={1}>
                        <Tooltip title="Edit Payment Plan">
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleEditModalClickOpen(item)}
                            aria-label={`Edit ${item.plan_name}`}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Payment Plan">
                          <IconButton
                            color="secondary"
                            size="small"
                            onClick={() => handleDeleteModalClickOpen(item)}
                            aria-label={`Delete ${item.plan_name}`}
                          >
                            <DeleteOutlineIcon />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    }
                  />
                  <Divider />
                  <CardContent>
                    <TableContainer component={Paper}>
                      <Table
                        sx={{ minWidth: 650 }}
                        aria-label="payment slabs table"
                        size="small"
                      >
                        <TableHead>
                          <TableRow>
                            <StyledTableCell>📄 Title</StyledTableCell>
                            <StyledTableCell align="center">
                              💯 Percent
                            </StyledTableCell>
                            <StyledTableCell align="center">
                              💰 Cost Type
                            </StyledTableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {item.slabs && item.slabs.length > 0 ? (
                            item.slabs.map((row) => (
                              <StyledTableRow key={row.pay_slab_id}>
                                <StyledTableCell component="th" scope="row">
                                  {row.plan_title}
                                </StyledTableCell>
                                <StyledTableCell align="center">
                                  {row.percentage}%
                                </StyledTableCell>
                                <StyledTableCell align="center">
                                  {row.cost_type}
                                </StyledTableCell>
                              </StyledTableRow>
                            ))
                          ) : (
                            <StyledTableRow>
                              <StyledTableCell
                                colSpan={3}
                                align="center"
                                sx={{
                                  fontStyle: "italic",
                                  color: "text.secondary",
                                }}
                              >
                                📝 No slabs added yet.
                              </StyledTableCell>
                            </StyledTableRow>
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              ))}
          </CardContent>
        </Card>
      </Box>

      {/* Modals */}
      <AddPaymentPlan
        open={openAddModal}
        handleClose={handleCloseAdd}
        onSuccess={handleAddPaymentPlanSuccess}
        propertyId={propertyId}
        fetchPaymentPlans={fetchPaymentPlans}
      />
      <DeletePaymentPlan
        open={deleteModalOpen}
        handleClose={handleDeleteModalClose}
        onSuccess={handleDeletePaymentPlanSuccess}
        paymentPlan={selectedPaymentPlan}
      />
      <EditPaymentPlan
        open={editModalOpen}
        handleClose={handleEditModalClose}
        onSuccess={handleEditPaymentPlanSuccess}
        existingPlan={selectedPaymentPlan}
        fetchPaymentPlans={fetchPaymentPlans}
        propertyId={propertyId}
      />

      {/* Snackbar Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: "100%", borderRadius: "8px" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Confirmation Dialog for Delete */}
      {/*
        You can enhance the DeletePaymentPlan component to include a confirmation dialog.
        Alternatively, implement it here using MUI's Dialog component:
      */}
      {/* Example:
      <Dialog
        open={deleteModalOpen}
        onClose={handleDeleteModalClose}
        aria-labelledby="delete-confirmation-dialog"
      >
        <DialogTitle id="delete-confirmation-dialog">Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete the payment plan "{selectedPaymentPlan?.plan_name}"?
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteModalClose} color="primary">
            Cancel
          </Button>
          <Button
            onClick={() => {
              // Call the delete handler here
            }}
            color="secondary"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      */}
    </>
  );
};

export default ManagePayment;
