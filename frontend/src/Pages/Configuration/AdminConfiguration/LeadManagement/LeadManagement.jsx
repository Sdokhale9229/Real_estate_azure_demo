import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Stack,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import ContactEmergencyIcon from "@mui/icons-material/ContactEmergency";
import AdjustIcon from "@mui/icons-material/Adjust";
import SourceIcon from "@mui/icons-material/Source";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";
import IosShareIcon from "@mui/icons-material/IosShare";
import LeadConfiguration from "./LeadConfiguration";
import { useEffect, useRef, useState } from "react";
import LeadStatus from "./LeadStatus";
import LeadForm from "./LeadForm";
import LeadSource from "./LeadSource";
// import LeadExport from "./LeadExport";
import ReleaseButton from "./ReleaseButton";
import LeadExport from "./LeadExport";
export default function LeadManagement() {
  const [showConfiguration, setShowConfiguration] = useState(false);
  const [showStatus, setShowStatus] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showSource, setShowSource] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const exportRef = useRef(null);

  useEffect(() => {
    if (showExport && exportRef.current) {
      exportRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showExport]);

  const handleConfiguration = () => {
    console.log("Configuration Clicked");
    setShowConfiguration(!showConfiguration);
    setShowStatus(false);
    setShowSource(false);
    setShowForm(false);
    setShowExport(false);
  };

  const handleStatus = () => {
    setShowStatus(!showStatus);
    setShowConfiguration(false);
    setShowSource(false);
    setShowForm(false);
    setShowExport(false);
  };

  const handleSource = () => {
    setShowSource(!showSource);
    setShowConfiguration(false);
    setShowStatus(false);
    setShowForm(false);
    setShowExport(false);
  };

  const handleForm = () => {
    setShowForm(!showForm);
    setShowConfiguration(false);
    setShowStatus(false);
    setShowSource(false);
    setShowExport(false);
  };

  const handleExport = () => {
    setShowExport(!showExport);
    setShowConfiguration(false);
    setShowStatus(false);
    setShowSource(false);
    setShowForm(false);
  };

  // const getCount = () => {
  //   return (sessionStorage.getItem("Lead Changes Count")+ sessionStorage.getItem("Source Changes Count")+ sessionStorage.getItem("Form Changes Count") + sessionStorage.getItem("Status Changes Count")) || 0;
  // }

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
        <Stack>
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
            {/* Lead configuration Card code starts here */}
            <Card
              sx={{
                borderTop: "10px solid #6E76E5",
                bgcolor: "#fff",
                width: "300px", // Fixed width
                minWidth: "300px", // Prevent shrinking below this width
                height: "160px", // Fixed height
                textAlign: "center",
                boxShadow: 3,
                borderRadius: 2,
                "&:hover": {
                  boxShadow: 6,
                },
              }}
              onClick={handleConfiguration} // Navigate on click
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
                  <ContactEmergencyIcon
                    sx={{ fontSize: 40, color: "#6e76e5" }}
                  />
                </Box>
                <CardContent>
                  <Typography
                    fontSize={"20px"}
                    fontWeight={"600"}
                    color={"#000"}
                  >
                    Lead Configuration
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
                    Manage Your Lead Configuration
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
            {/* Lead configuration Card code ends here */}
            {/* Lead status Card code starts here*/}
            <Card
              sx={{
                borderTop: "10px solid #6E76E5",
                bgcolor: "#fff",
                width: "300px", // Fixed width
                minWidth: "300px", // Prevent shrinking below this width
                height: "160px", // Fixed height
                textAlign: "center",
                boxShadow: 3,
                borderRadius: 2,
                "&:hover": {
                  boxShadow: 6,
                },
              }}
              onClick={handleStatus} // Navigate on click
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
                  <AdjustIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
                </Box>
                <CardContent>
                  <Typography
                    fontSize={"20px"}
                    fontWeight={"600"}
                    color={"#000"}
                  >
                    Lead Status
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
                    Manage Your Lead Status
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            {/* Lead status Card code ends here*/}
            {/* Lead source Card code starts here */}
            <Card
              sx={{
                borderTop: "10px solid #6E76E5",
                bgcolor: "#fff",
                // maxWidth: 300,
                width: "300px", // Fixed width
                minWidth: "300px", // Prevent shrinking below this width
                height: "160px", // Fixed height
                textAlign: "center",
                boxShadow: 3,
                borderRadius: 2,
                "&:hover": {
                  boxShadow: 6,
                },
              }}
              onClick={handleSource} // Navigate on click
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
                  <SourceIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
                </Box>
                <CardContent>
                  <Typography
                    fontSize={"20px"}
                    fontWeight={"600"}
                    color={"#000"}
                  >
                    Lead Source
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
                    Manage your lead sources
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
            {/* Lead source Card code ends here */}
            {/* Customize Your Lead Form Card code starts here */}
            <Card
              sx={{
                borderTop: "10px solid #6E76E5",
                bgcolor: "#fff",
                // maxWidth: 300,
                width: "300px", // Fixed width
                minWidth: "300px", // Prevent shrinking below this width
                height: "160px", // Fixed height
                textAlign: "center",
                boxShadow: 3,
                borderRadius: 2,
                "&:hover": {
                  boxShadow: 6,
                },
              }}
              onClick={handleForm} // Navigate on click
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
                  <FormatAlignJustifyIcon
                    sx={{ fontSize: 40, color: "#6e76e5" }}
                  />
                </Box>
                <CardContent>
                  <Typography
                    fontSize={"20px"}
                    fontWeight={"600"}
                    color={"#000"}
                  >
                    Lead Form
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
                    Manage your Lead Form
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
            {/* Customize Your Lead Form Card code ends here */}
            {/* Export Leads Card code starts here */}
            <Card
              sx={{
                borderTop: "10px solid #6E76E5",
                bgcolor: "#fff",
                width: "300px", // Fixed width
                minWidth: "300px", // Prevent shrinking below this width
                height: "160px", // Fixed height
                textAlign: "center",
                boxShadow: 3,
                borderRadius: 2,
                // filter: "blur(1px)", // Apply blur effect
                // transition: "filter 0.3s", // Smooth transition for blur
                // "&:hover": {
                //   boxShadow: 6,
                //   filter: "blur(1px)", // Remove blur on hover
                // },
              }}
              onClick={handleExport} // Navigate on click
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
                  <IosShareIcon sx={{ fontSize: 40, color: "#6e76e5" }} />
                </Box>
                <CardContent>
                  <Typography
                    fontSize={"20px"}
                    fontWeight={"600"}
                    color={"#000"}
                  >
                    Export Leads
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
                    Download your lead data in bulk
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
            {/* Export Leads Card code ends here  */}
          </Stack>
        </Stack>
      </Box>
      {showConfiguration && <LeadConfiguration />}

      {showStatus && <LeadStatus />}

      {showSource && <LeadSource />}

      {showForm && <LeadForm />}

      {showExport && (
        <div ref={exportRef} style={{ marginTop: "20px" }}>
          <LeadExport />
        </div>
      )}
    </>
  );
}
