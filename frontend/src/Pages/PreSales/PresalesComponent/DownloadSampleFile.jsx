import React from "react";
import { Button } from "@mui/material";
import * as XLSX from "xlsx";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

const DownloadSampleFile = ({ isAssignedTo }) => {
  const handleDownload = () => {
    // Define base headers
    const baseHeaders = [
      "name",
      "contact",
      "email",
      "country",
      "state",
      "city",
      "property",
      "status",
    ];

    // Conditionally add assigned_to_id column
    const conditionalHeaders = isAssignedTo ? ["assigned_to_id"] : [];

    // Add remaining headers
    const remainingHeaders = ["configuration", "source"];

    // Combine all headers
    const sampleHeaders = [
      [...baseHeaders, ...conditionalHeaders, ...remainingHeaders],
    ];

    // Create sample data with appropriate number of null values
    const totalColumns =
      baseHeaders.length + conditionalHeaders.length + remainingHeaders.length;
    const sampleData = [
      Array(totalColumns).fill(null), // Empty row with correct number of columns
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
    <Button
      variant="contained"
      sx={{
        bgcolor: "#6E76E5",
        color: "#fff",
        height: "40px",
        padding: "0 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "600",
        width: "auto",
        whiteSpace: "nowrap",
        label: "Filter",
        "&:hover": {
          bgcolor: "#4752C4", // Darker background on hover
        },
        "&:active": {
          bgcolor: "#6E76E5", // Even darker background when clicked
        },
      }}
      onClick={handleDownload}
    >
      Download Sample File
      <FileDownloadIcon sx={{ ml: 1 }} />
    </Button>
  );
};

export default DownloadSampleFile;
