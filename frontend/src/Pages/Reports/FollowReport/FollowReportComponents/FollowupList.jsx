import React, { useState } from "react";
import {
  Avatar,
  Box,
  Divider,
  Grid,
  Pagination,
  MenuItem,
  Select,
  Stack,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import { PieChart } from "@mui/x-charts";
import { theme } from "../../../../common_component/Theme";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import API from "../../../../call_api/BaseURL";

export default function FollowupList({ showStraightCard }) {
  const cardDisplay = () => {
    showStraightCard(true);
  };

  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index);
  };
  const followuplist = [
    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Hot ",
      bgcolor: "#37CD2A",
      latestRemark: "Lorem ipsum dolor sit amet",
    },
    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Cold ",
      bgcolor: "rgba(110, 118, 229, 1)",
      latestRemark: "Lorem ipsum dolor sit amet",
    },

    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Warm ",
      bgcolor: "rgba(255, 0, 0, 0.7)",
      latestRemark: "Lorem ipsum dolor sit amet",
    },
    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Hot ",
      bgcolor: "#37CD2A",
      latestRemark: "Lorem ipsum dolor sit amet",
    },

    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Cold  ",
      bgcolor: "rgba(110, 118, 229, 1)",
      latestRemark: "Lorem ipsum dolor sit amet",
    },
    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Warm ",
      bgcolor: "rgba(255, 0, 0, 0.7)",
      latestRemark: "Lorem ipsum dolor sit amet",
    },
    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Hot ",
      bgcolor: "#37CD2A",
      latestRemark: "Lorem ipsum dolor sit amet",
    },
    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Cold ",
      bgcolor: "rgba(110, 118, 229, 1)",
      latestRemark: "Lorem ipsum dolor sit amet",
    },
    {
      leadId: "11234",
      createddate: "10-jul-24",
      name: "Shubham Yadav",
      mobileno: "7093838223",
      product: "Insurance",
      Followup: "15-jul-24",
      city: "Mumbai",
      assignTo: "Manish Pingale",
      status: "Warm ",
      bgcolor: "rgba(255, 0, 0, 0.7)",
      latestRemark: "Lorem ipsum dolor sit amet",
    },
  ];
  const overAllTeamReport = [
    {
      text: "FTD",
    },
    {
      text: "MTD",
    },
    {
      text: "YTD ",
    },
  ];

  return (
    <>
      <Stack
        direction={["column", "row"]}
        spacing={2}
        justifyContent={"space-between"}
      >
        <Box
          bgcolor={"#FFFFFF"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          padding={2}
          width={"100%"}
          borderRadius={"6px"}
          border={"0.1px solid #C8C8C8"}
          sx={{
            "@media (max-width: 600px)": {
              width: "90%",
            },
          }}
        >
          <Box padding={2} mb={"3px"}>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              flexDirection={["column", "row"]}
            >
              <Box>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Follow-Ups List
                </Typography>
                <Typography
                  fontSize={"14px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Total Leads-6000
                </Typography>
              </Box>

              <Box>
                <Stack direction={"row"} spacing={2}>
                  {overAllTeamReport.map((dateTypes, index) => {
                    return (
                      <>
                        <Button
                          key={index}
                          sx={{
                            color: activeIndex === index ? "#fff" : "#000",
                            bgcolor:
                              activeIndex === index ? "#6E76E5" : "transparent",
                            border:
                              activeIndex === index
                                ? "0.2px solid #fff"
                                : "0.2px solid #6E76E5",
                            marginRight:
                              index !== dateTypes.length - 1 ? "15px" : "0",
                            width: "80px",
                            cursor: "pointer",
                            "&:hover": {
                              bgcolor: "#6E76E5",
                              color: "#fff",
                            },
                          }}
                          onClick={() => handleClick(index)}
                        >
                          {dateTypes.text}
                        </Button>
                      </>
                    );
                  })}
                  <Stack>
                    {" "}
                    <Button
                      style={{
                        backgroundColor: "#6E76E5",
                        color: "white",
                        width: "90px",
                        cursor: "pointer",
                      }}
                    >
                      Export <FileDownloadIcon />
                    </Button>
                  </Stack>
                </Stack>
              </Box>
            </Stack>
          </Box>

          <TableContainer
            sx={{
              overflowY: "scroll",
              height: "100vh",
              "&::-webkit-scrollbar": {
                width: "8px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: theme.background,
                borderRadius: "8px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "#f1f1f1",
              },
            }}
          >
            <Table>
              <TableRow
                sx={{
                  color: "#858585",
                  fontWeight: "600",
                  whiteSpace: "nowrap",
                }}
              >
                <TableCell>Lead Id</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Mobile No</TableCell>
                <TableCell>Product </TableCell>
                <TableCell>Action</TableCell>
                <TableCell>Follow-Up</TableCell>
                <TableCell>City</TableCell>
                <TableCell>Assign To</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Latest Remark</TableCell>
              </TableRow>

              <TableBody>
                {followuplist.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell> {item.leadId} </TableCell>
                    <TableCell>{item.createddate}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell sx={{ color: "#37CD2A" }}>
                      {item.mobileno}
                    </TableCell>
                    <TableCell>{item.product}</TableCell>
                    <TableCell onClick={cardDisplay}>
                      {" "}
                      <img
                        src={`${API.assetPath}assets/images/editIcon.png`}
                        alt="editicon"
                      />
                    </TableCell>
                    <TableCell>{item.Followup}</TableCell>
                    <TableCell>{item.city}</TableCell>
                    <TableCell> {item.assignTo}</TableCell>
                    <TableCell>
                      {" "}
                      <span
                        style={{
                          backgroundColor: item.bgcolor,
                          padding: "6px 12px",
                          borderRadius: "12px",
                          color: "white",
                        }}
                      >
                        {" "}
                        {item.status}
                      </span>{" "}
                    </TableCell>
                    <TableCell> {item.latestRemark} </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box
            display={"flex"}
            justifyContent={"space-between"}
            marginTop="20px"
          >
            <Typography color={"#000000"} fontSize={"14px"} fontWeight={"600"}>
              03 Page of 30{" "}
            </Typography>
            <Stack spacing={2}>
              <Pagination
                count={10}
                variant="outlined"
                shape="rounded"
                sx={{
                  "& .MuiPaginationItem-root": {
                    color: "#000",
                    borderColor: "none",
                  },
                  "& .Mui-selected": {
                    backgroundColor: "#6E76E5 !important",
                    color: "#fff",
                    borderColor: "none",
                  },
                  "& .MuiPaginationItem-page:hover": {
                    backgroundColor: "rgba(110, 118, 229, 0.08)",
                  },
                }}
              />
            </Stack>
          </Box>
        </Box>
      </Stack>
    </>
  );
}
