import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Pagination,
  Typography,
  IconButton,
  Stack,
  FormControlLabel,
  Modal,
  TextField,
  Menu,
  MenuItem,
  CircularProgress,
  Chip,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import TouchAppIcon from "@mui/icons-material/TouchApp";
import UpdateIcon from "@mui/icons-material/Update";
import MailIcon from "@mui/icons-material/Mail";
import EditIcon from "@mui/icons-material/Edit";
import CircleIcon from "@mui/icons-material/Circle";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneIcon from "@mui/icons-material/Phone";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import FileEditIcon from "@mui/icons-material/Edit";

import PostFilter from "./PostFilter";
import { useExportDataContextPost } from "../context/ExportDataContextPost";
import SearchComponentPost from "./SearchComponentPost";
import { useSearchContext } from "../context/SearchQueryContext";
import { useCardTextContext } from "../context/CardTextContext";
import { useSelectContext } from "../context/SelectedContext";
import { useAlertContext } from "../context/AlertContext";
import { userInfo } from "../../../common_component/CurrentUserDetails";
import { useNavigate } from "react-router-dom";
import API from "../../../call_api/BaseURL";
import SalesHeader from "./SalesHeader";
import ManualBookingModal from "../../PreSales/PresalesComponent/ManualBookingModal";
import ArticleIcon from "@mui/icons-material/Article";
import Tooltip from "@mui/material/Tooltip";
import NocDetailsModal from "./NocDetailsModal";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import ParkingDialog from "../../postSales/PostSales/ApartmentPreview/subComponents/Parking/ParkingDialog";
import PropertyTable from "./PropertyTable";

const leadsPerPage = 8;

