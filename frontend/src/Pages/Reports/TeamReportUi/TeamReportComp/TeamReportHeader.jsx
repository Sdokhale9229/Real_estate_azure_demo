import {
  Box,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Modal,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import API from "../../../../call_api/BaseURL";
import React, { useState } from "react";
import { theme } from "../../../../common_component/Theme";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { useNavigate } from "react-router-dom";
import CustomDatePicker from "../../../../common_component/CustomDatePicker";
// import CustomDatePicker from "../../../../common_component/CustomDatePicker";

export default function TeamReportHeader({ dashboardData }) {
  const options = [
    { text: "Overall Team", route: API.routerLink + "/team-report" },
    { text: "Self", route: API.routerLink + "/team-report" },
    { text: "Self + Team", route: API.routerLink + "/self-team" },
    { text: "Team", route: API.routerLink + "/team-report" },
  ];
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const handleOptionClick = (route) => {
    navigate(route);
    handleClose();
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <>
      <Box
        bgcolor={"#FFFFFF"}
        boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
        mr={"3px"}
        padding={2}
        borderRadius={"6px"}
        border={"0.1px solid #C8C8C8"}
        mb={"3px"}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          flexDirection={["column", "row"]}
        >
          <Box>
            <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
              Team Report
            </Typography>
            <Typography
              fontSize={"12px"}
              fontWeight={"600"}
              color={"#858585"}
              sx={{
                "@media (max-width: 600px)": {
                  mb: "20px",
                },
              }}
            >
              Upload data in bulk
            </Typography>
          </Box>

          <Box>
            <Stack
              direction={"row"}
              justifyContent={"end"}
              spacing={1}
              width={"100%"}
            >
              <Box width={"60%"}>
                <CustomDatePicker />
              </Box>
              <Button
                sx={{
                  background: "#6E76E5",
                  color: "#fff",
                  marginRight: "15px",
                  width: "15%",
                }}
                onClick={handleOpen}
              >
                <FilterAltIcon sx={{ flexGrow: 1 }} /> Filter
              </Button>
              <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-title"
                aria-describedby="modal-description"
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "60%",
                    transform: "translate(-50%, -50%)",
                    width: 200,
                    bgcolor: "background.paper",
                    borderTop: "10px solid #6E76E5",
                    boxShadow: 24,
                    borderRadius: 2,
                    p: 2,
                  }}
                >
                  <List>
                    {options.map((option, index) => (
                      <>
                        <ListItem
                          key={index}
                          onClick={() => handleOptionClick(option.route)}
                        >
                          <ListItemText
                            primary={option.text}
                            sx={{
                              cursor: "pointer",
                              fontSize: "20px",
                              fontWeight: "600",
                            }}
                          />
                        </ListItem>
                        <Divider />
                      </>
                    ))}
                  </List>
                </Box>
              </Modal>
            </Stack>
          </Box>
        </Stack>
      </Box>
    </>
  );
}
