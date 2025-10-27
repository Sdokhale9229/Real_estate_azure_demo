import React, { useEffect, useRef, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { Alert, Button, CircularProgress, IconButton, Snackbar, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import API from "../../../../call_api/BaseURL";

const LeadStatus = () => {
  const [status, setStatus] = useState([]); // Existing configurations
  const [addNewClicked, setAddNewClicked] = useState(false);
  const [newStatus, setNewStatus] = useState(""); // To hold the new configuration
  const [selectedStatus, setSelectedStatus] = useState(""); // To hold the selected configuration for editing
  const [snackbarOpen, setSnackbarOpen] = useState(false); // State for Snackbar
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for Snackbar severity
  const isInitialMount = useRef(true); // Track initial mount
  const changesCount = useRef(0); // Ref to track changes count



  const updateSessionStorageStatus = (updatedStatus) => {
    sessionStorage.setItem("Lead Status", JSON.stringify(updatedStatus));
    // sessionStorage.setItem("Lead Status Changes Count", JSON.stringify(changesCount.current));
  };

  const handleAddNewStatus = () => {
    setNewStatus(""); // Populate the input field with the selected configuration
    setAddNewClicked(!addNewClicked);
    setSelectedStatus(""); // Reset selected config when adding a new one
  };

  const handleSaveStatus = async () => {
    if (newStatus.trim()) {
      let updatedStatus;
      if (selectedStatus) {
        // Edit existing configuration
        updatedStatus = status.map((item) =>
          item.id === selectedStatus.id ? { ...item, name: newStatus } : item
        );
        
      } else {
        // Add new configuration
        updatedStatus = [...status, { id: null, name: newStatus }];
      }

      try {
        // Send updated configurations to the API
        const response = await fetch(API.getStatusConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ statusData: updatedStatus })
        });
  
        if (!response.ok) {
          throw new Error("Failed to update Status");
        }
  
        const result = await response.json();
        console.log("API response:", result);
  
        // Update state only if API call is successful
        setStatus(result.data); // Assume the API returns the updated list
        setSnackbarMessage(selectedStatus ? "Stautus updated successfully!" : "Status added successfully!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
  
        // Reset fields and close the add/edit section
        setSelectedStatus("");
        setNewStatus("");
        setAddNewClicked(false);
        // window.location.reload();
      } catch (error) {
        console.error("Error updating configurations:", error);
        setSnackbarMessage("Failed to update configurations. Please try again.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    }
  };

      

  const handleDeleteStatus = async () => {
    if (!selectedStatus) return;
  
    const confirmDelete = window.confirm(`Are you sure you want to delete "${selectedStatus.name}"?`);
    if (!confirmDelete) return;
  
    // Remove the selected configuration from the list
    const updatedStatus = status.filter((item) => item.id !== selectedStatus.id);
  
    try {
      // Send updated configurations to the API
      const response = await fetch(API.getStatusConfiguration, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ statusData: updatedStatus }),
      });
  
      if (!response.ok) {
        throw new Error("Failed to delete status");
      }
  
      const result = await response.json();
      console.log("API response:", result);
  
      // Update state only if API call is successful
      setStatus(result.data); // Assume the API returns the updated list
      setSnackbarMessage("Status deleted successfully!");
      setSnackbarSeverity("warning");
      setSnackbarOpen(true);
      // Reset fields and close the edit section
      setSelectedStatus("");
      setAddNewClicked(false);
      // window.location.reload();
    } catch (error) {
      console.error("Error deleting status:", error);
      setSnackbarMessage("Failed to delete configuration. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return; // Prevent closing when clicking away
    setSnackbarOpen(false); // Close Snackbar
  };

  const handleEditStatus = (status) => {
    setSelectedStatus(status); // Set the configuration to be edited
    setNewStatus(status.name); // Populate the input field with the selected configuration
    setAddNewClicked(true); // Open the add new configuration section for editing
  };

  useEffect(() => {
    if (isInitialMount.current) {
      const storedStatus = sessionStorage.getItem("Lead Status");

      if (storedStatus) {
        setStatus(JSON.parse(storedStatus)); // Load from sessionStorage if available
      } else {
        // Default configurations if none in sessionStorage
        // setStatus(["Hot Lead", "Follow Up", "New Lead", "Inactive Lead"]);
      }
      isInitialMount.current = false; // Mark as no longer initial
    }
  }, []); // This runs only once when the component mounts

  
  useEffect(()=>{

    const fetchData = async () => {
      try{

        const response = await fetch(API.getStatusConfiguration);
        const data = await response.json();
        console.log('This is the lead status',data);
        // const configData = data.data.configurationData.map(item => item.name);
        setStatus(data.data.statusData);

      }
      catch(error){

            console.error("There was a problem with the fetch operation:", error);
      }
    }

    fetchData();

  },[handleSaveStatus,handleDeleteStatus]);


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
            Your Existing Status (Click to edit or delete)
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
              status.length === 0 && (
                <CircularProgress/>
              )
            }
            {status.map((item, index) => (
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
                onClick={() => handleEditStatus(item)} // Edit on click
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
              onClick={handleAddNewStatus}
            >
              Add New Status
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
                label={selectedStatus ? "Edit Status" : "New Status"}
                variant="outlined"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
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
                    onClick={handleSaveStatus}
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

                  {selectedStatus && (
                    <IconButton
                      onClick={handleDeleteStatus}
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
              Click on Add New Status to Add More!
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

export default LeadStatus;

