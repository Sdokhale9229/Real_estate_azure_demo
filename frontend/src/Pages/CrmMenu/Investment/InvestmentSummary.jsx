import React, { useEffect, useLayoutEffect, useState } from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  TextField,
  MenuItem,
  Select,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stepper,
  Step,
  StepLabel,
  Stack,
  FormControl,
  FormLabel,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  IconButton,
  DialogContent,
} from "@mui/material";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import EditIcon from "@mui/icons-material/Edit";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import DateRangeIcon from "@mui/icons-material/DateRange";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MaleIcon from "@mui/icons-material/Male";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import LockIcon from "@mui/icons-material/Lock";
import ProductionQuantityLimitsIcon from "@mui/icons-material/ProductionQuantityLimits";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { theme } from "../../../common_component/Theme";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { styled } from "@mui/material/styles";
import { crmAllDataFetch } from "../CrmApiController";
import { isManager, user } from "../../../common_component/CurrentUserDetails";
import { get, post } from "../../../call_api/Services";
import API from "../../../call_api/BaseURL";
import InvestmentStepper from "../Investment/InvestmentStepper";
import ApprovalDialog from "../components/ApprovalDialog";
import AskUser from "../components/AskUser";
import FlcModal from "../components/FlcModal";
import DynamicImageFormControl from "../components/DynamicImageFormControl";

