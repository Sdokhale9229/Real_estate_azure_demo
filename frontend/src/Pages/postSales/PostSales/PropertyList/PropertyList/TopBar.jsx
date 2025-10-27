import React, { useEffect } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import GridViewIcon from "@mui/icons-material/GridView";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import { useNavigate } from "react-router-dom";
import API from "../../../../../call_api/BaseURL";
import { useGridViewContext } from "../../context/GridViewContext";
import { useExportDataContext } from "../../context/ExportDataContext";
import properties from "../../constant/properties";
import { exportExcel } from "../../../../../common_component/ExportExcel";
import { useWidthContext } from "../../../../../context/widthContext";

function TopBar() {
  const { ExportData, setExportData, mainData, setMainData } =
    useExportDataContext();
  const { gridView, setGridView } = useGridViewContext();
  const navigate = useNavigate();
  const { screenWidth } = useWidthContext();
  const handleToggleGridView = () => {
    setGridView(!gridView);
  };

  const handleExport = () => {
    const onlySelected = ExportData.length > 0 ? ExportData : mainData;
    exportExcel({ data: onlySelected, filename: "Properties Data" });

    // console.log(ExportData);
  };

  return (
    <>
      <Box
        bgcolor={"#FFFFFF"}
        mr={"3px"}
        padding={1}
        paddingX={{ md: "2", xs: "20px" }}
        borderRadius={"10px"}
        mb={"3px"}
        borderTop={`${screenWidth > 480 ? "8px" : "4px"} solid #6E76E5`}
        sx={{
          boxShadow:
            "rgb(204, 219, 232) 3px 3px 6px 0px inset, rgba(255, 255, 255, 0.5) -3px -3px 6px 1px inset",
        }}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexDirection={"row"}
          alignItems={"center"}
        >
          <Box>
            <Typography
              fontSize={{ md: "25px", xs: "16px" }}
              fontWeight={"600"}
              color={"#000"}
            >
              Inventory
            </Typography>
            <Typography
              fontSize={{ md: "16px", xs: "12px" }}
              fontWeight={"600"}
              color={"#858585"}
              // sx={{
              //   "@media (max-width: 600px)": {
              //     mb: "20px",
              //   },
              // }}
            >
              Property List
            </Typography>
          </Box>

          {screenWidth > 480 && (
            <Box>
              <Stack
                direction={"row"}
                spacing={2}
                width={"100%"}
                alignItems={"center"}
                // border={2}
              >
                {!gridView && (
                  <Button
                    sx={{
                      bgcolor: "#F3F4FF",
                      color: "black",
                      height: "40px",
                      padding: "0 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "600",
                      width: "auto",
                      whiteSpace: "nowrap",
                    }}
                    onClick={handleExport}
                    // disabled={ExportData.length === 0}
                  >
                    <Box fontSize={"0.2rem"} pl={"8px"} color={"#6E76E5"}>
                      <FileUploadOutlinedIcon />
                    </Box>
                    &nbsp; Export
                  </Button>
                )}{" "}
                {/* <Button
                  sx={{
                    bgcolor: "#F3F4FF",
                    color: "black",
                    height: "40px",
                    padding: "0 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    width: "auto",
                    whiteSpace: "nowrap",
                    fontSize: "15px",
                  }}
                  onClick={handleToggleGridView}
                >
                  <Box fontSize={"0.2rem"} pl={"12px"} color={"#6E76E5"}>
                    <GridViewIcon />
                  </Box>
                  &nbsp;
                  {gridView ? "List Mode" : "Grid Mode"}
                </Button> */}
              </Stack>
            </Box>
          )}
        </Stack>
      </Box>
    </>
  );
}

export default TopBar;
