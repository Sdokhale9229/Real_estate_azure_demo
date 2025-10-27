import React, { useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { useEmployeeWiseContext } from "../../../context/EmployeeWiseContext";
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import CircularProgress from "@mui/material/CircularProgress"; // Importing Material UI loading icon

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#6E76E5",
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function FollowupList({ showStraightCard }) {
  const cardDisplay = () => {
    showStraightCard(true);
  };
  const { employeeWiseTableList, noListText, loading, setLoading } =
    useEmployeeWiseContext();
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <>
      {employeeWiseTableList.length > 0 ? (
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
            minHeight={"80vh"}
          >
            <Box padding={2} mb={"3px"}>
              <Stack
                direction={"row"}
                justifyContent={"space-between"}
                flexDirection={["column", "row"]}
              >
                <Box>
                  <Typography
                    fontSize={"20px"}
                    fontWeight={"600"}
                    color={"#000"}
                  >
                    Employee Wise List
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
                    Total Records-{employeeWiseTableList.length}
                  </Typography>
                </Box>

                {/* <Box>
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
              </Box> */}
              </Stack>
            </Box>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 700 }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Registration Number</StyledTableCell>
                    <StyledTableCell align="center">Property</StyledTableCell>
                    <StyledTableCell align="center">Flat Wing</StyledTableCell>
                    <StyledTableCell align="center">
                      Flat Number
                    </StyledTableCell>
                    <StyledTableCell align="right">
                      Total Aggremental Amount
                    </StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {employeeWiseTableList.map((row) => (
                    <StyledTableRow key={row.name}>
                      <StyledTableCell component="th" scope="row">
                        {row["registration_no"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.project}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.building}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row.flat}
                      </StyledTableCell>
                      <StyledTableCell align="right">
                        {row.total_aggremental_amount}
                      </StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            {/* <TableContainer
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
                  <TableCell>Registration Number</TableCell>
                  <TableCell>Property</TableCell>
                  <TableCell>Flat Wing</TableCell>
                  <TableCell>Flat Number </TableCell>
                  <TableCell>Total Aggremental Amount</TableCell>
                </TableRow>

                <TableBody>
                  {employeeWiseTableList.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell> {item["registration_no"]} </TableCell>
                      <TableCell>{item.project}</TableCell>
                      <TableCell>{item.building}</TableCell>

                      <TableCell>{item.flat}</TableCell>
                      <TableCell sx={{ color: "#37CD2A" }}>
                        {item.total_aggremental_amount}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer> */}
          </Box>
        </Stack>
      ) : (
        <Box
          border={"2px solid #6E76E5"}
          borderRadius={"12px"}
          bgcolor={"white"}
          mt={1}
          minHeight={"80dvh"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
        >
          {loading ? (
            <CircularProgress color="primary" size={60} />
          ) : (
            <NoDataAvailable
              text={noListText === "" ? "Apply Filter To Get List" : noListText}
              width={300}
              height={300}
              fontSize={"1.4rem"}
            />
          )}
        </Box>
      )}
    </>
  );
}
