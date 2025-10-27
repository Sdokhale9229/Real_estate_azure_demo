import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  Typography,
  Pagination,
} from "@mui/material";
import Cookies from "js-cookie";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CloseIcon from "@mui/icons-material/Close";
import { userInfo } from "../../../common_component/CurrentUserDetails.jsx";
import { useNavigate } from "react-router-dom";
import API from "../../../call_api/BaseURL.jsx";
import toast from "react-hot-toast";
import SearchComponent from "./SearchComponent.jsx";
import LeadDetailView from "./LeadDetailView.jsx";
import { useSelectedRowContext } from "./preSales_Context/SelectedRowContext.jsx";
import { useImportContext } from "./preSales_Context/ImportContext.jsx";
import useCall from "./hooks/useCall.js";
import { useCallingContext } from "./preSales_Context/CallingContext.jsx";
import { useCallingConnectedContext } from "./preSales_Context/CallingConnectedContext.jsx";
import { useCallingModalContext } from "./preSales_Context/CallingModalContext.jsx";
import { useSelectedLeadContext } from "./preSales_Context/SelectedLeadContext.jsx";
import { useCallStatusWebSocket } from "./preSales_Context/CallStatusWebSocket.jsx";
import { useReassignContext } from "./preSales_Context/ReassignContext.jsx";
import useLeadPagination from "./hooks/useLeadPagination.js";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext.jsx";
import { useWidthContext } from "../../../context/widthContext.jsx";
import {
  formatDateString,
  formatTime,
} from "../../../constants/reusableFunction.js";
import LeadTable from "./LeadsTable.jsx";
import LeadCardsContainer from "./LeadCardsContainer.jsx";
import LeadDetailsBox from "./LeadDetailsBox.jsx";
import PreSalesFilter from "./PreSalesFilter.jsx";
import PreSalesMobileFilter from "./PreSalesLeadMobileFilterView.jsx";
import NoDataAvailable from "./NoDataAvailable.jsx";
import CustomPagination from "./CustomPagination.jsx";
import CallModal from "./CallModal";
import LeadUpdateModal from "./LeadUpdateModal.jsx";
import BookingDetails from "./BookingDetails.jsx";
import ReassignModal from "./ReassignModal.jsx";
import TaskAssignmentModal from "./TaskAssignment.jsx";
import SearchMobileComponent from "./SearchMobileComponent.jsx";
import LoadingIndicator from "./LoadingIndicator.jsx"; // You'll need to create this component
import { useCookies } from "react-cookie";
import StylishCardActions from "./CardActionButton.jsx";

// Helper functions for actions (mail, WhatsApp)
const handleMailClick = (email) => {
  window.open(`mailto:${email}`);
};

// Constants
const LEADS_PER_PAGE = 20;
const POLLING_INTERVAL_DEFAULT = 2000;
const POLLING_INTERVAL_ANSWERED = 10000;

