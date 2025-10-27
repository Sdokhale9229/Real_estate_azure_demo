import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    CircularProgress,
    FormControl,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    Modal,
    OutlinedInput,
    Select,
    TextField,
    Typography,
    Tooltip,
    Avatar
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import LocalPoliceIcon from "@mui/icons-material/LocalPolice";
import PersonOffIcon from '@mui/icons-material/PersonOff';
import { Stack } from "@mui/system";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useModalContext } from "./ModalContext";
import API from "../../../../call_api/BaseURL";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
export default function Cards() {
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderTop: "10px solid #6E76E5",
        borderRadius: "10px",
    };


    const [loading, setLoading] = useState(true); // Add a loading state
    const [isButtonDisabled, setIsButtonDisabled] = useState(true); // Initial state to keep the button disabled
    const { selectedRow, setSelectedRow, isEditing, setIsEditing, open, setOpen,setTableData,cardData, setCardData } = useModalContext();
    console.log('This is selected Row', selectedRow);
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [designation, setDesignation] = useState("");
    const [reportingManager, setReportingManager] = useState("");
    const [rm_id, setRm_id] = useState("");
    const [emp_id, setEmp_id] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
   
    const [designationOptions, setDesignationOptions] = useState([]);
    const [reportingManagerOptions, setReportingManagerOptions] = useState([]);

    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState("success");
    // Sync state variables with selectedRow when it changes
    useEffect(() => {
        if (selectedRow) {
            fetch(API.viewUser, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    emp_id: selectedRow.id,
                }),
            })
                .then((response) => response.json())
                .then((data) => {
                    // setEmp_id(data.data.emp_id || "");
                    setDesignation(data.data.designation || "");
                    setReportingManager(data.data.rm_id || "");
                    setRm_id(data.data.rm_id || "");
                    setName(data.data.userName || "");
                    setEmail(data.data.email || "");
                    setPassword(data.data.password || "");
                    setMobile(data.data.mobile || "");
                })
                .catch((error) => {
                    console.error("Error fetching data:", error);
                });
        }
    }, [selectedRow, setOpen]);



    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };


    const handleMouseUpPassword = (event) => {
        event.preventDefault();
    };

    const handleClickShowPassword = () => setShowPassword((show) => !show);



    const handleDesignationChange = (event) => {
        setDesignation(event.target.value);
    };

    const handleReportingManagerChange = (event) => {
        setReportingManager(event.target.value);
    };

    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
    };

    const handleSave = async () => {
        console.log("clicked", emp_id);
    
        // Validation logic
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    
        if (!name || !email || !password || !designation || !reportingManager || !mobile) {
            setSnackbarMessage(isEditing ? "Please fill all the editing fields" : "Please fill all the fields");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
            return;
        }
    
        if (!emailRegex.test(email)) {
            setSnackbarMessage("Email should be @something.com");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
            return;
        }
    
        // Construct the payload as FormData
        const formData = new FormData();
        if(isEditing){
            formData.append("emp_id", selectedRow.id);
        }
        formData.append("ename", name);
        formData.append("email", email);
        formData.append("password", password);
        formData.append("designation", designation);
        formData.append("rm_id", reportingManager);
        formData.append("mno", mobile);
    
        console.log("formData payload", [...formData.entries()]);
    
        try {
            // POST request to add or edit the user
            const response = await fetch(API.getUserConfigurationModal, {
                method: "POST",
                body: formData, // Send FormData directly in the request body
            });
    
            if (response.ok) {
                const data = await response.json();
                console.log("Response:", data);
    
                // Fetch the updated table data after successful user addition/edit
                await fetchUpdatedTableData();
               
                // Close modal after success
                setOpen(false);
    
                // Show success message
                setSnackbarMessage(isEditing ? "User updated successfully" : "User added successfully");
                setSnackbarSeverity("success");
                setSnackbarOpen(true);
            } else {
                console.error("Error:", response.status);
                setSnackbarMessage("Failed to save user. Please try again.");
                setSnackbarSeverity("error");
                setSnackbarOpen(true);
            }
        } catch (error) {
            console.error("Error:", error);
            setSnackbarMessage("An error occurred while saving user data. Please try again.");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        }
    };
    
    
    // Helper function to fetch updated table data
    const fetchUpdatedTableData = async () => {
        try {
            const response = await fetch(API.getUserConfigurationCard, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
    
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            } else {
                const result = await response.json();
                console.log("Card response -", result.data.employees);
    
                // Assuming `userData` is the field with card data
                if (result.status && result.data.employees) {
                    setTableData(result.data.employees);
                }
            }
        } catch (error) {
            console.error("Error fetching card data:", error);
        }
    };
    

    
    const fetchUpdatedCardData = async () => {
        try {
            const response = await fetch(API.getUserConfigurationCard, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
    
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            } else {
                const result = await response.json();
                console.log("Card response -", result.data.employees);
    
                // Assuming `userData` is the field with card data
                if (result.status) {
                    setCardData(result.data.userData);
                }
            }
        } catch (error) {
            console.error("Error fetching card data:", error);
        }
    };





    const handleClose = () => {
        setOpen(false);
        setName("");
        setEmail("");
        setDesignation("");
        setReportingManager("");
        setPassword("");
        // setSelectedFile(null);
        setIsEditing(false);
        setSelectedRow(null);
        setSnackbarOpen(false);
        setMobile("");

    };

    useEffect(() => {
        const fetchCardData = async () => {
            try {
                const response = await fetch(API.getUserConfigurationCard, {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                } else {
                    const result = await response.json();
                    console.log("card response - ", result.data.userData);

                    // Assuming `userData` is the field with card data
                    if (result.status && result.data.userData) {
                        setCardData(result.data.userData);
                        // Find userLicense and currentUser after data is fetched
                        const userLicense = result.data.userData.find((item) => item.text === "User Licenses")?.value;
                        const currentUser = result.data.userData.find((item) => item.text === "Current Users")?.value;

                        // Disable the button if userLicense equals currentUser
                        setIsButtonDisabled(currentUser >= userLicense);
                    }
                }
            } catch (error) {
                console.log("Error fetching card data:", error);
            } finally {
                setLoading(false); // Set loading to false after the fetch is complete
            }
        };

        const fetchUserData = async () => {
            try {
                const response = await fetch(API.getUserConfigurationModal, {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                });

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                } else {
                    const result = await response.json();
                    console.log('card response - ', result.data.userData);

                    // Assuming `userData` is the field with card data
                    if (result.status && result.data) {
                        setDesignationOptions(result.data.designationOptions);
                        setReportingManagerOptions(result.data.reportingManagerOptions);
                        
                    }

                }
            } catch (error) {
                console.log('Error fetching card data:', error);
            }
        };



        fetchCardData();
        fetchUserData();
    }, []);

    const handleOpen = () => {
        setOpen(true);
    };



    return (
        <>

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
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


            <Box sx={{ display: "flex", flexDirection: "row", gap: "20px", mt: "20px", justifyContent: "center" }}>
                {/* User License Box */}
                <Box
                    sx={{
                        minHeight: "100px",
                        width: "20%",
                        backgroundColor: "#F1F0E8",
                        borderRadius: "10px",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        boxShadow: "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Typography sx={{ fontSize: "25px" }}>User License</Typography>
                        <LocalPoliceIcon sx={{ fontSize: "35px" }} />
                    </Box>
                    {cardData.length === 0 && <CircularProgress />}
                    <Typography sx={{ fontSize: '25px' }}>{cardData[0]?.value}</Typography>
                </Box>

                {/* Current Users Box */}
                <Box
                    sx={{
                        minHeight: "100px",
                        width: "20%",
                        backgroundColor: "#F1F0E8",
                        color: "black",
                        borderRadius: "10px",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        boxShadow: "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Typography sx={{ fontSize: "25px" }}>Current Users</Typography>
                        <PeopleIcon sx={{ fontSize: "35px", color: "green" }} />
                    </Box>
                    {cardData.length === 0 && <CircularProgress />}
                    <Typography sx={{ fontSize: '25px' }}>{cardData[1]?.value}</Typography>
                </Box>

                {/* Inactive Users Box */}
                <Box
                    sx={{
                        minHeight: "100px",
                        width: "20%",
                        backgroundColor: "#F1F0E8",
                        color: "black",
                        borderRadius: "10px",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        boxShadow: "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px;",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <Typography sx={{ fontSize: "25px" }}>Inactive Users</Typography>
                        <PersonOffIcon sx={{ fontSize: "35px", color: "red"  }} />
                    </Box>
                    {cardData.length === 0 && <CircularProgress />}
                    <Typography sx={{ fontSize: '25px' }}>{cardData[2]?.value}</Typography>
                </Box>
                <Box>

                </Box>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "end" }}>
                <Tooltip
                    sx={{ mt: "20px" }}
                    title={
                        isButtonDisabled ? "You have reached Your limit! Contact Uponly to add more users" : ""
                    } // Show message when disabled
                    placement="top" // Tooltip appears on top
                    arrow // Adds an arrow to the tooltip
                >
                    <span style={{ display: "inline-block" }}>
                        <Button
                            variant="contained"
                            disabled={isButtonDisabled} // Disable the button conditionally
                            sx={{
                                height: "50px",
                                borderRadius: "10px",
                                backgroundColor: isButtonDisabled ? "#d3d3d3" : "#6E76E5", // Adjust background color when disabled
                                color: "white",
                                "&:hover": {
                                    backgroundColor: isButtonDisabled
                                        ? "#d3d3d3"
                                        : "#5A62D6", // Adjust hover color
                                },
                            }}
                            onClick={handleOpen} // Call handleOpen when button is clicked
                        >
                            Create New User
                        </Button>
                    </span>
                </Tooltip>
            </Box>



            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >

                <Box
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: 500, // Set the width of the modal
                        height: 'auto', // Set the height of the modal
                        bgcolor: "background.paper",
                        boxShadow: 24,
                        p: 4,
                        borderRadius: "8px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between", // Optional for aligning content inside
                        borderTop: "10px solid #6E76E5",
                        borderRadius: "10px",
                    }}
                >

                    {isEditing ? (<Box sx={{ display: "flex", justifyContent: "space-between", flexDirection: "row", alignItems: "center" }}>

                        <Typography id="modal-modal-title" variant="h6" fontWeight={'bold'}>
                            Edit User Details : {
                                selectedRow.id}    </Typography>

                        
                           
<img src={`${API.profileImgPath}${selectedRow.image}`}  height={"80px"} width={"80px"}/>
                       
                        
                    </Box>) : <Typography id="modal-modal-title" variant="h6" fontWeight={'bold'}>
                        Add New User
                    </Typography>}
                    <Stack spacing={2} display={"flex"} mt={2}>
                        {/* Add your form fields here */}
                        <Box
                            display={"flex"}
                            flexDirection={"row"}
                            justifyContent={"space-between"}
                            gap={"20px"} // Adds spacing between the items
                        >
                            <TextField

                                id="outlined-basic"
                                label="Name"
                                variant="outlined"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                fullWidth // Ensures responsive width
                            />

<TextField
                                id="outlined-basic"
                                label="Mobile No"
                                variant="outlined"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                fullWidth // Ensures responsive width
                            />
                           
                        </Box>
                    </Stack>




                    <Stack spacing={2} display={"flex"} mt={2}>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 2 // Adds spacing between the items
                            }}
                        >

                           


                          
                        </Box>

                        <TextField
                                id="outlined-basic"
                                label="Email Id"
                                variant="outlined"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                fullWidth // Ensures responsive width
                            />

                        <FormControl sx={{ width: '100%' }} variant="outlined">
                            <InputLabel htmlFor="outlined-adornment-password" >Password</InputLabel>
                            <OutlinedInput
                                id="outlined-adornment-password"
                                type={showPassword ? 'text' : 'password'}
                                value={password} onChange={(e) => setPassword(e.target.value)}
                                endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label={
                                                showPassword ? 'hide the password' : 'display the password'
                                            }
                                            onClick={handleClickShowPassword}
                                            onMouseDown={handleMouseDownPassword}
                                            onMouseUp={handleMouseUpPassword}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                }
                                label="Password"
                            />
                        </FormControl>
                      
                   

                      
                        {/* Designation Dropdown */}
                        <FormControl fullWidth>
                            <InputLabel id="designation-label">Designation</InputLabel>
                            <Select
                                labelId="designation-label"
                                id="designation-select"
                                value={designation}
                                label="Designation"
                                onChange={handleDesignationChange}
                            >
                                {
                                    designationOptions.map((option) => (
                                        <MenuItem value={option} key={option}>{option}</MenuItem>
                                    ))
                                }


                            </Select>
                        </FormControl>

                        {/* Reporting Manager Dropdown */}
                        <FormControl fullWidth>
                            <InputLabel id="reporting-manager-label">Reporting Manager</InputLabel>
                            <Select
                                labelId="reporting-manager-label"
                                id="reporting-manager-select"
                                value={reportingManager}
                                label="Reporting Manager"
                                onChange={handleReportingManagerChange}
                            >
                                {
                                    reportingManagerOptions.map((option) => (
                                        <MenuItem value={option.id} key={option.id}>{option.ename}</MenuItem>
                                    ))
                                }
                            </Select>
                        </FormControl>


                    </Stack>

                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Button
                            onClick={handleClose}
                            sx={{
                                mt: 2,
                                color: "white",
                                bgcolor: "#6E76E5",
                            }}
                        >
                            Close
                        </Button>
                        <Button
                            onClick={handleSave}
                            sx={{
                                mt: 2,
                                color: "white",
                                bgcolor: "#6E76E5",
                            }}
                        >

                            Save
                        </Button>
                    </Box>

                </Box>
            </Modal>

        </>
    );
}