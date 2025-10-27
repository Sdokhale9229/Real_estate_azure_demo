import React, { useState } from "react";
import Papa from "papaparse";
import { Button, Modal, Box, Typography } from "@mui/material";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import * as XLSX from "xlsx";

import { useImportContext } from "../../../../PreSales/PresalesComponent/preSales_Context/ImportContext";
import useBulkImport from "../../../../PreSales/PresalesComponent/hooks/useBulkImportModal";
import DownloadSampleFile from "../../../../PreSales/PresalesComponent/DownloadSampleFile";
import { ProgressLoader } from "../../../../PreSales/PresalesComponent/ProgressLoader/ProgressLoader";

const BulkLeadImport = () => {
  const { excelData, setExcelData } = useImportContext();
  const {
    fetchBulkImport,
    progress,
    setProgress,
    isFileChosen,
    setIsFileChosen,
    open,
    setOpen,
    handleOpen,
    handleClose,
  } = useBulkImport();

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        // Assuming first sheet for import
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Convert sheet to JSON with headers
        const jsonData = XLSX.utils.sheet_to_json(worksheet); // Without the header option
        // console.log("In import", jsonData);
        setExcelData(jsonData);
        setIsFileChosen(true);
        fetchBulkImport(jsonData);
      };

      reader.readAsArrayBuffer(file);
      // Close the modal after file is processed
    }
  };

  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
    borderRadius: "1rem",
    borderTop: "10px solid #6E76E5",
  };

  return (
    <div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          boxShadow: "rgba(0, 0, 0, 0.15) 0px 2px 8px;",
          borderRadius: 2,
          bgcolor: "#fff",
          padding: "15px",
        }}
      >
        <Box>
          <Typography fontWeight={"600"} fontSize={"20px"} color={"#000"}>
            Bulk Lead Import
          </Typography>
          <Typography color={"#858585"} fontWeight={"600"} fontSize={"14px"}>
            Import leads in bulk
          </Typography>
        </Box>
        <Box>
          <Button
            sx={{
              bgcolor: "#F3F4FF",
              color: "#6E76E5",
              height: "40px",
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
              width: "auto",
              whiteSpace: "nowrap",
              "&:hover": {
                bgcolor: "#6E76E5",
                color: "#fff",
              },
            }}
            onClick={handleOpen}
          >
            Import
            <Box fontSize={"0.2rem"} pl={"12px"}>
              <SaveAltIcon />
            </Box>
          </Button>
        </Box>
      </Box>

      <Modal open={open} onClose={handleClose}>
        {isFileChosen ? (
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 400,
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 4,
              borderRadius: "1rem",
              borderTop: "10px solid #6E76E5",
              display: "flex",
              justifyContent: "start",
              alignItems: "center",
              height: "150px",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <Typography variant="h5" fontWeight={"600"}>
              Bulk Import in progress
            </Typography>
            <ProgressLoader progress={progress}></ProgressLoader>
          </Box>
        ) : (
          <Box sx={modalStyle}>
            <Typography variant="h6" component="h2">
              Import CSV/Excel File
            </Typography>
            <br></br>

            <DownloadSampleFile></DownloadSampleFile>
            <br></br>
            <input
              type="file"
              accept=".csv, .xlsx, .xls"
              id="csvFileInput"
              onChange={handleFileChange}
              style={{ marginTop: "20px" }}
            />
            <Box display={"flex"} justifyContent={"end"}>
              {" "}
              <Button
                variant="contained"
                onClick={handleClose}
                sx={{
                  marginTop: "10px",
                  backgroundColor: "#6E76E5",
                  ml: "auto",
                }}
              >
                Cancel
              </Button>
            </Box>
          </Box>
        )}
      </Modal>
    </div>
  );
};

export default BulkLeadImport;
