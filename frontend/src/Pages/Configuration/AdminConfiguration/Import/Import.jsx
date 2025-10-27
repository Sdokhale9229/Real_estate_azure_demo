import React from "react";
import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardActionArea,
  CardContent,
  Stack,
} from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import DomainAddIcon from "@mui/icons-material/DomainAdd";
import BrowserUpdatedIcon from "@mui/icons-material/BrowserUpdated";
import BulkLeadImport from "./ImportCards/BulkLeadImport";

export default function Import() {
  const [showLeadImport, setShowLeadImport] = useState(false);
  const [showBatchImport, setShowBatchImport] = useState(false);
  const [showPropertyImport, setShowPropertyImport] = useState(false);

  const handleBulkLeadImport = () => {
    console.log("Bulk Lead Import Clicked");
    setShowLeadImport(!showLeadImport);
    setShowBatchImport(false);
    setShowPropertyImport(false);
  };
  return (
    <>
      <Box
        borderRadius={2}
        bgcolor={"#fff"}
        mt={"10px"}
        padding={"2rem"}
        // mb={"0.5rem"}
        sx={{
          overflowX: "auto", // Enable horizontal scrolling
          maxWidth: "100%",
        }}
      >
        <Stack
          sx={{
            display: "flex",
            justifyContent: "start",
            flexDirection: "row",
            flexWrap: "nowrap", // Ensure no wrapping to allow horizontal scroll
            width: "100%",
            gap: "3.5rem",
            whiteSpace: "nowrap", // Prevent content from wrapping to the next line
          }}
        >
          {/* Bulk Lead Import Card code starts */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              // maxWidth: 300,
              width: "300px",
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
            }}
            onClick={handleBulkLeadImport}
          >
            <CardActionArea>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <FileDownloadIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Lead Import
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Upload Your Lead Data in Bulk
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Bulk Lead Import Card code ends */}
          {/* Batch Lead Import Card code starts */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              // maxWidth: 300,
              width: "300px",

              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
              pointerEvents: "none", // Disable pointer events
              opacity: 0.7, // Make it semi-transparent
            }}
          >
            <CardActionArea disabled>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <BrowserUpdatedIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Batch Lead Import
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Upload your leads & assign it to some agent
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Batch Lead Import Card code ends */}
          {/* Bulk Property Import Card code starts */}
          <Card
            sx={{
              borderTop: "10px solid #6E76E5",
              bgcolor: "#fff",
              // maxWidth: 300,
              width: "300px",
              textAlign: "center",
              boxShadow: 3,
              borderRadius: 2,
              "&:hover": {
                boxShadow: 6,
              },
              pointerEvents: "none", // Disable pointer events
              opacity: 0.7, // Make it semi-transparent
            }}
          >
            <CardActionArea disabled>
              <Box
                sx={{
                  padding: 2,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <DomainAddIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
              </Box>
              <CardContent>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Property Import
                </Typography>
                <Typography
                  mt={1}
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Upload Your Property Data in Bulk
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
          {/* Bulk Property Import Card code ends */}
        </Stack>
      </Box>
      {showLeadImport && <BulkLeadImport />}
    </>
  );
}
