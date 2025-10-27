import DashboardLayout from "../../component/DashboardLayout";
import { Box, Typography, Link, Button, Stack } from "@mui/material";
import { useState } from "react";
import { theme } from "../../common_component/Theme";
import WhatsappComponent from "./WhatsappComponent";
import EmailComponent from "./EmailComponent";
import SmsComponent from "./SmsComponent";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailSharpIcon from "@mui/icons-material/EmailSharp";
import SmsIcon from "@mui/icons-material/Sms";
import API from "../../call_api/BaseURL";

export default function Nudges() {
  const [activeComponent, setActiveComponent] = useState(null);
  const [activeLink, setActiveLink] = useState(null);

  const renderComponent = () => {
    switch (activeComponent) {
      case "whatsapp":
        return <WhatsappComponent />;
      case "email":
        return <EmailComponent />;
      case "sms":
        return <SmsComponent />;
      default:
        return (
          <>
            <Typography fontSize={"16px"} fontWeight={"600"} color={"#6b6b6b"}>
              Select a channel for nudge
            </Typography>
            <Box display={"flex"} justifyContent={"center"} mt={"40px"}>
              <img
                src={`${API.assetPath}assets/images/nudge.png`}
                alt="nudge"
                style={{ width: "35%" }}
              />
            </Box>
          </>
        );
    }
  };

  const handleLinkClick = (component) => {
    setActiveComponent(component);
    setActiveLink(component);
  };

  return (
    <>
      <DashboardLayout>
        <Stack direction={"row"} spacing={1} m={0.5}>
          <Box
            bgcolor={"#F3F4FF"}
            borderRadius={"6px"}
            padding={"12px"}
            sx={{
              height: "82vh",
              width: "20%",
              cursor: "pointer",
            }}
          >
            <Button
              sx={{
                bgcolor: theme.background,
                color: "#fff",
                width: "100%",
                mb: "20px",
              }}
            >
              Channels
            </Button>
            <Link
              onClick={() => handleLinkClick("whatsapp")}
              style={{ textDecoration: "none" }}
            >
              <Stack
                sx={{ bgcolor: activeLink === "whatsapp" ? "#D3D3D3" : "" }}
                direction={"row"}
                spacing={2}
                mb={"12px"}
                border={"0.5px solid #6b6b6b"}
                borderRadius={"10px"}
                p={1}
              >
                <WhatsAppIcon sx={{ color: "#25D366", fontSize: "2rem" }} />

                <Typography
                  sx={{ fontSize: "18px", fontWeight: "600", color: "#6b6b6b" }}
                >
                  Whatsapp
                </Typography>
              </Stack>
            </Link>
            <Link
              onClick={() => handleLinkClick("email")}
              style={{ textDecoration: "none" }}
            >
              <Stack
                sx={{ bgcolor: activeLink === "email" ? "#D3D3D3" : "" }}
                direction={"row"}
                spacing={2}
                mb={"12px"}
                border={"0.5px solid #6b6b6b"}
                borderRadius={"10px"}
                p={1}
              >
                <EmailSharpIcon sx={{ color: "#c71610", fontSize: "2rem" }} />

                <Typography
                  sx={{ fontSize: "18px", fontWeight: "600", color: "#6b6b6b" }}
                >
                  Email
                </Typography>
              </Stack>
            </Link>

            <Link
              onClick={() => handleLinkClick("sms")}
              style={{ textDecoration: "none" }}
            >
              <Stack
                sx={{ bgcolor: activeLink === "sms" ? "#D3D3D3" : "" }}
                direction={"row"}
                spacing={2}
                border={"0.5px solid #6b6b6b"}
                borderRadius={"10px"}
                p={1}
              >
                <SmsIcon sx={{ color: "#218aff", fontSize: "2rem" }} />

                <Typography
                  sx={{ fontSize: "18px", fontWeight: "600", color: "#6b6b6b" }}
                >
                  Message
                </Typography>
              </Stack>
            </Link>
          </Box>

          <Box
            bgcolor={"#fff"}
            borderRadius={"16px"}
            padding={"16px"}
            sx={{
              boxShadow: "rgba(0, 0, 0, 0.15) 0px 2px 8px;",
              borderRadius: "8px",
              width: "80%",
            }}
          >
            {renderComponent()}
          </Box>
        </Stack>
      </DashboardLayout>
    </>
  );
}
