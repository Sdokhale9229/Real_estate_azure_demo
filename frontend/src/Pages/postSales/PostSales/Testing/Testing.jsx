// import DashboardLayout from "../../../../component/DashboardLayout";

// const cardData = [
//   {
//     title: "Interview Line-Ups",
//     value: 50,
//     change: 70.5,
//     trend: "up",
//     description: "from last week",
//     bgColor: "#DFF6FF",
//   },
//   {
//     title: "Selected Candidate",
//     value: 12,
//     change: 70.5,
//     trend: "down",
//     description: "from last week",
//     bgColor: "#FFF4DF",
//   },
//   {
//     title: "Selected Candidate",
//     value: 50,
//     change: 70.5,
//     trend: "up",
//     description: "from last week",
//     bgColor: "#EADFFF",
//   },
//   {
//     title: "Total Onboarding",
//     value: 12,
//     change: 70.5,
//     trend: "down",
//     description: "from last week",
//     bgColor: "#FFE4E4",
//   },
// ];

// const categoryData = [
//   { label: "Wealth Manager", value: 25, color: "#5885E9" },
//   { label: "Tele caller", value: 22, color: "#FFD966" },
//   { label: "Full stack", value: 12, color: "#D9C3F7" },
//   { label: "UI/UX Designer", value: 13, color: "#6CD9A8" },
//   { label: "HR Manager", value: 10, color: "#F79773" },
// ];

// const interviewData = [
//   {
//     name: "Shubham Yadav",
//     mobile: "7129836548",
//     age: 27,
//     location: "Mumbai",
//     selectedFor: "Ui/UX Designer",
//     department: "IT",
//     stage: "R1",
//   },
//   {
//     name: "Pooja Singh",
//     mobile: "8129836548",
//     age: 30,
//     location: "Bhopal",
//     selectedFor: "Wealth Manager",
//     department: "Finserv",
//     stage: "R2",
//   },
//   {
//     name: "Aditya Krishna",
//     mobile: "9329836548",
//     age: 21,
//     location: "Chandigarh",
//     selectedFor: "Web- Designer",
//     department: "IT",
//     stage: "R1",
//   },
//   {
//     name: "Vinay Sahani",
//     mobile: "7729836548",
//     age: 26,
//     location: "Mumbai",
//     selectedFor: "Full Stack",
//     department: "IT",
//     stage: "R3",
//   },
// ];

// export default function Testing() {
//   const total = categoryData.reduce((sum, item) => sum + item.value, 0); // Total value for the donut chart
//   let cumulativeValue = 0; // Initialize cumulative value
//   return (
//     <DashboardLayout>
//       <Box
//         style={{
//           width: "100%",
//           margin: "0 auto",
//           backgroundColor: "#f2f4fa",
//           color: "#fff",
//         }}
//       >
//         {/* Header Section */}
//         <Box
//           style={{
//             // border: "2px solid red",
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             padding: "10px",
//           }}
//         >
//           <Box>
//             <p
//               style={{
//                 color: "#5E6462",
//                 fontSize: "24px",
//                 fontWeight: "500",
//                 fontFamily: "Lato",
//               }}
//             >
//               HR Dashboard
//             </p>
//           </Box>
//           <Box style={{ display: "flex", gap: "10px" }}>
//             <input
//               type="text"
//               placeholder="Search by name"
//               style={{
//                 width: "100%",
//                 padding: "10px",
//                 color: "white",
//                 backgroundColor: "#fff",
//                 border: "1px solid #000000",
//                 borderRadius: "5px",
//                 outline: "none",
//                 fontSize: "16px",
//                 boxSizing: "border-box",
//               }}
//             />
//             <button
//               style={{
//                 color: "#fff",
//                 backgroundColor: "#1E7A8A",
//                 border: "none",
//                 borderRadius: "5px",
//                 padding: "10px 20px",
//                 fontWeight: "600",
//                 fontFamily: "Open Sans",
//                 fontSize: "16px",
//                 cursor: "pointer",
//               }}
//             >
//               Search
//             </button>
//           </Box>
//           <Box>
//             <button
//               style={{
//                 color: "#fff",
//                 backgroundColor: "#1E7A8A",
//                 border: "none",
//                 borderRadius: "5px",
//                 padding: "10px 20px",
//                 fontWeight: "600",
//                 fontFamily: "Open Sans",
//                 fontSize: "20px",
//                 cursor: "pointer",
//                 display: "flex",
//                 alignItems: "center",
//               }}
//             >
//               <img
//                 style={{
//                   width: "20px",
//                   height: "20px",
//                   filter: "invert(1)",
//                   marginRight: "10px",
//                 }}
//                 src="https://cdn-icons-png.flaticon.com/512/107/107799.png"
//                 alt="Assign Icon"
//               />
//               Filter
//             </button>
//           </Box>
//         </Box>
//         {/* Card Section Main Container */}
//         <Box
//           style={{
//             marginTop: "2rem",
//             display: "flex",
//             flexDirection: "row",
//             justifyContent: "space-between",
//             width: "100%",
//           }}
//         >
//           {/* Left Side Card Container */}

