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
  Typography,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import NoDataAvailable from "../../../Pages/PreSales/PresalesComponent/NoDataAvailable";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import { useProjectLevelContext } from "../../context/ProjectLevelContext";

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

export default function ProjectList() {
  const { projectTableList, noListText } = useProjectLevelContext();
  console.log("this is the project table list", projectTableList);
  return (
    <>
      {projectTableList.length > 0 ? (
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
            // border={2}
            sx={{
              "@media (max-width: 600px)": {},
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
                    Property List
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
                    Total Records-{projectTableList.length}
                  </Typography>
                </Box>
              </Stack>
            </Box>
            <TableContainer
              component={Paper}
              sx={{
                width: "auto",
                maxWidth: "100%",
                margin: "0 auto",
                overflowX: "auto",
              }}
            >
              <Table
                sx={{ minWidth: "100%", tableLayout: "auto" }}
                aria-label="customized table"
              >
                <TableHead>
                  <TableRow>
                    <StyledTableCell
                      align="center"
                      sx={{ border: "1px solid white" }}
                    >
                      Type of Flat
                    </StyledTableCell>
                    <StyledTableCell
                      align="center"
                      sx={{ border: "1px solid white" }}
                    >
                      Count
                    </StyledTableCell>
                    <StyledTableCell
                      align="center"
                      sx={{ border: "1px solid white" }}
                    >
                      Agreement Value
                    </StyledTableCell>
                    <StyledTableCell
                      align="center"
                      sx={{ border: "1px solid white" }}
                    >
                      Sales Area
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      Average Rate
                    </StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {projectTableList.map((row) => (
                    <StyledTableRow key={row.name}>
                      <StyledTableCell
                        align="center"
                        sx={{ border: "1px solid white" }}
                      >
                        {row.TypeOfFlat}
                      </StyledTableCell>
                      <StyledTableCell
                        align="center"
                        sx={{ border: "1px solid white" }}
                      >
                        {row.Count}
                      </StyledTableCell>
                      <StyledTableCell
                        align="center"
                        sx={{ border: "1px solid white" }}
                      >
                        {row.AgreementValue}
                      </StyledTableCell>
                      <StyledTableCell
                        align="center"
                        sx={{ border: "1px solid white" }}
                      >
                        {row.SalesArea}
                      </StyledTableCell>
                      <StyledTableCell
                        align="center"
                        sx={{ border: "1px solid white" }}
                      >
                        {row.AverageRate}
                      </StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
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
          <NoDataAvailable
            text={noListText === "" ? "Apply Filter To Get Data" : noListText}
            width={300}
            height={300}
            fontSize={"1.4rem"}
          />
        </Box>
      )}
    </>
  );
}
