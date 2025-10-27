import React, { useEffect, useRef, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { Alert, Button, CircularProgress, IconButton, Snackbar, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import API from "../../../../call_api/BaseURL";

const Amenities = () => {
  const [amenities, setAmenities] = useState([]); // Existing configurations
  const [addNewAmenityClicked, setAddNewAmenityClicked] = useState(false);
  const [newAmenity, setNewAmenity] = useState(""); // To hold the new configuration
  const [selectedAmenity, setSelectedAmenity] = useState(""); // To hold the selected configuration for editing
  const [snackbarOpen, setSnackbarOpen] = useState(false); // State for Snackbar
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for Snackbar severity
  const isInitialMount = useRef(true); // Track initial mount

  useEffect(() => {
    if (isInitialMount.current) {
      const storedAmenities = sessionStorage.getItem("Property Amenities");

      if (storedAmenities) {
        setAmenities(JSON.parse(storedAmenities)); // Load from sessionStorage if available
      } else {
        // Default configurations if none in sessionStorage
        // setAmenities(["Pool", "Gym"]);
      }
      isInitialMount.current = false; // Mark as no longer initial
    }
  }, []); // This runs only once when the component mounts

    // Update session storage with new property categories
    const updateSessionStoragePropertyAmenities = (updatedAmenities) => {
      sessionStorage.setItem("Property Amenities", JSON.stringify(updatedAmenities));
    };
  const handleAddNewAmenity = () => {
    setNewAmenity(""); // Populate the input field with the selected configuration
    setAddNewAmenityClicked(!addNewAmenityClicked);
    setSelectedAmenity(""); // Reset selected config when adding a new one
  };

  const handleSaveAmenity = async () => {
    if (newAmenity.trim()) {
      let updatedAmenities;
  
      try {
        if (selectedAmenity) {
          // Edit existing configuration
          updatedAmenities = amenities.map((item) =>
            item.id === selectedAmenity.id ? { ...item, name: newAmenity } : item
          );
  
          // Send updated configurations to the API
          const response = await fetch(API.getPropertyAmenitiesConfiguration, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ amenitiesData: updatedAmenities }),
          });
  
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
  
          const result = await response.json();
          console.log("API response:", result);
  
          setSnackbarMessage("Amenity updated successfully!"); // Set success message
        } else {
          // Add new configuration
          updatedAmenities = [...amenities, { id: null, name: newAmenity }];
  
          // Send new configurations to the API
          const response = await fetch(API.getPropertyAmenitiesConfiguration, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ amenitiesData: updatedAmenities }),
          });
  
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
  
          const result = await response.json();
          console.log("API response:", result);
  
          setSnackbarMessage("Amenity added successfully!"); // Set success message
        }
  
        // Update state and provide success feedback
        setAmenities(updatedAmenities); // Update state
        setSnackbarSeverity("success"); // Set severity to success
        setSnackbarOpen(true); // Show Snackbar
      } catch (error) {
        console.error("Error updating configurations:", error);
  
        // Provide error feedback
        setSnackbarMessage("Failed to save amenity. Please try again.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
  
      // Clear inputs and close input field
      setNewAmenity("");
      setAddNewAmenityClicked(false);
    }
  };
  

  const handleDeleteAmenity = async () => {
    const confirmDelete = window.confirm(`Are you sure you want to delete "${selectedAmenity.name}"?`);
  
    if (confirmDelete) {
      try {
        // Filter out the deleted amenity
        const updatedAmenities = amenities.filter((item) => item.id !== selectedAmenity.id);
  
        // Send updated amenities to the API
        const response = await fetch(API.getPropertyAmenitiesConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amenitiesData: updatedAmenities }),
        });
  
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
  
        const result = await response.json();
        console.log("API response:", result);
  
        // Update state after successful API call
        setAmenities(updatedAmenities); // Update state
        setSelectedAmenity(""); // Reset selected amenity
        setAddNewAmenityClicked(false); // Close input field
  
        // Show success Snackbar
        setSnackbarMessage("Amenity deleted successfully!");
        setSnackbarSeverity("warning"); // Set severity to warning
        setSnackbarOpen(true); // Show Snackbar
      } catch (error) {
        console.error("Error deleting amenity:", error);
  
        // Show error Snackbar
        setSnackbarMessage("Failed to delete amenity. Please try again.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    }
  };
  

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return; // Prevent closing when clicking away
    setSnackbarOpen(false); // Close Snackbar
  };

  const handleEditAmenity = (amenity) => {
    setSelectedAmenity(amenity); // Set the configuration to be edited
    setNewAmenity(amenity.name); // Populate the input field with the selected configuration
    setAddNewAmenityClicked(true); // Open the add new configuration section for editing
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API.getPropertyAmenitiesConfiguration, {
          headers: { "Content-Type": "application/json" },
          method: "GET",
        });
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const result = await response.json();
       
        setAmenities(result.data.amenitiesData);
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
            Your Existing Amenities (Click to edit or delete)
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
              amenities.length === 0 && (
                <CircularProgress/>
              )
            }
            {amenities.map((item, index) => (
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
                onClick={() => handleEditAmenity(item)} // Edit on click
              >
                {item.name}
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
              onClick={handleAddNewAmenity}
            >
              Add New Amenity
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
          {addNewAmenityClicked && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <TextField
                label={selectedAmenity ? "Edit Amenity" : "New Amenity"}
                variant="outlined"
                value={newAmenity}
                onChange={(e) => setNewAmenity(e.target.value)}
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
                    onClick={handleSaveAmenity}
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
                    onClick={() => setAddNewAmenityClicked(false)}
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

                  {selectedAmenity && (
                    <IconButton
                      onClick={handleDeleteAmenity}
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

          {!addNewAmenityClicked && (
            <Typography
              sx={{
                fontSize: "20px",
                marginBottom: "10px",
                color: "red",
              }}
            >
              Click on Add New Amenity to Add More!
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

export default Amenities;

