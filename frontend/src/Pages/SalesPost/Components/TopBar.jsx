import React, { useState } from "react";
import {
  Box,
  Button,
  Stack,
  Typography,
  Tooltip,
  Fade,
  Badge,
} from "@mui/material";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import BarChartIcon from "@mui/icons-material/BarChart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { useExportDataContextPost } from "../context/ExportDataContextPost";
import { exportExcel } from "../../../common_component/ExportExcel";

function TopBar() {
  const { ExportData } = useExportDataContextPost();
  const [isHovered, setIsHovered] = useState(false);

  const handleExport = () => {
    const onlySelected = ExportData.length > 0 ? ExportData : "";
    exportExcel({ data: onlySelected, filename: "Post Sales Data" });
  };

  return (
    <Box
      bgcolor="#FFFFFF"
      mr="3px"
      p={3}
      borderRadius="16px"
      mb="15px"
      boxShadow="0 8px 30px rgba(0, 0, 0, 0.08)"
      sx={{
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: "0 10px 35px rgba(0, 0, 0, 0.12)",
        },
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "5px",
          background: "linear-gradient(90deg, #4776E6 0%, #8E54E9 100%)",
        },
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        flexDirection={["column", "row"]}
        spacing={2}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              background: "linear-gradient(135deg, #4776E6 0%, #8E54E9 100%)",
              borderRadius: "12px",
              p: 1.8,
              mr: 2.5,
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 15px rgba(78, 118, 230, 0.25)",
              transform: "rotate(-5deg)",
            }}
          >
            <BarChartIcon sx={{ color: "#fff", fontSize: 32 }} />
          </Box>

          <Box>
            <Typography
              fontSize="30px"
              fontWeight="800"
              letterSpacing="-0.5px"
              sx={{
                mb: 0.5,
                background: "linear-gradient(90deg, #4776E6 0%, #8E54E9 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
              }}
            >
              Post Sales
            </Typography>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography
                fontSize="16px"
                fontWeight="500"
                color="#696969"
                sx={{
                  letterSpacing: "0.5px",
                  "@media (max-width: 600px)": {
                    mb: "20px",
                  },
                }}
              >
                Monitor Your Sales Performance
              </Typography>
              <Badge
                badgeContent={ExportData.length > 0 ? ExportData.length : null}
                color="secondary"
                sx={{ "& .MuiBadge-badge": { backgroundColor: "#8E54E9" } }}
              >
                <TrendingUpIcon sx={{ color: "#4CAF50", ml: 1 }} />
              </Badge>
            </Stack>
          </Box>
        </Box>

        <Box>
          <Tooltip
            title="Export all selected data to Excel"
            placement="top"
            TransitionComponent={Fade}
            arrow
          >
            <Button
              variant="contained"
              onClick={handleExport}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              sx={{
                background: isHovered
                  ? "linear-gradient(45deg, #4776E6 0%, #8E54E9 100%)"
                  : "#F4F7FE",
                color: isHovered ? "#FFF" : "#4776E6",
                height: "50px",
                borderRadius: "12px",
                padding: "0 24px",
                fontWeight: "600",
                fontSize: "16px",
                boxShadow: isHovered
                  ? "0 8px 20px rgba(78, 118, 230, 0.3)"
                  : "0 4px 12px rgba(0, 0, 0, 0.05)",
                transition: "all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                textTransform: "none",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 10px 25px rgba(78, 118, 230, 0.4)",
                },
              }}
            >
              <FileUploadOutlinedIcon
                sx={{
                  mr: 1,
                  transition: "all 0.3s ease",
                  transform: isHovered ? "translateY(-3px) scale(1.2)" : "none",
                  fontSize: "22px",
                }}
              />
              Export Data
            </Button>
          </Tooltip>
        </Box>
      </Stack>
    </Box>
  );
}

export default TopBar;
