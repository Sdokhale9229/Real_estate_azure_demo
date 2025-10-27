import React, { useEffect, useRef, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { Alert, Button, CircularProgress, IconButton, MenuItem, Select, Snackbar, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import API from "../../../../call_api/BaseURL";

const PropertyType = () => {
  const [propertyTypes, setPropertyTypes] = useState([]);
  const [propertyCategories, setPropertyCategories] = useState([]); 
  const [addNewClicked, setAddNewClicked] = useState(false);
  const [newPropertyType, setNewPropertyType] = useState("");
  const [newPropertyCategory, setNewPropertyCategory] = useState("");
  const [selectedPropertyType, setSelectedPropertyType] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const isInitialMount = useRef(true);

  const fetchPropertyTypes = async () => {
    try {
      const response = await fetch(API.getPropertyTypeConfiguration, {
        headers: { "Content-Type": "application/json" },
        method: "GET",
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const result = await response.json();
      setPropertyTypes(result.data.propertyData);
      setPropertyCategories(result.data.categoryData);
      console.log("Property types:", result.data.propertyData);
    } catch (error) {
      console.error("Error fetching property types:", error);
    }
  };

  const handleSavePropertyType = async () => {
    if (newPropertyType.trim()) {
      let updatedTypes;
  
      if (selectedPropertyType) {
        updatedTypes = propertyTypes.map((type) =>
          type === selectedPropertyType
            ? { ...type, property_type: newPropertyType, property_category: newPropertyCategory }
            : type
        );
        setSelectedPropertyType("");
      } else {
        updatedTypes = [
          ...propertyTypes,
          { id: null, property_type: newPropertyType, property_category: newPropertyCategory },
        ];
      }
  
      setPropertyTypes(updatedTypes);
  
      try {
        const response = await fetch(API.getPropertyTypeConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ propertyData: updatedTypes }),
        });
  
        if (!response.ok) {
          throw new Error("Failed to update configurations");
        }
  
        setSnackbarMessage(
          selectedPropertyType
            ? "Property type updated successfully!"
            : "Property type added successfully!"
        );
        setSnackbarSeverity("success");

        // Fetch the updated list from the API
        fetchPropertyTypes();

      } catch (error) {
        console.error("Error updating configurations:", error);
        setSnackbarMessage("Failed to update configurations. Please try again.");
        setSnackbarSeverity("error");
      } finally {
        setSnackbarOpen(true);
      }
  
      setNewPropertyType("");
      setAddNewClicked(false);
    } else {
      setSnackbarMessage("Property type cannot be empty or whitespace!");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleDeletePropertyType = async () => {
    if (!selectedPropertyType) {
      setSnackbarMessage("No property type selected for deletion!");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
  
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${selectedPropertyType.property_type}"?`
    );
  
    if (confirmDelete) {
      try {
        // Update the property types by removing the selected type
        const updatedTypes = propertyTypes.filter(
          (type) => type !== selectedPropertyType
        );
  
        // Send the updated list to the API
        const response = await fetch(API.getPropertyTypeConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ propertyData: updatedTypes }),
        });
  
        if (!response.ok) {
          throw new Error("Failed to delete property type");
        }

        // Fetch the updated list from the API
        fetchPropertyTypes();

        // Provide user feedback
        setSnackbarMessage("Property type deleted successfully!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        setNewPropertyCategory("");
        setNewPropertyType("");
        // Reset relevant fields
        setSelectedPropertyType("");
        setAddNewClicked(false);
      } catch (error) {
        console.error("Error deleting property type:", error);
        setSnackbarMessage("Failed to delete property type. Please try again.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  const handleEditPropertyType = (propertyType) => {
    setSelectedPropertyType(propertyType);
    setNewPropertyType(propertyType.property_type);
    setNewPropertyCategory(propertyType.property_category);
    setAddNewClicked(true);
  };

  useEffect(() => {
    if (isInitialMount.current) {
      const storedPropertyTypes = sessionStorage.getItem("Property Types");
      if (storedPropertyTypes) {
        setPropertyTypes(JSON.parse(storedPropertyTypes));
      } else {
        // setPropertyTypes(["Apartment", "Villa", "Studio", "Office"]);
      }
      isInitialMount.current = false;
    }
    fetchPropertyTypes(); // Initial fetch
  }, []); // Empty dependency array ensures this runs once

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: "10px",
        }}
      >
        <Box
          sx={{
            width: "30%",
            backgroundColor: "white",
            borderRadius: "10px",
            boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
            padding: "20px",
          }}
        >
          <Typography sx={{ fontSize: "25px", marginBottom: "10px" }}>
            Your Existing Property Types (Click to edit or delete)
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "20px",
            }}
          >
            {propertyTypes.length === 0 && <CircularProgress />}
            {propertyTypes.map((type, index) => (
              <Box
                key={index}
                sx={{
                  display: "inline-block",
                  backgroundColor: "grey",
                  borderRadius: "10px",
                  boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                  padding: "5px 10px",
                  fontSize: "16px",
                  color: "white",
                  cursor: "pointer",
                }}
                onClick={() => handleEditPropertyType(type)}
              >
                {type.property_type}
              </Box>
            ))}
          </Box>
          <Box sx={{ marginTop: "40px" }}>
            <Button
              sx={{
                backgroundColor: "#6E76E5",
                color: "white",
                padding: "10px 20px",
                borderRadius: "10px",
                boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
              }}
              onClick={() => setAddNewClicked(!addNewClicked)}
            >
              Add New Property Type
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            width: "70%",
            backgroundColor: "white",
            borderRadius: "10px",
            boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
            padding: "20px",
          }}
        >
          {addNewClicked && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <TextField
                label={selectedPropertyType ? "Edit Property Type" : "New Property Type"}
                variant="outlined"
                value={newPropertyType}
                onChange={(e) => setNewPropertyType(e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#6E76E5" },
                    "&:hover fieldset": { borderColor: "#3f51b5" },
                    "&.Mui-focused fieldset": { borderColor: "#6E76E5" },
                  },
                }}
              />
              <Select
                value={newPropertyCategory}
                onChange={(e) => setNewPropertyCategory(e.target.value)}
                displayEmpty
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "&:hover fieldset": {
                      borderColor: "#3f51b5",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#6E76E5",
                    },
                  },
                }}
              >
                <MenuItem value="" disabled>
                  {selectedPropertyType ? "Edit Property Category" : "New Property Category"}
                </MenuItem>
                {propertyCategories.map((category, index) => (
                  <MenuItem key={index} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
              <Box sx={{ display: "flex", gap: "10px", justifyContent: "space-between" }}>
                <Button
                  onClick={handleSavePropertyType}
                  sx={{
                    backgroundColor: "#6E76E5",
                    color: "white",
                    padding: "10px 20px",
                    borderRadius: "10px",
                    boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                  }}
                >
                  Save
                </Button>
                <Button
                  onClick={() => setAddNewClicked(false)}
                  sx={{
                    backgroundColor: "#6E76E5",
                    color: "white",
                    padding: "10px 20px",
                    borderRadius: "10px",
                    boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                  }}
                >
                  Cancel
                </Button>
                {selectedPropertyType && (
                  <IconButton
                    onClick={handleDeletePropertyType}
                    sx={{
                      backgroundColor: "red",
                      color: "white",
                      borderRadius: "10px",
                      boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                      "&:hover": { backgroundColor: "darkred" },
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                )}
              </Box>
            </Box>
          )}
          {!addNewClicked && (
            <Typography sx={{ fontSize: "20px", marginBottom: "10px", color: "red" }}>
              Click on Add New Property Type to Add More!
            </Typography>
          )}
        </Box>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default PropertyType;
