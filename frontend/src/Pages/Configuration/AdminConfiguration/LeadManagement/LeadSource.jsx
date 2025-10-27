import React, { useEffect, useRef, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { Alert, Button, CircularProgress, IconButton, MenuItem, Select, Snackbar, TextField, Typography } from "@mui/material";
import { Box } from "@mui/system";
import API from "../../../../call_api/BaseURL";

const LeadSource = () => {
  const [sources, setSources] = useState([]); // Existing sources
  const [addNewSourceClicked, setAddNewSourceClicked] = useState(false);
  const [newSource, setNewSource] = useState(""); // To hold the new configuration
  const [selectedSource, setSelectedSource] = useState(""); // To hold the selected configuration for editing
  const [snackbarOpen, setSnackbarOpen] = useState(false); // State for Snackbar
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for Snackbar severity
  const isInitialMount = useRef(true); // Track initial mount
  const [selectedSourceType, setSelectedSourceType] = useState("");
  const [newSourceType, setNewSourceType] = useState("");
  const [sourceTypeOptions, setSourceTypeOptions] = useState([]);
  


  const updateSessionStorageSources = (updatedSources) => {
    sessionStorage.setItem("Lead Sources", JSON.stringify(updatedSources));
  };

  const handleAddNewSource = () => {
    setNewSource(""); // Clear the input field
    setNewSourceType("");
    setAddNewSourceClicked(!addNewSourceClicked);
    setSelectedSource(""); // Reset selected config when adding a new one
    setSelectedSourceType("");
  };

  const handleSaveSource = async () => {
    if (newSource.trim()) {
      let updatedSources;
  
      if (selectedSource) {
        // Edit existing configuration
        updatedSources = sources.map((item) =>
          item.id === selectedSource.id ? { ...item, source: newSource, source_type: newSourceType } : item
        );
       
      } else {
        // Add new configuration
        updatedSources = [
          ...sources,
          { id: null, source: newSource, source_type: newSourceType} // Add new item with id as null
        ];
      
      }

      try {
        // Send updated sources to the API
        const response = await fetch(API.getSourceConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ sourceData: updatedSources })
        });
  
        if (!response.ok) {
          throw new Error("Failed to update sources");
        }
  
        const result = await response.json();
        console.log("API response:", result);
  
        // Update state only if API call is successful
        setSources(result.data); // Assume the API returns the updated list
        setSnackbarMessage(selectedSource ? "Sources updated successfully!" : "Sources added successfully!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
  
        // Reset fields and close the add/edit section
        setSelectedSource("");
        setSelectedSourceType("");
        setNewSource("");
        setNewSourceType("");
        setAddNewSourceClicked(false);
  
      } catch (error) {
        console.error("Error updating sources:", error);
        setSnackbarMessage("Failed to update sources. Please try again.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    }
  };

  const handleDeleteSource = async () => {
    if (!selectedSource) return;
  
    const confirmDelete = window.confirm(`Are you sure you want to delete "${selectedSource.source}"?`);
    if (!confirmDelete) return;
  
    // Remove the selected configuration from the list
    const updatedSources = sources.filter((item) => item.id !== selectedSource.id);
  
    try {
      // Send updated sources to the API
      const response = await fetch(API.getSourceConfiguration, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sourceData: updatedSources }),
      });
  
      if (!response.ok) {
        throw new Error("Failed to delete sources");
      }
  
      const result = await response.json();
      console.log("API response:", result);
  
      // Update state only if API call is successful
      setSources(result.data); // Assume the API returns the updated list
      setSnackbarMessage("Source deleted successfully!");
      setSnackbarSeverity("warning");
      setSnackbarOpen(true);
      // Reset fields and close the edit section
      setSelectedSource("");
      setSelectedSourceType("");
      setAddNewSourceClicked(false);
     
    } catch (error) {
      console.error("Error deleting Sources:", error);
      setSnackbarMessage("Failed to delete Sources. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return; // Prevent closing when clicking away
    setSnackbarOpen(false); // Close Snackbar
  };

  const handleEditSource = (source) => {
    setSelectedSource(source); // Set the configuration to be edited
    setSelectedSourceType(source.source_type);
    setNewSource(source.source); // Populate the input field with the selected configuration
    setNewSourceType(source.source_type);
    setAddNewSourceClicked(true); // Open the add new configuration section for editing
  };

  useEffect(() => {
    if (isInitialMount.current) {
      const storedSources = sessionStorage.getItem("Lead Sources");

      if (storedSources) {
        setSources(JSON.parse(storedSources)); // Load from sessionStorage if available
      } else {
        // Default sources if none in sessionStorage
        // setSources(["Instagram", "Facebook", "Magic Bricks", "Housing.com"]);
      }
      isInitialMount.current = false; // Mark as no longer initial
    }
  }, []); // This runs only once when the component mounts

  useEffect(()=>{

    const fetchData = async () => {
      try{

        const response = await fetch(API.getSourceConfiguration);
        const data = await response.json();
        setSources(data.data.sourceData);
        setSourceTypeOptions(data.data.sourceTypeOptions);
      } 
      catch(error){

            console.error("There was a problem with the fetch operation:", error);
      }
    }

    fetchData();

  },[handleSaveSource, handleDeleteSource]);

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
        {/* Existing sources Section */}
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
            Your Existing Sources (Click to edit or delete)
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
              sources.length === 0 && (
                <CircularProgress/>
              )
            }
            {sources.map((item, index) => (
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
                onClick={() => handleEditSource(item)} // Edit on click
              >
                {item.source}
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
              onClick={handleAddNewSource}
            >
              Add New Source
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
          {addNewSourceClicked && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <TextField
                label={selectedSource ? "Edit Source" : "New Source"}
                variant="outlined"
                value={newSource}
                onChange={(e) => setNewSource(e.target.value)}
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


<Select
  value={newSourceType}
  onChange={(e) => setNewSourceType(e.target.value)}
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
    {selectedSourceType ? "Edit Source Type" : "New Source Type"}
  </MenuItem>
  {sourceTypeOptions.map((source) => (
    <MenuItem key={source} value={source}>
      {source}
    </MenuItem>
  ))}
</Select>


              <Box sx={{ display: "flex", gap: "10px", justifyContent: "space-between", width: "100%" }}>
                <Box sx={{ display: "flex", gap: "10px", justifyContent: "flex-end", width: "100%" }}>
                  <Button
                    onClick={handleSaveSource}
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
                    onClick={() => setAddNewSourceClicked(false)}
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

                  {selectedSource && (
                    <IconButton
                      onClick={handleDeleteSource}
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

          {!addNewSourceClicked && (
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

export default LeadSource;
