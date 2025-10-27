import {
  Button,
  TextField,
  Typography,
  Snackbar,
  Alert,
  IconButton,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  CircularProgress,
} from "@mui/material";
import { Box } from "@mui/system";
import React, { useEffect, useRef, useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import API from "../../../../call_api/BaseURL";

const LeadForm = () => {
  const [form, setForm] = useState([]); // State for form configurations
  const [addNewClicked, setAddNewClicked] = useState(false); // State for adding/editing fields
  const [currentField, setCurrentField] = useState({
    field: "",
    type: "string",
    adminEditable: false,
    mandatory: false,
  }); // State for current field being added/edited
  const [selectedField, setSelectedField] = useState(null); // To hold the selected field for editing
  const [snackbarOpen, setSnackbarOpen] = useState(false); // State for Snackbar
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for Snackbar severity
  const isInitialMount = useRef(true); // Track initial mount
  const [selectedRow, setSelectedRow] = useState([]);

  const FetchForm = async () => {
    try{

      const response = await fetch(API.getFormConfiguration);
      const data = await response.json();
      setForm(data.data.fields);

    } 
    catch(error){

          console.error("There was a problem with the fetch operation:", error);
    }
  }





  const updateSessionStorageForm = (updatedForm) => {
    sessionStorage.setItem("Form Configuration", JSON.stringify(updatedForm));
  };

  const handleAddNewField = () => {
    console.log('This is current field', currentField);
    // console.log('This is selected field', selectedField);
    setAddNewClicked(!addNewClicked);
    setCurrentField({ field: "", type: "string", adminEditable: true, mandatory: false });
    setSelectedField(null);
  };
  console.log('This is after setting current field', currentField);
  const handleSaveField = async () => {

    if (!currentField.field.trim()) {
      setSnackbarMessage("Field name cannot be empty or whitespace!");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
  
    if (/\s/.test(currentField.field)) {
      setSnackbarMessage("Field name cannot contain spaces!");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    if (currentField.field.trim()) {
      let newFields;
      if (selectedField) {
        // Edit existing field
        // updatedForm = form.map((item) =>
        //   item.field === selectedField.field ? currentField : item
        // );
        setSnackbarMessage("Field updated successfully!");
        // window.location.reload();
      } else {
        // Add new field
        // newFields = [...form, currentField];
        console.log("newFields", currentField);
        setSnackbarMessage("Field added successfully!");
        // window.location.reload();
      }


      const payload = {
        newFields: [
          {
            field: currentField.field,
            type: currentField.type,
            mandatory: currentField.mandatory,
            adminEditable: currentField.adminEditable,
          },
        ],
      };
      
      try {
        // Send updated sources to the API
        const response = await fetch(API.getFormConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        console.log("This is the response", response);
  
        if (!response.ok) {
          throw new Error("Failed to update Form Field");
        }
  
        const result = await response.json();
        console.log("API response:", result);

        // Update state only if API call is successful
        // setForm(result.data); // Assume the API returns the updated list
        setSnackbarMessage(selectedField ? "Form Field updated successfully!" : "Form Field added successfully!");
        FetchForm();
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        setAddNewClicked(false);
        // window.location.reload();
      } 

      catch (error) {
        console.error("Error updating Form Field:", error);
        setSnackbarMessage(error.message);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }


        // setForm(updatedForm);
        // updateSessionStorageForm(updatedForm);
        // setCurrentField({ field: "", type: "Text", editable: false, mandatory: false });
        // setAddNewClicked(false);
        // setSnackbarSeverity("success");
        // setSnackbarOpen(true);
    }
  };

  const handleDeleteField = async () => {
    if (selectedField) {
      const confirmDelete = window.confirm(`Are you sure you want to delete "${selectedField.field}"?`);
      if (confirmDelete) {
        // setForm(updatedForm);
        // updateSessionStorageForm(updatedForm);
        
      }
      const updatedForm = form.filter((item) => item.field !== selectedField.field);
      console.log('This is the updated form', selectedField);
      const payload = {
        deleteFields: [
            selectedField.field
        ],
      };
      
      try {
        // Send updated sources to the API
        const response = await fetch(API.getFormConfiguration, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });
  
        if (!response.ok) {
          throw new Error("Failed to update Form Configuration");
        }
  
        const result = await response.json();
        console.log("API response:", result);

        // Update state only if API call is successful
        // setForm(result.data); // Assume the API returns the updated list
        setSnackbarOpen(true);
        setSelectedField(null);
        setAddNewClicked(false);
        setSnackbarMessage("Field deleted successfully!");
        setSnackbarSeverity("warning");
        // window.location.reload();
      } 

      catch (error) {
        console.error("Error updating Form Field:", error);
        setSnackbarMessage("Failed to update Form Field. Please try again.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }


    }
  };

  const handleEditField = (item) => {
    setSelectedField(item);
    // setCurrentField({ field: "", type: "string", adminEditable: false, mandatory: false });
    setCurrentField(item);
    setAddNewClicked(true);
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  useEffect(() => {
    if (isInitialMount.current) {
      const storedForm = sessionStorage.getItem("Form Configuration");
      if (storedForm) {
        setForm(JSON.parse(storedForm));
      } else {
        // setForm([
        //   { field: "Name", type: "Text", editable: true, mandatory: true },
        //   { field: "Contact No", type: "Number", editable: false, mandatory: true },
        //   { field: "Email Id", type: "Email", editable: false, mandatory: true },
        //   { field: "Country", type: "Text", editable: false, mandatory: true },
        //   { field: "State", type: "Text", editable: false, mandatory: true },
        //   { field: "City", type: "Text", editable: false, mandatory: true },
        //   { field: "Property", type: "Text", editable: false, mandatory: false },
        //   { field: "Status", type: "Text", editable: false, mandatory: true },
        //   { field: "Assigned To", type: "Text", editable: false, mandatory: true },
        //   { field: "Configuration", type: "Text", editable: false, mandatory: false },
        //   { field: "Source", type: "Text", editable: false, mandatory: true },
        // ]);
      }
      isInitialMount.current = false;
    }
  }, []);


  useEffect(()=>{

    const fetchData = async () => {
      try{

        const response = await fetch(API.getFormConfiguration);
        const data = await response.json();
        setForm(data.data.fields);

      } 
      catch(error){

            console.error("There was a problem with the fetch operation:", error);
      }
    }

    fetchData();

  },[]);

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
        {/* Existing Fields Section */}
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
            Your Existing Form Fields (Click to View or Delete)
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "20px",
            }}
          >

            {
              form.length === 0 && (
                <CircularProgress/>
              )
            }
            {form.map((item, index) => (
             
              <Box
                key={index}
                sx={{
                  display: "inline-block",
                  backgroundColor: "grey",
                  borderRadius: "10px",
                  boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                  padding: "5px 10px",
                  fontSize: "20px",
                  color: "white",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setSelectedRow(item); // Store the current row in state
                  handleEditField(item); // Trigger edit functionality
                }}
              >
                {item.field}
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
              onClick={handleAddNewField}
            >
              Add New Form Field
            </Button>
          </Box>
        </Box>
  
        {/* Add/Edit Field Section */}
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
          {addNewClicked ? (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <TextField
                label="Field Name"
                variant="outlined"
                value={currentField.field}
                onChange={(e) => setCurrentField({ ...currentField, field: e.target.value })}
                fullWidth
                InputProps={{
                  readOnly: !currentField.adminEditable,
                }}
              />

 
              <Select
                value={currentField.type || ""}
                onChange={(e) => setCurrentField({ ...currentField, type: e.target.value })}
                displayEmpty
                renderValue={(selected) => {
                  if (!selected) {
                    return "Choose a character…";
                  }
                  return selected;
                }}
                disabled = {!currentField.adminEditable}
              >
                <MenuItem value="number">number</MenuItem>
                <MenuItem value="string">string</MenuItem>
              </Select>


  
              {/* <FormControlLabel
                control={
                  <Checkbox
                    checked={currentField.editable}
                    onChange={(e) => setCurrentField({ ...currentField, editable: e.target.checked })}
                  />
                }
                label="Editable"
              /> */}
  
              <FormControlLabel
                control={
                  <Checkbox
                    checked={currentField.mandatory}
                    onChange={(e) => setCurrentField({ ...currentField, mandatory: e.target.checked })}
                    disabled = {!currentField.adminEditable}
                  />
                }
                label="Mandatory"
              />
  
              <Box sx={{ display: "flex", gap: "10px", justifyContent: "space-between" }}>

                {
                   currentField.adminEditable && (
                     <Button
                  onClick={handleSaveField}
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
                  )
                }
               
  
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
  
                {selectedField && selectedRow.adminEditable &&  (
                  <IconButton
                    onClick={handleDeleteField}
                    sx={{
                      backgroundColor: "red",
                      color: "white",
                      borderRadius: "10px",
                      boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                      "&:hover": {
                        backgroundColor: "darkred", // Darker shade on hover
                      },
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                )}
              </Box>
            </Box>
          ) : (
            <Typography sx={{ fontSize: "20px", color: "red" }}>
              Click on Add New Form Field to Add or Edit!
            </Typography>
          )}
        </Box>
      </Box>
  
      {/* Snackbar for Notifications */}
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

export default LeadForm;

