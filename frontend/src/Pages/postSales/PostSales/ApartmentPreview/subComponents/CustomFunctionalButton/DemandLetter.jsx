import React, { useEffect, useState } from "react";
import DashboardLayout from "../../../../../../component/DashboardLayout";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import CustomDatePicker from "../../../../../../common_component/CustomDatePicker";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import API from "../../../../../../call_api/BaseURL";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import Selector from "../../../../../PreSales/PresalesComponent/Selector";
import NoDataAvailable from "../../../../../PreSales/PresalesComponent/NoDataAvailable";

const demandLettersData = [
  {
    project_name: "Sunrise Residency",
    wing_name: "Tower A",
    floor_no: "1st floor",
    flat_no: "A-101",
    client_name: "Ashwini",
    client_email: "ashwini123@gmail.com",
    client_contact_no: 7897897899,
    amount_payable: 20000,
    tax_payable: 2000,
    penalty_payable: 1500,
    demand_value: 15456,
    download_letter: "demandletter1.pdf",
  },
  {
    project_name: "Green Valley Apartments",
    wing_name: "Block B",
    floor_no: "2nd floor",
    flat_no: "B-202",
    client_name: "Rajesh Kumar",
    client_email: "rajesh.kumar@email.com",
    client_contact_no: 9876543210,
    amount_payable: 25000,
    tax_payable: 2500,
    penalty_payable: 1800,
    demand_value: 19800,
    download_letter: "demandletter2.pdf",
  },
  {
    project_name: "Ocean Heights",
    wing_name: "Tower C",
    floor_no: "5th floor",
    flat_no: "C-503",
    client_name: "Priya Sharma",
    client_email: "priya.sharma@email.com",
    client_contact_no: 9123456789,
    amount_payable: 30000,
    tax_payable: 3000,
    penalty_payable: 2000,
    demand_value: 22500,
    download_letter: "demandletter3.pdf",
  },
  {
    project_name: "Skyline Towers",
    wing_name: "Wing D",
    floor_no: "10th floor",
    flat_no: "D-1001",
    client_name: "Amit Verma",
    client_email: "amit.verma@email.com",
    client_contact_no: 8527419630,
    amount_payable: 40000,
    tax_payable: 3500,
    penalty_payable: 2500,
    demand_value: 28000,
    download_letter: "demandletter4.pdf",
  },
  {
    project_name: "Golden Residency",
    wing_name: "Block E",
    floor_no: "3rd floor",
    flat_no: "E-305",
    client_name: "Neha Gupta",
    client_email: "neha.gupta@email.com",
    client_contact_no: 9632587410,
    amount_payable: 18000,
    tax_payable: 1800,
    penalty_payable: 1200,
    demand_value: 14000,
    download_letter: "demandletter5.pdf",
  },
];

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