// Simplified completion modal for final documentation upload
const ManualBookingCompletionModal = ({
  isOpen,
  onClose,
  customerData,
  onComplete,
}) => {
  const [bookingFormFile, setBookingFormFile] = useState(null);
  const [paymentPlanFile, setPaymentPlanFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState("");

  const handleBookingFormUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setBookingFormFile(file);
    }
  };

  const handlePaymentPlanUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setPaymentPlanFile(file);
    }
  };

  const handleComplete = async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (onComplete) {
        onComplete({
          customerId: customerData.id,
          bookingFormFile,
          paymentPlanFile,
          notes,
          completed: true,
        });
      }

      onClose();
    } catch (error) {
      console.error("Error completing manual booking:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal open={isOpen} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
          padding: "24px",
          border: "1px solid #e5e7eb",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <Box sx={{ mb: 3, borderBottom: "2px solid #6E76E5", pb: 2 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#6E76E5", mb: 1 }}
          >
            Complete Manual Booking Process
          </Typography>
          <Typography variant="body2" sx={{ color: "#6b7280" }}>
            Upload completed booking form and payment plan for{" "}
            {customerData?.clientName}
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: "#f8fafc",
            borderRadius: "8px",
            p: 2,
            mb: 3,
            border: "1px solid #e5e7eb",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Customer Details
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <strong>Name:</strong> {customerData?.clientName}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <strong>Property:</strong> {customerData?.propertyName}
          </Typography>
          <Typography variant="body2">
            <strong>Token Amount:</strong> ₹{customerData?.configurations}
          </Typography>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            Upload Completed Booking Form
          </Typography>
          <Box
            sx={{
              border: "2px dashed #6E76E5",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              backgroundColor: bookingFormFile ? "#f0f9ff" : "#fafafa",
            }}
          >
            {bookingFormFile ? (
              <Box>
                <UploadFileIcon
                  sx={{ fontSize: 40, color: "#6E76E5", mb: 1 }}
                />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {bookingFormFile.name}
                </Typography>
                <Button
                  size="small"
                  onClick={() => setBookingFormFile(null)}
                  sx={{ mt: 1, color: "#ef4444" }}
                >
                  Remove
                </Button>
              </Box>
            ) : (
              <Box>
                <UploadFileIcon
                  sx={{ fontSize: 40, color: "#9ca3af", mb: 1 }}
                />
                <Typography variant="body2" sx={{ color: "#6b7280", mb: 2 }}>
                  Click to upload filled booking form
                </Typography>
                <Button
                  variant="outlined"
                  component="label"
                  sx={{
                    borderColor: "#6E76E5",
                    color: "#6E76E5",
                    "&:hover": {
                      borderColor: "#5a67d8",
                      backgroundColor: "#6E76E510",
                    },
                  }}
                >
                  Choose Booking Form
                  <input
                    type="file"
                    hidden
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handleBookingFormUpload}
                  />
                </Button>
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            Upload Payment Plan Document
          </Typography>
          <Box
            sx={{
              border: "2px dashed #16a34a",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              backgroundColor: paymentPlanFile ? "#f0fdf4" : "#fafafa",
            }}
          >
            {paymentPlanFile ? (
              <Box>
                <UploadFileIcon
                  sx={{ fontSize: 40, color: "#16a34a", mb: 1 }}
                />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {paymentPlanFile.name}
                </Typography>
                <Button
                  size="small"
                  onClick={() => setPaymentPlanFile(null)}
                  sx={{ mt: 1, color: "#ef4444" }}
                >
                  Remove
                </Button>
              </Box>
            ) : (
              <Box>
                <UploadFileIcon
                  sx={{ fontSize: 40, color: "#9ca3af", mb: 1 }}
                />
                <Typography variant="body2" sx={{ color: "#6b7280", mb: 2 }}>
                  Click to upload payment plan document
                </Typography>
                <Button
                  variant="outlined"
                  component="label"
                  sx={{
                    borderColor: "#16a34a",
                    color: "#16a34a",
                    "&:hover": {
                      borderColor: "#15803d",
                      backgroundColor: "#16a34a10",
                    },
                  }}
                >
                  Choose Payment Plan
                  <input
                    type="file"
                    hidden
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handlePaymentPlanUpload}
                  />
                </Button>
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Additional Notes (Optional)
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter any additional notes about the booking process..."
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
              },
            }}
          />
        </Box>

        <Box
          sx={{
            backgroundColor: "#fef3c7",
            borderRadius: "8px",
            p: 2,
            mb: 3,
            border: "1px solid #fcd34d",
          }}
        >
          <Typography
            variant="body2"
            sx={{ color: "#92400e", fontWeight: 500 }}
          >
            <strong>Required:</strong> Both booking form and payment plan must
            be uploaded to complete the manual booking process.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
          <Button
            variant="outlined"
            onClick={onClose}
            disabled={loading}
            sx={{
              borderColor: "#d1d5db",
              color: "#6b7280",
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleComplete}
            disabled={loading || !bookingFormFile || !paymentPlanFile}
            sx={{
              backgroundColor: "#6E76E5",
              "&:hover": {
                backgroundColor: "#5a67d8",
              },
            }}
          >
            {loading ? (
              <>
                <CircularProgress size={16} sx={{ mr: 1, color: "white" }} />
                Completing...
              </>
            ) : (
              "Complete Manual Booking"
            )}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

// Digital Booking Progress Modal
const DigitalBookingModal = ({ isOpen, onClose, customerData, onNavigate }) => {
  const navigate = useNavigate();

  const handleProceedToBooking = () => {
    onNavigate?.(API.routerLink + "/postSales/book-flat", customerData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Modal open={isOpen} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 450,
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
          padding: "24px",
          border: "1px solid #e5e7eb",
        }}
      >
        <Box sx={{ mb: 3, borderBottom: "2px solid #6E76E5", pb: 2 }}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "#6E76E5", mb: 1 }}
          >
            Continue Digital Booking
          </Typography>
          <Typography variant="body2" sx={{ color: "#6b7280" }}>
            Complete the digital booking process for {customerData?.clientName}
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: "#f0f9ff",
            borderRadius: "8px",
            p: 2,
            mb: 3,
            border: "1px solid #bfdbfe",
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 600, mb: 1, color: "#1e40af" }}
          >
            Booking Status: Digital Process Started
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <strong>Customer:</strong> {customerData?.clientName}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <strong>Property:</strong> {customerData?.propertyName}
          </Typography>
          <Typography variant="body2">
            <strong>Token Amount:</strong> ₹{customerData?.configurations}
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: "#fef3c7",
            borderRadius: "8px",
            p: 2,
            mb: 3,
            border: "1px solid #fcd34d",
          }}
        >
          <Typography
            variant="body2"
            sx={{ color: "#92400e", fontWeight: 500 }}
          >
            The digital booking process has been initiated. Click continue to
            proceed with e-signatures, document generation, and payment
            processing through our digital platform.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              borderColor: "#d1d5db",
              color: "#6b7280",
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleProceedToBooking}
            startIcon={<PlayArrowIcon />}
            sx={{
              backgroundColor: "#6E76E5",
              "&:hover": {
                backgroundColor: "#5a67d8",
              },
            }}
          >
            Continue to Digital Platform
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

