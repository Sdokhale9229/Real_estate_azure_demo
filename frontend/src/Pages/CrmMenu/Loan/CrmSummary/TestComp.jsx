import React, { useState } from "react";
import { Box, Button, Typography, FormControl, FormLabel } from "@mui/material";
import CreateSharpIcon from "@mui/icons-material/CreateSharp";
import DownloadForOfflineSharpIcon from "@mui/icons-material/DownloadForOfflineSharp";
import VisibilitySharpIcon from "@mui/icons-material/VisibilitySharp";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CommonModal from "../../../../common_component/CommonModal"; // Assuming CommonModal is imported from a separate component
import axios from "axios";
import theme from "../../../../common_component/Theme";
const DocumentUploader = () => {
  const [openEditModal, setOpenEditModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append("file", selectedFile);

      try {
        const response = await axios.post("/api/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        console.log("File uploaded successfully:", response.data);
        setOpenEditModal(false); // Close modal after successful upload
      } catch (error) {
        console.error("Error uploading file:", error);
      }
    } else {
      console.error("No file selected.");
    }
  };

  return (
    <FormControl>
      <FormLabel
        sx={{
          fontSize: "16px",
          fontWeight: "600",
          color: "#000",
        }}
      >
        Adhar card
      </FormLabel>

      <Box
        bgcolor={"#F3F4FF"}
        p={1.5}
        sx={{
          borderRadius: "12px",
          width: "250px",
          mb: "8px",
        }}
      >
        <Box
          bgcolor={"#fff"}
          sx={{
            border: `1px dashed ${theme.background}`,
            p: "5px",
            borderRadius: "12px",
            height: "210px",
          }}
        >
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            sx={{ p: "2px", mb: "4px" }}
          >
            <Box
              sx={{ color: theme.background }}
              onClick={() => setOpenEditModal(true)}
            >
              <CreateSharpIcon
                sx={{
                  fontSize: {
                    xl: "25px",
                    lg: "24px",
                    md: "22px",
                    sm: "20px",
                    xs: "21px",
                  },
                }}
              />
            </Box>
            <Box sx={{ color: theme.background }}>
              <DownloadForOfflineSharpIcon
                sx={{
                  fontSize: {
                    xl: "25px",
                    lg: "24px",
                    md: "22px",
                    sm: "20px",
                    xs: "21px",
                  },
                }}
              />
            </Box>
          </Box>

          <Box
            display={"flex"}
            justifyContent={"center"}
            sx={{ height: "120px" }}
          >
            <img alt="aadhar" style={{ width: "70%" }} />
          </Box>

          <Box
            display={"flex"}
            justifyContent={"center"}
            sx={{
              mt: "10px",
              alignItems: "center",
            }}
          >
            <Button
              sx={{
                bgcolor: theme.background,
                color: "#fff",
                width: "50%",
                ":hover": {
                  bgcolor: theme.background,
                },
              }}
            >
              View
              <VisibilitySharpIcon
                sx={{
                  fontSize: {
                    xl: "20px",
                    lg: "20px",
                    md: "18px",
                    sm: "16px",
                    xs: "14px",
                  },
                  ml: "4px",
                }}
              />
            </Button>
          </Box>

          {/* Edit Modal */}
          <CommonModal
            onOpen={() => setOpenEditModal(true)}
            onClose={() => setOpenEditModal(false)}
            open={openEditModal}
            // Close modal when clicking outside the modal content
            onBackdropClick={() => setOpenEditModal(false)}
          >
            <Box
              sx={{
                width: "100%",
                height: "auto",
                border: `1px dashed ${theme.background}`,
                ml: "auto",
                mr: "auto",
                borderRadius: "8px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  p: {
                    xl: "8px",
                    lg: "8px",
                    md: "6px",
                    sm: "4px",
                    xs: "2px",
                  },
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    textAlign: "center",
                    fontSize: {
                      xl: "24px",
                      lg: "20px",
                      md: "14px",
                      sm: "10px",
                      xs: "5px",
                    },
                  }}
                >
                  Edit Document
                </Typography>
                <Button
                  component="label"
                  variant="contained"
                  endIcon={<CloudUploadIcon />}
                  sx={{
                    fontSize: {
                      xl: "16px",
                      lg: "12px",
                      md: "10px",
                      sm: "8px",
                      xs: "5px",
                    },
                  }}
                >
                  Upload file
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf" // Accepting specific file types
                    hidden
                    onChange={handleFileChange}
                  />
                </Button>
              </Box>

              {selectedFile && (
                <Typography sx={{ textAlign: "center", mt: 2 }}>
                  Selected File: {selectedFile.name}
                </Typography>
              )}

              <Box
                display={"flex"}
                justifyContent={"center"}
                sx={{ mt: "10px" }}
              >
                <Button
                  sx={{
                    bgcolor: theme.background,
                    color: "#fff",
                    width: "50%",
                    ":hover": {
                      bgcolor: theme.background,
                    },
                  }}
                  onClick={handleUpload}
                >
                  Update
                </Button>
              </Box>
            </Box>
          </CommonModal>
        </Box>
      </Box>
    </FormControl>
  );
};

export default DocumentUploader;
