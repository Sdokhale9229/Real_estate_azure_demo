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
import CircularProgress from "@mui/material/CircularProgress";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import NoDataAvailable from "../../../PreSales/PresalesComponent/NoDataAvailable";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import { useBookingReportContext } from "../../../context/BookingReportContext";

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

export default function BookingList({ showStraightCard }) {
  const cardDisplay = () => {
    showStraightCard(true);
  };
  const { bookingTableList, noListText, loading, setLoading } =
    useBookingReportContext();
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      {bookingTableList.length > 0 ? (
        <Stack
          // border={2}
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
                    Total Records-{bookingTableList.length}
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
                sx={{ minWidth: "120%", tableLayout: "auto" }}
                aria-label="customized table"
              >
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Entry Date</StyledTableCell>
                    <StyledTableCell align="center">
                      Property Name
                    </StyledTableCell>
                    <StyledTableCell align="center">Wing</StyledTableCell>
                    <StyledTableCell align="center">Flat No.</StyledTableCell>
                    <StyledTableCell align="center">Floor No.</StyledTableCell>
                    <StyledTableCell align="center">Facing</StyledTableCell>
                    <StyledTableCell align="center">
                      Configuration
                    </StyledTableCell>
                    <StyledTableCell align="center">Balcony</StyledTableCell>
                    <StyledTableCell align="center">Parking</StyledTableCell>
                    <StyledTableCell align="center">
                      Carpet Area
                    </StyledTableCell>
                    <StyledTableCell align="center">Sales Area</StyledTableCell>
                    <StyledTableCell align="center">
                      Balcony Area
                    </StyledTableCell>
                    <StyledTableCell align="center">Status</StyledTableCell>
                    <StyledTableCell align="center">
                      Customer Name
                    </StyledTableCell>
                    <StyledTableCell align="right">Amount</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {bookingTableList.map((row) => (
                    <StyledTableRow key={row.name}>
                      <StyledTableCell component="th" scope="row">
                        {row["entry_time"].substring(0, 10)}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["property_name"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["wing_name"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["flat_no"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["floor"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["facing"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["configuration"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["balcony"]}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["parking_allotted"].charAt(0).toUpperCase() +
                          row["parking_allotted"].slice(1)}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["carpet_area"]} sq.ft
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["sales_area"]} sq.ft
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["balcony_area"]} sq.ft
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["status"].charAt(0).toUpperCase() +
                          row["status"].slice(1)}
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        {row["sold_to"]}
                      </StyledTableCell>
                      <StyledTableCell align="right">
                        {row["amount"]}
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
