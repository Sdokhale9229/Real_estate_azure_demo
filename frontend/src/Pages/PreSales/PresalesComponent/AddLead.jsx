import React, { useEffect, useState } from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import { Box, Button, Checkbox, FormControlLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, FormControl, FormLabel, Modal, Input } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
// import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import { theme } from "../../../common_component/Theme";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
// import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";

// import CloudUploadIcon from "@mui/icons-material/CloudUpload";

import { exportExcel } from "../../../common_component/ExportExcel"
import FilterData from "../../../common_component/FilterData";

export default function Camapaign() {

  const [selectAll, setSelectAll] = useState(false)

  const handleSelectToogle = () => {
    setSelectAll(!selectAll)
  }







  const [labelsLeadListDetails, setLabelsLeadListDetails] = React.useState({});
  const [typesLeadListDetails, setTypesLeadListDetails] = React.useState({});
  const [isLoading, setIsLoading] = React.useState(true);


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
          lead_id: "varchar(128)",
          lead_fname: "varchar(256)",
          lead_lname: "varchar(256)",
          mobile_no: "varchar(256)",
          email_id: "varchar(256)",
          dob: "date",
          assigned_to: "varchar(128)",
          assigned_by: "varchar(128)",
          lead_nodule: "varchar(128)",
          channel: "varchar(128)",
          lead_entry_date: "datetime",
          lead_last_update_date: "datetime",
        },
        other_details: {
          lead_id: "varchar(128)",
          lead_fname: "varchar(256)",
          lead_lname: "varchar(256)",
          mobile_no: "varchar(256)",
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
            display={"flex"}
            justifyContent={"space-between"}
            padding={"15px"}
            margin={"5px"}
          >
     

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
            </Box>
          
        </Box>


        <Box
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          borderRadius={"8px"}
          marginTop={"10px"}
          bgcolor={'#fff'}
        >

        </Box>

      </Box>
     
    </DashboardLayout>
  );
}