function LeadsData() {
  const navigate = useNavigate();
  const { selectedRows, setSelectedRows } = useSelectedRowContext();
  const { excelData } = useImportContext();
  const {
    finalData,
    setFinalData,
    pageCount,
    setPageCount,
    dataCount,
    setDataCount,
    currentPage,
    setCurrentPage,
    fetchPreSalesCardData,
    itemText,
    changePage,
    leadsFilterData,
    setLeadsFilterData,
    searchQuery,
    setSearchQuery,
    selectedLeadId,
    setSelectedLeadId,
    selectedStatus,
    fetchLeadStatusData,
  } = useFinalDataContext();

  // State
  const [selectAll, setSelectAll] = useState(false);
  const [isReassignModalOpen, setIsReassignModalOpen] = useState(false);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [currentAssignedTo, setCurrentAssignedTo] = useState("");
  const [selectedAssignedTo, setSelectedAssignedTo] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedSource, setSelectedSource] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [isDetailView, setIsDetailView] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [currentLeadIDForComment, setCurrentLeadIDForComment] = useState(null);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [clearFilter, setClearFilter] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [pollingInterval, setPollingInterval] = useState(
    POLLING_INTERVAL_DEFAULT
  );

  // Refs
  const prevSearchQuery = useRef("");
  const { calling } = useCall();
  // Hooks
  const { selectedLead, setSelectedLead } = useSelectedLeadContext();
  const { leadDataLoading } = useLeadPagination();
  const { postReassignData, postCommentData } = useReassignContext();
  const { screenWidth } = useWidthContext();
  const [cookies] = useCookies
    ? useCookies(["user_data"])
    : [{ user_data: {} }];
  const cookieData = cookies.user_data;
  const [leadPostData, setLeadPostData] = useState(null);

  // Calling related hooks
  const {
    setLeg1Status,
    setLeg2Status,
    setConversationDuration,
    setDuration,
    sid,
    seCurrentCallStatus,
    setStartTimer,
    startTimer,
    currentCallStatus,
    agentNumber,
    callState,
    setCallState,
    setAgentNumber,
  } = useCallingContext();
  const { callConnectedStatus, setCallConnectedStatus } =
    useCallingConnectedContext();
  const { isPolling, setIsPolling } = useCallStatusWebSocket();
  const {
    handleCallingModalOpen,
    isModalOpen,
    setIsModalOpen,
    setIsCallingModalOpen,
  } = useCallingModalContext();

  // Check if user is admin
  const isAdmin = useMemo(() => {
    try {
      return JSON.parse(userInfo).department === "Admin";
    } catch (e) {
      return false;
    }
  }, [userInfo]);

  // Status color mapping - memoized to prevent recalculation
  const getStatusColor = useCallback((status) => {
    if (!status) return "#000000"; // Default Black for undefined or null statuses

    const normalizedStatus = status.trim().toLowerCase();
    console.log("Normalized Status:", normalizedStatus);

    switch (normalizedStatus) {
      case "follow up":
        return "#329522"; // Green
      case "new lead":
        return "#37C61F"; // Light Green
      case "decline":
        return "#FF5722"; // Orange-Red
      case "site visit":
        return "#1F2CC6"; // Blue
      case "booked":
        return "#FFA500"; // Orange
      case "missed":
        return "#9E9E9E"; // Grey
      case "other properties":
        return "#FF9800"; // Amber
      case "resv / nego":
        return "#3F51B5"; // Indigo
      case "revisit":
        return "#4CAF50"; // Medium Green
      default:
        return "#000000"; // Default Black
    }
  }, []);

  // Mask phone number - memoized
  const maskPhoneNumber = useCallback((phoneNumber) => {
    const phoneStr = phoneNumber.toString();
    return phoneStr.length > 7 ? phoneStr.slice(0, -5) + "*****" : phoneStr;
  }, []);

  // Format date string - memoized
  const formatDate = useCallback((dateString) => {
    if (!dateString) return "";
    const [day, month, year] = dateString.split("-");
    return `${year}-${month}-${day}`;
  }, []);

  // Filtered data based on filters - memoized to prevent unnecessary recalculation
  const paginatedData = useMemo(() => {
    return [...finalData];
  }, [finalData]);

  // Effect for excelData
  useEffect(() => {
    if (excelData?.length > 0) {
      setFinalData(excelData);
    }
  }, [excelData, setFinalData]);

  // Effect for searchQuery
  useEffect(() => {
    if (prevSearchQuery.current.length > 0 && searchQuery.length === 0) {
      fetchPagination(currentPage);
    }
    prevSearchQuery.current = searchQuery;
  }, [searchQuery, currentPage]);

  // Effect for call polling
  useEffect(() => {
    if (!isPolling) return;

    let intervalId;
    const fetchCallStatus = async () => {
      const options = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentNumber }),
      };

      try {
        const response = await fetch(API.callStatus, options);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const body = await response.json();
        const data = body.data;

        if (data["call_state"] === "Disconnected") {
          setCallState("Disconnected");
          setIsPolling(false);
          setAgentNumber(null);
          setStartTimer(false);
          return;
        }

        const newCallState = data["call_state"] || "Unknown";
        setCallState(newCallState);

        if (newCallState === "Answered") {
          setStartTimer(true);
          setPollingInterval(POLLING_INTERVAL_ANSWERED);
        }
      } catch (error) {
        console.error("Error fetching call status:", error);
        setCallState("Disconnected");
        setIsPolling(false);
        setAgentNumber(null);
        setStartTimer(false);
      }
    };

    intervalId = setInterval(fetchCallStatus, pollingInterval);
    return () => clearInterval(intervalId);
  }, [pollingInterval, isPolling, agentNumber]);

  // Effect for disconnected call state
  useEffect(() => {
    if (callState === "Disconnected") {
      const timer = setTimeout(() => {
        setCallState("");
        setIsPolling(false);
        setAgentNumber(null);
        setStartTimer(false);
        setIsCallingModalOpen(false);
        setIsModalOpen(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [callState]);

  // Effect for lead ID initialization
  useEffect(() => {
    setSelectedLeadId(null);
  }, []);

  // Fetch pagination data
  const fetchPagination = useCallback(
    async (page_number) => {
      setLoadingLeads(true);
      try {
        const postData = {
          emp_ids: JSON.parse(Cookies.get("user_data")).emp_id,
          page_number: page_number,
        };

        if (searchQuery !== "") {
          postData.searchQuery = searchQuery;
        }

        if (leadsFilterData !== null) {
          postData.filters = {
            ...leadsFilterData,
            ...(leadsFilterData.source && {
              source: Object.values(leadsFilterData.source),
            }),
          };
        }

        if (itemText !== "") {
          postData.filters = { ...(postData.filters || {}), status: itemText };
        }

        const response = await fetch(API.fetchPagination, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(postData),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Something went wrong");
        }
        console.log("Status List started : ");

        const leadData = data.data.LeadsData;
        setFinalData(leadData);
        setPageCount(data.data.PageCount);
        setDataCount(data.data.DataCount);
        fetchPreSalesCardData();
      } catch (error) {
        console.error("There was a problem with the fetch operation:", error);
        toast.error("Failed to load leads. Please try again.");
      } finally {
        setLoadingLeads(false);
      }
    },
    [
      searchQuery,
      leadsFilterData,
      itemText,
      fetchLeadStatusData,
      fetchPreSalesCardData,
      setFinalData,
      setPageCount,
      setDataCount,
    ]
  );

  // Apply filters
  const solvingError = useCallback(() => {
    setIsLoading(true);
    const data = finalData.filter((item) => {
      const matchesAssignedTo = selectedAssignedTo
        ? item.AssignedTo === selectedAssignedTo
        : true;
      const matchesCity = selectedCity ? item.City === selectedCity : true;
      const matchesStatus = selectedStatus
        ? item.Status === selectedStatus
        : true;
      const matchesSource = selectedSource
        ? item.Source === selectedSource
        : true;
      const matchesDate = selectedDate
        ? formatDate(item.Created) === selectedDate
        : true;

      return (
        matchesAssignedTo &&
        matchesCity &&
        matchesStatus &&
        matchesSource &&
        matchesDate
      );
    });

    setFinalData(data);
    setIsLoading(false);
  }, [
    finalData,
    selectedAssignedTo,
    selectedCity,
    selectedStatus,
    selectedSource,
    selectedDate,
    formatDate,
    setFinalData,
  ]);

  // Effect for filter changes
  useEffect(() => {
    if (finalData.length > 0) {
      solvingError();
    }
  }, [
    selectedAssignedTo,
    selectedCity,
    selectedStatus,
    selectedSource,
    selectedDate,
  ]);

  // Handle filter change
  const handleFilterChange = useCallback(
    (filteredData) => {
      setFinalData(filteredData);
    },
    [setFinalData]
  );

  // Handle clear filter
  const handleClearClick = useCallback(() => {
    fetchPagination(currentPage);
    setClearFilter(false);
    setLeadsFilterData(null);
  }, [currentPage, fetchPagination, setLeadsFilterData]);

  // Handle filter toggle
  const handleOpen = useCallback(() => {
    setShowFilter((prev) => !prev);
  }, []);

  // Handle search results
  const handleSearchResults = useCallback(
    (results) => {
      if (results === null) {
        // Handle no results case
        setFinalData([]);
      } else {
        setFinalData(results);
        setCurrentPage(1);
      }
    },
    [setFinalData, setCurrentPage]
  );

  // Handle page change
  const handlePageChange = useCallback(
    (event, value) => {
      fetchPagination(value);
      setCurrentPage(value);
    },
    [fetchPagination, setCurrentPage]
  );
  console.log("selectedRows", selectedRows);
  // Handle row selection
  const handleRowSelect = useCallback(
    (leadID) => {
      setSelectedRows((prevSelectedRows) => {
        if (prevSelectedRows.includes(leadID)) {
          return prevSelectedRows.filter((id) => id !== leadID);
        } else {
          return [...prevSelectedRows, leadID];
        }
      });
      setSelectAll(false);
    },
    [setSelectedRows]
  );

  // Handle "Select All" button click
  const handleSelectAll = useCallback(() => {
    if (selectAll) {
      setSelectedRows([]);
    } else {
      setSelectedRows(finalData.map((lead) => lead.LeadID));
    }
    setSelectAll((prev) => !prev);
  }, [selectAll, finalData, setSelectedRows]);

  // Check if a row is selected
  const isRowSelected = useCallback(
    (leadID) => {
      return selectedRows.includes(leadID);
    },
    [selectedRows]
  );

  // Handle Re-Assign Button Click
  const handleReassignClick = useCallback(() => {
    setIsReassignModalOpen(true);
  }, []);

  // Handle Reassign Save
  const handleReassignSave = useCallback(
    (newAssignedTo, comment) => {
      const postData = {
        emp_id: newAssignedTo.id,
        leads_to_be_updated: [...selectedRows],
        comment: comment,
        remark_by_emp_id: JSON.parse(userInfo).emp_id,
      };

      postReassignData(postData);
      toast.success("Reassigned Successfully");
      setIsReassignModalOpen(false);
      setSelectedRows([]);
    },
    [selectedRows, postReassignData]
  );

  // Handle Comment Save
  const handleCommentSave = useCallback(
    (comment) => {
      const postData = {
        remark_by_emp_id: JSON.parse(userInfo).emp_id,
        comment: comment,
        lead_id: currentLeadIDForComment,
      };

      postCommentData(postData);
      setCurrentLeadIDForComment(null);
      setIsCommentModalOpen(false);
    },
    [currentLeadIDForComment, postCommentData]
  );

  // Handle viewing lead details
  const handleViewClick = useCallback(
    (leadId) => {
      setSelectedLeadId(leadId);
      if (leadId) {
        navigate(API.routerLink + "/leadDetailView/" + leadId);
      } else {
        navigate(API.routerLink + "/leadDetailView/" + "L438");
      }
    },
    [navigate]
  );

  // Handle back button in detail view
  const handleBackClick = useCallback(() => {
    setSelectedLeadId(null);
    setIsEditing(false);
  }, []);

  // Open update modal with the selected lead
  const openUpdateModal = useCallback(
    (lead) => {
      setSelectedLead(lead);
      setShowModal(true);
    },
    [setSelectedLead]
  );

  // Close modal
  const closeModal = useCallback(
    (status) => {
      if (status !== "Booked") {
        setSelectedLead(null);
      }
      setShowModal(false);
    },
    [setSelectedLead]
  );

  // Update the lead data
  const updateLead = useCallback(
    (updatedLead) => {
      changePage(currentPage);
    },
    [currentPage, changePage]
  );

  // Handle edit click
  const handleEditClick = useCallback((leadId) => {
    setSelectedLeadId(leadId);
    setIsEditing(true);
  }, []);

  // Handle save
  const handleSave = useCallback(
    (updatedData) => {
      setIsEditing(false);
      updateLead(updatedData);
    },
    [updateLead]
  );

  // Handle call click
  // const handleCallClick = useCallback((lead) => {
  //   toast.success("This feature is not available. Kindly contact your UPONLY.");
  // }, []);

  const handleCallClick = (lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
    calling(cookieData.mno, lead.Mobile);
    // setCallSelectedLead(lead);
  };

  // Handle mobile call click
  const handleMobileCallClick = useCallback((phoneNumber, leadID, leadName) => {
    if (window.FlutterBridge) {
      window.FlutterBridge.postMessage(phoneNumber);
    } else {
      console.warn("FlutterBridge is not available.");
      toast.error("FlutterBridge is not available.");
    }
  }, []);

  // Handle close modal
  const handleCloseModal = useCallback(() => {
    if (callState === "" || callState === null) {
      setIsModalOpen(false);
      setSelectedLead(null);
    } else {
      setIsModalOpen(false);
      setCallConnectedStatus(true);
      handleCallingModalOpen();
    }
  }, [
    callState,
    setIsModalOpen,
    setSelectedLead,
    setCallConnectedStatus,
    handleCallingModalOpen,
  ]);

  // Handle comment modal click
  const handleCommentModalClick = useCallback(() => {
    setIsCommentModalOpen(true);
  }, []);

  // Handle reassign for filter
  const handleReassignForFilter = useCallback(
    (leadId) => {
      setSelectedRows((prev) => [...prev, leadId]);
      setIsReassignModalOpen(true);
    },
    [setSelectedRows]
  );

  // Handle filter modal
  const handleFilterModalClickOpen = useCallback(() => {
    setFilterModalOpen(true);
  }, []);

  const handleFilterModalClose = useCallback(() => {
    setFilterModalOpen(false);
  }, []);

  return (
    <>
      {screenWidth > 480 ? (
        <Box>
          {!selectedLeadId && (
            <Box
              sx={{
                background: "rgba(255, 255, 255, 0.95)",
                border: "1px solid rgba(110, 118, 229, 0.1)",
                borderRadius: "16px",
                mr: "3px",
                p: { xs: 2, md: 2.5 },
                mt: 2,
                boxShadow: "0 4px 20px rgba(110, 118, 229, 0.06)",
                transition: "all 0.2s ease",

                "&:hover": {
                  boxShadow: "0 6px 24px rgba(110, 118, 229, 0.08)",
                },
              }}
            >
              <Stack
                direction={{ xs: "column", lg: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", lg: "center" }}
                spacing={{ xs: 3, lg: 2 }}
              >
                {/* Clean Title Section */}
                <Box sx={{ flex: 1 }}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.5}
                    mb={1}
                  >
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: "10px",
                        background: "#6E76E5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 2px 8px rgba(110, 118, 229, 0.2)",
                      }}
                    >
                      <Box
                        sx={{
                          width: 16,
                          height: 16,
                          background:
                            "radial-gradient(circle, white 30%, transparent 31%)",
                          borderRadius: "50%",
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontSize: { xs: "18px", md: "20px" },
                        fontWeight: 700,
                        color: "#1F2937",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      Lead Details
                    </Typography>

                    {/* Compact Status Badge */}
                    <Box
                      sx={{
                        px: 1.2,
                        py: 0.3,
                        background: "#10B981",
                        borderRadius: "8px",
                        boxShadow: "0 1px 4px rgba(16, 185, 129, 0.2)",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "9px",
                          fontWeight: 600,
                          color: "white",
                          textTransform: "uppercase",
                          letterSpacing: "0.3px",
                        }}
                      >
                        Live
                      </Typography>
                    </Box>
                  </Stack>

                  <Box
                    display="flex"
                    alignItems="center"
                    gap={2}
                    flexWrap="wrap"
                  >
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#64748B",
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      Total Leads -
                      <Box
                        component="span"
                        sx={{
                          px: 1.2,
                          py: 0.3,
                          background: "rgba(110, 118, 229, 0.1)",
                          borderRadius: "6px",
                          color: "#6E76E5",
                          fontWeight: 700,
                          fontSize: "14px",
                          border: "1px solid rgba(110, 118, 229, 0.2)",
                        }}
                      >
                        {dataCount}
                      </Box>
                    </Typography>

                    {/* Compact Stats Pills */}
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ display: { xs: "none", sm: "flex" } }}
                    >
                      <Box
                        sx={{
                          px: 1.2,
                          py: 0.3,
                          background: "rgba(34, 197, 94, 0.1)",
                          borderRadius: "12px",
                          border: "1px solid rgba(34, 197, 94, 0.2)",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "10px",
                            fontWeight: 600,
                            color: "#059669",
                          }}
                        >
                          Active
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          px: 1.2,
                          py: 0.3,
                          background: "rgba(245, 158, 11, 0.1)",
                          borderRadius: "12px",
                          border: "1px solid rgba(245, 158, 11, 0.2)",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "10px",
                            fontWeight: 600,
                            color: "#D97706",
                          }}
                        >
                          Follow Up
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>
                </Box>

                {/* Enhanced Actions Section */}
                <Box sx={{ width: { xs: "100%", lg: "auto" } }}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    alignItems="stretch"
                    width="100%"
                  >
                    {/* Sleek Search Component */}
                    <Box
                      sx={{
                        position: "relative",
                        "& .MuiOutlinedInput-root": {
                          background: "rgba(255, 255, 255, 0.9)",
                          borderRadius: "10px",
                          border: "1px solid rgba(110, 118, 229, 0.1)",
                          height: "40px",
                          fontSize: "13px",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            border: "1px solid rgba(110, 118, 229, 0.2)",
                            boxShadow: "0 2px 8px rgba(110, 118, 229, 0.1)",
                          },
                          "&.Mui-focused": {
                            border: "1px solid #6E76E5",
                            boxShadow: "0 2px 12px rgba(110, 118, 229, 0.2)",
                          },
                        },
                        "& .MuiInputBase-input": {
                          fontSize: "13px",
                          fontWeight: 500,
                        },
                      }}
                    >
                      <SearchComponent
                        leads={finalData}
                        onSearchResults={handleSearchResults}
                      />
                    </Box>

                    <Box
                      sx={{
                        // border: "2px solid black",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      {/* Sleek Admin Checkbox */}
                      {isAdmin && (
                        <Box
                          sx={{
                            background: "rgba(255, 255, 255, 0.9)",
                            borderRadius: "10px",
                            border: "1px solid rgba(110, 118, 229, 0.1)",
                            px: 2,
                            py: 0.5,
                            display: "flex",
                            alignItems: "center",
                            maxHeight: "50px",
                            transition: "all 0.2s ease",
                            "&:hover": {
                              border: "1px solid rgba(110, 118, 229, 0.2)",
                              boxShadow: "0 2px 8px rgba(110, 118, 229, 0.1)",
                            },
                          }}
                        >
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={selectAll}
                                onChange={handleSelectAll}
                                size="small"
                                sx={{
                                  color: "#6E76E5",
                                  "&.Mui-checked": {
                                    color: "#6E76E5",
                                  },
                                  "& .MuiSvgIcon-root": {
                                    fontSize: 18,
                                  },
                                }}
                              />
                            }
                            label={
                              <Typography
                                sx={{
                                  fontSize: "13px",
                                  fontWeight: 600,
                                  color: "#374151",
                                }}
                              >
                                Select all
                              </Typography>
                            }
                          />
                        </Box>
                      )}

                      {/* Sleek Filter Button */}
                      <Button
                        onClick={handleOpen}
                        sx={{
                          maxHeight: "50px",
                          px: 2.5,
                          py: 1,
                          borderRadius: "10px",
                          fontWeight: 600,
                          fontSize: "13px",
                          textTransform: "none",
                          background: showFilter ? "#EF4444" : "#6E76E5",
                          color: "white",
                          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                          transition: "all 0.2s ease",

                          "&:hover": {
                            background: showFilter ? "#DC2626" : "#5A63D1",
                            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                            transform: "translateY(-1px)",
                          },

                          "&:active": {
                            transform: "translateY(0)",
                            boxShadow: "0 1px 4px rgba(0, 0, 0, 0.1)",
                          },
                        }}
                      >
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Typography
                            sx={{ fontWeight: 600, fontSize: "13px" }}
                          >
                            {showFilter ? "Cancel" : "Filter"}
                          </Typography>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              transform: showFilter
                                ? "rotate(45deg)"
                                : "rotate(0deg)",
                              transition: "transform 0.2s ease",
                            }}
                          >
                            {showFilter ? (
                              <CloseIcon sx={{ fontSize: 16 }} />
                            ) : (
                              <FilterAltIcon sx={{ fontSize: 16 }} />
                            )}
                          </Box>
                        </Stack>
                      </Button>

                      {/* Sleek Re-Assign Button */}
                      {JSON.parse(userInfo).department === "Admin" && (
                        <Button
                          onClick={handleReassignClick}
                          disabled={selectedRows.length === 0}
                          sx={{
                            maxHeight: "50px",
                            px: 2.5,
                            py: 1,
                            borderRadius: "10px",
                            fontWeight: 600,
                            fontSize: "13px",
                            textTransform: "none",
                            background:
                              selectedRows.length === 0 ? "#E5E7EB" : "#10B981",
                            color:
                              selectedRows.length === 0 ? "#9CA3AF" : "white",
                            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                            transition: "all 0.2s ease",
                            cursor:
                              selectedRows.length === 0
                                ? "not-allowed"
                                : "pointer",

                            "&:hover": {
                              background:
                                selectedRows.length === 0
                                  ? "#E5E7EB"
                                  : "#059669",
                              boxShadow:
                                selectedRows.length === 0
                                  ? "0 2px 8px rgba(0, 0, 0, 0.1)"
                                  : "0 4px 12px rgba(0, 0, 0, 0.15)",
                              transform:
                                selectedRows.length === 0
                                  ? "none"
                                  : "translateY(-1px)",
                            },

                            "&:active": {
                              transform:
                                selectedRows.length === 0
                                  ? "none"
                                  : "translateY(0)",
                              boxShadow:
                                selectedRows.length === 0
                                  ? "0 2px 8px rgba(0, 0, 0, 0.1)"
                                  : "0 1px 4px rgba(0, 0, 0, 0.1)",
                            },
                          }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                          >
                            <Typography
                              sx={{ fontWeight: 600, fontSize: "13px" }}
                            >
                              Re-Assign
                            </Typography>
                            {selectedRows.length > 0 && (
                              <Box
                                sx={{
                                  background: "rgba(255, 255, 255, 0.25)",
                                  borderRadius: "6px",
                                  px: 0.8,
                                  py: 0.2,
                                  minWidth: "18px",
                                  textAlign: "center",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "11px",
                                    fontWeight: 700,
                                    lineHeight: 1,
                                  }}
                                >
                                  {selectedRows.length}
                                </Typography>
                              </Box>
                            )}
                          </Stack>
                        </Button>
                      )}
                    </Box>
                  </Stack>
                </Box>
              </Stack>

              {/* Modals */}
              {isReassignModalOpen && (
                <ReassignModal
                  open={isReassignModalOpen}
                  onClose={() => setIsReassignModalOpen(false)}
                  onSave={handleReassignSave}
                  currentAssignedTo={currentAssignedTo}
                />
              )}

              {isCommentModalOpen && (
                <TaskAssignmentModal
                  open={isCommentModalOpen}
                  onClose={() => setIsCommentModalOpen(false)}
                  onSave={handleCommentSave}
                />
              )}
            </Box>
          )}

          {showFilter && (
            <PreSalesFilter
              properties={[]} // Pass empty array to avoid unnecessary re-renders
              onFilterChange={handleFilterChange}
              setShowFilter={setShowFilter}
              showFilter={showFilter}
            />
          )}

          {!selectedLeadId ? (
            loadingLeads ? (
              <LoadingIndicator /> // Show loading state
            ) : (
              <LeadTable
                isAdmin={isAdmin}
                leadDataLoading={leadDataLoading}
                paginatedData={paginatedData}
                selectedRows={selectedRows}
                handleRowSelect={handleRowSelect}
                handleViewClick={handleViewClick}
                handleCallClick={handleCallClick}
                handleMobileCallClick={handleMobileCallClick}
                handleMailClick={handleMailClick}
                openUpdateModal={openUpdateModal}
                setIsCommentModalOpen={setIsCommentModalOpen}
                setCurrentLeadIDForComment={setCurrentLeadIDForComment}
                getStatusColor={getStatusColor}
                formatDateString={formatDateString}
                formatTime={formatTime}
                NoDataAvailable={NoDataAvailable}
                screenWidth={screenWidth}
              />
            )
          ) : (
            <LeadDetailView
              leads={[]} // Pass empty array to avoid unnecessary re-renders
              selectedLeadId={selectedLeadId}
              onBack={handleBackClick}
              isEditing={isEditing}
              onSave={handleSave}
            />
          )}

          {!selectedLeadId && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
              {pageCount > 0 && (
                <Pagination
                  count={pageCount}
                  page={currentPage}
                  onChange={handlePageChange}
                  variant="outlined"
                  color="primary"
                />
              )}

              {selectedLead && (
                <CallModal
                  leadName={selectedLead.Name}
                  leadImage={selectedLead.Image}
                  leadMobileNumber={selectedLead.Mobile}
                  isOpen={isModalOpen}
                  handleClose={handleCloseModal}
                />
              )}

              {showModal && (
                <LeadUpdateModal
                  lead={selectedLead}
                  onClose={closeModal}
                  onSave={(updatedLead) => {
                    updateLead(updatedLead);
                  }}
                  onBookModalChange={(leadPostData) => {
                    setLeadPostData({ ...leadPostData });
                    setBookModalOpen(true);
                  }}
                  showModal={showModal}
                />
              )}

              {!showModal && bookModalOpen && (
                <BookingDetails
                  onClose={() => {
                    setSelectedLead(null);
                    setBookModalOpen(false);
                  }}
                  lead={selectedLead}
                  leadPostData={leadPostData}
                />
              )}
            </Box>
          )}
        </Box>
      ) : (
        <>
          {!selectedLeadId && (
            <LeadDetailsBox
              dataCount={dataCount}
              finalData={finalData}
              handleSearchResults={handleSearchResults}
              clearFilter={clearFilter}
              handleClearClick={handleClearClick}
              filterModalOpen={filterModalOpen}
              setFilterModalOpen={setFilterModalOpen}
              solvingError={solvingError}
              isReassignModalOpen={isReassignModalOpen}
              setIsReassignModalOpen={setIsReassignModalOpen}
              handleReassignSave={handleReassignSave}
              currentAssignedTo={currentAssignedTo}
              searchExpanded={false}
              searchQuery={searchQuery}
              handleInputChange={() => {}}
              SearchMobileComponent={SearchMobileComponent}
              ReassignModal={ReassignModal}
            />
          )}

          {filterModalOpen && (
            <PreSalesMobileFilter
              properties={[]} // Pass empty array to avoid unnecessary re-renders
              onFilterChange={handleFilterChange}
              open={filterModalOpen}
              handleClose={handleFilterModalClose}
              setClearFilter={setClearFilter}
            />
          )}

          {!selectedLeadId ? (
            loadingLeads ? (
              <LoadingIndicator /> // Show loading state
            ) : (
              <LeadCardsContainer
                paginatedData={paginatedData}
                getStatusColor={getStatusColor}
                maskPhoneNumber={maskPhoneNumber}
                callConnectedStatus={callConnectedStatus}
                screenWidth={screenWidth}
                handleCallClick={handleCallClick}
                handleMobileCallClick={handleMobileCallClick}
                handleSave={handleSave}
                handleViewClick={handleViewClick}
                leads={[]} // Pass empty array to avoid unnecessary re-renders
                selectedLeadId={selectedLeadId}
                isEditing={isEditing}
                openUpdateModal={openUpdateModal}
                handleMailClick={handleMailClick}
                handleReassignForFilter={handleReassignForFilter}
                StylishCardActions={StylishCardActions}
              />
            )
          ) : (
            <LeadDetailView
              leads={[]} // Pass empty array to avoid unnecessary re-renders
              selectedLeadId={selectedLeadId}
              onBack={handleBackClick}
              isEditing={isEditing}
              onSave={handleSave}
            />
          )}

          {!selectedLeadId && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                p: 2,
                bgcolor: "white",
              }}
            >
              <CustomPagination
                totalPages={pageCount}
                currentPage={currentPage}
                handlePageChange={handlePageChange}
              />

              {selectedLead && (
                <CallModal
                  leadName={selectedLead.Name}
                  leadImage={selectedLead.Image}
                  leadMobileNumber={selectedLead.Mobile}
                  isOpen={isModalOpen}
                  handleClose={handleCloseModal}
                />
              )}

              {showModal && (
                <LeadUpdateModal
                  lead={selectedLead}
                  onClose={closeModal}
                  onSave={(updatedLead) => {
                    updateLead(updatedLead);
                    closeModal();
                  }}
                />
              )}
            </Box>
          )}
        </>
      )}
    </>
  );
}

export default LeadsData;
