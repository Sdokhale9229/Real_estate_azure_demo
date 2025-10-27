// src/components/CustomRowsTable.jsx

import React from "react";
import PropTypes from "prop-types";
import {
  Box,
  Button,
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
} from "@mui/material";
import { AddCircleOutline, Delete } from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@mui/material/styles"; // Import useTheme

const CustomRowsTable = ({ customRows, setCustomRows, setSnackbar }) => {
  const theme = useTheme(); // Initialize theme
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  // Function to handle input changes
  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    const updatedRows = [...customRows];
    updatedRows[index][name] = value;
    setCustomRows(updatedRows);
  };

  // Function to add a new custom row
  const addCustomRow = () => {
    const newRow = {
      id: `Custom-${Date.now()}`,
      description: "New Custom Entry",
      amount: "0.00",
    };
    setCustomRows([...customRows, newRow]);
    setSnackbar({
      open: true,
      message: "New Custom Entry Added",
      severity: "success",
    });
  };

  // Function to remove a custom row
  const removeCustomRow = (index) => {
    const updatedRows = [...customRows];
    updatedRows.splice(index, 1);
    setCustomRows(updatedRows);
    setSnackbar({
      open: true,
      message: "Custom Entry Removed",
      severity: "warning",
    });
  };

  return (
    <Box mt={4} mb={4}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Custom Entries
      </Typography>
      {/* Button to Add a New Custom Row */}
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Tooltip title="Add a new Custom Entry" arrow>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddCircleOutline />}
            onClick={addCustomRow}
            size="small"
            sx={{
              boxShadow: 3,
              "&:hover": {
                boxShadow: 6,
              },
              textTransform: "none",
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
            }}
          >
            Add Custom Entry
          </Button>
        </Tooltip>
      </Box>

      {/* Custom Rows Table */}
      <TableContainer
        component={Paper}
        elevation={3}
        sx={{
          overflowX: "auto",
          borderRadius: "16px",
          backgroundColor: "transparent",
          boxShadow: "none",
          width: "100%",
          "&::-webkit-scrollbar": { height: "8px" },
          "&::-webkit-scrollbar-thumb": {
            background: "#888",
            borderRadius: "4px",
          },
          "&::-webkit-scrollbar-thumb:hover": { background: "#555" },
          "& .MuiTableCell-head": {
            position: "sticky",
            top: 0,
            backgroundColor:
              theme.palette.mode === "light" ? "#f5f5f5" : "#424242",
            zIndex: 1,
          },
        }}
      >
        <Table
          size="small"
          sx={{
            minWidth: { xs: 600, sm: 800, md: 1000 },
            width: "100%",
          }}
          aria-label="custom entries table"
        >
          <TableHead>
            <TableRow>
              {["Description", "Amount ($)", "Actions"].map((header, index) => (
                <TableCell
                  key={index}
                  align="center"
                  sx={{
                    padding: { xs: "8px", sm: "12px" },
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    backgroundColor:
                      theme.palette.mode === "light" ? "#f5f5f5" : "#424242",
                    borderBottom: "2px solid",
                    borderColor: theme.palette.divider,
                    minWidth: 150,
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <AnimatePresence>
              {customRows.length > 0 ? (
                customRows.map((row, index) => (
                  <motion.tr
                    key={row.id || index}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Description */}
                    <TableCell
                      align="center"
                      sx={{
                        padding: { xs: "4px 8px", sm: "6px 12px" },
                        width: "200px",
                      }}
                    >
                      <TextField
                        variant="outlined"
                        size="small"
                        name="description"
                        value={row.description}
                        onChange={(e) => handleInputChange(index, e)}
                        required
                        placeholder="Description"
                        fullWidth
                        InputProps={{
                          style: {
                            borderRadius: "12px",
                            fontSize: "0.75rem",
                          },
                        }}
                        FormHelperTextProps={{
                          sx: { fontSize: "0.625rem" },
                        }}
                      />
                    </TableCell>

                    {/* Amount */}
                    <TableCell
                      align="center"
                      sx={{
                        padding: { xs: "4px 8px", sm: "6px 12px" },
                        width: "200px",
                      }}
                    >
                      <TextField
                        variant="outlined"
                        size="small"
                        type="number"
                        name="amount"
                        value={row.amount}
                        onChange={(e) => handleInputChange(index, e)}
                        inputProps={{
                          min: 0,
                          step: "0.01",
                        }}
                        required
                        placeholder="Amount"
                        fullWidth
                        InputProps={{
                          style: {
                            borderRadius: "12px",
                            fontSize: "0.75rem",
                          },
                        }}
                        FormHelperTextProps={{
                          sx: { fontSize: "0.625rem" },
                        }}
                      />
                    </TableCell>

                    {/* Actions */}
                    <TableCell
                      align="center"
                      sx={{
                        padding: { xs: "4px 8px", sm: "6px 12px" },
                        width: "100px",
                      }}
                    >
                      <Tooltip title="Delete Custom Entry" arrow>
                        <IconButton
                          color="error"
                          onClick={() => removeCustomRow(index)}
                          aria-label={`Delete Custom Entry ${index + 1}`}
                          size="small"
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </motion.tr>
                ))
              ) : (
                // Placeholder Row
                <TableRow>
                  <TableCell
                    colSpan={3}
                    align="center"
                    sx={{
                      padding: "20px",
                    }}
                  >
                    <Typography variant="body2" color="textSecondary">
                      No custom entries added yet. Please click "Add Custom
                      Entry" to create one.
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

CustomRowsTable.propTypes = {
  customRows: PropTypes.array.isRequired,
  setCustomRows: PropTypes.func.isRequired,
  setSnackbar: PropTypes.func.isRequired,
};

export default CustomRowsTable;
