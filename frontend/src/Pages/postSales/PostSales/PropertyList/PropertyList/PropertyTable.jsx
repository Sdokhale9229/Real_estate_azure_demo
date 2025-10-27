import React, { useState, useEffect } from "react";
import {
  Avatar,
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
  Card,
  CardHeader,
  CardContent,
  Collapse,
  CardActions,
  Chip,
  Divider,
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import InventoryIcon from "@mui/icons-material/Inventory";
import CircleIcon from "@mui/icons-material/Circle";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PropertyFilter from "../../PropertyList/PropertyGrid/PropertyFilter";
import { useExportDataContext } from "../../context/ExportDataContext";
import { useNavigate } from "react-router-dom";
import API from "../../../../../call_api/BaseURL";
import { useEditContext } from "../../context/EditContext";
import { userInfo } from "../../../../../common_component/CurrentUserDetails";
import NoDataAvailable from "../../../../PreSales/PresalesComponent/NoDataAvailable";
import toast from "react-hot-toast";
import { useWidthContext } from "../../../../../context/widthContext";
import { ClearIcon } from "@mui/x-date-pickers";
import PreSalesMobileFilter from "../../../../PreSales/PresalesComponent/PreSalesLeadMobileFilterView";
import PostSalesMobileFilter from "./PostSalesLeadMobileFilterView";
import { styled } from "@mui/system";
import { useDispatch } from "react-redux";
import { propertyActions } from "../../../../../redux/slices/property.slice";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

// Enhanced styled component with smooth animations
const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          color: "#5A67D8",
        },
      }}
    >
      <Typography
        sx={{
          fontSize: "0.85rem",
          color: "#6E76E5",
          fontWeight: 500,
          mr: 0.5,
        }}
      >
        Show More
      </Typography>
      <IconButton
        {...other}
        sx={{
          color: "#6E76E5",
          padding: "4px",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      />
    </Box>
  );
})(({ theme }) => ({
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        "& .MuiIconButton-root": {
          transform: "rotate(0deg)",
        },
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        "& .MuiIconButton-root": {
          transform: "rotate(180deg)",
        },
      },
    },
  ],
}));

// Enhanced table cell styles
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  borderRight: "1px solid rgba(224, 224, 224, 0.8)",
  padding: "16px 12px",
  fontSize: "0.875rem",
  fontWeight: 500,
  transition: "all 0.2s ease-in-out",
}));

const HeaderTableCell = styled(TableCell)(({ theme }) => ({
  background: "linear-gradient(135deg, #6e76e5 0%, #6e76e5 100%)",
  color: "white",
  borderRight: "1px solid rgba(255, 255, 255, 0.2)",
  padding: "20px 12px",
  fontSize: "0.9rem",
  fontWeight: 600,
  textAlign: "center",
  letterSpacing: "0.5px",
  textTransform: "uppercase",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)",
}));

