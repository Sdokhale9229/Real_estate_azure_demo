import React, { useEffect, useRef, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  Alert,
  Button,
  CircularProgress,
  IconButton,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import API from "../../../../call_api/BaseURL";

const LeadConfiguration = () => {
  const [configurations, setConfigurations] = useState([]); // Existing configurations
  const [addNewClicked, setAddNewClicked] = useState(false);
  const [newConfig, setNewConfig] = useState(""); // To hold the new configuration
  const [selectedConfig, setSelectedConfig] = useState(""); // To hold the selected configuration for editing
  const [snackbarOpen, setSnackbarOpen] = useState(false); // State for Snackbar
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for Snackbar severity
  const isInitialMount = useRef(true); // Track initial mount

  const updateSessionStorage = (updatedConfigurations) => {
    sessionStorage.setItem(
      "Lead Configuration",
      JSON.stringify(updatedConfigurations)
    );
    // sessionStorage.setItem("Lead Configuration Changes Count", JSON.stringify(changesCount.current));
  };

  const handleAddNewConfiguration = () => {
    setNewConfig(""); // Populate the input field with the selected configuration
    setAddNewClicked(!addNewClicked);
    setSelectedConfig(""); // Reset selected config when adding a new one
  };

  const handleSave = async () => {
    if (newConfig.trim()) {
      let updatedConfigurations;

      // Regular expression to validate the format: starts with a digit, followed by a space, and then 'BHK'
      // // const configRegex = /^[1-9]\d*\sBHK$/;

      // // if (!configRegex.test(newConfig)) {
  //     //   setSnackbarMessage("Invalid configuration format! Please enter in '1 BHK' format.");
  //     //   setSnackbarSeverity("error"); // Set severity to error
  //     //   setSnackbarOpen(true); // Show Snackbar
  //     //   return; // Exit the function to prevent further processing
      // // }

      if (selectedConfig) {
        // Edit existing configuration
        updatedConfigurations = configurations.map((item) =>
          item.id === selectedConfig.id ? { ...item, name: newConfig } : item
        );
      } else {
        // Add new configuration
        updatedConfigurations = [
          ...configurations,
          { id: null, name: newConfig }, // Add new item with id as null
        ];
      }

      try {
        // Send updated configurations to the API
        const response = await fetch(API.getLeadConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ configurationData: updatedConfigurations }),
        });

        if (!response.ok) {
          throw new Error("Failed to update configurations");
        }

        const result = await response.json();
        console.log("API response:", result);

        // Update state only if API call is successful
        setConfigurations(result.data); // Assume the API returns the updated list
        // Show success Snackbar
        setSnackbarMessage(
          selectedConfig
            ? "Configuration edited successfully!"
            : "Configuration added successfully!"
        );
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        // Reset fields and close the add/edit section
        setSelectedConfig("");
        setNewConfig("");
        setAddNewClicked(false);
        // window.location.reload();
      } catch (error) {
        console.error("Error updating configurations:", error);
        setSnackbarMessage(
          "Failed to update configurations. Please try again."
        );
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    }
  };

  const handleDeleteConfiguration = async () => {
    if (!selectedConfig) return;

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${selectedConfig.name}"?`
    );
    if (!confirmDelete) return;

    // Remove the selected configuration from the list
    const updatedConfigurations = configurations.filter(
      (item) => item.id !== selectedConfig.id
    );

    try {
      // Send updated configurations to the API
      const response = await fetch(API.getLeadConfiguration, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ configurationData: updatedConfigurations }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete configuration");
      }

      const result = await response.json();
      console.log("API response:", result);

      // Update state only if API call is successful
      setConfigurations(result.data); // Assume the API returns the updated list
      setSnackbarMessage("Configuration deleted successfully!");
      setSnackbarSeverity("warning");
      setSnackbarOpen(true);
      // Reset fields and close the edit section
      setSelectedConfig("");
      setAddNewClicked(false);
      // window.location.reload();
    } catch (error) {
      console.error("Error deleting configuration:", error);
      setSnackbarMessage("Failed to delete configuration. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return; // Prevent closing when clicking away
    setSnackbarOpen(false); // Close Snackbar
  };

  const handleEditConfiguration = (config) => {
    setSelectedConfig(config); // Set the configuration to be edited
    setNewConfig(config.name); // Populate the input field with the selected configuration
    setAddNewClicked(true); // Open the add new configuration section for editing
  };

  useEffect(() => {
    if (isInitialMount.current) {
      const storedConfigurations = sessionStorage.getItem("Lead Configuration");

      if (storedConfigurations) {
        setConfigurations(JSON.parse(storedConfigurations)); // Load from sessionStorage if available
      } else {
        // Default configurations if none in sessionStorage
        // setConfigurations(["1BHK", "2BHK", "3BHK"]);
      }
      isInitialMount.current = false; // Mark as no longer initial
    }
  }, []); // This runs only once when the component mounts

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API.getLeadConfiguration);
        const data = await response.json();
        console.log("This is the lead configuration", data);
        // const configData = data.data.configurationData.map(item => item.name);
        setConfigurations(data.data.configurationData);
      } catch (error) {
        console.error("There was a problem with the fetch operation:", error);
      }
    };

    fetchData();
  }, [handleSave, handleDeleteConfiguration]);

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
            Your Existing Configurations (Click to edit or delete)
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px", // Adds spacing between the items
              marginTop: "20px",
            }}
          >
            {configurations.length === 0 && <CircularProgress />}
            {configurations.map((item, index) => (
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
                onClick={() => handleEditConfiguration(item)} // Edit on click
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
              onClick={handleAddNewConfiguration}
            >
              Add New Configuration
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
              <TextField
                label={
                  selectedConfig ? "Edit Configuration" : "New Configuration"
                }
                variant="outlined"
                value={newConfig}
                onChange={(e) => setNewConfig(e.target.value)}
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
              <Box
                sx={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: "10px",
                    justifyContent: "flex-end",
                    width: "100%",
                  }}
                >
                  <Button
                    onClick={handleSave}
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

                <Box
                  sx={{
                    display: "flex",
                    gap: "10px",
                    justifyContent: "flex-start",
                  }}
                >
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

                  {selectedConfig && (
                    <IconButton
                      onClick={handleDeleteConfiguration}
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
              Click on Add New Configuration to Add More!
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

export default LeadConfiguration;