const PostTable = () => {
  const { searchQuery, setSearchQuery } = useSearchContext();
  const prevSearchQuery = useRef("");
  const [data, setData] = useState([]);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const { exportData, setExportData } = useExportDataContextPost();
  const [selectAll, setSelectAll] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [searchResult, setSearchResult] = useState([]);
  const [test, setTest] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [nextCallDate, setNextCallDate] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [filterResult, setFilterResult] = useState([]);
  const { itemText } = useCardTextContext();
  const { selected, setSelected } = useSelectContext();
  const [anchorEl, setAnchorEl] = useState(null);
  const [channel, setChannel] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openParkingDialog, setOpenParkingDialog] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState({ propertyId: "" });

  // Modal states - Updated to include comprehensive manual booking modal
  const [manualBookingModal, setManualBookingModal] = useState(false);
  const [manualCompletionModal, setManualCompletionModal] = useState(false);
  const [digitalBookingModal, setDigitalBookingModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [nocModalOpen, setNocModalOpen] = useState(false);
  const [selectedNocCustomer, setSelectedNocCustomer] = useState(null);

  const { alerts, setAlerts } = useAlertContext();
  const navigate = useNavigate();

  const handleParkingClick = (property) => {
    setSelectedProperty(property);
    setOpenParkingDialog(true);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API.fetchPostSalesCrmList, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        });

        const responseData = await response.json();

        if (
          responseData.status === "success" &&
          Array.isArray(responseData.data)
        ) {
          const customers = responseData.data.map((customer) => ({
            id: customer.id || "-",
            regId: customer.id || "-",
            clientName: customer.name || "-",
            email: customer.email || "-",
            contact: customer.contact || "-",
            propertyName: customer.property_name || "-",
            propertyId: customer.property_id || "-",
            configurations: customer.token_amount
              ? `${customer.token_amount}`
              : "N/A",
            wing: customer.wing_name || "-",
            flatno: customer.flat || "-",
            floor: customer.floor || "-",
            location: customer.fund_source || "-",
            status: customer.booking_status || "Not Defined",
            bookstatus: customer.booking_status || "Not Defined",
            bookingMethod: customer.booking_method || "-",
            tokenAmountPaid: customer.total_paid_amount || "0",
            totalAmountStatus: customer.total_amount_status || "-",
            agreementAmountWithoutGst:
              customer.agreement_amount_without_gst || "0.00",
            agreementAmountWithGst:
              customer.agreement_amount_with_gst || "0.00",
            pendingAmount: customer.pending_amount || "0.00",
            nextCallDate: customer.next_payment_date || "-",
            comment: customer.remark || "-",
            wingId: customer.wing_id || "-",
          }));

          setData(customers);
          originalDataRef.current = customers;
        } else {
          setError("Failed to fetch data from API.");
        }
      } catch (err) {
        console.error(err);
        setError("An error occurred while fetching data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const originalDataRef = useRef([]);

  useEffect(() => {
    originalDataRef.current = data;
  }, [data]);

  useEffect(() => {
    if (selected) {
      const texting = originalDataRef.current.filter(
        (property) => property.status.toLowerCase() === itemText.toLowerCase()
      );

      setData(texting.length > 0 ? texting : originalDataRef.current);
    } else {
      setData(originalDataRef.current);
    }
  }, [selected, itemText]);

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
    } else {
      setSelectedRows(data.map((property) => property.id));
    }
    setSelectAll(!selectAll);
  };

  const handleCheckboxChange = (rowId) => {
    const isSelected = selectedRows.includes(rowId);
    if (isSelected) {
      setSelectedRows(selectedRows.filter((id) => id !== rowId));
    } else {
      setSelectedRows([...selectedRows, rowId]);
    }
  };

  const filteredSelectedRows = data.filter((property) =>
    selectedRows.includes(property.id)
  );

  useEffect(() => {
    if (prevSearchQuery.current.length > 0 && searchQuery.length === 0) {
      setSearchResult([]);
    }
    prevSearchQuery.current = searchQuery;
  }, [searchQuery]);

  const handleFilter = () => {
    setIsFilterVisible(!isFilterVisible);
  };

  const handleFilterChange = (filteredData) => {
    setFilterResult(filteredData);
    setData(filteredData);
    setCurrentPage(1);
  };

  const handleNocIconClick = (property) => {
    setSelectedNocCustomer(property);
    setNocModalOpen(true);
  };

  const [currentPage, setCurrentPage] = useState(1);
  const indexOfLastLead = currentPage * leadsPerPage;
  const indexOfFirstLead = indexOfLastLead - leadsPerPage;

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const handleSearchResults = (results) => {
    if (results === null) {
      setTest(true);
    } else {
      setSearchResult(results);
      setTest(false);
      setCurrentPage(1);
    }
  };

  useEffect(() => {
    const storedAlerts = localStorage.getItem("alerts");
    if (storedAlerts) {
      setAlerts(JSON.parse(storedAlerts));
    }
  }, [setAlerts]);

  const addAlert = (newAlert) => {
    setAlerts((prevAlerts) => {
      const updatedAlerts = [...prevAlerts, newAlert];
      localStorage.setItem("alerts", JSON.stringify(updatedAlerts));
      return updatedAlerts;
    });
  };

  function checkAndNotify() {
    const now = new Date();

    data.forEach((property) => {
      if (property.nextCallDate === "-" || property.nextCallDate === null)
        return;

      const targetDate = new Date(property.nextCallDate);
      if (isNaN(targetDate.getTime())) return;

      const notificationTime = new Date(targetDate.getTime() - 30 * 60 * 1000);

      const notifiedKey = `notified_${property.id}`;
      const lastCallDateKey = `lastCallDate_${property.id}`;
      const lastCallDate = localStorage.getItem(lastCallDateKey);

      if (lastCallDate !== property.nextCallDate) {
        localStorage.removeItem(notifiedKey);
        localStorage.setItem(lastCallDateKey, property.nextCallDate);
      }

      if (now >= notificationTime && now < targetDate) {
        if (!localStorage.getItem(notifiedKey)) {
          const alertMessage = `Reminder: Event for ${property.clientName} for ${property.propertyName} Status ${property.status} is in 30 minutes!`;

          addAlert(alertMessage);
          alert(alertMessage);
          localStorage.setItem(notifiedKey, true);
        }
      }
    });
  }

  useEffect(() => {
    const intervalId = setInterval(checkAndNotify, 2000);
    return () => clearInterval(intervalId);
  }, [data]);

  const getStatusColor = (status) => {
    if (!status) return "#6b7280";

    switch (status.toLowerCase()) {
      case "pending":
        return "#f59e0b";
      case "cancelled":
        return "#ef4444";
      case "completed":
        return "#10b981";
      case "booked":
        return "#3b82f6";
      case "confirmed":
        return "#8b5cf6";
      case "token amount":
        return "#f97316";
      default:
        return "#6b7280";
    }
  };

  const getTokenPaidDisplay = (value) => {
    return value === "1" || value === 1 ? "Paid" : "Unpaid";
  };

  const getTokenPaidColor = (value) => {
    return value === "1" || value === 1 ? "#10b981" : "#ef4444";
  };

  const handleSave = () => {
    if (selectedItem) {
      const updatedItem = {
        ...selectedItem,
        comment,
        nextCallDate,
      };

      setData((prevProperties) =>
        prevProperties.map((property) =>
          property.id === updatedItem.id ? updatedItem : property
        )
      );

      setModalOpen(false);
      setSelectedItem(null);
    }
  };

  const handleMailClick = (email) => {
    if (email && email !== "-") {
      window.open(`mailto:${email}`);
    }
  };

  const handleCallClick = (phone) => {
    if (phone && phone !== "-") {
      window.open(`tel:${phone}`);
    }
  };

  const handleUpdateClick = (item) => {
    setSelectedItem(item);
    setComment(item.comment);
    setNextCallDate(item.nextCallDate);
    setModalOpen(true);
  };

  const handleEditClick = (item) => {
    // Implement edit functionality
  };

  const handleViewClick = (item) => {
    console.log("Viewing item: ", item);
    navigate(API.routerLink + `/inventory/bookingdetail/${item.id}`);
  };

  // New action handlers for booking processes
  const handleStartManualBooking = (customer) => {
    console.log("Starting comprehensive manual booking for:", customer);

    // Convert customer data to booking data format expected by ManualBookingModal
    const bookingData = {
      leadId: customer.id,
      property: {
        title: customer.propertyName,
        id: customer.id,
      },
      wing: {
        name: customer.wing,
        id: customer.wingId,
      },
      flat: {
        name: customer.flatno,
        id: customer.id,
      },
      tokenAmount: customer.configurations,
      paymentPaid:
        customer.tokenAmountPaid === "1" || customer.tokenAmountPaid === 1,
      remark: customer.comment,
      flatCostDetails: [], // You may need to fetch this from API
    };

    setSelectedCustomer({
      ...customer,
      bookingData,
    });
    setManualBookingModal(true);
  };

  const handleCompleteManualBooking = (customer) => {
    console.log("Opening manual booking completion for:", customer);
    setSelectedCustomer(customer);
    setManualCompletionModal(true);
  };

  const handleContinueDigitalBooking = (customer) => {
    setSelectedCustomer(customer);
    setDigitalBookingModal(true);
  };

  // Handle manual booking completion from comprehensive modal
  const handleManualBookingComplete = (completionData) => {
    console.log("Manual booking process completed:", completionData);

    // Update the customer status in the data
    setData((prevData) =>
      prevData.map((customer) =>
        customer.id === completionData.leadId
          ? {
              ...customer,
              status: "completed",
              bookstatus: "completed",
              tokenAmountPaid: "1",
            }
          : customer
      )
    );

    // Close the modal
    setManualBookingModal(false);
    setSelectedCustomer(null);
  };

  // Handle manual booking completion from simple completion modal
  const handleManualCompletionComplete = (completionData) => {
    console.log("Manual booking completed:", completionData);

    setData((prevData) =>
      prevData.map((customer) =>
        customer.id === completionData.customerId
          ? { ...customer, tokenAmountPaid: "1", status: "completed" }
          : customer
      )
    );

    setManualCompletionModal(false);
    setSelectedCustomer(null);
  };

  const handleDigitalBookingNavigate = (route, customerData) => {
    console.log("Navigating to digital booking:", route, customerData);
    navigate(route);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // const handleNudgeOption = (option) => {
  //   handleClose();
  //   setChannel(option);

  //   if (option === "WhatsApp") {
  //     const selectedMobile = data
  //       .filter((item) => selectedRows.includes(item.id))
  //       .map((item) => item.contact)
  //       .filter((contact) => contact !== "-" && contact !== null);

  //     selectedMobile.forEach((mobile) => {
  //       window.open(`https://wa.me/${mobile}`, "_blank");
  //     });
  //   } else if (option === "Email") {
  //     const selectedMails = data
  //       .filter((item) => selectedRows.includes(item.id))
  //       .map((item) => item.email)
  //       .filter((email) => email !== "-" && email !== null);

  //     selectedMails.forEach((email) => {
  //       window.open(`mailto:${email}`, "_blank");
  //     });
  //   }
  // };

  let activeData = [];
  if (test) {
    activeData = [];
  } else {
    activeData = searchResult.length > 0 ? searchResult : data;
  }

  const paginatedData = activeData.slice(indexOfFirstLead, indexOfLastLead);
  const totalPages = Math.ceil(activeData.length / leadsPerPage);

  // Helper function to determine which action buttons to show
  const getActionButtons = (customer) => {
    const isManual = customer.bookingMethod === "manual";
    const isDigital = customer.bookingMethod === "digital";
    const isPending = customer.status?.toLowerCase() === "pending";
    const isTokenUnpaid =
      customer.tokenAmountPaid === "0" ||
      customer.tokenAmountPaid === 0 ||
      customer.tokenAmountPaid === "Unpaid";

    return {
      showStartManual: isManual && isPending, // Start comprehensive manual process
      showCompleteManual: isManual && !isPending, // Complete simple upload process
      showContinueDigital: isDigital && isPending,
    };
  };

  if (loading) {
    return (
      <Box
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        height={"100vh"}
        sx={{ backgroundColor: "#f8fafc" }}
      >
        <CircularProgress sx={{ color: "#6E76E5" }} size={50} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        height={"100vh"}
        sx={{ backgroundColor: "#fef2f2" }}
      >
        <Typography
          sx={{ color: "#dc2626", fontSize: "18px", fontWeight: 600 }}
        >
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <SalesHeader
        data={data}
        activeData={activeData}
        selectAll={selectAll}
        handleSelectAll={handleSelectAll}
        handleSearchResults={handleSearchResults}
        handleFilter={handleFilter}
        // handleNudgeOption={handleNudgeOption}
      />

      {isFilterVisible && (
        <PostFilter properties={data} onFilterChange={handleFilterChange} />
      )}

      <PropertyTable
        paginatedData={paginatedData}
        selectedRows={selectedRows}
        handleCheckboxChange={handleCheckboxChange}
        getTokenPaidDisplay={getTokenPaidDisplay}
        getTokenPaidColor={getTokenPaidColor}
        getStatusColor={getStatusColor}
        handleCallClick={handleCallClick}
        handleMailClick={handleMailClick}
        getActionButtons={getActionButtons}
        handleStartManualBooking={handleStartManualBooking}
        handleCompleteManualBooking={handleCompleteManualBooking}
        handleContinueDigitalBooking={handleContinueDigitalBooking}
        handleNocIconClick={handleNocIconClick}
        handleParkingClick={handleParkingClick}
        handleViewClick={handleViewClick}
      />

      {test && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "48px",
            marginTop: "24px",
            backgroundColor: "#f9fafb",
            borderRadius: "12px",
            border: "1px solid #e5e7eb",
          }}
        >
          <Typography
            sx={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#374151",
              marginBottom: 1,
            }}
          >
            No Results Found
          </Typography>
          <Typography sx={{ fontSize: "14px", color: "#6b7280" }}>
            Try adjusting your search criteria or filters
          </Typography>
        </Box>
      )}

      {!test && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            variant="outlined"
            sx={{
              "& .MuiPaginationItem-root": {
                border: "1px solid #e5e7eb",
                color: "#374151",
                "&:hover": {
                  backgroundColor: "#f3f4f6",
                },
                "&.Mui-selected": {
                  backgroundColor: "#6E76E5",
                  color: "white",
                  borderColor: "#6E76E5",
                  "&:hover": {
                    backgroundColor: "#5a67d8",
                  },
                },
              },
            }}
          />
        </Box>
      )}

      {/* Update Modal */}
      <Modal
        open={isModalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedItem(null);
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 480,
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
            padding: "24px",
            border: "1px solid #e5e7eb",
          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#111827",
              marginBottom: 3,
            }}
          >
            Update Client Details
          </Typography>

          <TextField
            label="Comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            fullWidth
            margin="normal"
            multiline
            rows={3}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
          />

          <TextField
            label="Next Call Date"
            type="datetime-local"
            value={nextCallDate}
            onChange={(e) => setNextCallDate(e.target.value)}
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
          />

          <Button
            variant="contained"
            onClick={handleSave}
            fullWidth
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: "8px",
              backgroundColor: "#6E76E5",
              fontSize: "16px",
              fontWeight: 600,
              textTransform: "none",
              "&:hover": { backgroundColor: "#5a67d8" },
            }}
          >
            Save Changes
          </Button>
        </Box>
      </Modal>

      {/* Comprehensive Manual Booking Modal */}
      <ManualBookingModal
        isOpen={manualBookingModal}
        onClose={() => {
          setManualBookingModal(false);
          setSelectedCustomer(null);
        }}
        bookingData={selectedCustomer?.bookingData}
        onComplete={handleManualBookingComplete}
      />

      {/* Manual Booking Completion Modal */}
      <ManualBookingCompletionModal
        isOpen={manualCompletionModal}
        onClose={() => {
          setManualCompletionModal(false);
          setSelectedCustomer(null);
        }}
        customerData={selectedCustomer}
        onComplete={handleManualCompletionComplete}
      />

      {/* Digital Booking Progress Modal */}
      <DigitalBookingModal
        isOpen={digitalBookingModal}
        onClose={() => {
          setDigitalBookingModal(false);
          setSelectedCustomer(null);
        }}
        customerData={selectedCustomer}
        onNavigate={handleDigitalBookingNavigate}
      />
      <ParkingDialog
        open={openParkingDialog}
        onClose={() => setOpenParkingDialog(false)}
        property={selectedProperty}
        propertyId={selectedProperty.propertyId}
        dialogTitle="Parking Management"
        dialogDescription="View and manage parking information"
      />
      <NocDetailsModal
        isOpen={nocModalOpen}
        onClose={() => {
          setNocModalOpen(false);
          setSelectedNocCustomer(null);
        }}
        customerId={selectedNocCustomer?.id}
        customerData={selectedNocCustomer}
      />
    </>
  );
};

export default PostTable;
