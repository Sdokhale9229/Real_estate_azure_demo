// src/components/UnifiedTable.jsx

import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";
import {
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Tooltip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Collapse,
  Button,
} from "@mui/material";
import {
  Delete,
  KeyboardArrowDown,
  KeyboardArrowUp,
  AddCircleOutline,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@mui/material/styles";
import { v4 as uuidv4 } from "uuid"; // Ensure uuid is installed

const entryTypes = [
  "Payment Plan",
  "Special Scheme",
  "Brokerage Fee",
  "Parking Fee",
  "Custom Entry",
];

const UnifiedTable = ({ entries, setEntries, setSnackbar }) => {
  const theme = useTheme();
  const [expandedRow, setExpandedRow] = useState(null);
  const [filterType, setFilterType] = useState("All");

  // Handle removing an entry
  const removeEntry = (id) => {
    const updatedEntries = entries.filter((entry) => entry.id !== id);
    setEntries(updatedEntries);
    setSnackbar({
      open: true,
      message: "Entry removed.",
      severity: "warning",
    });
  };

  // Handle input changes
  const handleInputChange = (id, field, value) => {
    setEntries((prevEntries) =>
      prevEntries.map((entry) => {
        if (entry.id === id) {
          const updatedEntry = { ...entry, [field]: value };

          // Calculate GST Amount based on amount and gstPercentage
          if (field === "gstPercentage" || field === "amount") {
            const gstPercent = parseFloat(updatedEntry.gstPercentage) || 0;
            const amt = parseFloat(updatedEntry.amount) || 0;
            updatedEntry.gstAmount = parseFloat(
              ((amt * gstPercent) / 100).toFixed(2)
            );
          }

          // Calculate Discount Amount if applicable
          if (
            field === "discountPercentage" ||
            field === "amountAfterDiscount"
          ) {
            if (updatedEntry.type === "Special Scheme") {
              const discountPercent =
                parseFloat(updatedEntry.discountPercentage) || 0;
              const amtAfterDiscount =
                parseFloat(updatedEntry.amountAfterDiscount) || 0;
              updatedEntry.discountAmount = parseFloat(
                ((amtAfterDiscount * discountPercent) / 100).toFixed(2)
              );
            }
          }

          // Auto-calculate Total Amount
          let totalAmount = parseFloat(updatedEntry.amount) || 0;
          totalAmount += updatedEntry.gstApplicable
            ? parseFloat(updatedEntry.gstAmount) || 0
            : 0;
          if (updatedEntry.type === "Special Scheme") {
            totalAmount -= parseFloat(updatedEntry.discountAmount) || 0;
          }

          updatedEntry.totalAmount = parseFloat(totalAmount.toFixed(2));

          return updatedEntry;
        }
        return entry;
      })
    );
  };

  // Handle row expand/collapse
  const toggleRow = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  // Handle filtering
  const handleFilterChange = (e) => {
    setFilterType(e.target.value);
  };

  // Handle Adding Payment Plans from UnifiedTable.jsx
  const addPaymentPlan = () => {
    const newPaymentPlan = {
      id: uuidv4(),
      type: "Payment Plan",
      description: "New Payment Plan",
      amount: 0,
      percentage: 0, // To be set by user
      gstApplicable: false,
      gstPercentage: 0,
      gstAmount: 0,
      discountPercentage: 0,
      amountAfterDiscount: 0,
      totalAmount: 0,
      notes: "",
      discountAmount: 0,
      agreementType: "Non-Agreemental",
    };

    setEntries([...entries, newPaymentPlan]);
    setSnackbar({
      open: true,
      message: "New Payment Plan added.",
      severity: "info",
    });
  };

  // Define filteredEntries using useMemo
  const filteredEntries = useMemo(() => {
    if (filterType === "All") return entries;
    return entries.filter((entry) => entry.type === filterType);
  }, [entries, filterType]);

  return (
    <Box mt={4} mb={4} width="100%">
      <Typography
        variant="h5"
        gutterBottom
        sx={{
          fontWeight: 700,
          mb: 3,
          textAlign: "center",
          color: theme.palette.primary.main,
        }}
      >
        Payment Details
      </Typography>

      {/* Filter and Add Entry Section */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        flexDirection={{ xs: "column", sm: "row" }}
        gap={2}
        width="100%"
      >
        {/* Filter Dropdown */}
        <FormControl variant="outlined" size="small" sx={{ minWidth: 200 }}>
          <InputLabel id="filter-type-label">Filter by Type</InputLabel>
          <Select
            labelId="filter-type-label"
            label="Filter by Type"
            value={filterType}
            onChange={handleFilterChange}
            sx={{
              borderRadius: "8px",
              fontSize: "0.875rem",
            }}
          >
            <MenuItem value="All">All</MenuItem>
            {entryTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Add Payment Plan Button */}
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddCircleOutline />}
          onClick={addPaymentPlan}
          aria-label="Add Payment Plan"
        >
          Add Payment Plan
        </Button>
      </Box>

      {/* Unified Entries Table */}
      <TableContainer
        component={Paper}
        elevation={6}
        sx={{
          overflowX: "auto",
          borderRadius: "16px",
          backgroundColor: theme.palette.background.paper,
          boxShadow: theme.shadows[4],
          width: "100%",
        }}
      >
        <Table
          size="small"
          sx={{
            minWidth: 1200, // Adjusted to accommodate new columns
            width: "100%",
          }}
          aria-label="unified entries table"
        >
          <TableHead>
            <TableRow>
              {[
                "Expand",
                "Type",
                "Description",
                "Amount ($)",
                "Percentage (%)",
                "GST Applicable",
                "GST %",
                "GST Amount ($)",
                "Discount (%)",
                "Amount After Discount ($)",
                "Total Amount ($)",
                "Actions",
              ].map((header, index) => (
                <TableCell
                  key={index}
                  align="center"
                  sx={{
                    padding: { xs: "12px 8px", sm: "16px 12px" },
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    backgroundColor:
                      theme.palette.mode === "light"
                        ? theme.palette.grey[200]
                        : theme.palette.grey[800],
                    borderBottom: "1px solid",
                    borderColor: theme.palette.divider,
                    minWidth: 120,
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <AnimatePresence>
              {filteredEntries.length > 0 ? (
                filteredEntries.map((entry, index) => (
                  <React.Fragment key={entry.id}>
                    <motion.tr
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        backgroundColor:
                          index % 2 === 0
                            ? theme.palette.grey[100]
                            : theme.palette.grey[50],
                        transition: "background-color 0.3s",
                      }}
                      whileHover={{
                        backgroundColor: theme.palette.action.hover,
                      }}
                    >
                      {/* Expand Button */}
                      <TableCell align="center">
                        <IconButton
                          size="small"
                          onClick={() => toggleRow(entry.id)}
                          aria-label={`Expand row ${entry.id}`}
                        >
                          {expandedRow === entry.id ? (
                            <KeyboardArrowUp />
                          ) : (
                            <KeyboardArrowDown />
                          )}
                        </IconButton>
                      </TableCell>

                      {/* Type */}
                      <TableCell align="center" sx={{ width: "150px" }}>
                        <FormControl variant="outlined" size="small" fullWidth>
                          <InputLabel id={`type-label-${entry.id}`}>
                            Type
                          </InputLabel>
                          <Select
                            labelId={`type-label-${entry.id}`}
                            label="Type"
                            value={entry.type}
                            onChange={(e) =>
                              handleInputChange(
                                entry.id,
                                "type",
                                e.target.value
                              )
                            }
                            sx={{
                              borderRadius: "8px",
                              fontSize: "0.875rem",
                            }}
                          >
                            {entryTypes.map((type) => (
                              <MenuItem key={type} value={type}>
                                {type}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </TableCell>

                      {/* Description */}
                      <TableCell align="center" sx={{ width: "200px" }}>
                        <TextField
                          variant="outlined"
                          size="small"
                          name="description"
                          value={entry.description}
                          onChange={(e) =>
                            handleInputChange(
                              entry.id,
                              "description",
                              e.target.value
                            )
                          }
                          required
                          placeholder="Description"
                          fullWidth
                          InputProps={{
                            style: {
                              borderRadius: "8px",
                              fontSize: "0.875rem",
                            },
                          }}
                        />
                      </TableCell>

                      {/* Amount */}
                      <TableCell align="center" sx={{ width: "150px" }}>
                        <TextField
                          variant="outlined"
                          size="small"
                          type="number"
                          name="amount"
                          value={entry.amount}
                          onChange={(e) =>
                            handleInputChange(
                              entry.id,
                              "amount",
                              parseFloat(e.target.value) || 0
                            )
                          }
                          inputProps={{
                            min: 0,
                            step: "0.01",
                          }}
                          required
                          placeholder="Amount"
                          fullWidth
                          InputProps={{
                            style: {
                              borderRadius: "8px",
                              fontSize: "0.875rem",
                            },
                          }}
                        />
                      </TableCell>

                      {/* Percentage */}
                      <TableCell align="center" sx={{ width: "150px" }}>
                        {["Payment Plan", "Brokerage Fee"].includes(
                          entry.type
                        ) ? (
                          <TextField
                            variant="outlined"
                            size="small"
                            type="number"
                            name="percentage"
                            value={entry.percentage}
                            onChange={(e) =>
                              handleInputChange(
                                entry.id,
                                "percentage",
                                parseFloat(e.target.value) || 0
                              )
                            }
                            inputProps={{
                              min: 0,
                              max: 100,
                              step: "0.01",
                            }}
                            placeholder="Percentage"
                            fullWidth
                            required
                            InputProps={{
                              style: {
                                borderRadius: "8px",
                                fontSize: "0.875rem",
                              },
                            }}
                          />
                        ) : (
                          "-"
                        )}
                      </TableCell>

                      {/* GST Applicable */}
                      <TableCell align="center" sx={{ width: "150px" }}>
                        <FormControl variant="outlined" size="small" fullWidth>
                          <InputLabel id={`gst-applicable-label-${entry.id}`}>
                            GST Applicable
                          </InputLabel>
                          <Select
                            labelId={`gst-applicable-label-${entry.id}`}
                            label="GST Applicable"
                            value={entry.gstApplicable ? "Yes" : "No"}
                            onChange={(e) =>
                              handleInputChange(
                                entry.id,
                                "gstApplicable",
                                e.target.value === "Yes"
                              )
                            }
                            sx={{
                              borderRadius: "8px",
                              fontSize: "0.875rem",
                            }}
                            aria-label={`GST Applicable for entry ${entry.id}`}
                          >
                            <MenuItem value="No">No</MenuItem>
                            <MenuItem value="Yes">Yes</MenuItem>
                          </Select>
                        </FormControl>
                      </TableCell>

                      {/* GST % */}
                      <TableCell align="center" sx={{ width: "100px" }}>
                        {entry.gstApplicable ? (
                          <TextField
                            variant="outlined"
                            size="small"
                            type="number"
                            name="gstPercentage"
                            value={entry.gstPercentage}
                            onChange={(e) =>
                              handleInputChange(
                                entry.id,
                                "gstPercentage",
                                parseFloat(e.target.value) || 0
                              )
                            }
                            inputProps={{
                              min: 0,
                              max: 100,
                              step: "0.01",
                            }}
                            placeholder="GST %"
                            fullWidth
                            required={entry.gstApplicable}
                            InputProps={{
                              style: {
                                borderRadius: "8px",
                                fontSize: "0.875rem",
                              },
                            }}
                          />
                        ) : (
                          "-"
                        )}
                      </TableCell>

                      {/* GST Amount */}
                      <TableCell align="center" sx={{ width: "180px" }}>
                        {entry.gstApplicable ? (
                          <TextField
                            variant="outlined"
                            size="small"
                            type="number"
                            name="gstAmount"
                            value={entry.gstAmount}
                            onChange={(e) =>
                              handleInputChange(
                                entry.id,
                                "gstAmount",
                                parseFloat(e.target.value) || 0
                              )
                            }
                            inputProps={{
                              min: 0,
                              step: "0.01",
                            }}
                            placeholder="GST Amount"
                            fullWidth
                            required={entry.gstApplicable}
                            InputProps={{
                              readOnly: true,
                              style: {
                                borderRadius: "8px",
                                fontSize: "0.875rem",
                                backgroundColor: theme.palette.grey[100],
                              },
                            }}
                          />
                        ) : (
                          "-"
                        )}
                      </TableCell>

                      {/* Discount (%) */}
                      <TableCell align="center" sx={{ width: "150px" }}>
                        {["Special Scheme"].includes(entry.type) ? (
                          <TextField
                            variant="outlined"
                            size="small"
                            type="number"
                            name="discountPercentage"
                            value={entry.discountPercentage}
                            onChange={(e) =>
                              handleInputChange(
                                entry.id,
                                "discountPercentage",
                                parseFloat(e.target.value) || 0
                              )
                            }
                            inputProps={{
                              min: 0,
                              max: 100,
                              step: "0.01",
                            }}
                            placeholder="Discount %"
                            fullWidth
                            InputProps={{
                              style: {
                                borderRadius: "8px",
                                fontSize: "0.875rem",
                              },
                            }}
                          />
                        ) : (
                          "-"
                        )}
                      </TableCell>

                      {/* Amount After Discount */}
                      <TableCell align="center" sx={{ width: "220px" }}>
                        {entry.type === "Special Scheme" ? (
                          <TextField
                            variant="outlined"
                            size="small"
                            type="number"
                            name="amountAfterDiscount"
                            value={entry.amountAfterDiscount}
                            onChange={(e) =>
                              handleInputChange(
                                entry.id,
                                "amountAfterDiscount",
                                parseFloat(e.target.value) || 0
                              )
                            }
                            inputProps={{
                              min: 0,
                              step: "0.01",
                            }}
                            placeholder="Amount After Discount"
                            fullWidth
                            required
                            InputProps={{
                              style: {
                                borderRadius: "8px",
                                fontSize: "0.875rem",
                              },
                            }}
                          />
                        ) : (
                          "-"
                        )}
                      </TableCell>

                      {/* Total Amount */}
                      <TableCell align="center" sx={{ width: "180px" }}>
                        <TextField
                          variant="outlined"
                          size="small"
                          type="number"
                          name="totalAmount"
                          value={entry.totalAmount}
                          onChange={(e) =>
                            handleInputChange(
                              entry.id,
                              "totalAmount",
                              parseFloat(e.target.value) || 0
                            )
                          }
                          inputProps={{
                            min: 0,
                            step: "0.01",
                          }}
                          placeholder="Total Amount"
                          fullWidth
                          required
                          InputProps={{
                            readOnly: true, // Calculated field
                            style: {
                              borderRadius: "8px",
                              fontSize: "0.875rem",
                              backgroundColor: theme.palette.grey[100],
                            },
                          }}
                        />
                      </TableCell>

                      {/* Actions */}
                      <TableCell align="center" sx={{ width: "100px" }}>
                        <Tooltip title="Delete Entry" arrow>
                          <IconButton
                            color="error"
                            onClick={() => removeEntry(entry.id)}
                            aria-label={`Delete Entry ${entry.id}`}
                            size="small"
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </motion.tr>

                    {/* Expanded Row for Additional Details */}
                    <TableRow>
                      <TableCell
                        style={{ paddingBottom: 0, paddingTop: 0 }}
                        colSpan={12} // Update to match total columns
                      >
                        <Collapse
                          in={expandedRow === entry.id}
                          timeout="auto"
                          unmountOnExit
                        >
                          <Box
                            margin={2}
                            display="flex"
                            flexDirection="column"
                            gap={2}
                          >
                            <Typography
                              variant="subtitle2"
                              gutterBottom
                              component="div"
                              sx={{ fontWeight: 600 }}
                            >
                              Additional Notes
                            </Typography>
                            <TextField
                              variant="outlined"
                              size="small"
                              name="notes"
                              value={entry.notes}
                              onChange={(e) =>
                                handleInputChange(
                                  entry.id,
                                  "notes",
                                  e.target.value
                                )
                              }
                              placeholder="Enter any additional notes here"
                              fullWidth
                              multiline
                              rows={3}
                              InputProps={{
                                style: {
                                  borderRadius: "12px",
                                  fontSize: "0.875rem",
                                },
                              }}
                            />
                          </Box>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  </React.Fragment>
                ))
              ) : (
                // Placeholder Row
                <TableRow>
                  <TableCell
                    colSpan={12}
                    align="center"
                    sx={{ padding: "20px" }}
                  >
                    <Typography variant="body1" color="textSecondary">
                      No entries added yet. Please add entries using the form
                      above or the "Add Payment Plan" button.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </AnimatePresence>
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

UnifiedTable.propTypes = {
  entries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      description: PropTypes.string,
      amount: PropTypes.number,
      percentage: PropTypes.number,
      gstApplicable: PropTypes.bool,
      gstPercentage: PropTypes.number,
      gstAmount: PropTypes.number,
      discountPercentage: PropTypes.number,
      amountAfterDiscount: PropTypes.number,
      totalAmount: PropTypes.number,
      notes: PropTypes.string,
      discountAmount: PropTypes.number,
    })
  ).isRequired,
  setEntries: PropTypes.func.isRequired,
  setSnackbar: PropTypes.func.isRequired,
};

export default UnifiedTable;