const DemandLetter = () => {
  const navigate = useNavigate();
  const [currentSelected, setCurrentSelected] = useState(null);
  const [demandLettersData, setDemandLettersData] = useState([]);
  // const [customerList, setCustomerList] = useState([]);
  // const [startDate, setStartDate] = useState(new Date());
  // const [endDate, setEndDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [noListText, setNoListText] = useState("");
  // const convertDateToCustomFormat = (dateString) => {
  //   const dateObject = new Date(dateString);

  // // Check if the date is valid
  //   if (isNaN(dateObject)) {
  //     throw new Error("Invalid date string");
  //   }

  //   const year = dateObject.getFullYear();
  //   const month = String(dateObject.getMonth() + 1).padStart(2, "0"); // Month is 0-based
  //   const day = String(dateObject.getDate()).padStart(2, "0");

  //   return `${year}-${month}-${day}`;
  // };

  // const handleFilterSubmit = () => {
  //   const data = {
  //     property_id: currentSelected.id,
  //     from_date: convertDateToCustomFormat(startDate),
  //     to_date: convertDateToCustomFormat(endDate),
  //   };
  //   // fetchBookingListData(data);
  // };

  // useEffect(() => {
  //   // Fetch customer list from API
  //   fetch(API.getCustomerList)
  //     .then((response) => response.json())
  //     .then((data) => {
  //       if (data.status && data.data && data.data.customers) {
  //         setCustomerList(data.data.customers);
  //       }
  //     })
  //     .catch((error) => console.error("Error fetching customers:", error));
  // }, []);

  // Fetch Demand Letters from API
  useEffect(() => {
    const fetchDemandLetters = async () => {
      setLoading(true);
      try {
        const response = await fetch(API.getDemandLettersData);
        const result = await response.json();
        if (result.status && result.statusCode === 200) {
          // Set the demand letters from the API response
          setDemandLettersData(result.data.demand_letters);
        } else {
          console.error("Failed to fetch demand letters:", result.message);
          setNoListText("Failed to fetch data.");
        }
      } catch (error) {
        console.error("Error fetching demand letters:", error);
        setNoListText("Error fetching data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDemandLetters();
  }, []);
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
          border={"0.1px solid #C8C8C8"}
          mb={"3px"}
        >
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            flexDirection={["column", "row"]}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Typography fontSize={"25px"} fontWeight={"600"} color={"#000"}>
                Demand Letters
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
                Total Records - {demandLettersData.length}
              </Typography>
            </Box>

            {/* <Box>
              <Stack
                direction={"row"}
                justifyContent={"end"}
                spacing={1}
                width={"100%"}
              >
                <Box minWidth={"205px"}>
                  <Selector
                    // data={employeeWiseList}
                    data={customerList.map((customer) => ({
                      id: customer.id,
                      name: customer.name,
                    }))}
                    selected={currentSelected}
                    setSelected={setCurrentSelected}
                    placeholder={"Select Customer"}
                    height={"50px"}
                    borderColor="lightgray"
                    // label={"Select Employee"}
                  />
                </Box>
                <Box width={"100%"}>
                  <CustomDatePicker />
                </Box>
                <Button
                  sx={{
                    background: "#6E76E5",
                    color: "#fff",
                    marginRight: "15px",
                    width: "15%",
                    "&.Mui-disabled": {
                      background: "#d3d3d3", // Custom background color for the disabled state
                      color: "#a0a0a0", // Custom text color for the disabled state
                    },
                  }}
                  onClick={handleFilterSubmit}
                >
                  Submit
                </Button>
              </Stack>
            </Box> */}
          </Stack>
        </Box>
        {demandLettersData.length > 0 ? (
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
                  <StyledTableCell>Project Name</StyledTableCell>
                  <StyledTableCell>Wing Name</StyledTableCell>
                  <StyledTableCell>Floor No.</StyledTableCell>
                  <StyledTableCell>Flat No.</StyledTableCell>
                  <StyledTableCell>Client Name</StyledTableCell>
                  <StyledTableCell>Client Email</StyledTableCell>
                  <StyledTableCell>Client Contact No.</StyledTableCell>
                  <StyledTableCell>Amount Payable</StyledTableCell>
                  <StyledTableCell>Tax Payable</StyledTableCell>
                  <StyledTableCell>Penalty Payable</StyledTableCell>
                  <StyledTableCell>Demand Value</StyledTableCell>
                  <StyledTableCell align="center">
                    Download Letter
                  </StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {demandLettersData.map((row) => (
                  <StyledTableRow key={row.name}>
                    <StyledTableCell>{row["project_name"]}</StyledTableCell>
                    <StyledTableCell>{row["wing_name"]}</StyledTableCell>
                    <StyledTableCell>{row["floor_no"]}</StyledTableCell>
                    <StyledTableCell>{row["flat_no"]}</StyledTableCell>
                    <StyledTableCell>{row["client_name"]}</StyledTableCell>
                    <StyledTableCell>{row["client_email"]}</StyledTableCell>
                    <StyledTableCell>
                      {row["client_contact_no"]}
                    </StyledTableCell>
                    <StyledTableCell>{row["amount_payable"]}</StyledTableCell>
                    <StyledTableCell>{row["tax_payable"]}</StyledTableCell>
                    <StyledTableCell>{row["penalty_payable"]}</StyledTableCell>
                    <StyledTableCell>{row["demand_value"]}</StyledTableCell>
                    <StyledTableCell>{row["download_letter"]}</StyledTableCell>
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
                text={
                  noListText === "" ? "Apply filter to get data" : noListText
                }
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

export default DemandLetter;
