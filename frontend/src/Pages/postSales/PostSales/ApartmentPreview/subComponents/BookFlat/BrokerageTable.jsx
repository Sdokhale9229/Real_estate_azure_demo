// src/components/BrokerageTable.jsx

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

const BrokerageTable = ({ brokerageFees, setBrokerageFees, setSnackbar }) => {
  const theme = useTheme(); // Initialize theme
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  // Function to handle input changes
  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    const updatedFees = [...brokerageFees];
    updatedFees[index][name] = value;
    setBrokerageFees(updatedFees);
  };

  // Function to add a new brokerage fee
  const addBrokerageFee = () => {
    const newFee = {
      id: `Brokerage-${Date.now()}`,
      description: "New Brokerage",
      amount: "0.00",
    };
    setBrokerageFees([...brokerageFees, newFee]);
    setSnackbar({
      open: true,
      message: "New Brokerage Fee Added",
      severity: "success",
    });
  };

  // Function to remove a brokerage fee
  const removeBrokerageFee = (index) => {
    const updatedFees = [...brokerageFees];
    updatedFees.splice(index, 1);
    setBrokerageFees(updatedFees);
    setSnackbar({
      open: true,
      message: "Brokerage Fee Removed",
      severity: "warning",
    });
  };

  return (
    <Box mt={4} mb={4}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Brokerage Fees
      </Typography>
      {/* Button to Add a New Brokerage Fee */}
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Tooltip title="Add a new Brokerage Fee" arrow>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddCircleOutline />}
            onClick={addBrokerageFee}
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
            Add Brokerage Fee
          </Button>
        </Tooltip>
      </Box>

      {/* Brokerage Fees Table */}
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
          aria-label="brokerage fees table"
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
              {brokerageFees.length > 0 ? (
                brokerageFees.map((fee, index) => (
                  <motion.tr
                    key={fee.id || index}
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
                        value={fee.description}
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
                        value={fee.amount}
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
                      <Tooltip title="Delete Brokerage Fee" arrow>
                        <IconButton
                          color="error"
                          onClick={() => removeBrokerageFee(index)}
                          aria-label={`Delete Brokerage Fee ${index + 1}`}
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
                      No brokerage fees added yet. Please click "Add Brokerage
                      Fee" to create one.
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

BrokerageTable.propTypes = {
  brokerageFees: PropTypes.array.isRequired,
  setBrokerageFees: PropTypes.func.isRequired,
  setSnackbar: PropTypes.func.isRequired,
};

export default BrokerageTable;