//           <Box
//             style={{
//               border: "2px solid blue",

//               width: "50%",
//               display: "flex",
//               flexWrap: "wrap",
//               gap: "20px",
//               justifyContent: "center",
//             }}
//           >
//             {cardData.map((card, index) => (
//               <Box
//                 key={index}
//                 style={{
//                   width: "250px",
//                   borderRadius: "10px",
//                   boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
//                   textAlign: "center",
//                   fontFamily: "Arial, sans-serif",
//                 }}
//               >
//                 <h3
//                   style={{
//                     padding: "10px",
//                     backgroundColor: card.bgColor,
//                     margin: "0 0 10px 0",
//                     fontSize: "18px",
//                     color: "#333",
//                   }}
//                 >
//                   {card.title}
//                 </h3>
//                 <Box
//                   style={{
//                     fontSize: "36px",
//                     fontWeight: "bold",
//                     color: "#333",
//                   }}
//                 >
//                   {card.value}
//                 </Box>
//                 <Box
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     margin: "10px 0",
//                   }}
//                 >
//                   <span
//                     style={{
//                       fontSize: "16px",
//                       color: card.trend === "up" ? "green" : "red",
//                       marginRight: "5px",
//                     }}
//                   >
//                     {card.trend === "up" ? "↑" : "↓"}
//                   </span>
//                   <span
//                     style={{
//                       fontSize: "16px",
//                       color: card.trend === "up" ? "green" : "red",
//                     }}
//                   >
//                     {card.change}%
//                   </span>
//                 </Box>
//                 <Box style={{ fontSize: "14px", color: "#777" }}>
//                   {card.description}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//           {/* Right Side Doughnut Section */}

//           <Box
//             style={{
//               display: "flex",
//               flexDirection: "column",
//               width: "50%",
//               border: "2px solid red",
//               justifyContent: "space-around",
//               padding: "20px",
//               backgroundColor: "#F8FAFC",
//               borderRadius: "10px",
//               boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
//               fontFamily: "Arial, sans-serif",
//             }}
//           >
//             <h3
//               style={{
//                 fontSize: "16px",
//                 color: "#333",
//                 marginBottom: "10px",
//               }}
//             >
//               Hiring By Category
//             </h3>
//             <Box
//               style={{
//                 display: "flex",
//                 justifyContent: "space-around",
//                 alignItems: "center",
//               }}
//             >
//               {/* Donut Chart */}
//               <Box
//                 style={{
//                   position: "relative",
//                   width: "150px",
//                   height: "150px",
//                   borderRadius: "50%",
//                   background:
//                     "conic-gradient(" +
//                     categoryData
//                       .map((item) => {
//                         const start = (cumulativeValue / total) * 100;
//                         cumulativeValue += item.value;
//                         const end = (cumulativeValue / total) * 100;
//                         return `${item.color} ${start}% ${end}%`;
//                       })
//                       .join(", ") +
//                     ")",
//                 }}
//               >
//                 <Box
//                   style={{
//                     position: "absolute",
//                     top: "50%",
//                     left: "50%",
//                     transform: "translate(-50%, -50%)",
//                     width: "80px",
//                     height: "80px",
//                     borderRadius: "50%",
//                     backgroundColor: "#fff",
//                   }}
//                 ></Box>
//               </Box>

