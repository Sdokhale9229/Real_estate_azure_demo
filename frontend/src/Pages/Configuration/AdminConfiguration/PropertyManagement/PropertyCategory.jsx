import React, { useEffect, useRef, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { Alert, Button, CircularProgress, IconButton, MenuItem, Select, Snackbar, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import API from "../../../../call_api/BaseURL";

const PropertyCategory = () => {
  const [propertyCategories, setPropertyCategories] = useState([]); // State for property categories
  const [addNewClicked, setAddNewClicked] = useState(false); // Toggle for add/edit input section
  const [newPropertyCategory, setNewPropertyCategory] = useState(""); // Input value for add/edit
  const [selectedPropertyCategory, setSelectedPropertyCategory] = useState(""); // Currently selected category for editing/deleting
  const [snackbarOpen, setSnackbarOpen] = useState(false); // Snackbar visibility
  const [snackbarMessage, setSnackbarMessage] = useState(""); // Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // Snackbar severity
  const isInitialMount = useRef(true); // Track initial mount
  const changesCount = useRef(0); // Track number of changes

  // Update session storage with new property categories
  const updateSessionStoragePropertyCategories = (updatedCategories) => {
    sessionStorage.setItem("Property Categories", JSON.stringify(updatedCategories));
  };

  // Toggle add/edit section and reset inputs
  const handleAddNewPropertyCategory = () => {
    setNewPropertyCategory("");
    setAddNewClicked(!addNewClicked);
    setSelectedPropertyCategory("");
  };

  // Save new or edited property category
  const handleSavePropertyCategory = () => {
    if (newPropertyCategory.trim()) {
      let updatedCategories;
      if (selectedPropertyCategory) {
        updatedCategories = propertyCategories.map((type) =>
          type === selectedPropertyCategory
            ? { ...type, Category: newPropertyCategory }
            : type
        );
        setSelectedPropertyCategory("");
        setSnackbarMessage("Property category Edited successfully!");
      }else {
        updatedCategories = [...propertyCategories, {id:null, Category: newPropertyCategory}];
        setSnackbarMessage("Property category added successfully!");
        
      }
      setPropertyCategories(updatedCategories);
      try {
        const response = fetch(API.getPropertyCategoryConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ propertyCategoryData: updatedCategories }),
        });
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
      } catch (error) {
        console.error("Error fetching property types:", error);
      }

      // changesCount.current += 1;
      // updateSessionStoragePropertyCategories(updatedCategories);
      setNewPropertyCategory("");
      setAddNewClicked(false);
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
    }
  };

  // Delete a property category
  const handleDeletePropertyCategory = async () => {
    if (!selectedPropertyCategory) {
      setSnackbarMessage("No property category selected for deletion!");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
  
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${selectedPropertyCategory.Category}"?`
    );
    if (!confirmDelete) {
      return; // Exit if the user cancels the deletion
    }
  
    try {
      // Remove the selected category using its unique identifier
      const updatedCategories = propertyCategories.filter(
        (category) => category.id !== selectedPropertyCategory.id
      );
  
      // Call API to update the property categories with the modified list
      const response = await fetch(API.getPropertyCategoryConfiguration, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ propertyCategoryData: updatedCategories }),
      });
  
      if (!response.ok) {
        throw new Error("Failed to delete property category");
      }
  
      // Update state and provide success feedback
      setPropertyCategories(updatedCategories);
      setSnackbarMessage("Property category deleted successfully!");
      setSnackbarSeverity("warning");
      setSnackbarOpen(true);
  
      // Clear the selection and reset fields
      setSelectedPropertyCategory("");
      setNewPropertyCategory("");
      setAddNewClicked(false);
    } catch (error) {
      console.error("Error deleting property category:", error);
  
      // Provide error feedback
      setSnackbarMessage("Failed to delete property category. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };
  
  
  // Close Snackbar
  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  // Edit an existing property category
  const handleEditPropertyCategory = (propertyCategory) => {
    setSelectedPropertyCategory(propertyCategory);
    setNewPropertyCategory(propertyCategory.Category);
    setAddNewClicked(true);
  };

  // Load property categories from session storage on initial mount
  useEffect(() => {
    if (isInitialMount.current) {
      const storedPropertyCategories = sessionStorage.getItem("Property Categories");
      if (storedPropertyCategories) {
        setPropertyCategories(JSON.parse(storedPropertyCategories));
      } else {
        // setPropertyCategories(["Residential", "Commercial"]);
      }
      isInitialMount.current = false;
    }
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API.getPropertyCategoryConfiguration, {
          headers: { "Content-Type": "application/json" },
          method: "GET",
        });
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const result = await response.json();
       
        setPropertyCategories(result.data.propertyCategoryData);
        console.log("Property Categories:", result.data.propertyData);
      } catch (error) {
        console.error("Error fetching property types:", error);
      }
    };

    fetchData();
   

  },[])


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
        {/* Existing Configurations Section */}
        <Box
          sx={{
            width: "30%",
            height: "auto",
            backgroundColor: "white",
            borderRadius: "10px",
            boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
            padding: "20px",
          }}
        >
          <Typography sx={{ fontSize: "25px", marginBottom: "10px" }}>
            Your Existing Property Categories (Click to edit or delete)
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px", // Adds spacing between the items
              marginTop: "20px",
            }}
          >
            {
              propertyCategories.length === 0 && (

                <CircularProgress/>
              )
            }
            {propertyCategories.map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: "inline-block", // Wraps tightly around content
                  backgroundColor: "grey",
                  borderRadius: "10px",
                  boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                  padding: "5px 10px", // Padding around the text
                  fontSize: "16px",
                  color: "white", // Text color for contrast
                  cursor: "pointer", // Add pointer cursor
                }}
                onClick={() => handleEditPropertyCategory(item)} // Edit on click
              >
                {item.Category}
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
              onClick={handleAddNewPropertyCategory}
            >
              Add New Property Category
            </Button>
          </Box>
        </Box>

        {/* Add New or Edit Configuration Section */}
        <Box
          sx={{
            width: "70%",
            height: "auto",
            backgroundColor: "white",
            borderRadius: "10px",
            boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
            padding: "20px",
          }}
        >
          {addNewClicked && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {/* <TextField
                label={selectedPropertyCategory ? "Edit Property Category" : "New Property Category"}
                variant="outlined"
                value={newPropertyCategory}
                onChange={(e) => setNewPropertyCategory(e.target.value)}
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
              /> */}

<TextField
                label={selectedPropertyCategory ? "Edit Property Category" : "New Property Category"}
                variant="outlined"
                value={newPropertyCategory}
                onChange={(e) => setNewPropertyCategory(e.target.value)}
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
              />

              <Box sx={{ display: "flex", gap: "10px", justifyContent: "space-between", width: "100%" }}>
                <Box sx={{ display: "flex", gap: "10px", justifyContent: "flex-end", width: "100%" }}>
                  <Button
                    onClick={handleSavePropertyCategory}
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
                </Box>

                <Box sx={{ display: "flex", gap: "10px", justifyContent: "flex-start" }}>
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

                  {selectedPropertyCategory && (
                    <IconButton
                      onClick={handleDeletePropertyCategory}
                      sx={{
                        backgroundColor: "red",
                        color: "white",
                        padding: "10px",
                        borderRadius: "10px",
                        boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                        "&:hover": {
                          backgroundColor: "darkred",
                          color: "white",
                        },
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  )}
                </Box>
              </Box>
            </Box>
          )}

          {!addNewClicked && (
            <Typography
              sx={{
                fontSize: "20px",
                marginBottom: "10px",
                color: "red",
              }}
            >
              Click on Add New Source to Add More!
            </Typography>
          )}
        </Box>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000} // Snackbar will auto-hide after 3 seconds
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }} // Adjust position
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity} // Dynamically set severity
          sx={{ width: "100%" }}
        >
          {snackbarMessage} {/* Dynamically set message */}
        </Alert>
      </Snackbar>
    </>
  );
};

export default PropertyCategory;
