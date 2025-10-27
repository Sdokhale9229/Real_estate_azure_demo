import React, { useEffect, useState } from "react";
import DashboardLayout from "../../../../../../component/DashboardLayout";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import API from "../../../../../../call_api/BaseURL";
import { useNavigate } from "react-router-dom";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import NoDataAvailable from "../../../../../PreSales/PresalesComponent/NoDataAvailable"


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

const CancelBooking = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [noListText, setNoListText] = useState("");
  const [data, setData] = useState([]);
  
useEffect(() => {
  const fetchCancelBookings = async () => {
    try {
      const response = await fetch(API.fetchCancelBookings);
      const result = await response.json();
      console.log("API Response::::::::::::::::::", result.data);
      setData(result.data);
    } catch (error) {
      console.error("Error fetching cancel bookings:", error);
    }
  }

  fetchCancelBookings();
},[])


  return (
    <>
      <DashboardLayout>
        <Button
          onClick={() => {
            navigate(API.routerLink + "/inventory/building");
          }}
          startIcon={<ArrowBackIcon />}
          variant="contained"
          sx={{
            mb: "0.5rem",
            fontSize: "16px",
            fontWeight: "bold",
            backgroundColor: "#6E76E5",
            color: "#fff",
            textTransform: "none",
            padding: "8px 16px",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
            "&:hover": {
              backgroundColor: "#5a64d1",
            },
          }}
        >
          Back to Flat View
        </Button>
        <Box
          bgcolor={"#FFFFFF"}
          boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
          mr={"3px"}
          padding={2}
          borderRadius={"6px"}
          // border={"0.1px solid #C8C8C8"}
          mb={"3px"}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Typography fontSize={"25px"} fontWeight={"600"} color={"#000"}>
              Cancelled Bookings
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
              Total Records - {data.length}
            </Typography>
          </Box>
        </Box>
        {data.length > 0 ? (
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
                  <StyledTableCell >Serial No.</StyledTableCell>
                 
                  <StyledTableCell >
                    Building Name
                  </StyledTableCell>
                  <StyledTableCell >Flat No.</StyledTableCell>
                  <StyledTableCell >
                    Cancellation Date
                  </StyledTableCell>
                  {/* <StyledTableCell >
                    Cancellation Charges
                  </StyledTableCell> */}
                  <StyledTableCell >
                    Cancellation Reason
                  </StyledTableCell>
                  <StyledTableCell >
                    Refund Status
                  </StyledTableCell>
                 
                </TableRow>
              </TableHead>
              <TableBody>
                {data.map((row) => (
                  <StyledTableRow key={row.name}>
                    <StyledTableCell >
                      {row["cancel_id"]}
                    </StyledTableCell>
                    <StyledTableCell >
                      {row["name"] || "-" }
                    </StyledTableCell>
                    <StyledTableCell >
                      {row["flat_id"] || "-" }
                    </StyledTableCell>
                    <StyledTableCell >
                      {row["cancel_date"] || "-" }
                    </StyledTableCell>
                    <StyledTableCell >
                      {row["cancel_reason"] || "-" }
                    </StyledTableCell>
                    <StyledTableCell >
                      {row["refund_status"] || "-" }
                    </StyledTableCell>
                 
                  </StyledTableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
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
                text={noListText === "" ? "No Data Found" : noListText}
                width={300}
                height={300}
                fontSize={"1.4rem"}
              />
            )}
          </Box>
        )}
      </DashboardLayout>
    </>
  );
};

export default CancelBooking;