//               {/* Legend */}
//               <Box
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   gap: "10px",
//                 }}
//               >
//                 {categoryData.map((item, index) => (
//                   <Box
//                     key={index}
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "10px",
//                     }}
//                   >
//                     <Box
//                       style={{
//                         width: "10px",
//                         height: "10px",
//                         borderRadius: "50%",
//                         backgroundColor: item.color,
//                       }}
//                     ></Box>
//                     <span style={{ fontSize: "14px", color: "#333" }}>
//                       {item.label}
//                     </span>
//                   </Box>
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         </Box>
//         {/* Table Container Section */}
//         <Box style={{ marginTop: "2rem" }}>
//           <h2
//             style={{
//               textAlign: "left",
//               color: "#5E6462",
//               fontSize: "24px",
//               fontWeight: "500",
//               lineHeight: "29px",
//             }}
//           >
//             Interview Line-Ups
//           </h2>
//           <table
//             style={{
//               marginTop: "1rem",
//               width: "100%",
//               borderCollapse: "collapse",
//               border: "1px solid #ccc",
//               textAlign: "left",
//             }}
//           >
//             <thead>
//               <tr>
//                 {[
//                   "Cand. Name",
//                   "Mobile No.",
//                   "Age",
//                   "Location",
//                   "Selected For",
//                   "Department",
//                   "Stage",
//                 ].map((header) => (
//                   <th
//                     key={header}
//                     style={{
//                       borderBottom: "2px solid #ccc",
//                       padding: "10px 15px",
//                       background: "#f9f9f9",
//                       color: "#555",
//                     }}
//                   >
//                     {header}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {interviewData.map((candidate, index) => (
//                 <tr key={index} style={{ borderBottom: "1px solid #eee" }}>
//                   <td
//                     style={{
//                       padding: "10px 15px",
//                       display: "flex",
//                       alignItems: "center",
//                     }}
//                   >
//                     <img
//                       src="https://via.placeholder.com/40"
//                       alt="Profile"
//                       style={{
//                         width: "40px",
//                         height: "40px",
//                         borderRadius: "50%",
//                         marginRight: "10px",
//                       }}
//                     />
//                     <Box>
//                       <Box style={{ fontWeight: "bold", color: "#333" }}>
//                         {candidate.name}
//                       </Box>
//                       <Box style={{ color: "#777", fontSize: "12px" }}>
//                         Assigned to Rohit
//                       </Box>
//                     </Box>
//                   </td>
//                   <td style={{ padding: "10px 15px", color: "#555" }}>
//                     {candidate.mobile}
//                   </td>
//                   <td style={{ padding: "10px 15px", color: "#555" }}>
//                     {candidate.age}
//                   </td>
//                   <td style={{ padding: "10px 15px", color: "#555" }}>
//                     {candidate.location}
//                   </td>
//                   <td style={{ padding: "10px 15px", color: "#555" }}>
//                     {candidate.selectedFor}
//                   </td>
//                   <td style={{ padding: "10px 15px", color: "#555" }}>
//                     {candidate.department}
//                   </td>
//                   <td style={{ padding: "10px 15px", color: "#555" }}>
//                     {candidate.stage}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </Box>
//       </Box>
//     </DashboardLayout>
//   );
// }

// import React, { useState } from "react";
// import {
//   Container,
//   Typography,
//   Button,
//   IconButton,
//   TextField,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableRow,
//   Paper,
// } from "@mui/material";
// import { Add, Delete, Visibility } from "@mui/icons-material";

// const Testing = () => {
//   const [documents, setDocuments] = useState([]);
//   const [previewFile, setPreviewFile] = useState(null);

//   const handleAddRow = () => {
//     setDocuments([...documents, { title: "", file: null }]);
//   };

//   const handleFileChange = (index, event) => {
//     const newDocuments = [...documents];
//     newDocuments[index].file = event.target.files[0];
//     setDocuments(newDocuments);
//   };

//   const handleTitleChange = (index, event) => {
//     const newDocuments = [...documents];
//     newDocuments[index].title = event.target.value;
//     setDocuments(newDocuments);
//   };

//   const handleDeleteRow = (index) => {
//     setDocuments(documents.filter((_, i) => i !== index));
//   };

//   const handlePreview = (file) => {
//     setPreviewFile(file);
//   };

//   const handleClosePreview = () => {
//     setPreviewFile(null);
//   };

