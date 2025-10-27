import React, { useEffect, useState } from "react";
import {
    Paper,
    Table as MuiTable,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    IconButton,
    Avatar,
} from "@mui/material";
import { Box, Stack } from "@mui/system";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useModalContext } from "./ModalContext";
import API from '../../../../call_api/BaseURL'
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
const Table = () => {
   

   
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState("success");
 

    const { 
        selectedRow, 
        setSelectedRow, 
        isEditing, 
        setIsEditing, 
        open, 
        setOpen,
        tableData, setTableData,
        cardData, setCardData

    } = useModalContext();
    

    const handleEditClick = (user) => {
        console.log("THis is the user",user);
        setSelectedRow(user);
        setIsEditing(true);
        setOpen(true);
    };
    



    // console.log('id-',selectedRow)

    const encyptPassword = (password) =>{
        return '*'.repeat(password.length);
    }


    const handleDeleteClick = async (emp_id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this user?",);

        if (!confirmDelete) {
            return; // Exit if the user cancels the deletion
        }
        try {
          const response = await fetch(API.deleteUser, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ emp_id }),
          });
    
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
            
             
          } else {
            const result = await response.json();
            console.log("card response - ", result);
               // Fetch the updated table data after successful user addition/edit
               await fetchUpdatedTableData();
               await fetchUpdatedCardData();
            setSnackbarMessage("User deleted successfully!");
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
            // window.location.reload();
          }
        } catch (error) {
          console.error("Error deleting user:", error);
          setSnackbarMessage("Failed to delete user. Please try again.");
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
    
      const handleSnackbarClose = () => {
        setSnackbarOpen(false);
      };

        useEffect(() => {
            const fetchTableData = async () => {
                try {
                    const response = await fetch(API.getUserConfigurationCard, {
                        method: "GET",
                        headers: { "Content-Type": "application/json" },
                    });
        
                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    } else {
                        const result = await response.json();
                        console.log('card response - ', result.data.employees);
                        
                        // Assuming `userData` is the field with card data
                        if (result.status && result.data.employees) {
                            setTableData(result.data.employees);
                        }
    
                    }
                } catch (error) {
                    console.log('Error fetching card data:', error);
                }
            };
        
            fetchTableData();
        }, []);


    
        


    return (
        <>
        {
            tableData.length === 0 ? (
               <NoDataAvailable/>
            ) : (
               <TableContainer
                component={Paper}
                sx={{
                    marginTop: "20px",
                    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
                    pb: "0.5rem",
                }}
            >
                <MuiTable>
                    <TableHead>
                        <TableRow
                            sx={{
                                backgroundColor: "#6E76E5",
                                borderBottom: "5px solid #ddd",
                            }}
                        >
                            <TableCell sx={{ color: "white", borderRight: "1px solid #ddd", fontSize: "16px" }}>
                                User id
                            </TableCell>
                            
                            <TableCell sx={{ color: "white", borderRight: "1px solid #ddd", fontSize: "16px" }}>
                                Photo
                            </TableCell> <TableCell sx={{ color: "white", borderRight: "1px solid #ddd", fontSize: "16px" }}>
                                Created
                            </TableCell> 
                            <TableCell sx={{ color: "white", borderRight: "1px solid #ddd", fontSize: "16px" }}>
                                Username
                            </TableCell>
                            <TableCell sx={{ color: "white", borderRight: "1px solid #ddd", fontSize: "16px" }}>
                               Email
                            </TableCell>
                            <TableCell sx={{ color: "white", borderRight: "1px solid #ddd", fontSize: "16px" }}>
                                Password
                            </TableCell><TableCell sx={{ color: "white", borderRight: "1px solid #ddd", fontSize: "16px" }}>
                            Designation
                            </TableCell>
                            <TableCell sx={{ color: "white", borderRight: "1px solid #ddd", fontSize: "16px" }}>
                                Reporting Manager
                            </TableCell>

                           
                            <TableCell
                                sx={{
                                    color: "white",
                                    borderRight: "1px solid #ddd",
                                    textAlign: "center",
                                    fontSize: "16px"
                                }}
                            >
                                Action
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {tableData.map((user, index) => (
                            <TableRow
                                key={index}
                                sx={{
                                    backgroundColor: index % 2 === 0 ? "white" : "#F1F2FF",
                                    height: "auto", // Allows flexibility
                                }}
                                marginTop={"10px"}
                            >

                                <TableCell
                                    sx={{
                                        borderRight: "1px solid #ddd",
                                        textWrap: "nowrap",
                                        fontSize: "16px"
                                    }}
                                >
                                    {user.id || "-"}
                                </TableCell>
                                <TableCell
                                    sx={{ borderRight: "1px solid #ddd", textWrap: "nowrap", fontSize: "16px"}}
                                >
<Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}> 
    <Avatar 
        src={`${API.profileImgPath}${user.image}`} 
        sx={{ width: 50, height: 50 }} 
    />
</Box>
                                   
                                 
                                </TableCell>
                                <TableCell
                                    sx={{ borderRight: "1px solid #ddd", textWrap: "nowrap", fontSize: "16px" }}
                                >
                                    {user.created || "-"}
                                </TableCell>
                                <TableCell
                                    sx={{
                                        borderRight: "1px solid #ddd",
                                        textWrap: "nowrap",
                                        fontSize: "16px"
                                    }}
                                >
                                    {user.userName || "-"}
                                </TableCell>
                                <TableCell
                                    sx={{
                                        borderRight: "1px solid #ddd",
                                        minWidth: "100px",
                                        cursor: "pointer",
                                        fontSize: "16px"
                                    }}

                                >
                                    {user.email || "-"}
                                </TableCell>

                                <TableCell
                                    sx={{
                                        borderRight: "1px solid #ddd",
                                        textWrap: "nowrap",
                                        fontSize: "16px"
                                    }}
                                >
                                    {encyptPassword(user.password) || "-"}
                                </TableCell>

                                <TableCell
                                    sx={{
                                        borderRight: "1px solid #ddd",
                                        textWrap: "nowrap",
                                        fontSize: "16px"
                                    }}
                                >
                                    {user.designation || "-"}
                                </TableCell>


                              
                                <TableCell
                                    sx={{
                                        borderRight: "1px solid #ddd",
                                        textWrap: "nowrap",
                                        fontSize: "16px"
                                    }}
                                >
                                    {user.reportingManager || "-"}
                                </TableCell>

                                <TableCell sx={{ borderRight: "1px solid #ddd", fontSize: "16px" }}>
                                    <Stack direction={"row"} spacing={1} justifyContent={"center"}>

                                        <Button
                                            variant="outlined"
                                            sx={{
                                                borderRadius: "50%",
                                                minWidth: "40px",
                                                padding: "5px",
                                            }}

                                        >
                                            {" "}
                                            <IconButton sx={{ color: "green" }} onClick={() => handleEditClick(user)}>
                                                <EditIcon sx={{ color: "black" }} />
                                            </IconButton>
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            sx={{
                                                borderRadius: "50%",
                                                minWidth: "40px",
                                                padding: "5px",
                                            }}

                                        >
                                            {" "}
                                            <IconButton sx={{ color: "green" }} onClick={() => handleDeleteClick(user.id)}>
                                                <DeleteIcon sx={{ color: "red" }} />
                                            </IconButton>
                                        </Button>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </MuiTable>
            </TableContainer>

            
            
            )
        }
           {/* Snackbar for feedback */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbarSeverity} sx={{ width: "100%" }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
        </>
    );
};

export default Table;