export default function InvestmentSummary() {
  const urlParts = window.location.href.split("/");
  const lead_id = urlParts[urlParts.length - 1];
  const [crmDataFetchedInvestment, setCrmDataInvestment] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for the Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for the Snackbar severity
  const [selectedOption, setSelectedOption] = useState("QC Check");
  const [selectedOptionRtsLogin, setSelectedOptionRtslogin] =
    useState("RTS Post login");
  const [qcnotapprovedbutton, setQcNotApprovedButton] = useState(false);
  const [rtspostloginbutton, setRtsPostLoginButton] = useState(false);
  const [issuanceButton, setIssuanceButton] = useState(false);
  const [open, setOpen] = useState(false);
  const [openIssuance, setOpenIssuance] = useState(false);
  const [isModalOpenFls, setIsModalOpenFls] = useState(false);
  const [resetForm, setResetForm] = useState(false);
  const [RecordingfolderPath, setRecordingFolderPath] = useState(false);
  const [folderPath, setFolderPath] = useState(false);
  const [selectedImage, setSelectedImage] = useState(
    `${API.assetPath}assets/images/NoImageFound.jpg`
  );
  const [type, setType] = useState("");
  const [Imagesnew, setImagesnew] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenDocumentUploadModal, setIsOpenDocumentUploadModal] =
    useState(false);
  const [stepperdata, setStepperData] = useState();

  const crmData = async () => {
    const response = await crmAllDataFetch(user.emp_id, user.emp_code, lead_id);
    console.log(response.data?.investment_specific_data[0]);
    setCrmDataInvestment(response.data?.investment_specific_data[0]);
    setStepperData(response.data?.investment_specific_data[0]);
  };

  // console.log(stepperdata);

  const [documentImages, setDocumentImages] = useState({
    aadhar_front: "",
    aadhar_back: "",
    pan: "",
    cheque: "",
    ecsdoc: "",
    cpform: "",
    incomedoc: "",
    callrec: "",
    emailverify: "",
  });

  const updateImagePath = (type, path) => {
    setDocumentImages((prevState) => ({
      ...prevState,
      [type]: path,
    }));
  };
  const isPDF = (filePath) => {
    return filePath.toLowerCase().endsWith(".pdf");
  };

  const fetchDocumentFolder = async () => {
    const params = {
      type: "fetch_document_folder",
      clinvest_id: crmDataFetchedInvestment.clinvest_id,
      lead_id: lead_id,
      from_table: "clinvest",
    };
    console.log(params);
    // return;

    try {
      const response = await get(API.GetInvestmentRecord, params);
      const basePath = `${API.InvestmentDocUploadPath}${response.uploadFolder}/`;
      console.log(response);

      updateImagePath(
        "aadhar_back",
        `${basePath}${crmDataFetchedInvestment?.aadharb}`
      );
      updateImagePath(
        "aadhar_front",
        `${basePath}${crmDataFetchedInvestment?.aadhar}`
      );
      updateImagePath("pan", `${basePath}${crmDataFetchedInvestment?.pan}`);
      updateImagePath(
        "cheque",
        `${basePath}${crmDataFetchedInvestment?.cheque}`
      );
      updateImagePath(
        "ecsdoc",
        `${basePath}${crmDataFetchedInvestment?.ecsdoc}`
      );
      updateImagePath(
        "cpform",
        `${basePath}${crmDataFetchedInvestment?.cpform}`
      );
      updateImagePath(
        "incomedoc",
        `${basePath}${crmDataFetchedInvestment?.incomedoc}`
      );
      updateImagePath(
        "callrec",
        `${basePath}${crmDataFetchedInvestment?.callrec}`
      );
      updateImagePath(
        "emailverify",
        `${basePath}${crmDataFetchedInvestment?.emailverify}`
      );
      setFolderPath(`${API.InvestmentDocUploadPath}${response.uploadFolder}/`);
      setRecordingFolderPath(
        `${API.InvestmentDocUploadPath}${response.RecordingFolder}/`
      );
      console.log(
        `${API.InvestmentDocUploadPath}${response?.RecordingFolder}/${crmDataFetchedInvestment?.emailverify}`
      );
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      await crmData();
    };
    fetchData();
  }, []);

  function getImagePath(image) {
    return image === folderPath || image === RecordingfolderPath
      ? `${API.assetPath}assets/images/NoImageFound.jpg`
      : image;
  }
  const [otherDetails, setOtherDetails] = useState({
    companyName: "",
    nomineeName: "",
    nomineeRelation: "",
    frequency: "",
    tenure: "",
    approval: "",
  });

  useEffect(() => {
    if (crmDataFetchedInvestment) {
      setOtherDetails({
        companyName: crmDataFetchedInvestment.cname || "",
        nomineeName: crmDataFetchedInvestment.nominee || "",
        nomineeRelation: crmDataFetchedInvestment.nominee_relation || "",
        frequency: crmDataFetchedInvestment.moi || "",
        tenure: crmDataFetchedInvestment.tenure || "",
        approval: crmDataFetchedInvestment.approval || "",
      });
    }
  }, [crmDataFetchedInvestment]);

  const clientProfile = {
    Name: crmDataFetchedInvestment?.pname || "NA",
    Nominee: crmDataFetchedInvestment?.nominee || "NA",
    "Nominee Relation": crmDataFetchedInvestment?.nominee_relation || "NA",
    Roi: crmDataFetchedInvestment?.roi || "NA",
    Tenure: crmDataFetchedInvestment?.tenure || "NA",
    "Auto Renewal": crmDataFetchedInvestment?.auto_renewal || "NA",
    "Email Verify": crmDataFetchedInvestment?.emailverify || "NA",
    Approval: crmDataFetchedInvestment?.approval || "NA",
    "Approval Date": crmDataFetchedInvestment?.approval_date || "NA",
    Amount: crmDataFetchedInvestment?.amount || "NA",
    "Bank Name": crmDataFetchedInvestment?.bank_name || "NA",
    Product: crmDataFetchedInvestment?.service_name || "NA",
    "Sub-Product": crmDataFetchedInvestment?.subservice_name || "NA",
  };

  const fieldMapping = {
    Name: "pname",
    Nominee: "nominee",
    "Nominee Relation": "nominee_relation",
    Roi: "roi",
    Tenure: "tenure",
    "Auto Renewal": "auto_renewal",
    "Email Verify": "emailverify",
    Approval: "approval",
    "Approval Date": "approval_date",
    Amount: "amount",
    "Bank Name": "bank_name",
    Product: "service_name",
    "Sub-Product": "subservice_name",
  };

  const iconMap = {
    Name: (
      <AssignmentIndOutlinedIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Nominee: (
      <CallIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Nominee Relation": (
      <DateRangeIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Roi: (
      <MaleIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Tenure: (
      <EmailIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Auto Renewal": (
      <MonetizationOnIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Email Verify": (
      <LocationOnIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Approval: (
      <LocationOnIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Approval Date": (
      <LocationOnIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Amount: (
      <LockIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Bank Name": (
      <LockIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    Product: (
      <ProductionQuantityLimitsIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
    "Sub-Product": (
      <CategoryOutlinedIcon
        sx={{
          fontSize: {
            sm: "14px",
            md: "18px",
            lg: "20px",
            xl: "25px",
          },
        }}
      />
    ),
  };

  const [detailsType, setDetailsType] = useState(true);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const [editedFields, setEditedFields] = useState({
    ...crmDataFetchedInvestment,
  });

  const handleFieldChange = (field, value) => {
    setEditedFields((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleSaveClick = async () => {
    const updatedFields = { ...crmDataFetchedInvestment };

    Object.keys(editedFields).forEach((header) => {
      const dbField = fieldMapping[header]; // Get the actual db field name from the mapping
      if (dbField) {
        updatedFields[dbField] = editedFields[header];
      }
    });

    console.log("Updated Fields to Save:", updatedFields);
    // return;
    try {
      const response = await post(API.SearchHandler, updatedFields);
      console.log(response);

      if (response.message === "Record updated successfully.") {
        setSnackbarMessage(response.message);
        setSnackbarSeverity("success");
        await crmData();
      } else {
        setSnackbarMessage("Record Not Updated.");
        setSnackbarSeverity("error");
      }
      setSnackbarOpen(true);
    } catch (error) {
      console.log(error);
      setSnackbarMessage("An error occurred, please try again later.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleSelectChange = (event) => {
    const value = event.target.value;
    setSelectedOption(value);

    if (value === "Not Approved") {
      setOpen(true);
      setQcNotApprovedButton(true);
      setRtsPostLoginButton(false);
    }
    if (value === "Approved") {
      setQcNotApprovedButton(true);
    }
  };

  const handleSelectChangeRtsLogin = (event) => {
    const value = event.target.value;
    setSelectedOptionRtslogin(value);
    if (value === "Yes") {
      setOpen(true);
      setQcNotApprovedButton(false);
      setRtsPostLoginButton(true);
    }
    setRtsPostLoginButton(true);
  };

  const handleDialogClose = () => {
    setOpen(false);
    setOpenIssuance(false);
    setIssuanceButton(false);
    setQcNotApprovedButton(false);
    setRtsPostLoginButton(false);
  };

  const handleSelectChangeIssuanceModal = (event) => {
    const value = event.target.value;
    console.log(value);

    if (value == "Yes") {
      setOpenIssuance(true);
      setIssuanceButton(true);
    }
  };

  const handleSaveOtherDetails = async () => {
    let sumbitParams = {};
    if (qcnotapprovedbutton && selectedOption == "Approved") {
      sumbitParams = {
        type: "Qc_approved",
        clinvest_id: crmDataFetchedInvestment.clinvest_id,
        from_table: "clinvest",
      };
    }
    if (rtspostloginbutton && selectedOptionRtsLogin == "No") {
      sumbitParams = {
        type: "rts_after_login_no",
        clinvest_id: crmDataFetchedInvestment.clinvest_id,
        from_table: "clinvest",
      };
    }

    try {
      const response = await get(API.GetInvestmentRecord, sumbitParams);
      if (response.status == true) {
        setSnackbarMessage(response.message);
        setSnackbarSeverity("success");
      } else {
        setSnackbarMessage("Record Not Updated.");
        setSnackbarSeverity("error");
      }
      setSnackbarOpen(true);
    } catch (error) {
      console.log(error);
      setSnackbarMessage("An error occurred, please try again later.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleDialogSubmit = async (fieldValues, numFields) => {
    const reasons = fieldValues.map((input) => input);
    let paramsQcAndRts = {};
    if (qcnotapprovedbutton) {
      paramsQcAndRts = {
        type: "QC_not_approved",
        from_table: "clinvest",
        clinvest_id: crmDataFetchedInvestment.clinvest_id,
        rts_count: numFields,
        lead_id: lead_id,
        rts_1: reasons[0],
        rts_2: reasons[1],
        rts_3: reasons[2],
        rts_4: reasons[3],
        rts_5: reasons[4],
      };
    }
    if (rtspostloginbutton) {
      paramsQcAndRts = {
        type: "rts_after_login",
        from_table: "clinvest",
        clinvest_id: crmDataFetchedInvestment.clinvest_id,
        rts_count: numFields,
        lead_id: lead_id,
        rts_1: reasons[0],
        rts_2: reasons[1],
        rts_3: reasons[2],
        rts_4: reasons[3],
        rts_5: reasons[4],
      };
    }
    if (issuanceButton) {
      console.log("???????");
      //this one is pending.....
    }

    try {
      const response = await get(API.GetInvestmentRecord, paramsQcAndRts);
      console.log(response);
      if (response.status == true) {
        setSnackbarMessage(response.message);
        setSnackbarSeverity("success");
      } else {
        setSnackbarMessage("Record Not Updated.");
        setSnackbarSeverity("error");
      }
      setSnackbarOpen(true);
    } catch (error) {
      console.error("API call failed:", error);
      setSnackbarMessage("An error occurred, please try again later.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleOpenModalFls = () => {
    setResetForm(true);
    setIsModalOpenFls(true);
  };

  const handleCloseModalFls = () => {
    setIsModalOpenFls(false);
    setResetForm(false); // Reset the form after closing
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    console.log(selectedFile);

    setImagesnew(selectedFile);
    const file = selectedFile;
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDocumentUpdateClick = (imageUrl, type) => {
    setSelectedImage(imageUrl);
    setType(type);
    setIsOpenDocumentUploadModal(true); // Open the dialog
  };

  const onCloseDocumentUploadModal = () => {
    setIsOpenDocumentUploadModal(false); // Close the dialog
  };

  const handleUpdatDocumentDetails = async () => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("image", Imagesnew);

    const params = `?lead_id=${lead_id}&&type=${type}&&clinvest_id=${
      crmDataFetchedInvestment.clinvest_id
    }&&from_table=${"clinvest"}`;
    console.log(params);

    try {
      const response = await axios.post(
        API.uploadInvestmentDoc + params,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(response);
      if (response.data.status == true) {
        setSnackbarMessage(response.data.message);
        setSnackbarSeverity("success");
        onCloseDocumentUploadModal();
        crmData();
        setIsLoading(false);
      } else {
        setSnackbarMessage(response.data.message);
        setSnackbarSeverity("error");
        setIsLoading(false);
      }
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setSnackbarMessage(error.message);
      setSnackbarSeverity("error");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (crmDataFetchedInvestment) {
      setTimeout(() => {
        fetchDocumentFolder();
      }, 1000);
    }
  }, [crmDataFetchedInvestment]);
  return (
    <DashboardLayout>
      <Box>
        <Box mr={0.5}>
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            borderRadius={2}
            mb={0.5}
            p={2}
            bgcolor={"#fff"}
          >
            <Box>
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Investment Closure Details Summary
              </Typography>
              <Typography color={"#858585"} fontSize={"14px"}>
                Monitor your sales for rapid growth
              </Typography>
            </Box>
            <Box>
              {isManager ||
              user?.admin_type === "1" ||
              clientProfile?.Approval !== "Yes" ? (
                <Button
                  sx={{
                    bgcolor: "#F3F4FF",
                    color: "#000",
                    m: "8px",
                    border: "0.2px solid #000",
                    textAlign: "center",
                  }}
                >
                  Re-Assign
                  <AssignmentIndOutlinedIcon
                    sx={{ fontSize: "18px", ml: "4px" }}
                  />
                </Button>
              ) : null}

              {clientProfile?.Approval == "Yes" ? null : (
                <Button
                  sx={{
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    m: "8px",
                    border: "0.2px solid #fff",
                    alignItems: "center",
                    ":hover": {
                      bgcolor: "#fff",
                      color: "#000",
                      border: "0.1px solid #6E76E5",
                    },
                  }}
                  onClick={handleEditClick}
                >
                  Edit
                  <EditIcon
                    sx={{
                      fontSize: "18px",
                      marginLeft: "5px",
                      alignItems: "TOp",
                    }}
                  />
                </Button>
              )}
              {isEditing && (
                <Button
                  sx={{
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    m: "8px",
                    border: "0.2px solid #fff",
                    alignItems: "center",
                    ":hover": {
                      bgcolor: "#fff",
                      color: "#000",
                      border: "0.1px solid #6E76E5",
                    },
                  }}
                  onClick={handleSaveClick}
                >
                  Save{" "}
                  <SaveIcon
                    sx={{
                      fontSize: "18px",
                      marginLeft: "5px",
                      alignItems: "TOp",
                    }}
                  />
                </Button>
              )}
            </Box>
          </Box>

          <Box
            sx={{
              display: {
                lg: "flex",
                md: "",
              },
            }}
            justifyContent={"space-between"}
            width={"100%"}
          >
            <Box
              display={"flex"}
              flexDirection={"column"}
              sx={{
                width: {
                  lg: "70%",
                  xl: "90%",
                },
              }}
            >
              <Paper sx={{ p: 3, mb: 0.5 }}>
                <Box mb={2}>
                  <Typography fontWeight={"600"} fontSize={"20px"}>
                    Client Profile
                  </Typography>
                  <Typography color={"#858585"} fontSize={"14px"}>
                    Lead ID-{lead_id}
                  </Typography>
                  <Box
                    width={"100%"}
                    height={"2px"}
                    borderBottom={"1px solid #000"}
                    mb={2}
                  ></Box>
                </Box>
                <Grid container spacing={2}>
                  {Object.keys(clientProfile).map((header, index) => (
                    <Grid item xs={6} key={index}>
                      <Box display={"flex"} alignItems={"center"} mb={2}>
                        <Box
                          mr={2}
                          bgcolor={"#6E76E5"}
                          color={"#fff"}
                          borderRadius={"50%"}
                          display={"flex"}
                          p={1}
                        >
                          {iconMap[header]}
                        </Box>
                        <Box>
                          <Typography fontSize={16} fontWeight={600}>
                            {header}
                          </Typography>

                          {(header === "Mobile No." &&
                            crmDataFetchedInvestment?.mobile_otp_verified) ||
                          (header === "Email Id" &&
                            crmDataFetchedInvestment?.email_otp_verified) ? (
                            <Box display={"flex"} ml={11} mt={"-24px"}>
                              <CheckCircleIcon
                                sx={{
                                  color: "#0FBB00",
                                  fontSize: "20px",
                                  mr: "5px",
                                }}
                              />
                              <Typography
                                fontSize={12}
                                color={"#858585"}
                                mt={"2px"}
                              >
                                Verified
                              </Typography>
                            </Box>
                          ) : null}

                          {isEditing ? (
                            <TextField
                              value={
                                editedFields[header] !== undefined
                                  ? editedFields[header]
                                  : clientProfile[header] === "NA"
                                  ? ""
                                  : clientProfile[header]
                              }
                              onChange={(e) =>
                                handleFieldChange(header, e.target.value)
                              }
                              variant="outlined"
                              size="small"
                              fullWidth
                              placeholder={`Enter ${header}`}
                            />
                          ) : (
                            <Typography fontSize={14} color="#858585">
                              {clientProfile[header]}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              <Paper sx={{ p: 3, mb: 0.5 }}>
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                >
                  <Box display={"flex"} alignItems={"center"}>
                    <Typography
                      fontWeight={"600"}
                      sx={{
                        cursor: "pointer",
                        color: detailsType ? "#000" : "#858585",
                        fontSize: {
                          xs: "10px",
                          sm: "13px",
                          md: "15px",
                          lg: "18px",
                          xl: "20px",
                        },
                      }}
                      onClick={() => {
                        setDetailsType(true);
                      }}
                    >
                      Other Details
                    </Typography>
                    <Box
                      borderRight={"0.5px solid #858585"}
                      width={2}
                      height={42}
                      mx={1}
                    ></Box>
                    <Typography
                      fontSize={"20px"}
                      fontWeight={"600"}
                      sx={{
                        cursor: "pointer",
                        color: detailsType ? "#858585" : "#000",
                        fontSize: {
                          xs: "10px",
                          sm: "13px",
                          md: "15px",
                          lg: "18px",
                          xl: "20px",
                        },
                      }}
                      onClick={() => {
                        setDetailsType(false);
                      }}
                    >
                      Documents
                    </Typography>
                  </Box>
                  <Box>
                    <Button sx={{ bgcolor: "#6E76E5", color: "#fff" }}>
                      Edit <EditIcon fontSize="5px" />
                    </Button>
                  </Box>
                </Box>
                <Box borderBottom={"0.2px solid #858585"} mt={1}></Box>
                <Box maxWidth="xl" style={{ marginTop: "20px" }}>
                  {detailsType === true && (
                    <form
                      noValidate
                      autoComplete="off"
                      style={{ marginTop: "20px" }}
                    >
                      <TextField
                        fullWidth
                        label="Company Name"
                        variant="outlined"
                        value={otherDetails.companyName}
                        onChange={(e) =>
                          setOtherDetails({
                            ...otherDetails,
                            companyName: e.target.value,
                          })
                        }
                      />
                      <Box display="flex" justifyContent="space-between">
                        <TextField
                          label="Nominee Name"
                          variant="outlined"
                          margin="normal"
                          value={otherDetails.nomineeName}
                          style={{ flex: 1, marginRight: "10px" }}
                          onChange={(e) =>
                            setOtherDetails({
                              ...otherDetails,
                              nomineeName: e.target.value,
                            })
                          }
                        />
                        <TextField
                          label="Nominee Relation"
                          variant="outlined"
                          margin="normal"
                          value={otherDetails.nomineeRelation}
                          onChange={(e) =>
                            setOtherDetails({
                              ...otherDetails,
                              nomineeRelation: e.target.value,
                            })
                          }
                          style={{ flex: 1 }}
                        />
                      </Box>
                      <Box display="flex" justifyContent="space-between">
                        <TextField
                          select
                          label="Frequency"
                          variant="outlined"
                          margin="normal"
                          value={otherDetails.frequency}
                          onChange={(e) =>
                            setOtherDetails({
                              ...otherDetails,
                              frequency: e.target.value,
                            })
                          }
                          style={{ flex: 1, marginRight: "10px" }}
                        >
                          <MenuItem value="Monthly">Monthly</MenuItem>
                          <MenuItem value="Quarterly">Quarterly</MenuItem>
                          <MenuItem value="Half Yearly">Half Yearly</MenuItem>
                          <MenuItem value="Yearly">Yearly</MenuItem>
                          <MenuItem value="One Time">One Time</MenuItem>
                        </TextField>
                        <TextField
                          label="Tenure"
                          variant="outlined"
                          margin="normal"
                          value={otherDetails.tenure}
                          onChange={(e) =>
                            setOtherDetails({
                              ...otherDetails,
                              tenure: e.target.value,
                            })
                          }
                          style={{ flex: 1 }}
                        />
                      </Box>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        margin="normal"
                        mt={"50px"}
                      >
                        <Select
                          variant="outlined"
                          defaultValue="QC Check"
                          style={{
                            flex: 1,
                            marginRight: "10px",
                            backgroundColor: "#6E76E5",
                            color: "#fff",
                            height: "40px",
                          }}
                          value={selectedOption}
                          onChange={handleSelectChange}
                          // disabled={otherDetails.approval === "Yes"}
                        >
                          <MenuItem value="QC Check">QC Check</MenuItem>
                          <MenuItem value="Approved">Approved</MenuItem>
                          <MenuItem value="Not Approved">Not Approved</MenuItem>
                        </Select>
                        <ApprovalDialog
                          open={open}
                          handleClose={handleDialogClose}
                          handleSubmit={handleDialogSubmit} // Pass submission handler
                        />
                        <Select
                          variant="outlined"
                          defaultValue="RTS Post login"
                          style={{
                            flex: 1,
                            marginRight: "10px",
                            backgroundColor: "#6E76E5",
                            color: "#fff",
                            height: "40px",
                          }}
                          value={selectedOptionRtsLogin}
                          onChange={handleSelectChangeRtsLogin}
                        >
                          <MenuItem value="RTS Post login">
                            RTS Post login
                          </MenuItem>
                          <MenuItem value="Yes">Yes</MenuItem>
                          <MenuItem value="No">No</MenuItem>
                        </Select>

                        <Select
                          variant="outlined"
                          defaultValue="Issued"
                          style={{
                            flex: 1,
                            marginRight: "10px",
                            backgroundColor: "#6E76E5",
                            color: "#fff",
                            height: "40px",
                          }}
                          onChange={handleSelectChangeIssuanceModal} // Handle the select change
                        >
                          <MenuItem value="Issued">Issuance</MenuItem>
                          <MenuItem value="Yes">Yes</MenuItem>
                          <MenuItem value="No">No</MenuItem>
                        </Select>
                        <AskUser
                          open={openIssuance}
                          handleClose={handleDialogClose}
                          // handleConfirm={handleDialogSubmit}
                        />

                        <Button
                          style={{
                            flex: 1,
                            backgroundColor: "#6E76E5",
                            color: "#fff",
                            height: "40px",
                            border: "1px solid #000",
                          }}
                          onClick={handleOpenModalFls}
                        >
                          FLS
                        </Button>
                        <FlcModal
                          crmDataFetchedInvestment={crmDataFetchedInvestment}
                          isOpen={isModalOpenFls}
                          onClose={handleCloseModalFls}
                          resetForm={resetForm}
                        />
                      </Box>
                      <textarea
                        label="Remark"
                        variant="outlined"
                        margin="normal"
                        placeholder="Remark"
                        style={{
                          width: "97.5%",
                          marginTop: "12px",
                          padding: "10px",
                          borderRadius: "6px",
                          fontSize: "14px",
                          fontFamily: "sans-serif",
                          height: "72px",
                        }}
                      />
                      <Button
                        sx={{
                          marginTop: "20px",
                          backgroundColor: "#6E76E5",
                          color: "#fff",
                          width: "20%",
                          display: "flex",
                          marginRight: "auto",
                          marginLeft: "auto",
                          ":hover": {
                            backgroundColor: "#6e46e5",
                          },
                        }}
                        onClick={handleSaveOtherDetails}
                      >
                        Submit
                      </Button>
                    </form>
                  )}
                  {detailsType === false && (
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <Box>
                        <Stack
                          direction={"row"}
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            flexWrap: "wrap",
                            mb: "10px",
                            gap: "10px",
                          }}
                        >
                          <DynamicImageFormControl
                            label={"Adhar Card Front"}
                            imagePath={documentImages.aadhar_front}
                            imageType="aadhar_front"
                            isPDF={isPDF}
                            getImagePath={getImagePath}
                            handleUpdateClick={handleDocumentUpdateClick}
                          />
                          <DynamicImageFormControl
                            label={"Adhar Card Back"}
                            imagePath={documentImages.aadhar_back}
                            imageType="aadhar_back"
                            isPDF={isPDF}
                            getImagePath={getImagePath}
                            handleUpdateClick={handleDocumentUpdateClick}
                          />
                          <DynamicImageFormControl
                            label={"Pan card"}
                            imagePath={documentImages.pan}
                            imageType="pan_card"
                            isPDF={isPDF}
                            getImagePath={getImagePath}
                            handleUpdateClick={handleDocumentUpdateClick}
                          />
                          <DynamicImageFormControl
                            label={"Cancel Cheque"}
                            imagePath={documentImages.cheque}
                            imageType="cheque"
                            isPDF={isPDF}
                            getImagePath={getImagePath}
                            handleUpdateClick={handleDocumentUpdateClick}
                          />
                          <DynamicImageFormControl
                            label={"Ecs Document"}
                            imagePath={documentImages.ecsdoc}
                            imageType="ecsdoc"
                            isPDF={isPDF}
                            getImagePath={getImagePath}
                            handleUpdateClick={handleDocumentUpdateClick}
                          />
                          <DynamicImageFormControl
                            label={"Income document"}
                            imagePath={documentImages.incomedoc}
                            imageType="incomedoc"
                            isPDF={isPDF}
                            getImagePath={getImagePath}
                            handleUpdateClick={handleDocumentUpdateClick}
                          />
                        </Stack>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Paper>
            </Box>

            <Box
              ml={"5px"}
              sx={{
                width: {
                  lg: "40%",
                  xl: "32%",
                },
                display: "flex",
                flexDirection: {
                  lg: "column",
                },
              }}
            >
              <Paper elevation={3} sx={{ mb: "4px" }}>
                <Box m={3}>
                  <Box
                    display={"flex"}
                    justifyContent={"center"}
                    alignItems={"center"}
                    width={"auto"}
                    mx={"auto"}
                    p={2}
                  >
                    <Typography
                      fontWeight={"600"}
                      fontSize={"20px"}
                      flexWrap={"wrap"}
                      ml={2}
                    >
                      Lead Status
                    </Typography>
                  </Box>
                  <Box
                    width={"100%"}
                    height={1}
                    borderBottom={"1px solid #000"}
                  ></Box>

                  <InvestmentStepper stepperData={stepperdata} />
                </Box>
              </Paper>

              <Paper elevation={3}>
                <Box m={3}>
                  <Box
                    ml={2}
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                    p={2}
                  >
                    <Typography
                      fontWeight={600}
                      // letterSpacing={2}
                      whiteSpace={"nowrap"}
                      fontSize={20}
                      textAlign={"center"}
                      variant="h3"
                    >
                      Stage Wise Status
                    </Typography>
                  </Box>
                  <Box
                    width={"100%"}
                    height={1}
                    borderBottom={"1px solid #000"}
                    mb={"16px"}
                  ></Box>

                  <Accordion
                    sx={{
                      bgcolor: theme.background,
                      color: "#fff",
                      borderRadius: "10px",
                      mb: "12px",
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#fff" }} />}
                    >
                      <Typography sx={{ fontSize: "14px", fontWeight: "600" }}>
                        RTS
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography sx={{ fontSize: "12px", fontWeight: "600" }}>
                        {crmDataFetchedInvestment?.rts_system == ""
                          ? "No data available"
                          : crmDataFetchedInvestment?.rts_system}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>

                  <Accordion
                    sx={{
                      bgcolor: theme.background,
                      color: "#fff",
                      borderRadius: "10px",
                      mb: "12px",
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#fff" }} />}
                    >
                      <Typography sx={{ fontSize: "14px", fontWeight: "600" }}>
                        RTS Post Login
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography sx={{ fontSize: "12px", fontWeight: "600" }}>
                        {crmDataFetchedInvestment?.rts_after_login == ""
                          ? "No data available"
                          : crmDataFetchedInvestment?.rts_after_login}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>

                  <Accordion
                    sx={{
                      bgcolor: theme.background,
                      color: "#fff",
                      borderRadius: "10px",
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#fff" }} />}
                    >
                      <Typography sx={{ fontSize: "14px", fontWeight: "600" }}>
                        Issued
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography sx={{ fontSize: "12px", fontWeight: "600" }}>
                        {crmDataFetchedInvestment?.issunance == ""
                          ? "No data available"
                          : crmDataFetchedInvestment?.issunance}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>

                  <Box
                    marginTop={"12px"}
                    width={"100%"}
                    height={1}
                    borderBottom={"1px solid #000"}
                    p={"2px"}
                  ></Box>
                </Box>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={1000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
      <Dialog
        open={isOpenDocumentUploadModal}
        onClose={onCloseDocumentUploadModal}
        maxWidth="xs"
        fullWidth
      >
        <Box
          sx={{
            width: "100%",
            // height: "10%",
            // padding: "10px",
            // border: `1px dashed ${theme.background}`,
            ml: "auto",
            mr: "auto",
            borderRadius: "8px",
            // bgcolor: `${theme.background}`,
          }}
        >
          <Box>
            <DialogTitle>
              Edit Document
              <IconButton
                aria-label="close"
                onClick={onCloseDocumentUploadModal}
                sx={{
                  position: "absolute",
                  right: 8,
                  top: 8,
                  color: (theme) => theme.palette.grey[500],
                }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              {getImagePath(selectedImage) ? (
                <>
                  {isPDF(selectedImage) ? (
                    <iframe
                      src={getImagePath(selectedImage)}
                      title="PDF Preview"
                      width="100%"
                      height="500px"
                    />
                  ) : (
                    <img
                      src={getImagePath(selectedImage)}
                      alt="Selected"
                      style={{
                        maxHeight: "300px",
                        minHeight: "200px",
                        width: "100%",
                        marginBottom: "16px",
                      }}
                    />
                  )}
                </>
              ) : null}

              <div
                style={{
                  marginTop: "10px",
                  marginBottom: "10px",
                  display: "flex",
                }}
              >
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*,.pdf"
                />
                <Button
                  component="label"
                  role={undefined}
                  variant="contained"
                  tabIndex={-1}
                  endIcon={
                    <CloudUploadIcon
                      sx={{
                        fontSize: "2px",
                      }}
                    />
                  }
                  sx={{
                    width: {
                      xl: "auto",
                      lg: "auto",
                      md: "auto",
                      sm: "auto",
                      xs: "auto",
                    },
                    fontSize: {
                      xl: "16px",
                      lg: "12px",
                      md: "10px",
                      sm: "8px",
                      xs: "5px",
                    },
                    textWrap: "nowrap",
                  }}
                  onClick={() => {
                    handleUpdatDocumentDetails(getImagePath(selectedImage));
                  }}
                  disabled={isLoading} // Disable button while loading
                >
                  {isLoading ? "Uploading Document..." : "Update"}
                </Button>
              </div>
            </DialogContent>
          </Box>
        </Box>
      </Dialog>
    </DashboardLayout>
  );
}