//   return (
//     <Container>
//       <Typography variant="h5" gutterBottom>
//         ADD Documents
//       </Typography>
//       <Button variant="contained" startIcon={<Add />} onClick={handleAddRow}>
//         Add
//       </Button>
//       <TableContainer component={Paper} sx={{ marginTop: 2 }}>
//         <Table>
//           <TableBody>
//             {documents.map((doc, index) => (
//               <TableRow key={index}>
//                 <TableCell>
//                   <TextField
//                     label="Document Title"
//                     value={doc.title}
//                     onChange={(e) => handleTitleChange(index, e)}
//                     fullWidth
//                   />
//                 </TableCell>
//                 <TableCell>
//                   <input
//                     type="file"
//                     accept="image/*,.pdf"
//                     onChange={(e) => handleFileChange(index, e)}
//                   />
//                 </TableCell>
//                 <TableCell>
//                   <IconButton
//                     color="primary"
//                     onClick={() => handlePreview(doc.file)}
//                     disabled={!doc.file}
//                   >
//                     <Visibility />
//                   </IconButton>
//                 </TableCell>
//                 <TableCell>
//                   <IconButton
//                     color="error"
//                     onClick={() => handleDeleteRow(index)}
//                   >
//                     <Delete />
//                   </IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//       <Dialog open={Boolean(previewFile)} onClose={handleClosePreview}>
//         <DialogTitle>Document Preview</DialogTitle>
//         <DialogContent>
//           {previewFile && previewFile.type.includes("image") ? (
//             <img
//               src={URL.createObjectURL(previewFile)}
//               alt="Preview"
//               style={{ width: "100%", height: "auto" }}
//             />
//           ) : previewFile && previewFile.type === "application/pdf" ? (
//             <embed
//               src={URL.createObjectURL(previewFile)}
//               type="application/pdf"
//               width="100%"
//               height="500px"
//             />
//           ) : (
//             <Typography>No preview available</Typography>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClosePreview} color="primary">
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Container>
//   );
// };

// export default Testing;

import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";

const documentData = [
  "https://www.uponlytech.com/uponly_one_realestate_uat_backend/documents/37/doc_1.pdf",
  "https://www.uponlytech.com/uponly_one_realestate_uat_backend/documents/37/doc_2.pdf",
];

const Testing = () => {
  const [open, setOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState("");

  // Function to open the modal with selected document
  const handlePreview = (doc) => {
    setSelectedDoc(doc);
    setOpen(true);
  };

  // Function to close the modal
  const handleClose = () => {
    setOpen(false);
    setSelectedDoc("");
  };

  // Function to extract document name from URL
  const getDocumentName = (url) => {
    return url.split("/").pop();
  };

  // Function to download document directly
  const handleDownload = (doc) => {
    const link = document.createElement("a");
    link.href = doc;
    link.setAttribute("download", getDocumentName(doc));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Box
      style={{ padding: 20, display: "flex", flexDirection: "column", gap: 20 }}
    >
      <Typography variant="h4" gutterBottom>
        Documents
      </Typography>

      <Box
        border={2}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {documentData.map((doc, index) => (
          <Card
            key={index}
            sx={{
              border: "2px solid red",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
              borderRadius: 8,
              textAlign: "center",
            }}
          >
            <CardContent>
              <PictureAsPdfIcon style={{ fontSize: 50, color: "#D32F2F" }} />
              <Typography variant="body1" style={{ margin: "10px 0" }}>
                {getDocumentName(doc)}
              </Typography>
              <Box
                style={{ display: "flex", justifyContent: "center", gap: 10 }}
              >
                <Button
                  variant="contained"
                  startIcon={<VisibilityIcon />}
                  sx={{ bgcolor: "#6E76E5" }}
                  onClick={() => handlePreview(doc)}
                >
                  View
                </Button>
                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  sx={{ bgcolor: "#6E76E5" }}
                  onClick={() => handleDownload(doc)}
                >
                  Download
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Modal for Preview */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          Document Preview
          <IconButton
            onClick={handleClose}
            style={{ position: "absolute", right: 10, top: 10 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {selectedDoc && (
            <iframe
              src={selectedDoc}
              title="PDF Preview"
              width="100%"
              height="500px"
              style={{ border: "none" }}
            ></iframe>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            sx={{ bgcolor: "#6E76E5" }}
            onClick={() => handleDownload(selectedDoc)}
          >
            Download
          </Button>
          <Button
            onClick={handleClose}
            variant="contained"
            sx={{ bgcolor: "#6E76E5" }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Testing;
