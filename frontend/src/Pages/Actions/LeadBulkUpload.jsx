import React, { useCallback, useRef, useState } from "react";
import DashboardLayout from "../../component/DashboardLayout";
import {
  Box,
  Button,
  Pagination,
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
import * as XLSX from "xlsx";
import { exportExcel } from "../../common_component/ExportExcel";
import { excelSheetUploadData } from "./ActionApiController";
import { useCampaignContext } from "../../context/CampainContext";
import Selector from "../PreSales/PresalesComponent/Selector";

export default function LeadBulkUpload() {
  const leadeHead = [
    {
      "File Name": "Home Loan Data.shift.xls",
      "Data Uploaded": "1,29,456",
      "Uploaded Date & Time": "19-july-2024, 12.10 pm",
      Status: "100%",
      "Uploaded by": "Manesh Pingle",
      Action: "Uploaded",
    },
    {
      "File Name": "Home Loan Data.shift.xls",
      "Data Uploaded": "1,29,456",
      "Uploaded Date & Time": "19-july-2024, 12.10 pm",
      Status: "70%",
      "Uploaded by": "Manesh Pingle",
      Action: "Re-Upload",
    },
    {
      "File Name": "Home Loan Data.shift.xls",
      "Data Uploaded": "1,29,456",
      "Uploaded Date & Time": "19-july-2024, 12.10 pm",
      Status: "100%",
      "Uploaded by": "Manesh Pingle",
      Action: "Re-Upload",
    },
    {
      "File Name": "Home Loan Data.shift.xls",
      "Data Uploaded": "1,29,456",
      "Uploaded Date & Time": "19-july-2024, 12.10 pm",
      Status: "1%",
      "Uploaded by": "Manesh Pingle",
      Action: "Failed",
    },
    {
      "File Name": "Home Loan Data.shift.xls",
      "Data Uploaded": "1,29,456",
      "Uploaded Date & Time": "19-july-2024, 12.10 pm",
      Status: "100%",
      "Uploaded by": "Manesh Pingle",
      Action: "Uploaded",
    },
    {
      "File Name": "Home Loan Data.shift.xls",
      "Data Uploaded": "1,29,456",
      "Uploaded Date & Time": "19-july-2024, 12.10 pm",
      Status: "100%",
      "Uploaded by": "Manesh Pingle",
      Action: "Uploaded",
    },
    {
      "File Name": "Home Loan Data.shift.xls",
      "Data Uploaded": "1,29,456",
      "Uploaded Date & Time": "19-july-2024, 12.10 pm",
      Status: "70%",
      "Uploaded by": "Manesh Pingle",
      Action: "Re-Upload",
    },
  ];

  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState("");
  const [data, setExcelData] = useState([]);
  const {
    campaignList,
    setCampaignList,
    loading,
    setLoading,
    templateList,
    setTemplateList,
    currentSelectedCampaign,
    setCurrentSelectedCampaign,
    currentSelectedTemplate,
    setCurrentSelectedTemplate,
    noListText,
    setNoListText,
    fetchBulkImport,
  } = useCampaignContext();

  const handleUploadClick = (event) => {
    if (currentSelectedTemplate === null) {
      alert("Please select a campaign and template");
      return;
    }

    fileInputRef.current.click();

    // const file = event.target.files[0];

    // if (file) {
    //   const reader = new FileReader();
    //   reader.onload = (e) => {
    //     const data = new Uint8Array(e.target.result);
    //     const workbook = XLSX.read(data, { type: "array" });

    //     // Assuming first sheet for import
    //     const firstSheetName = workbook.SheetNames[0];
    //     const worksheet = workbook.Sheets[firstSheetName];

    //     // Convert sheet to JSON with headers
    //     const jsonData = XLSX.utils.sheet_to_json(worksheet); // Without the header option
    //     // console.log("In import", jsonData);
    //     setExcelData(jsonData);
    //     fetchBulkImport(jsonData);
    //   };

    //   reader.readAsArrayBuffer(file);
    //   handleClose(); // Close the modal after file is processed
    // }
  };

  const handleFileInputChange = useCallback((event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      const fileReader = new FileReader();
      fileReader.onload = async (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: "array" });
          const sheetName = workbook.SheetNames[0];
          const excelData = XLSX.utils.sheet_to_json(
            workbook.Sheets[sheetName]
          );
          setExcelData(excelData);
        } catch (error) {
          alert("Error reading file");
        }
      };
      fileReader.readAsArrayBuffer(file);
    } else {
      alert("Please select a valid Excel file");
    }
  }, []);

  const handleUploadPolicy = async () => {
    if (!selectedFile) {
      alert("Please select a file to upload");
      return;
    }
    try {
      console.log("Data ......... : ", data);
      const response = await fetchBulkImport(data);
      setExcelData([]);
      setSelectedFile("");
      // alert(`${response.data.message}`);
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    }
  };

  const handleExportClick = () => {
    // Define the sample headers for the .xlsx file
    const sampleHeaders = [
      [
        "lead_id",
        "lead_name",
        "phone_number",
        // "campaign_id",
        // "campaign_name",
        // "template",
      ],
    ];

    // Define some empty sample data (optional, for demo purposes)
    const sampleData = [
      [null, null, null, null, null, null], // Empty row (or more rows with actual data if needed)
    ];

    // Combine the headers and data
    const combinedData = [...sampleHeaders, ...sampleData];

    // Create a worksheet and workbook
    const worksheet = XLSX.utils.aoa_to_sheet(combinedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sample");

    // Generate and download the file
    XLSX.writeFile(workbook, "SampleFile.xlsx");
  };

  return (
    <DashboardLayout>
      <Box>
        <Box
          padding={"15px"}
          bgcolor={"#fff"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          borderRadius={"8px"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Box>
            <Typography fontWeight={"600"} fontSize={"20px"}>
              Campaign Bulk Upload
            </Typography>
            <Typography fontSize={"12px"} color={"#858585"} fontWeight={"600"}>
              Upload data in bulk
            </Typography>
          </Box>
          <Stack gap={2} direction={"row"}>
            <Stack width={"290px"}>
              <Selector
                data={campaignList}
                selected={currentSelectedCampaign}
                setSelected={setCurrentSelectedCampaign}
                placeholder={"Select Campaign"}
              />
            </Stack>

            {currentSelectedCampaign && (
              <Stack width={"290px"}>
                <Selector
                  data={templateList[currentSelectedCampaign.name]}
                  selected={currentSelectedTemplate}
                  setSelected={setCurrentSelectedTemplate}
                  placeholder={"Select Template"}
                />
              </Stack>
            )}
          </Stack>
        </Box>

        <Box>
          <Box
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            borderRadius={"8px"}
            marginTop={"6px"}
            bgcolor={"#fff"}
            height={"80vh"}
            // border={2}
            p={4}
          >
            <Box
              bgcolor={"#F3F4FF"}
              p={4}
              borderRadius={"10px"}
              mb={"30px"}
              border={2}
              height={"80%"}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
            >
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
                    onClick={handleExportClick}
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
                      {selectedFile ? (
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
                          {selectedFile
                            ? selectedFile.name
                            : "Drag & Drop Your File Here"}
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
                        bgcolor: selectedFile ? theme.background : "#D3D3D3",
                        pointerEvents: !selectedFile ? "none" : "",
                        color: "#fff",
                        width: "20%",
                      }}
                      onClick={handleUploadPolicy}
                    >
                      Upload
                    </Button>
                  </Box>
                  <input
                    type="file"
                    style={{ display: "none" }}
                    accept=".xlsx, .xls, .csv"
                    ref={fileInputRef}
                    onChange={handleFileInputChange}
                  />
                </Box>
              </Box>
            </Box>

            {/* <Typography
              sx={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#000",
                mb: "20px",
              }}
            >
              Uploaded File List
            </Typography> */}
            {/* 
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
            </TableContainer> */}

            {/* <Box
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
            </Box> */}
          </Box>
        </Box>
      </Box>
    </DashboardLayout>
  );
}
