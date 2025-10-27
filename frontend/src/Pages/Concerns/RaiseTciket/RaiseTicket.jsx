import React, { useEffect, useState } from "react";
import DashboardLayout from "../../../component/DashboardLayout";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormLabel,
  Input,
  MenuItem,
  Modal,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import DriveFolderUploadIcon from "@mui/icons-material/DriveFolderUpload";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { theme } from "../../../common_component/Theme";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatUnderlinedIcon from "@mui/icons-material/FormatUnderlined";
import ImageIcon from "@mui/icons-material/Image";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import { useConcernContext } from "../../../context/ConcernContext";
import NoDataAvailable from "../../PreSales/PresalesComponent/NoDataAvailable";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import { userInfo } from "../../../common_component/CurrentUserDetails";
import ResolveTicketModal from "./ResolveTicketModal";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#6E76E5",
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function RaiseTicket() {
  const {
    concernList,
    setConcernList,
    loading,
    setLoading,
    concernPersonList,
    setConcernPersonList,
    currentSelectedConcernPerson,
    setCurrentSelectedConcernPerson,
    noListText,
    setNoListText,
    fetchConcernList,
    fetchToList,
    addConcern,
  } = useConcernContext();

  useEffect(() => {
    fetchToList();
  }, []);

  const [isOpenModal, setIsOpenModal] = useState(false);

  console.log("concernPersonList", concernList);

  const modalOpen = () => {
    setIsOpenModal(true);
  };
  const modalClose = () => {
    setIsOpenModal(false);
  };

  const [formatType, setFormatType] = useState("format");
  // const formating = (type) => {
  //   setFormatType(type);
  // };

  const [to, setTo] = useState({});
  const [subject, setSubject] = useState("");
  const [description, setDesription] = useState("");
  const [toErrorMsg, setToErrorMsg] = useState("");
  const [subjectErrorMsg, setSubjectErrorMsg] = useState("");
  const [descriptionErrorMsg, setDescriptionErrorMsg] = useState("");
  const [resolveTicketModalOpen, setResolveTicketModalOpen] =
    React.useState(false);
  const [selectedRowIds, setSelectedRowIds] = useState([]);

  console.log("selectedRowIds*************", selectedRowIds);

  const submitCode = () => {
    let hasError = false;
    if (to === "") {
      setToErrorMsg("To field is required");
      hasError = true;
    } else {
      setToErrorMsg("");
    }

    if (subject === "") {
      setSubjectErrorMsg("Subject field is required");
      hasError = true;
    } else {
      setSubjectErrorMsg("");
    }

    if (description === "") {
      setDescriptionErrorMsg("Description field is required");
      hasError = true;
    } else {
      setDescriptionErrorMsg("");
    }

    console.log("To : ", to);
    if (!hasError) {
      const data = {
        from_employee_id: JSON.parse(userInfo).emp_id,
        to_employee_id: to.id,
        to_user_type: to.name,
        subject: subject,
        description: description,
      };
      console.log("Concern data : ", data);
      addConcern(data);
      setTo({});
      setSubject("");
      setDesription("");
      setIsOpenModal(false);
    //  window.location.reload();
      
    }
  };

  const transformHeader = (header) => {
    return header
      .replace(/_/g, " ") // Replace underscores with spaces
      .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
  };

  const handleOpenResolveTicketModal = () => {
    setResolveTicketModalOpen(true);
  };

  const handleResolveTicketModalClose = () => {
    setResolveTicketModalOpen(false);
  };

  // console.log("$$$$$$$$$$$$$$ ", concernPersonList);
  return (
    <DashboardLayout>
      <Box>
        <Box>
          <Box>
            <Box
              boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
              borderRadius={2}
              p={2}
              bgcolor={"#FFFFFF"}
            >
              <Box
                display={"flex"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <Box>
                  <Typography fontWeight={"600"} fontSize={"20px"}>
                    Ticket
                  </Typography>
                  <Typography color={"#6b6b6b"} fontSize={"14px"}>
                    Raise Your Concern/Query Ticket's Here !!
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {/* Resolve Button Code starts here */}
                  {JSON.parse(userInfo).department === "Admin" && (
                    <Button
                      sx={{
                        bgcolor: "#6E76E5",
                        color: "#fff",
                        m: "8px",
                        border: "0.2px solid #fff",
                        alignItems: "center",
                        ":hover": { bgcolor: "#5a64d4" }, // Hover color
                        "&:disabled": {
                          bgcolor: "#cccccc", // Background color for disabled
                          color: "#888888", // Text color for disabled
                          border: "0.2px solid #cccccc",
                        },
                      }}
                      onClick={handleOpenResolveTicketModal}
                      disabled={selectedRowIds.length === 0}
                    >
                      Resolve
                      <ConfirmationNumberIcon
                        sx={{ fontSize: "18px", ml: "5px" }}
                      />
                    </Button>
                  )}
                  {/* Resolve Button Code ends here */}

                  {JSON.parse(userInfo).department !== "Admin" && (
                    <Button
                      sx={{
                        bgcolor: "#6E76E5",
                        color: "#fff",
                        m: "8px",
                        border: "0.2px solid #fff",
                        alignItems: "center",
                        ":hover": "bg",
                      }}
                      onClick={modalOpen}
                    >
                      {" "}
                      Raise{" "}
                      <DriveFolderUploadIcon
                        sx={{ fontSize: "18px", ml: "5px" }}
                      />
                    </Button>
                  )}
                </Box>
              </Box>
            </Box>

            <Modal open={isOpenModal}>
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "65%",
                  bgcolor: "background.paper",
                  boxShadow: 24,
                  borderRadius: 2,
                  borderTop: "10px solid #6E76E5",
                }}
              >
                <Stack
                  direction={"row"}
                  justifyContent={"space-between"}
                  bgcolor={"#F3F4FF"}
                  p={1}
                >
                  <Typography
                    fontSize={"20px"}
                    color={"#6b6b6b"}
                    fontWeight={"600"}
                  >
                    Raise Your Concern
                  </Typography>
                  <Box
                    sx={{ color: "#6b6b6b", cursor: "pointer" }}
                    onClick={modalClose}
                  >
                    <HighlightOffIcon />
                  </Box>
                </Stack>

                <Stack direction={"column"} p={1.5}>
                  <Stack direction={"row"}>
                    <Typography
                      mt={"20px"}
                      sx={{
                        mr: "50px",
                        fontSize: "16px",
                        color: "#6b6b6b",
                        fontWeight: "600",
                      }}
                    >
                      To :
                    </Typography>
                    <FormControl
                      variant="standard"
                      sx={{ m: 1, minWidth: "70%" }}
                    >
                      <Select
                        sx={{
                          width: "50%",
                          mb: "20px",
                          borderBottom: "1px solid #000",
                        }}
                        value={to.name}
                        onChange={(e) => setTo({ ...e.target.value })}
                      >
                        {concernPersonList.map((concernPerson, i) => (
                          <MenuItem value={concernPerson} key={i}>
                            {concernPerson.name}
                          </MenuItem>
                        ))}
                      </Select>
                      {toErrorMsg ? (
                        <Typography
                          sx={{ fontSize: "12px", color: "red", mt: -1.5 }}
                        >
                          {toErrorMsg}
                        </Typography>
                      ) : (
                        ""
                      )}
                    </FormControl>
                  </Stack>

                  <Stack direction={"row"}>
                    <Typography
                      mt={"10px"}
                      sx={{
                        mr: "20px",
                        fontSize: "16px",
                        color: "#6b6b6b",
                        fontWeight: "600",
                      }}
                    >
                      Subject :
                    </Typography>

                    <Input
                      placeholder="Subject ..."
                      sx={{
                        width: "85%",
                        mb: "20px",
                        borderBottom: "1px solid #000",
                      }}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </Stack>
                  {subjectErrorMsg ? (
                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: "red",
                        marginLeft: "90px",
                        mt: -1.5,
                      }}
                    >
                      {subjectErrorMsg}
                    </Typography>
                  ) : (
                    ""
                  )}

                  {/* <Stack
                    border={2}
                    direction={"row"}
                    spacing={2}
                    justifyContent={"center"}
                    mb={"12px"}
                  >
                    <Typography
                      sx={{
                        cursor: "pointer",
                        color:
                          formatType !== "format"
                            ? "#6b6b6b"
                            : theme.background,
                        fontWeight: "600",
                      }}
                      onClick={() => formating("format")}
                    >
                      Format
                    </Typography>
                  </Stack>

                  <Box display={"flex"} justifyContent={"center"} border={2}>
                    <Box
                      border={2}
                      borderRadius={"8px"}
                      width={"25%"}
                      bgcolor={"#D3D3D3"}
                      p={1}
                      mb={"20px"}
                      display={"flex"}
                      justifyContent={"space-between"}
                    >
                      {formatType === "format" ? (
                        <>
                          <FormatBoldIcon sx={{ cursor: "pointer" }} />
                          <FormatItalicIcon sx={{ cursor: "pointer" }} />
                          <FormatUnderlinedIcon sx={{ cursor: "pointer" }} />
                        </>
                      ) : formatType === "insert" ? (
                        <>
                          <Stack direction={"row"} spacing={1}>
                            <ImageIcon sx={{ cursor: "pointer" }} />
                            <Typography>Picture</Typography>
                          </Stack>
                          <Stack direction={"row"} spacing={1}>
                            <AttachFileIcon sx={{ cursor: "pointer" }} />
                            <Typography>Files</Typography>
                          </Stack>
                        </>
                      ) : (
                        ""
                      )}
                    </Box>
                  </Box> */}

                  <FormControl sx={{ mb: "10px", mt: "10px" }}>
                    <FormLabel
                      sx={{
                        fontSize: "16px",
                        color: "#6b6b6b",
                        fontWeight: "600",
                        mb: "6px",
                      }}
                    >
                      Description
                    </FormLabel>
                    <textarea
                      style={{
                        height: "100px",
                        borderRadius: "6px",
                        padding: 5,
                        fontFamily: "poppins",
                      }}  
                      placeholder="Enter the description .."
                      value={description}
                      onChange={(e) => setDesription(e.target.value)}
                    />
                  </FormControl>
                  {descriptionErrorMsg ? (
                    <Typography sx={{ fontSize: "12px", color: "red" }}>
                      {descriptionErrorMsg}
                    </Typography>
                  ) : (
                    ""
                  )}

                  <Box display={"flex"} justifyContent={"center"} mt={"20px"}>
                    <Button
                      sx={{
                        bgcolor: theme.background,
                        color: "#fff",
                        width: "30%",
                      }}
                      onClick={submitCode}
                    >
                      Submit
                    </Button>
                  </Box>
                </Stack>
              </Box>
            </Modal>

            <Box bgcolor={"#fff"} minHeight={"80vh"} mt={2}>
              {concernList.length > 0 ? (
                <TableContainer
                  component={Paper}
                  //   sx={{
                  //     width: "auto",
                  //     maxWidth: "100%",
                  //     margin: "0 auto",
                  //     overflowX: "auto",
                  //   }}
                >
                  <Table
                    // sx={{ minWidth: "120%", tableLayout: "auto" }}
                    aria-label="customized table"
                  >
                    <TableHead>
                      <TableRow>
                        {JSON.parse(userInfo).department === "Admin" && (
                          <StyledTableCell align="center">
                            Select
                          </StyledTableCell>
                        )}
                        {Object.keys(concernList[0]).map((header, index) => (
                          <StyledTableCell align="center" key={index}>
                            {transformHeader(header)}
                          </StyledTableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {concernList.map((lead, index) => (
                        <StyledTableRow key={index}>
                          {JSON.parse(userInfo).department === "Admin" && (
                            <StyledTableCell align="center">
                              {lead.status === "Pending" ? (
                                <Checkbox
                                  color="primary"
                                  onChange={(e) => {
                                    const id = lead.id; // assuming `lead` is the current row object
                                    if (e.target.checked) {
                                      setSelectedRowIds((prevIds) => [
                                        ...prevIds,
                                        id,
                                      ]);
                                    } else {
                                      setSelectedRowIds((prevIds) =>
                                        prevIds.filter((id) => id !== lead.id)
                                      );
                                    }
                                  }}
                                />
                              ) : (
                                <>
                                  <DoneAllIcon />
                                </> // render nothing when status is not "Pending"
                              )}
                            </StyledTableCell>
                          )}
                          {Object.entries(lead).map(([key, value], ind) => (
                            <StyledTableCell align="center" key={ind}>
                              <Box
                                sx={{
                                  bgcolor:
                                    key === "status" && value === "resolved"
                                      ? "#37CD2A"
                                      : key === "status" && value === "Pending"
                                      ? "#FFD41D"
                                      : key === "status" && value === "resolved"
                                      ? "#37CD2A"
                                      : "inherit",

                                  color: key === "status" ? "white" : "",
                                  display: key === "status" ? "flex" : "",
                                  justifyContent:
                                    key === "status" ? "center" : "",
                                  alignItems: key === "status" ? "center" : "",
                                  borderRadius: key === "status" ? "8px" : "",
                                  p: key === "status" ? "4px" : "",
                                }}
                              >
                                {key === "description"
                                  ? value.length > 20
                                    ? `${value.slice(0, 20)}......`
                                    : value
                                  : value}
                              </Box>
                            </StyledTableCell>
                          ))}
                        </StyledTableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Box
                  border={"2px solid #6E76E5"}
                  borderRadius={"12px"}
                  bgcolor={"white"}
                  mt={1}
                  minHeight={"80dvh"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <NoDataAvailable
                    text={noListText === "" ? "No concerns found" : noListText}
                    width={300}
                    height={300}
                    fontSize={"1.4rem"}
                  />
                </Box>
              )}
              <ResolveTicketModal
                open={resolveTicketModalOpen}
                handleClose={handleResolveTicketModalClose}
                selectedRowIds={selectedRowIds}
              />
              {/* <Box
                display={"flex"}
                justifyContent={"space-between"}
                padding={"15px"}
              >
                <Box>
                  <Typography>02 Page of 30</Typography>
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
              </Box> */}
            </Box>
          </Box>
        </Box>
      </Box>
    </DashboardLayout>
  );
}
