import React, { useRef, useState } from "react";
import DashboardLayout from "../../component/DashboardLayout";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { theme } from "../../common_component/Theme";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import DownloadForOfflineIcon from "@mui/icons-material/DownloadForOffline";
import BackupSharpIcon from "@mui/icons-material/BackupSharp";
import API from "../../call_api/BaseURL";
import AddIcon from "@mui/icons-material/Add";
import { exportExcel } from "../../common_component/ExportExcel";

export default function BatchUploadAssign() {
  const leadeHead = [
    // {
    //     "File Name": "Home Loan Data.shift.xls",
    //     "Data Uploaded": "1,29,456",
    //     "Uploaded Date & Time": "19-july-2024, 12.10 pm",
    //     "Status": '100%',
    //     "Uploaded by": "Manesh Pingle",
    //     "Action": "Uploaded",
    // },
    // {
    //     "File Name": "Home Loan Data.shift.xls",
    //     "Data Uploaded": "1,29,456",
    //     "Uploaded Date & Time": "19-july-2024, 12.10 pm",
    //     Status: '70%',
    //     "Uploaded by": "Manesh Pingle",
    //     "Action": "Re-Upload",
    // },
    // {
    //     "File Name": "Home Loan Data.shift.xls",
    //     "Data Uploaded": "1,29,456",
    //     "Uploaded Date & Time": "19-july-2024, 12.10 pm",
    //     Status: '100%',
    //     "Uploaded by": "Manesh Pingle",
    //     "Action": "Re-Upload",
    // },
    // {
    //     "File Name": "Home Loan Data.shift.xls",
    //     "Data Uploaded": "1,29,456",
    //     "Uploaded Date & Time": "19-july-2024, 12.10 pm",
    //     Status: '1%',
    //     "Uploaded by": "Manesh Pingle",
    //     "Action": "Failed",
    // },
    // {
    //     "File Name": "Home Loan Data.shift.xls",
    //     "Data Uploaded": "1,29,456",
    //     "Uploaded Date & Time": "19-july-2024, 12.10 pm",
    //     Status: '100%',
    //     "Uploaded by": "Manesh Pingle",
    //     "Action": "Uploaded",
    // },
    // {
    //     "File Name": "Home Loan Data.shift.xls",
    //     "Data Uploaded": "1,29,456",
    //     "Uploaded Date & Time": "19-july-2024, 12.10 pm",
    //     Status: '100%',
    //     "Uploaded by": "Manesh Pingle",
    //     "Action": "Uploaded",
    // },
    // {
    //     "File Name": "Home Loan Data.shift.xls",
    //     "Data Uploaded": "1,29,456",
    //     "Uploaded Date & Time": "19-july-2024, 12.10 pm",
    //     Status: '70%',
    //     "Uploaded by": "Manesh Pingle",
    //     "Action": "Re-Upload",
    // },
  ];

  const fileInputRef = useRef(null);
  const [selectedFileName, setSelectedFileName] = useState("");

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFileName(file.name);
    }
  };

  const uploadFiles = () => {
    setSelectedFileName("");
  };
  return (
    <DashboardLayout>
      <Box>
        <Box
          padding={"15px"}
          bgcolor={"#fff"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          borderRadius={"8px"}
        >
          <Stack direction={"row"} justifyContent={"space-between"}>
            <Box>
              <Typography fontWeight={"600"} fontSize={"20px"}>
                Lead Bulk Upload
              </Typography>
              <Typography
                fontSize={"12px"}
                color={"#858585"}
                fontWeight={"600"}
              >
                Upload data in bulk
              </Typography>
            </Box>

            <Box>
              <Button sx={{ bgcolor: theme.background, color: "#fff" }}>
                Add Batch
                <AddIcon />
              </Button>
            </Box>
          </Stack>
        </Box>

        <Box>
          <Box
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            borderRadius={"8px"}
            marginTop={"6px"}
            bgcolor={"#fff"}
            p={4}
          >
            <Box bgcolor={"#F3F4FF"} p={4} borderRadius={"10px"} mb={"30px"}>
              <Box
                display={"flex"}
                justifyContent={"center"}
                sx={{ cursor: "pointer" }}
              >
                <Box
                  border={"2px dashed #858585"}
                  borderRadius={"10px"}
                  sx={{ bgcolor: "#F3F4FF", padding: 2, width: "80%" }}
                >
                  <Stack
                    direction={"row"}
                    justifyContent={"end"}
                    onClick={() =>
                      exportExcel({
                        data: leadeHead,
                        filename: "uploadfile_details",
                      })
                    }
                  >
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#858585",
                        mt: "15px",
                        mr: "20px",
                      }}
                    >
                      Download Template
                    </Typography>
                    <DownloadForOfflineIcon
                      sx={{ color: theme.background, fontSize: "50px" }}
                    />
                  </Stack>
                  <Box onClick={handleUploadClick}>
                    <Box display={"flex"} justifyContent={"center"}>
                      {selectedFileName ? (
                        <img
                          src={`${API.assetPath}assets/images/excel.png`}
                          alt="excel"
                          style={{ width: "auto", height: "100px" }}
                        />
                      ) : (
                        <BackupSharpIcon
                          sx={{
                            color: theme.background,
                            fontSize: "110px",
                            mb: "12px",
                          }}
                        />
                      )}
                    </Box>
                    <Box mb={"10px"} display={"flex"} justifyContent={"center"}>
                      <Box>
                        <Typography
                          sx={{
                            color: "#000",
                            fontSize: "18px",
                            fontWeight: "600",
                          }}
                        >
                          {selectedFileName || "Drag & Drop Your File Here"}
                        </Typography>
                        <Typography
                          sx={{
                            color: "#858585",
                            fontSize: "14px",
                            fontWeight: "600",
                            textAlign: "center",
                          }}
                        >
                          Upload file in Excel
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Box display={"flex"} justifyContent={"center"} mt={"20px"}>
                    <Button
                      sx={{
                        bgcolor: selectedFileName
                          ? theme.background
                          : "#D3D3D3",
                        pointerEvents: !selectedFileName ? "none" : "",
                        color: "#fff",
                        width: "20%",
                      }}
                      onClick={uploadFiles}
                    >
                      Upload{" "}
                    </Button>
                  </Box>

                  <input
                    type="file"
                    style={{ display: "none" }}
                    ref={fileInputRef}
                    onChange={handleFileChange}
                  />
                </Box>
              </Box>
            </Box>

            <Box>
              <Stack
                direction={"row"}
                justifyContent={"space-between"}
                mb={"50px"}
              >
                <FormControl>
                  <FormLabel
                    sx={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#000",
                      mb: "8px",
                    }}
                  >
                    Batch Name
                  </FormLabel>

                  <Select
                    defaultValue="Select Batch Name"
                    sx={{
                      minWidth: "400px",
                      border: "0.5px solid #000",
                      borderRadius: "10px",
                    }}
                  >
                    <MenuItem
                      value="Select Batch Name"
                      sx={{ display: "none" }}
                    >
                      Select Batch Name
                    </MenuItem>
                    <MenuItem>Real State 1 BHK</MenuItem>
                    <MenuItem>Personal Loan Mumbai</MenuItem>
                    <MenuItem>Home Loan Mumbai</MenuItem>
                    <MenuItem>Real State 2 BHK</MenuItem>
                    <MenuItem>Home Loan Mumbai</MenuItem>
                    <MenuItem>Home Loan Mumbai</MenuItem>
                    <Box display={"flex"} justifyContent={"center"}>
                      <Button
                        sx={{
                          bgcolor: theme.background,
                          color: "#fff",
                          width: "40%",
                        }}
                      >
                        Select
                      </Button>
                    </Box>
                  </Select>
                </FormControl>

                <FormControl>
                  <FormLabel
                    sx={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#000",
                      mb: "8px",
                    }}
                  >
                    Assign To
                  </FormLabel>

                  <Select
                    defaultValue="Select Employee"
                    sx={{
                      width: "400px",
                      border: "0.5px solid #000",
                      borderRadius: "10px",
                    }}
                  >
                    <MenuItem value="Select Employee" sx={{ display: "none" }}>
                      Select Employee
                    </MenuItem>
                    <MenuItem>Shubham Yadav - 11236</MenuItem>
                    <MenuItem>Manesh Pingle - 11237</MenuItem>
                    <MenuItem>Vinay Sahani - 11121</MenuItem>
                    <MenuItem>Karan Sohlonki - 11234</MenuItem>
                    <MenuItem>Uma Joshi - 11254</MenuItem>
                    <MenuItem>Dheeraj Singh - 11345</MenuItem>
                    <Box display={"flex"} justifyContent={"center"}>
                      <Button
                        sx={{
                          bgcolor: theme.background,
                          color: "#fff",
                          width: "40%",
                        }}
                      >
                        Submit
                      </Button>
                    </Box>
                  </Select>
                </FormControl>
              </Stack>

              <Box display={"flex"} justifyContent={"center"} mt={"20px"}>
                <Button
                  sx={{
                    bgcolor: theme.background,
                    color: "#fff",
                    width: "20%",
                  }}
                >
                  Assign
                </Button>
              </Box>
            </Box>

            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#000",
                mb: "20px",
              }}
            >
              Uploaded File List
            </Typography>

            <TableContainer
              sx={{
                overflowX: "auto",
                overflowY: "auto",
                height: leadeHead != "" ? "60vh" : "auto",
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
                    {leadeHead[0] != null
                      ? Object.keys(leadeHead[0]).map((header, index) => (
                          <TableCell
                            key={index}
                            sx={{
                              fontSize: "14px",
                              fontWeight: "600",
                              color: "#858585",
                            }}
                          >
                            {header}
                          </TableCell>
                        ))
                      : ""}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {leadeHead.length === 0 ? (
                    <TableRow>
                      <TableCell
                        sx={{
                          textAlign: "center",
                          fontSize: "20px",
                          fontWeight: "600",
                          color: "red",
                        }}
                      >
                        No data found
                      </TableCell>
                    </TableRow>
                  ) : (
                    leadeHead.map((lead, index) => (
                      <TableRow key={index} border={"0.1px solid #000"}>
                        {Object.entries(lead).map(([key, value], ind) => (
                          <TableCell
                            key={ind}
                            sx={{
                              width: key === "Action" ? "150px" : 0,
                              flexWrap: key === "Action" ? "wrap" : "",
                              fontSize: "14px",
                              fontWeight: "600",
                              color: "#000000",
                            }}
                          >
                            <Box
                              sx={{
                                bgcolor:
                                  key === "Action" && value === "Uploaded"
                                    ? "#37CD2A"
                                    : key === "Action" && value === "Failed"
                                    ? "#FF0000"
                                    : key === "Action" && value === "Re-Upload"
                                    ? "#FFD41D"
                                    : "inherit",

                                color: key === "Action" ? "white" : "",
                                display: key === "Action" ? "flex" : "",
                                justifyContent:
                                  key === "Action" ? "center" : "",
                                alignItems: key === "Action" ? "center" : "",
                                borderRadius: key === "Action" ? "8px" : "",
                                p: key === "Action" ? "4px" : "",

                                whiteSpace: key === "Remark" ? "" : "nowrap",
                              }}
                            >
                              {value}
                            </Box>
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <Box
              display={"flex"}
              justifyContent={"space-between"}
              marginTop="20px"
              p={1}
            >
              <Typography
                color={"#000000"}
                fontSize={"14px"}
                fontWeight={"600"}
              >
                {0} Page of {0}{" "}
              </Typography>
              <Stack spacing={2}>
                <Pagination
                  count={0}
                  page={0}
                  onChange={""}
                  variant="outlined"
                  shape="rounded"
                  sx={{
                    "& .MuiPaginationItem-root": {
                      color: "#000",
                      borderColor: "none",
                    },
                    "& .Mui-selected": {
                      backgroundColor: "#6E76E5 !important",
                      color: "#fff",
                      borderColor: "none",
                    },
                    "& .MuiPaginationItem-page:hover": {
                      backgroundColor: "rgba(110, 118, 229, 0.08)",
                    },
                  }}
                />
              </Stack>
            </Box>
          </Box>
        </Box>
      </Box>
    </DashboardLayout>
  );
}