const PropertyTable = () => {
  const navigate = useNavigate();
  const { ExportData, setExportData, mainData, setMainData } =
    useExportDataContext();
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [dataCount, setDataCount] = useState(0);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const { edit, setEdit, setCurrentSelectedId, currentSelectedId } =
    useEditContext();
  const [isFilterApplied, setIsFilterApplied] = useState(false);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [clearFilter, setClearFilter] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const dispatch = useDispatch();
  const { screenWidth } = useWidthContext();

  const handleFilterModalClose = () => {
    setFilterModalOpen(false);
  };

  const handleEditClick = (item) => {
    setEdit({ ...item });
    navigate(API.routerLink + "/inventory/editProject");
  };

  const handleViewClick = (item) => {
    setEdit({ ...item });
    navigate(API.routerLink + `/inventory/propertyOverview/${item.id}`);
  };

  const handleInventoryClick = (id, title) => {
    dispatch(propertyActions.setSelectedPropertyId(id));
    dispatch(propertyActions.setSelectedPropertyName(title));
    navigate(API.routerLink + "/inventory/building");
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
    } else {
      setSelectedRows(mainData.map((property) => property.id));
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

  const filteredSelectedRows = mainData.filter((property) =>
    selectedRows.includes(property.id)
  );

  useEffect(() => {
    setExportData(filteredSelectedRows);
  }, [selectedRows]);

  const fetchData = async (page = 1) => {
    try {
      const response = await fetch(API.getInventoryFilter, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          page_number: page,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      setMainData(result.data.propertyList);
      setFilteredProperties([]); // Clear filtered data on page change
      setPageCount(result.data.PageCount);
      setPageNumber(result.data.PageNumber);
      setDataCount(result.data.DataCount);
      setSelectAll(false); // Reset select all on page change
      setSelectedRows([]); // Clear selected rows on page change
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData(1);
  }, []);

  const handleClearClick = () => {
    setPageNumber(1);
    fetchData(1);
    setClearFilter(false);
  };

  const handleFilter = () => {
    setIsFilterVisible(!isFilterVisible);
  };

  const handlePostSalesMobileFilterChange = (filteredData) => {
    if (filteredData.length === 0) {
      setFilteredProperties([]);
      setPageNumber(1);
      fetchData(1);
      toast.success("Reset Done Successfully");
      setClearFilter(false);
    } else {
      toast.success("Filtered applied successfully");
      setFilteredProperties(filteredData.data.propertyList || []);
      setPageCount(filteredData.data.PageCount || 1);
      setPageNumber(1);
      setClearFilter(true);
    }
  };

  const handleFilterChange = (filteredData) => {
    if (filteredData.length === 0) {
      setFilteredProperties([]);
      setPageNumber(1);
      fetchData(1);
      toast.success("Reset Done Successfully");
      setClearFilter(false);
    } else {
      toast.success("Filtered applied successfully");
      setIsFilterVisible(false);
      setFilteredProperties(filteredData.data.propertyList || []);
      setPageCount(filteredData.data.PageCount || 1);
      setPageNumber(1);
      setClearFilter(true);
    }
  };

  const activeData =
    filteredProperties.length > 0 ? filteredProperties : mainData;
  const paginatedData = activeData;
  const totalPages = pageCount;

  const handlePageChange = (event, value) => {
    setPageNumber(value);
    fetchData(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (isFilterApplied === false) {
      setFilteredProperties([]);
    }
  }, [isFilterApplied]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Available":
        return "#10B981"; // Emerald green
      case "Unavailable":
        return "#EF4444"; // Modern red
      case "Sold":
        return "#F59E0B"; // Amber
      default:
        return "#6B7280"; // Gray
    }
  };

  const formatRange = (values) => {
    if (!Array.isArray(values) || values.length !== 2) {
      return "Invalid input";
    }

    const formatValue = (value) => {
      if (value >= 10000000) {
        return `${(value / 10000000).toFixed(1)}Cr`;
      } else if (value >= 100000) {
        return `${(value / 100000).toFixed(1)}L`;
      }
      return value;
    };

    const [min, max] = values;
    return `${formatValue(min)} - ${formatValue(max)}`;
  };

  const handleExpandClick = (cardId) => {
    setExpanded(expanded === cardId ? null : cardId);
  };

  return (
    <>
      {/* Enhanced Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          padding: "24px",
          flexDirection: "row",
          borderRadius: "16px",
          background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
          border: "1px solid #e2e8f0",
          alignItems: "center",
          mb: 2,
          boxShadow: "0 4px 20px -2px rgba(0, 0, 0, 0.08)",
          transition: "all 0.3s ease-in-out",
          "&:hover": {
            boxShadow: "0 8px 30px -4px rgba(0, 0, 0, 0.12)",
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <BusinessIcon sx={{ color: "#6E76E5", fontSize: 28 }} />
          <Box>
            <Typography
              sx={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "#1e293b",
                mb: 0.5,
              }}
            >
              Property Portfolio
            </Typography>
            <Typography
              sx={{
                fontSize: "0.875rem",
                fontWeight: 500,
                color: "#64748b",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <CircleIcon sx={{ fontSize: 8, color: "#10B981" }} />
              {activeData.length} Properties Available
            </Typography>
          </Box>
        </Box>

        <Box>
          <Stack direction={"row"} spacing={2} alignItems="center">
            {screenWidth > 480 && (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectAll}
                    onChange={handleSelectAll}
                    sx={{
                      color: "#6E76E5",
                      "&.Mui-checked": {
                        color: "#6E76E5",
                      },
                    }}
                  />
                }
                label={
                  <Typography sx={{ fontSize: "0.875rem", fontWeight: 500 }}>
                    Select All
                  </Typography>
                }
              />
            )}

            {screenWidth > 480 ? (
              <Button
                sx={{
                  background:
                    "linear-gradient(135deg, #6E76E5 0%, #5A67D8 100%)",
                  color: "#fff",
                  height: "44px",
                  padding: "0 24px",
                  borderRadius: "12px",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  textTransform: "none",
                  boxShadow: "0 4px 12px -2px rgba(110, 118, 229, 0.4)",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #5A67D8 0%, #4C51BF 100%)",
                    boxShadow: "0 8px 20px -4px rgba(110, 118, 229, 0.6)",
                    transform: "translateY(-1px)",
                  },
                }}
                onClick={handleFilter}
                startIcon={<FilterAltIcon />}
              >
                Filter Properties
              </Button>
            ) : (
              <IconButton
                sx={{
                  background: clearFilter
                    ? "linear-gradient(135deg, #374151 0%, #1f2937 100%)"
                    : "linear-gradient(135deg, #6E76E5 0%, #5A67D8 100%)",
                  color: "#fff",
                  height: "40px",
                  width: "40px",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px -2px rgba(0, 0, 0, 0.2)",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-1px)",
                    boxShadow: "0 8px 20px -4px rgba(0, 0, 0, 0.3)",
                  },
                }}
                onClick={
                  clearFilter
                    ? handleClearClick
                    : () => setFilterModalOpen(!filterModalOpen)
                }
              >
                {clearFilter ? <ClearIcon /> : <FilterAltIcon />}
              </IconButton>
            )}
          </Stack>
        </Box>
      </Box>

      {/* Filter Section */}
      {isFilterVisible && (
        <PropertyFilter
          properties={mainData}
          onFilterChange={handleFilterChange}
          setIsFilterApplied={setIsFilterApplied}
        />
      )}

      {filterModalOpen && (
        <PostSalesMobileFilter
          properties={mainData}
          onFilterChange={handlePostSalesMobileFilterChange}
          open={filterModalOpen}
          handleClose={handleFilterModalClose}
          setClearFilter={setClearFilter}
        />
      )}

      {/* Enhanced Table for Desktop */}
      {screenWidth > 480 ? (
        mainData.length > 0 ? (
          <TableContainer
            component={Paper}
            sx={{
              width: "100%",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 10px 40px -10px rgba(0, 0, 0, 0.12)",
              border: "1px solid #e2e8f0",
            }}
          >
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <HeaderTableCell>
                    <Checkbox
                      checked={selectAll}
                      onChange={handleSelectAll}
                      sx={{
                        color: "rgba(255, 255, 255, 0.8)",
                        "&.Mui-checked": {
                          color: "white",
                        },
                      }}
                    />
                  </HeaderTableCell>
                  <HeaderTableCell>Property Details</HeaderTableCell>
                  <HeaderTableCell>Size (sqft)</HeaderTableCell>
                  <HeaderTableCell>Type</HeaderTableCell>
                  <HeaderTableCell>Status</HeaderTableCell>
                  <HeaderTableCell>Configuration</HeaderTableCell>
                  <HeaderTableCell>Location</HeaderTableCell>
                  <HeaderTableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 0.5,
                      }}
                    >
                      <CurrencyRupeeIcon fontSize="small" />
                      Price Range
                    </Box>
                  </HeaderTableCell>
                  <HeaderTableCell>Actions</HeaderTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedData.map((properties, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      "&:hover": {
                        backgroundColor: "#f8fafc",
                        transform: "scale(1.001)",
                      },
                      transition: "all 0.2s ease-in-out",
                    }}
                  >
                    <StyledTableCell sx={{ textAlign: "center" }}>
                      <Checkbox
                        checked={selectedRows.includes(properties.id)}
                        onChange={() => handleCheckboxChange(properties.id)}
                        sx={{
                          color: "#6E76E5",
                          "&.Mui-checked": {
                            color: "#6E76E5",
                          },
                        }}
                      />
                    </StyledTableCell>

                    <StyledTableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Avatar
                          sx={{
                            width: 50,
                            height: 50,
                            borderRadius: "12px",
                            boxShadow: "0 4px 12px -2px rgba(0, 0, 0, 0.1)",
                          }}
                          variant="square"
                          src={properties.cover}
                        />
                        <Box>
                          <Typography
                            sx={{
                              fontSize: "0.95rem",
                              fontWeight: 600,
                              color: "#1e293b",
                              mb: 0.5,
                            }}
                          >
                            {properties.title}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.75rem",
                              color: "#64748b",
                              display: "flex",
                              alignItems: "center",
                              gap: 0.5,
                            }}
                          >
                            <LocationOnIcon sx={{ fontSize: 14 }} />
                            {properties.location}
                          </Typography>
                        </Box>
                      </Box>
                    </StyledTableCell>

                    <StyledTableCell sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{ fontSize: "0.875rem", fontWeight: 500 }}
                      >
                        {`${parseInt(properties.areamin)} - ${parseInt(
                          properties.areamax
                        )}`}
                      </Typography>
                    </StyledTableCell>

                    <StyledTableCell sx={{ textAlign: "center" }}>
                      <Chip
                        label={properties.propertytype}
                        size="small"
                        sx={{
                          backgroundColor: "#f1f5f9",
                          color: "#475569",
                          fontWeight: 500,
                          fontSize: "0.75rem",
                        }}
                      />
                    </StyledTableCell>

                    <StyledTableCell sx={{ textAlign: "center" }}>
                      <Chip
                        icon={
                          <CircleIcon sx={{ fontSize: "12px !important" }} />
                        }
                        label={properties.status}
                        size="small"
                        sx={{
                          backgroundColor: getStatusColor(properties.status),
                          color: "white",
                          fontWeight: 600,
                          fontSize: "0.75rem",
                          boxShadow: "0 2px 8px -2px rgba(0, 0, 0, 0.2)",
                        }}
                      />
                    </StyledTableCell>

                    <StyledTableCell sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{ fontSize: "0.875rem", fontWeight: 500 }}
                      >
                        {properties.configuration || "-"}
                      </Typography>
                    </StyledTableCell>

                    <StyledTableCell sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{ fontSize: "0.875rem", fontWeight: 500 }}
                      >
                        {properties.location}
                      </Typography>
                    </StyledTableCell>

                    <StyledTableCell sx={{ textAlign: "center" }}>
                      <Typography
                        sx={{
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          color: "#059669",
                        }}
                      >
                        ₹{parseInt(properties.costmin)} - ₹
                        {parseInt(properties.costmax)}
                      </Typography>
                    </StyledTableCell>

                    <StyledTableCell>
                      <Stack
                        direction="row"
                        spacing={1}
                        justifyContent="center"
                      >
                        <IconButton
                          sx={{
                            backgroundColor: "#dbeafe",
                            color: "#1d4ed8",
                            width: 36,
                            height: 36,
                            "&:hover": {
                              backgroundColor: "#bfdbfe",
                              transform: "scale(1.1)",
                            },
                            transition: "all 0.2s ease-in-out",
                          }}
                          onClick={() => handleViewClick(properties)}
                        >
                          <VisibilityIcon sx={{ fontSize: 18 }} />
                        </IconButton>

                        {JSON.parse(userInfo).department === "Admin" && (
                          <IconButton
                            sx={{
                              backgroundColor: "#dcfce7",
                              color: "#16a34a",
                              width: 36,
                              height: 36,
                              "&:hover": {
                                backgroundColor: "#bbf7d0",
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease-in-out",
                            }}
                            onClick={() => handleEditClick(properties)}
                          >
                            <EditIcon sx={{ fontSize: 18 }} />
                          </IconButton>
                        )}

                        {JSON.parse(userInfo).department !== "Pre Sales" && (
                          <IconButton
                            sx={{
                              backgroundColor: "#fef3c7",
                              color: "#d97706",
                              width: 36,
                              height: 36,
                              "&:hover": {
                                backgroundColor: "#fde68a",
                                transform: "scale(1.1)",
                              },
                              transition: "all 0.2s ease-in-out",
                            }}
                            onClick={() =>
                              handleInventoryClick(
                                properties.id,
                                properties.title
                              )
                            }
                          >
                            <InventoryIcon sx={{ fontSize: 18 }} />
                          </IconButton>
                        )}
                      </Stack>
                    </StyledTableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <NoDataAvailable />
        )
      ) : (
        /* Enhanced Mobile Cards */
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
          {mainData.map((lead, index) => (
            <Card
              key={index}
              sx={{
                borderRadius: "16px",
                border: `2px solid ${getStatusColor(lead.status)}`,
                overflow: "hidden",
                boxShadow: "0 8px 32px -8px rgba(0, 0, 0, 0.12)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 16px 40px -12px rgba(0, 0, 0, 0.2)",
                },
              }}
            >
              <CardHeader
                sx={{
                  pb: 1,
                  background:
                    "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                }}
                action={
                  <Chip
                    label={lead.status}
                    sx={{
                      backgroundColor: getStatusColor(lead.status),
                      color: "white",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      height: 28,
                      boxShadow: "0 2px 8px -2px rgba(0, 0, 0, 0.2)",
                    }}
                  />
                }
                title={
                  <Typography
                    sx={{
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "#1e293b",
                    }}
                  >
                    {lead.title}
                  </Typography>
                }
                subheader={
                  <Typography
                    sx={{
                      fontSize: "0.875rem",
                      color: "#64748b",
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      mt: 0.5,
                    }}
                  >
                    <LocationOnIcon sx={{ fontSize: 16 }} />
                    {lead.location}
                  </Typography>
                }
              />

              <CardContent sx={{ pt: 0, pb: 1 }}>
                <Box sx={{ display: "flex", gap: 3, mb: 1 }}>
                  <Typography
                    sx={{
                      fontSize: "0.875rem",
                      color: "#475569",
                    }}
                  >
                    <strong>Type:</strong> {lead.propertytype}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.875rem",
                      color: "#475569",
                    }}
                  >
                    <strong>Config:</strong> {lead.configuration || "N/A"}
                  </Typography>
                </Box>

                <ExpandMore
                  expand={expanded === index}
                  onClick={() => handleExpandClick(index)}
                >
                  <ExpandMoreIcon />
                </ExpandMore>

                <Collapse in={expanded === index} timeout="auto" unmountOnExit>
                  <Divider sx={{ my: 2 }} />
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                  >
                    {lead.description && (
                      <Typography
                        sx={{
                          fontSize: "0.875rem",
                          color: "#64748b",
                          fontStyle: "italic",
                          p: 2,
                          backgroundColor: "#f8fafc",
                          borderRadius: "8px",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        "{lead.description}"
                      </Typography>
                    )}

                    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                      <Typography
                        sx={{ fontSize: "0.875rem", color: "#475569" }}
                      >
                        <strong>Size:</strong>{" "}
                        {`${parseInt(lead.areamin)} - ${parseInt(
                          lead.areamax
                        )} sqft`}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.875rem",
                          color: "#059669",
                          fontWeight: 600,
                        }}
                      >
                        <strong>Price:</strong> ₹{parseInt(lead.costmin)} - ₹
                        {parseInt(lead.costmax)}
                      </Typography>
                    </Box>
                  </Box>
                </Collapse>
              </CardContent>

              <CardActions
                sx={{
                  justifyContent: "center",
                  gap: 2,
                  p: 2,
                  backgroundColor: "#fafbfc",
                  borderTop: "1px solid #e2e8f0",
                }}
              >
                <IconButton
                  sx={{
                    backgroundColor: "#dbeafe",
                    color: "#1d4ed8",
                    width: 48,
                    height: 48,
                    boxShadow: "0 4px 12px -2px rgba(29, 78, 216, 0.25)",
                    "&:hover": {
                      backgroundColor: "#bfdbfe",
                      transform: "scale(1.1)",
                      boxShadow: "0 8px 20px -4px rgba(29, 78, 216, 0.4)",
                    },
                    transition: "all 0.3s ease-in-out",
                  }}
                  onClick={() => handleViewClick(lead)}
                >
                  <VisibilityIcon sx={{ fontSize: 24 }} />
                </IconButton>

                {JSON.parse(userInfo).department !== "Pre Sales" && (
                  <IconButton
                    sx={{
                      backgroundColor: "#fef3c7",
                      color: "#d97706",
                      width: 48,
                      height: 48,
                      boxShadow: "0 4px 12px -2px rgba(217, 119, 6, 0.25)",
                      "&:hover": {
                        backgroundColor: "#fde68a",
                        transform: "scale(1.1)",
                        boxShadow: "0 8px 20px -4px rgba(217, 119, 6, 0.4)",
                      },
                      transition: "all 0.3s ease-in-out",
                    }}
                    onClick={() => handleInventoryClick(lead.id, lead.title)}
                  >
                    <InventoryIcon sx={{ fontSize: 24 }} />
                  </IconButton>
                )}
              </CardActions>
            </Card>
          ))}
        </Box>
      )}

      {/* Enhanced Pagination */}
      {mainData.length > 0 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 4,
            mt: 0,
          }}
        >
          <Pagination
            count={pageCount}
            page={pageNumber}
            onChange={handlePageChange}
            variant="outlined"
            color="primary"
            size="large"
            sx={{
              "& .MuiPaginationItem-root": {
                fontSize: "1rem",
                fontWeight: 600,
                color: "#475569",
                border: "2px solid #e2e8f0",
                borderRadius: "12px",
                minWidth: "44px",
                height: "44px",
                margin: "0 4px",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  backgroundColor: "#f1f5f9",
                  borderColor: "#6E76E5",
                  color: "#6E76E5",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px -2px rgba(110, 118, 229, 0.3)",
                },
                "&.Mui-selected": {
                  backgroundColor: "#6E76E5",
                  borderColor: "#6E76E5",
                  color: "white",
                  boxShadow: "0 4px 16px -4px rgba(110, 118, 229, 0.4)",
                  "&:hover": {
                    backgroundColor: "#5A67D8",
                    borderColor: "#5A67D8",
                  },
                },
              },
            }}
          />
        </Box>
      )}
    </>
  );
};

export default PropertyTable;
