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
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import { usePropertyWiseReportContext } from "../../../context/PropertyWiseReport";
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

export default function PropertyList({ showStraightCard }) {
  const cardDisplay = () => {
    showStraightCard(true);
  };
  const { propertyWiseTableList, noListText, loading } =
    usePropertyWiseReportContext();
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      {propertyWiseTableList.length > 0 ? (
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
                    Broker Details List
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
                    Total Records-{propertyWiseTableList.length}
                  </Typography>
                </Box>
              </Stack>
            </Box>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Broker Name</StyledTableCell>
                    <StyledTableCell align="center">
                      Customers Served
                    </StyledTableCell>
                    <StyledTableCell align="center">
                      Total Sales
                    </StyledTableCell>
                    <StyledTableCell align="right">
                      Brokerage Earned
                    </StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {propertyWiseTableList.map((row) => (
                    <StyledTableRow key={row.name}>
                      <StyledTableCell component="th" scope="row">
                        {row["broker_name"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["Customers Served"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["total sales"]}
                      </StyledTableCell>
                      <StyledTableCell align="right">
                        {row["brokerage earned"]}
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
          {loading ? (
            <CircularProgress color="primary" size={60} />
          ) : (
            <NoDataAvailable
              text={noListText === "" ? "Apply Filter To Get Data" : noListText}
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
