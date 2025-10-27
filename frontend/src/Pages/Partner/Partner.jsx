import React, { useEffect, useState } from "react";
import DashboardLayout from "../../component/DashboardLayout";
import { Box, Button, Checkbox, FormControlLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, FormControl, FormLabel, Modal, Input } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
// import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import { theme } from "../../common_component/Theme";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
// import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
// import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { exportExcel } from "../../common_component/ExportExcel"
import FilterData from "../../common_component/FilterData";


export default function Partner() {

    const [selectAll, setSelectAll] = useState(false)

    const handleSelectToogle = () => {
        setSelectAll(!selectAll)
    }

    const leadeHead = [
        {
            "Partner Id": 11234,
            Created: "11-jul-2024",
            Name: "Rahul Sharma",
            "Mobile No": "9812345678",
            City: "Mumbai",
            Status: "Active"

        },
        {
            "Partner Id": 11235,
            Created: "12-jul-2024",
            Name: "Priya Gupta",
            "Mobile No": "9823456789",
            City: "Delhi",
            Status: "Active"
        },
        {
            "Partner Id": 11236,
            Created: "13-jul-2024",
            Name: "Amit Verma",
            "Mobile No": "9834567890",
            City: "Chennai",
            Status: "Pending"
        },
        {
            "Partner Id": 11237,
            Created: "14-jul-2024",
            Name: "Neha Singh",
            "Mobile No": "9845678901",
            City: "Kolkata",
            Status: "Disabled"
        },
        {
            "Partner Id": 11238,
            Created: "15-jul-2024",
            Name: "Sanjay Kumar",
            "Mobile No": "9856789012",
            City: "Pune",
            Status: "Disabled"
        },
        {
            "Partner Id": 11239,
            Created: "16-jul-2024",
            Name: "Anita Mehta",
            "Mobile No": "9867890123",
            City: "Hyderabad",
            Status: "Active"
        },
        {
            "Partner Id": 11240,
            Created: "17-jul-2024",
            Name: "Vikas Joshi",
            "Mobile No": "9878901234",
            City: "Ahmedabad",
            Status: "Active"
        },
        {
            "Partner Id": 11241,
            Created: "18-jul-2024",
            Name: "Pooja Agarwal",
            "Mobile No": "9889012345",
            City: "Jaipur",
            Status: "Active"
        }
    ];


    const [AddOpen, setAddOpen] = React.useState(false);
    const handleAddOpen = () => setAddOpen(true);
    const handleAddClose = () => setAddOpen(false);

    const [addLeadListDetails, setAddLeadListDetails] = React.useState({});
    const [labelsLeadListDetails, setLabelsLeadListDetails] = React.useState({});
    const [typesLeadListDetails, setTypesLeadListDetails] = React.useState({});
    const [isLoading, setIsLoading] = React.useState(true);

    const [addOtherDetails, setAddOtherDetails] = React.useState({});
    const [labelsOtherDetails, setLabelsOtherDetails] = React.useState({});
    const [typesOtherDetails, setTypesOtherDetails] = React.useState({});

    const addLeadsApiCall = async () => {
        // Simulate an API call with a static response
        const response = {
            status: true,
            statusCode: 200,
            message: "Lead form structure fetched successfully.",
            data: {
                leadlist_details: {
                    Partner_id: "varchar(128)",
                    Partner_fname: "varchar(256)",
                    Partner_lname: "varchar(256)",
                    mobile_no: "varchar(256)",
                    email_id: "varchar(256)",
                    channel: "varchar(128)",
                    partner_entry_date: "datetime",
                },
                other_details: {
                    partner_city: "varchar(256)",
                    partner_status: "varchar(256)",
                    // email_id: "varchar(256)",
                    // dob: "date",
                    // assigned_to: "varchar(128)",
                    // assigned_by: "varchar(128)",
                    // lead_nodule: "varchar(128)",
                    // channel: "varchar(128)",
                    // lead_entry_date: "datetime",
                    // lead_last_update_date: "datetime",
                },
            },
        };

        try {
            // const response = await post(API.addLeadsForm, {
            //   action: "fetchFormFields",
            //   module_name: "leads"
            // });

            // Extract data and labels from the response
            const dataLeadListDetails = response.data.leadlist_details;
            const initialFormDataLeadListDetails = {};
            const fieldLabelsLeadListDetails = {};
            const fieldTypesLeadListDetails = {};

            const dataOtherDetails = response.data.other_details;
            const initialFormDataOtherDetails = {};
            const fieldLabelsOtherDetails = {};
            const fieldTypesOtherDetails = {};

            Object.keys(dataLeadListDetails).forEach((key) => {
                initialFormDataLeadListDetails[key] = "";
                fieldLabelsLeadListDetails[key] = key
                    .replace(/_/g, " ")
                    .replace(/\b\w/g, (l) => l.toUpperCase());
                fieldTypesLeadListDetails[key] = dataLeadListDetails[key];
            });

            Object.keys(dataOtherDetails).forEach((key) => {
                initialFormDataOtherDetails[key] = "";
                fieldLabelsOtherDetails[key] = key
                    .replace(/_/g, " ")
                    .replace(/\b\w/g, (l) => l.toUpperCase());
                fieldTypesOtherDetails[key] = dataOtherDetails[key];
            });

            setAddLeadListDetails(initialFormDataLeadListDetails);
            setLabelsLeadListDetails(fieldLabelsLeadListDetails);
            setTypesLeadListDetails(fieldTypesLeadListDetails);

            setAddOtherDetails(initialFormDataOtherDetails);
            setLabelsOtherDetails(fieldLabelsOtherDetails);
            setTypesOtherDetails(fieldTypesOtherDetails);

            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const [drawerOpen, setDrawerOpen] = useState(false);
    const toggleDrawer = (open) => () => {
        setDrawerOpen(open);
    };


    const [filteredLeads, setFilteredLeads] = useState([]);

    useEffect(() => {
        setFilteredLeads(leadeHead);
        addLeadsApiCall();
    }, []);

    const handleLeadListDetailChange = (e) => {
        const { name, value } = e.target;
        setAddLeadListDetails((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleOtherDetailsChange = (e) => {
        const { name, value } = e.target;
        setAddOtherDetails((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };



    const getInputType = (sqlType) => {
        if (!sqlType) {
            return "text";
        }
        if (sqlType.startsWith("varchar")) {
            return "text";
        } else if (sqlType === "date") {
            return "date";
        } else if (sqlType === "datetime") {
            return "datetime-local";
        } else if (sqlType === "int(11)") {
            return "number";
        }
        return "text";
    };


    return (
        <DashboardLayout>
            <Box >
                <Box
                    width={"100%"}
                    boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                    borderRadius={"8px"}
                    bgcolor={'#fff'}
                >
                    <Box
                        display={"flex"}
                        justifyContent={"space-between"}
                        padding={"15px"}
                        margin={"5px"}
                    >
                        <Box fontFamily={"sans-serif"}>
                            <Typography variant="h5" fontWeight={"600"} fontSize={"25px"}>
                                Partner
                            </Typography>
                            <Typography
                                fontSize={"12px"}
                                color={"#858585"}
                                fontWeight={"600"}
                            >
                                Manage Partners and Details with Ease Here
                            </Typography>
                        </Box>
                        <Box gap={"8px"}>
                            <Button
                                sx={{
                                    backgroundColor: "#F3F4FF",
                                    color: "#000000",
                                    border: "0.2px solid black",
                                    marginRight: "18px",
                                }}
                                onClick={handleAddOpen}
                            >
                                Add <AddIcon />
                            </Button>
                            <Button
                                sx={{
                                    backgroundColor: "#6E76E5",
                                    color: "#fff",
                                    ":hover": { backgroundColor: "#5862e1" },
                                }}
                                onClick={() => exportExcel({ data: leadeHead, filename: 'partner_details' })}

                            >
                                Export{" "}
                                <SystemUpdateAltIcon
                                    sx={{ marginLeft: "5px", fontSize: "20px" }}
                                />
                            </Button>
                        </Box>
                    </Box>
                </Box>


                <Box
                    boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                    borderRadius={"8px"}
                    marginTop={"10px"}
                    bgcolor={'#fff'}

                >
                    <Box
                        display={"flex"}
                        justifyContent={"space-between"}
                        padding={"15px"}
                        // boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
                        borderRadius={"8px"}
                        marginTop={"10px"}
                    >
                        <Box fontFamily={"sans-serif"}>
                            <Typography fontSize={"25px"} fontWeight={"600"}>
                                Partner Details
                            </Typography>
                            <Typography
                                fontSize={"18px"}
                                fontWeight={"600"}
                                color={"#858585"}
                            >
                                Total Partners - {filteredLeads.length}
                            </Typography>
                        </Box>
                        <Box>
                            <FormControlLabel
                                control={<Checkbox />}
                                label="Select All"
                                onClick={handleSelectToogle}
                            />
                            <Button
                                sx={{
                                    background: "#F3F4FF",
                                    color: "#000",
                                    border: "0.2px solid #000",
                                    marginRight: "15px",
                                }}
                                onClick={toggleDrawer(true)}
                            >
                                <FilterAltIcon /> Filter
                            </Button>

                            <FilterData
                                drawerOpen={drawerOpen}
                                toggleDrawer={toggleDrawer}
                                setFilteredLeads={setFilteredLeads}
                                setDrawerOpen={setDrawerOpen}
                                leadeHead={leadeHead}
                            />

                        </Box>
                    </Box>
                    <TableContainer
                        sx={{
                            overflowX: "auto",
                            overflowY: "auto",
                            height: "60vh",
                            "&::-webkit-scrollbar": {
                                width: "8px",
                            },
                            "&::-webkit-scrollbar-thumb": {
                                backgroundColor: theme.background,
                                borderRadius: "8px",
                            },
                            "&::-webkit-scrollbar-track": {
                                backgroundColor: "#f1f1f1",
                            },


                        }}
                    >
                        <Table>
                            <TableHead sx={{ whiteSpace: "nowrap" }}>
                                <TableRow>
                                    {Object.keys(leadeHead[0]).map((header, index) => (
                                        <TableCell key={index}
                                            sx={{
                                                fontSize: '14px',
                                                fontWeight: '600',
                                                color: '#858585',
                                                textAlign: 'center'

                                            }}
                                        >
                                            {header}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {leadeHead.map((lead, index) => (
                                    <TableRow key={index} border={"0.1px solid #000"}>
                                        {Object.entries(lead).map(([key, value], ind) => (
                                            <TableCell
                                                key={ind}
                                                sx={{
                                                    width: key === "Latest Remark" ? "150px" : 0,
                                                    flexWrap: key === "Latest Remark" ? "wrap" : "",
                                                    fontSize: '14px',
                                                    fontWeight: '600',
                                                    color: '#000',
                                                    textAlign: 'center'
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        bgcolor:
                                                            key === "Status" && value === "Active"
                                                                ? "#37CD2A"
                                                                : key === "Status" && value === "Disabled"
                                                                    ? "#FF0000"
                                                                    : key === "Status" && value === "Pending"
                                                                        ? "#FFD41D"
                                                                        : "inherit",

                                                        color: key === "Status" ? "white" : "",
                                                        display: key === "Status" ? "" : "",
                                                        justifyContent: key === "Status" ? "center" : "",
                                                        alignItems: key === "Status" ? "center" : "",
                                                        borderRadius: key === "Status" ? "8px" : "",
                                                        p: key === "Status" ? "4px" : "",

                                                        // whiteSpace:
                                                        //     key === "Latest Remark" ? "" : "nowrap",
                                                    }}
                                                >
                                                    {key === "Status" ? (
                                                        <FiberManualRecordIcon
                                                            fontSize="8px"
                                                            sx={{ paddingRight: 1 }}
                                                        />
                                                    ) : (
                                                        ""
                                                    )}
                                                    {key === "Partner Id" && selectAll ? (
                                                        <Checkbox defaultChecked={true} />
                                                    ) : (
                                                        ""
                                                    )}

                                                    {value}
                                                </Box>
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Box
                        display={"flex"}
                        justifyContent={"space-between"}
                        padding={"15px"}
                    >
                        <Box>
                            <Typography>01 Page of 30</Typography>
                        </Box>
                        <Box>
                            <Button>
                                <ArrowBackIosNewIcon />
                            </Button>

                            <Button>01</Button>
                            <Button>02</Button>
                            <Button>03</Button>
                            <Button>...</Button>
                            <Button>30</Button>
                            <Button>
                                <ArrowForwardIosIcon />
                            </Button>
                        </Box>
                    </Box>
                </Box>

            </Box>

            <Modal open={AddOpen}>
                <Box
                    // main box wich contains the entire model
                    sx={{
                        position: "absolute",
                        // top: "55%",
                        // left: "60%",
                        top: {
                            xs: "50%", // 0px - 600px
                            sm: "50%", // 600px - 960px
                            md: "50%", // 960px - 1280px
                            lg: "52%", // 1280px - 1920px
                            xl: "55%", // 1920px and up
                        },
                        left: {
                            xs: "50%", // 0px - 600px
                            sm: "50%", // 600px - 960px
                            md: "50%", // 960px - 1280px
                            lg: "52%", // 1280px - 1920px
                            xl: "60%", // 1920px and up
                        },
                        transform: "translate(-50%, -50%)",
                        width: "70%",
                        height: "70%", // Adjust height as needed
                        maxHeight: "80%", // Limit maximum height if necessary
                        bgcolor: "#FFFFFF",
                        border: "1px solid #6E76E5",
                        borderTop: "10px solid #6E76E5",
                        borderRadius: "15px 15px 5px 5px",
                        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
                        display: "flex",
                        flexDirection: "column"

                    }}
                >
                    {/* add leads form text and close icon */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            bgcolor: "#F3F4FF",
                            p: 1,
                        }}
                    >
                        <Typography
                            sx={{
                                textAlign: "center",
                                fontSize: "18px",
                                fontWeight: "500",
                                color: "#000000",
                            }}
                        >
                            Add Partner Form
                        </Typography>
                        <Box
                            sx={{
                                cursor: "pointer",
                            }}
                            onClick={handleAddClose}
                        >
                            <HighlightOffIcon />
                        </Box>
                    </Box>
                    {/* form control and accordian */}
                    <Box sx={{
                        flex: 1, overflowY: "auto", "&::-webkit-scrollbar": {
                            width: "8px",
                            // display: 'none'
                        }, "&::-webkit-scrollbar-thumb": {
                            backgroundColor: "#888",
                            borderRadius: "8px",
                        }, "&::-webkit-scrollbar-track": {
                            backgroundColor: "#f1f1f1",
                        }, p: 2
                    }}>
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
                                gap: "8px",
                            }}
                        >
                            {Object.keys(addLeadListDetails).map((key_1) => (
                                <FormControl key={`lead-${key_1}`} sx={{ display: "flex", flexDirection: "column" }}>
                                    <FormLabel
                                        sx={{
                                            color: "black",
                                            fontSize: "14px",
                                            fontWeight: "600",
                                            fontFamily: "Montserrat, sans-serif",
                                        }}
                                    >
                                        {labelsLeadListDetails[key_1]}:
                                    </FormLabel>
                                    <Input
                                        type={getInputType(typesLeadListDetails[key_1])}
                                        placeholder={`Enter ${labelsLeadListDetails[key_1]}`}
                                        name={key_1}
                                        value={addLeadListDetails[key_1]}
                                        onChange={handleLeadListDetailChange}
                                        sx={{
                                            padding: "4px",
                                            borderRadius: "4px",
                                            border: "0.5px solid #6b6b6b",
                                        }}
                                    />
                                </FormControl>
                            ))}
                        </Box>

                        <Accordion sx={{ mt: 2 }}>
                            <AccordionSummary
                                sx={{ bgcolor: "#F3F4FF" }}
                                expandIcon={<ArrowDropDownIcon />}
                                aria-controls="panel2-content"
                                id="panel2-header"
                            >
                                <Typography sx={{ color: "#000000" }}>Other Details</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
                                        gap: "8px",
                                    }}
                                >
                                    {Object.keys(addOtherDetails).map((key_2) => (
                                        <FormControl key={`other-${key_2}`} sx={{ display: "flex", flexDirection: "column" }}>
                                            <FormLabel
                                                sx={{
                                                    color: "black",
                                                    fontSize: "14px",
                                                    fontWeight: "600",
                                                    fontFamily: "Montserrat, sans-serif",
                                                }}
                                            >
                                                {labelsOtherDetails[key_2]}:
                                            </FormLabel>
                                            <Input
                                                type={getInputType(typesOtherDetails[key_2])}
                                                placeholder={`Enter ${labelsOtherDetails[key_2]}`}
                                                name={key_2}
                                                value={addOtherDetails[key_2]}
                                                onChange={handleOtherDetailsChange}
                                                sx={{
                                                    padding: "4px",
                                                    borderRadius: "4px",
                                                    border: "0.5px solid #6b6b6b",
                                                }}
                                            />
                                        </FormControl>
                                    ))}
                                </Box>
                            </AccordionDetails>
                        </Accordion>
                    </Box>
                    {/* submit button  */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            borderTop: "1px solid #ccc",
                            p: 2,
                        }}
                    >
                        <Button
                            type="submit"
                            sx={{
                                bgcolor: "#6E76E5",
                                color: "#fff",
                                width: "25%",
                                "&:hover": {
                                    bgcolor: "#5c66c1",
                                },
                            }}
                        >
                            Submit
                        </Button>
                    </Box>
                </Box>
            </Modal>
        </DashboardLayout>
    );
}
