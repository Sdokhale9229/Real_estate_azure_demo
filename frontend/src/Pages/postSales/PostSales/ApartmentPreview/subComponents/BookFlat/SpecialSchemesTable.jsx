// src/components/SpecialSchemesTable.jsx

import React, { useState } from "react";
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

const SpecialSchemesTable = ({
  specialSchemes,
  setSpecialSchemes,
  setSnackbar,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const theme = useTheme(); // Initialize theme

  // Function to handle input changes
  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    const updatedSchemes = [...specialSchemes];
    updatedSchemes[index][name] = value;

    // Recalculate amount after discount if needed
    if (name === "discountPercentage") {
      const discount = parseFloat(value) || 0;
      const applicableAmount =
        parseFloat(updatedSchemes[index].applicableToAmount) || 0;
      const amountAfterDiscount =
        applicableAmount - (discount / 100) * applicableAmount;
      updatedSchemes[index].amountAfterDiscount =
        amountAfterDiscount.toFixed(2);
    }

    setSpecialSchemes(updatedSchemes);
  };

  // Function to add a new special scheme
  const addSpecialScheme = () => {
    const newScheme = {
      id: `Scheme-${Date.now()}`,
      title: "New Scheme",
      discountPercentage: "0.00",
      amountAfterDiscount: "0.00",
      applicableToAmount: "0.00",
    };
    setSpecialSchemes([...specialSchemes, newScheme]);
    setSnackbar({
      open: true,
      message: "New Special Scheme Added",
      severity: "success",
    });
  };

  // Function to remove a special scheme
  const removeSpecialScheme = (index) => {
    const updatedSchemes = [...specialSchemes];
    updatedSchemes.splice(index, 1);
    setSpecialSchemes(updatedSchemes);
    setSnackbar({
      open: true,
      message: "Special Scheme Removed",
      severity: "warning",
    });
  };

  return (
    <Box mt={4} mb={4}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Special Schemes
      </Typography>
      {/* Button to Add a New Special Scheme */}
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Tooltip title="Add a new Special Scheme" arrow>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddCircleOutline />}
            onClick={addSpecialScheme}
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
            Add Special Scheme
          </Button>
        </Tooltip>
      </Box>

      {/* Special Schemes Table */}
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
          aria-label="special schemes table"
        >
          <TableHead>
            <TableRow>
              {[
                "Scheme Title",
                "Discount (%)",
                "Amount After Discount ($)",
                "Applicable To Amount ($)",
                "Actions",
              ].map((header, index) => (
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
              {specialSchemes.length > 0 ? (
                specialSchemes.map((scheme, index) => (
                  <motion.tr
                    key={scheme.id || index}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Scheme Title */}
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
                        name="title"
                        value={scheme.title}
                        onChange={(e) => handleInputChange(index, e)}
                        required
                        placeholder="Scheme Title"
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

                    {/* Discount Percentage */}
                    <TableCell
                      align="center"
                      sx={{
                        padding: { xs: "4px 8px", sm: "6px 12px" },
                        width: "150px",
                      }}
                    >
                      <TextField
                        variant="outlined"
                        size="small"
                        type="number"
                        name="discountPercentage"
                        value={scheme.discountPercentage}
                        onChange={(e) => handleInputChange(index, e)}
                        inputProps={{
                          min: 0,
                          max: 100,
                          step: "0.01",
                        }}
                        required
                        placeholder="%"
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

                    {/* Amount After Discount */}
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
                        name="amountAfterDiscount"
                        value={scheme.amountAfterDiscount}
                        InputProps={{
                          readOnly: true,
                          style: {
                            borderRadius: "12px",
                            backgroundColor:
                              theme.palette.mode === "light"
                                ? "#F5F5F5"
                                : "#3C3C3C",
                            fontSize: "0.75rem",
                          },
                        }}
                        placeholder="Amount After Discount"
                        fullWidth
                      />
                    </TableCell>

                    {/* Applicable To Amount */}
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
                        name="applicableToAmount"
                        value={scheme.applicableToAmount}
                        onChange={(e) => handleInputChange(index, e)}
                        inputProps={{
                          min: 0,
                          step: "0.01",
                        }}
                        required
                        placeholder="Applicable To Amount"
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
                      <Tooltip title="Delete Special Scheme" arrow>
                        <IconButton
                          color="error"
                          onClick={() => removeSpecialScheme(index)}
                          aria-label={`Delete Special Scheme ${index + 1}`}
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
                    colSpan={5}
                    align="center"
                    sx={{
                      padding: "20px",
                    }}
                  >
                    <Typography variant="body2" color="textSecondary">
                      No special schemes added yet. Please click "Add Special
                      Scheme" to create one.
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

SpecialSchemesTable.propTypes = {
  specialSchemes: PropTypes.array.isRequired,
  setSpecialSchemes: PropTypes.func.isRequired,
  setSnackbar: PropTypes.func.isRequired,
};

export default SpecialSchemesTable;
