import React from "react";
import {
  Avatar,
  Box,
  Divider,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import API from "../../../../call_api/BaseURL";
import { PieChart } from "@mui/x-charts";
import { theme } from "../../../../common_component/Theme";

export default function CallReportAchieverComponent() {
  const data2 = [
    { label: "Group C", value: 1398, color: "#37CD2A" },
    { label: "Group D", value: 800, color: "#F30F55" },
    { label: "Group B", value: 4567, color: "#6E76E5" },
  ];

  const topclientResponsedata = [
    { text: "Follow-up", value: "76.42%", bgcolor: "#6E76E5" },
    { text: "Ready For Meeting", value: "65.42%", bgcolor: "#37CD2A" },
    { text: "Negative Response", value: "55.30%", bgcolor: "#FFD41D" },
    { text: "Not Interested", value: "30%", bgcolor: "#FF0000" },
    { text: "CB With Presentation", value: "76.42%", bgcolor: "#FF932F" },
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
          <Stack direction={"row"} spacing={1} justifyContent={"space-between"}>
            <Typography fontWeight={"600"} fontSize={"20px"} mb={"20px"}>
              Best Agent Of The Week
            </Typography>
          </Stack>

          <TableContainer
            sx={{
              overflowY: "scroll",
              height: "60vh",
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
                <TableCell>Emp. Name</TableCell>
                <TableCell>Dial Out</TableCell>
                <TableCell>Connected Calls</TableCell>
                <TableCell>Meetings</TableCell>
              </TableRow>

              <TableBody>
                {/* {Array.isArray(topLeads) && topLeads.map((leads, index) => ( */}
                <TableRow>
                  <TableCell>
                    <Stack direction={"row"}>
                      <IconButton>
                        <Avatar
                          alt="Remy Sharp"
                          sx={{ width: 45, height: 45 }}
                          src={`${API.assetPath}assets/images/Ellipse 48.png`}
                        />
                      </IconButton>
                      <Stack sx={{ whiteSpace: "nowrap", mt: "12px" }}>
                        <Typography fontSize={"14px"} fontWeight={"600"}>
                          Shubham yadhav
                        </Typography>
                        <Typography fontSize={"12px"} fontWeight={"500"}>
                          From Team Rohit
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell>10,000</TableCell>
                  <TableCell>6,500</TableCell>
                  <TableCell sx={{ color: "#37CD2A" }}>25/40</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Stack direction={"row"}>
                      <IconButton>
                        <Avatar
                          alt="Remy Sharp"
                          sx={{ width: 45, height: 45 }}
                          src={`${API.assetPath}assets/images/menavaater.jpeg`}
                        />
                      </IconButton>
                      <Stack sx={{ whiteSpace: "nowrap", mt: "12px" }}>
                        <Typography fontSize={"14px"} fontWeight={"600"}>
                          Kartik Dogra
                        </Typography>
                        <Typography fontSize={"12px"} fontWeight={"500"}>
                          From Team Rohit
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell>10,000</TableCell>
                  <TableCell>6,500</TableCell>
                  <TableCell sx={{ color: "#37CD2A" }}>25/40</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Stack direction={"row"}>
                      <IconButton>
                        <Avatar
                          alt="Remy Sharp"
                          sx={{ width: 45, height: 45 }}
                          src={`${API.assetPath}assets/images/avatargirl.jpg`}
                        />
                      </IconButton>
                      <Stack sx={{ whiteSpace: "nowrap", mt: "12px" }}>
                        <Typography fontSize={"14px"} fontWeight={"600"}>
                          Uma
                        </Typography>
                        <Typography fontSize={"12px"} fontWeight={"500"}>
                          From Team Rohit
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell>10,000</TableCell>
                  <TableCell>6,500</TableCell>
                  <TableCell sx={{ color: "#37CD2A" }}>25/40</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Stack direction={"row"}>
                      <IconButton>
                        <Avatar
                          alt="Remy Sharp"
                          sx={{ width: 45, height: 45 }}
                          src={`${API.assetPath}assets/images/Ellipse 48.png`}
                        />
                      </IconButton>
                      <Stack sx={{ whiteSpace: "nowrap", mt: "12px" }}>
                        <Typography fontSize={"14px"} fontWeight={"600"}>
                          Karan
                        </Typography>
                        <Typography fontSize={"12px"} fontWeight={"500"}>
                          From Team Amit
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell>10,000</TableCell>
                  <TableCell>6,500</TableCell>
                  <TableCell sx={{ color: "#37CD2A" }}>25/40</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Stack direction={"row"}>
                      <IconButton>
                        <Avatar
                          alt="Remy Sharp"
                          sx={{ width: 45, height: 45 }}
                          src={`${API.assetPath}assets/images/Ellipse 48.png`}
                        />
                      </IconButton>
                      <Stack sx={{ whiteSpace: "nowrap", mt: "12px" }}>
                        <Typography fontSize={"14px"} fontWeight={"600"}>
                          Manesh
                        </Typography>
                        <Typography fontSize={"12px"} fontWeight={"500"}>
                          From Team Anuj
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell>10,000</TableCell>
                  <TableCell>6,500</TableCell>
                  <TableCell sx={{ color: "#37CD2A" }}>25/40</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <Stack direction={"row"}>
                      <IconButton>
                        <Avatar
                          alt="Remy Sharp"
                          sx={{ width: 45, height: 45 }}
                          src={`${API.assetPath}assets/images/avatargirl.jpg`}
                        />
                      </IconButton>
                      <Stack sx={{ whiteSpace: "nowrap", mt: "12px" }}>
                        <Typography fontSize={"14px"} fontWeight={"600"}>
                          Madhu
                        </Typography>
                        <Typography fontSize={"12px"} fontWeight={"500"}>
                          From Team Rohit
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell>10,000</TableCell>
                  <TableCell>6,500</TableCell>
                  <TableCell sx={{ color: "#37CD2A" }}>25/40</TableCell>
                </TableRow>

                {/* ))} */}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Box
          bgcolor={"#FFFFFF"}
          padding={2}
          width={"100%"}
          // height={"auto"}
          mr={"3px"}
          borderRadius={"6px"}
          border={"0.1px solid #C8C8C8"}
          sx={{
            "@media (max-width: 600px)": {
              width: "100%",
            },
          }}
        >
          <Typography fontWeight={"600"} mb={"20px"} fontSize={"20px"}>
            Top Client Response
          </Typography>
          {topclientResponsedata.map((topclientResponse, index) => {
            return (
              <>
                <Grid container spacing={1} marginTop={"14px"} key={index}>
                  <Grid item xs={4}>
                    <Typography fontSize={"14px"} fontWeight={"400"}>
                      {topclientResponse.text}
                    </Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Box
                      width="100%"
                      height="20px"
                      borderRadius="5px"
                      overflow="hidden"
                      position="relative"
                      mt={0}
                    >
                      <Box
                        height="100%"
                        width={topclientResponse.value}
                        bgcolor={topclientResponse.bgcolor}
                        borderRadius="5px"
                        position="absolute"
                      />
                    </Box>
                    <Typography
                      color={"#858585"}
                      fontSize={"14px"}
                      marginBottom={"10px"}
                      marginTop={"5px"}
                    >
                      {topclientResponse.value}
                    </Typography>
                  </Grid>
                </Grid>
                <Divider />
              </>
            );
          })}
        </Box>
      </Stack>
    </>
  );
}
