// Import Statements
import {
  Button,
  CircularProgress,
  Divider,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Box, Grid } from "@mui/system";
import React, { useState, useEffect } from "react";
import Selector from "../../../../../PreSales/PresalesComponent/Selector"; // Ensure correct path
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs"; // Ensure Day.js is installed and imported
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import InfoIcon from "@mui/icons-material/Info"; // Optional: For icons
import DashboardLayout from "../../../../../../component/DashboardLayout"; // Ensure correct path
import { useDispatch, useSelector } from "react-redux";
import { getSelectedBookingFlat } from "../../../../../../redux/slices/property.slice"; // Ensure this selector is correctly defined
import EnhancedFlatDetails from "./EnhancedFlatDetails";
import AmountDetails from "./AmountDetails";
import RegistrationForm from "./RegistrationForm";
import ParentComponent from "./ParentComponent";
import API from "../../../../../../call_api/BaseURL";
import { user } from "../../../../../../common_component/CurrentUserDetails";

// **1. Define All Necessary Arrays**
// Payment Schemes Array
const paymentSchemes = [
  { value: "clp", label: "CLP" },
  { value: "emi_scheme", label: "EMI Scheme" },
  { value: "emi_clp", label: "EMI + CLP" },
  { value: "pod", label: "POD" },
];

// Schemes Array (Special Schemes)
const schemes = [
  { value: "diwali_offer", label: "Diwali Offer" },
  { value: "monsoon", label: "Monsoon" },
  { value: "spl_offer", label: "Special Offer" },
  { value: "holi_offer", label: "Holi Offer" },
];

// Loan Providers Array
const loanProviders = [
  { value: "hdfc", label: "HDFC" },
  { value: "icici", label: "ICICI" },
  { value: "sbi", label: "SBI" },
  { value: "kotak", label: "Kotak" },
  { value: "axis", label: "Axis" },
  { value: "rbl", label: "RBL" },
  { value: "other", label: "Other" },
];

// Flat Details Configuration
const flatDetailsConfig = [
  { key: "property_name", label: "Property Name" },
  { key: "wing_name", label: "Building" },
  { key: "flat_no", label: "Unit" },
  { key: "floor", label: "Floor" },
  { key: "carpet_area", label: "Carpet Area (sq. ft.)" },
  { key: "sales_area", label: "Sales Area (sq. ft.)" },
  { key: "configuration", label: "Configuration" },
  { key: "facing", label: "Facing" },
  { key: "balcony", label: "Balcony" },
  { key: "balcony_area", label: "Balcony Area (sq. ft.)" },
  { key: "status", label: "Status" },
  // { key: "amount", label: "Agreement Amount" },
];

const amountConfig = [
  { key: "amount", label: "Agreement Amount" },
  { key: "amount", label: "Non Agreement Amount" },
];

// Table Headers for Flat Cost
const tableHeaders = ["Name", "Type", "Amount", "Tax", "Total Amount"];

// **2. BookFlat Component**
const BookFlat = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const flatData = useSelector(getSelectedBookingFlat); // Ensure this selector returns the expected data
  let countryData = [];
  const [stateData, setStateData] = useState();
  const [cityData, setCityData] = useState();
  const [country, setCountry] = useState(countryData[100]);
  const [state, setState] = useState();
  const [city, setCity] = useState();
  // **3. State Management**
  const [loading, setLoading] = useState(true); // To manage loading state
  const [error, setError] = useState(null); // To manage error state
  const [fetchedData, setFetchedData] = useState(null); // To store API response
  const [totalAgreementAmount, setTotalAgreementAmount] = useState(0);
  const [totalNonAgreementAmount, setTotalNonAgreementAmount] = useState(0);
  const [totalAgreementAmountWithoutGST, setTotalAgreementAmountWithoutGST] =
    useState(0);
  const [
    totalNonAgreementAmountWithoutGST,
    setTotalNonAgreementAmountWithoutGST,
  ] = useState(0);
  const [overallCostDetails, setOverallCostDetails] = useState([]);

  console.log("Flat Details : ", fetchedData);
  // **4. Form State**
  const [flatDataDetails, setFlatDataDetails] = useState({
    name: "",
    mobileNumber: "",
    primaryEmail: "",
    bookingReference: "",
    dateOfBirth: null, // Changed from "" to null
    gender: "",
    income: "",
    address: "",
    pinCode: "",
    maritalStatus: "",
    assignTo: "",
    brokerName: "",
    brokeragePercentage: "",
    bookingDate: null, // Changed from "" to null
    fundSource: "",
    loanAmount: "",
    registrationDate: null, // Changed from "" to null
    applicationDate: null, // Changed from "" to null
    applicationNumber: "",
    registrationNumber: "",
    remarks: "",
  });

  const [selectedScheme, setSelectedScheme] = useState("");
  const [selectPaymentScheme, setSelectPaymentScheme] = useState("");
  const [loanProvider, setLoanProvider] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(paymentSchemes[0].value);
  const [gstRate, setGstRate] = useState(0);

  function calculateAgreementAmounts(costDetails) {
    // Validate that costDetails is an array
    if (!Array.isArray(costDetails)) {
      throw new TypeError("Invalid input: costDetails must be an array.");
    }

    // Initialize totals
    let agreementAmount = 0;
    let nonAgreementAmount = 0;

    // Iterate through each cost detail
    costDetails.forEach((item, index) => {
      // Destructure necessary fields with default values
      const { flat_cost_type = "", amount = "0" } = item;

      // Check if flat_cost_type is a string
      if (typeof flat_cost_type !== "string") {
        console.warn(
          `Warning: Expected flat_cost_type to be a string in item at index ${index}. Skipping this item.`
        );
        return; // Skip to the next item
      }

      // Attempt to parse the amount to a float
      const parsedAmount = parseFloat(amount);

      // Check if parsedAmount is a valid number
      if (isNaN(parsedAmount)) {
        console.warn(
          `Warning: Invalid amount "${amount}" in item at index ${index}. Treating as 0.`
        );
        // Treat invalid amount as 0
      }

      // Determine which total to add to based on flat_cost_type
      if (flat_cost_type.trim().toLowerCase() === "agreement") {
        agreementAmount += isNaN(parsedAmount) ? 0 : parsedAmount;
      } else {
        // Any type other than "Agreement" is considered Non-Agreement
        nonAgreementAmount += isNaN(parsedAmount) ? 0 : parsedAmount;
      }
    });

    // Optionally, round to two decimal places
    agreementAmount = Math.round(agreementAmount * 100) / 100;
    nonAgreementAmount = Math.round(nonAgreementAmount * 100) / 100;

    return {
      agreementAmount,
      nonAgreementAmount,
    };
  }

  console.log("Overall Detail : ", overallCostDetails);

  const getGSTRate = async (propertyType, transactionType) => {
    try {
      const response = await fetch(
        `https://uponlytech.com/uponly_one_realestate_uat_backend/api/gst/get_gst_rate.php?property_type=${encodeURIComponent(
          propertyType
        )}&transaction_type=${encodeURIComponent(transactionType)}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        return data.data.gst_rate; // Returning the GST rate
      } else {
        console.error("Error:", data.message);
        return null;
      }
    } catch (error) {
      console.error("Error fetching GST rate:", error);
      return null;
    }
  };

  const handleDateChange = (field, newValue) => {
    setFlatDataDetails((prev) => ({
      ...prev,
      [field]: newValue,
    }));
  };

  // **5. Fetch Flat Details from API**
  useEffect(() => {
    const fetchFlatDetails = async () => {
      if (
        !flatData ||
        !flatData.propertyId ||
        !flatData.wingId ||
        !flatData.flatId
      ) {
        setError("Invalid flat data. Please select a flat first.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API.getBookingFlatDetails, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            property_id: flatData.propertyId,
            wing_id: flatData.wingId,
            flat_id: flatData.flatId,
          }),
        });

        const result = await response.json();

        if (result.status === 200) {
          setFetchedData(result.data);
          if (result.data.flat_cost_details) {
            getGSTRate("Residential", "Sale").then((rate) => {
              if (rate !== null) {
                console.log("GST Rate:", rate);
                setGstRate(rate);
                setOverallCostDetails(
                  result.data.flat_cost_details.map((item) => {
                    return { ...item, gst_rate: rate };
                  })
                );
              } else {
                console.log("No GST rate found or API error.");
              }
            });
          }
          // Populate flatDataDetails with customer_details[0] if available
          if (
            result.data.customer_details &&
            result.data.customer_details.length > 0
          ) {
            const customer = result.data.customer_details[0];
            setFlatDataDetails({
              name: customer.name || "",
              mobileNumber: customer.contact || "",
              primaryEmail: customer.email || "",
              bookingReference: customer.lead_id || "",
              dateOfBirth: customer.dob ? dayjs(customer.dob) : null,
              gender: customer.gender || "",
              income: customer.income || "",
              address: customer.address || "",
              pinCode: customer.pincode || "",
              maritalStatus: customer.marital_status || "",
              assignTo: customer.assigned_to || "",
              brokerName: customer.broker_name || "",
              brokeragePercentage: customer.brokerage || "",
              bookingDate: customer.booking_date
                ? dayjs(customer.booking_date)
                : null,
              fundSource: customer.fund_source || "",
              loanAmount: customer.amount || "",
              registrationDate: customer.registration_date
                ? dayjs(customer.registration_date)
                : null,
              applicationDate: customer.application_date
                ? dayjs(customer.application_date)
                : null,
              applicationNumber: customer.application_no || "",
              registrationNumber: customer.registration_no || "",
              remarks: customer.remark || "",
            });
          }
        } else {
          setError(result.message || "Failed to fetch flat details.");
        }
      } catch (err) {
        console.error("Error fetching flat details:", err);
        setError("An error occurred while fetching flat details.");
      } finally {
        setLoading(false);
      }
    };

    fetchFlatDetails();
  }, [
    flatData,
    totalAgreementAmount,
    totalNonAgreementAmount,
    totalAgreementAmountWithoutGST,
  ]);

  useEffect(() => {
    const { agreementAmount, nonAgreementAmount } =
      calculateAgreementAmounts(overallCostDetails);

    setTotalAgreementAmountWithoutGST(agreementAmount);
    setTotalNonAgreementAmountWithoutGST(nonAgreementAmount);
    setTotalAgreementAmount(
      agreementAmount + (gstRate / 100) * agreementAmount
    );
    setTotalNonAgreementAmount(
      nonAgreementAmount + (gstRate / 100) * nonAgreementAmount
    );
  }, [overallCostDetails]);

  // **6. Handle Form Input Changes**
  const handleFlatDataDetails = (e) => {
    const { id, value } = e.target;
    setFlatDataDetails({ ...flatDataDetails, [id]: value });
  };

  const handleDropDownChange = (e) => {
    const { name, value } = e.target;
    setFlatDataDetails({ ...flatDataDetails, [name]: value });
  };

  const handlePlanChange = (event) => {
    setSelectedPlan(event.target.value);
  };

  // **7. Handle Form Submission**
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(flatDataDetails);
    // Implement form submission logic here (e.g., API call to submit the booking)
  };

  // **8. Conditional Rendering Based on Loading and Error States**
  if (loading) {
    return (
      <DashboardLayout>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <CircularProgress />
        </Box>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Box
          sx={{
            padding: isMobile ? 2 : 4,
            textAlign: "center",
            mt: 4,
          }}
        >
          <Typography variant="h6" color="error">
            {error}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
            onClick={() => navigate(-1)}
          >
            Go Back
          </Button>
        </Box>
      </DashboardLayout>
    );
  }

  // **9. Destructure fetchedData for Easier Access**
  const { flat_details, customer_details, flat_cost_details } =
    fetchedData || {};

  return (
    <DashboardLayout>
      <Box sx={{ padding: isMobile ? 2 : 0.5 }} position={"relative"}>
        {/* Back Button */}
        <Button
          onClick={() => navigate(-1)}
          startIcon={<ArrowBackIcon />}
          sx={{
            mb: 2,
            color: "#6E76E5",
            textTransform: "none",
            fontWeight: "500",
            "&:hover": {
              backgroundColor: "transparent",
              textDecoration: "underline",
            },
          }}
        >
          Back to Apartment
        </Button>

        {/* Header Section */}
        <Paper
          elevation={3}
          sx={{
            borderRadius: 2,
            padding: 3,
            borderTop: "5px solid #6E76E5",
            backgroundColor: "#fff",
            mb: 2,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: "700", color: "#333" }}>
            Book Flat
          </Typography>
          <Typography variant="body2" sx={{ color: "#666", mt: 1 }}>
            Monitor your sales progress to increase your sales
          </Typography>
        </Paper>

        {/* Flat Details */}
        <Paper
          elevation={3}
          sx={{
            borderRadius: 2,
            padding: 3,
            backgroundColor: "#fff",
            mb: 2,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "600", mb: 2 }}>
            Flat Details
          </Typography>
          <Divider sx={{ mb: 3, backgroundColor: "#ddd" }} />

          <EnhancedFlatDetails
            flatDetailsConfig={flatDetailsConfig}
            flat_details={flat_details}
          />

          <Divider sx={{ my: 3, backgroundColor: "#ddd" }} />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <AmountDetails
              agreementAmount={totalAgreementAmount}
              nonAgreementAmount={totalNonAgreementAmount}
              setTotalAgreementAmount={setTotalAgreementAmount}
              setTotalAgreementAmountWithoutGST={
                setTotalAgreementAmountWithoutGST
              }
              setTotalNonAgreementAmount={setTotalNonAgreementAmount}
              totalAgreementAmountWithoutGST={totalAgreementAmountWithoutGST}
              property_id={flatData.propertyId}
              wing_id={flatData.wingId}
              flat_id={flatData.flatId}
            />
          </Box>

          <Divider sx={{ my: 3, backgroundColor: "#ddd" }} />

          {/* Flat Cost Table */}
          {user.department === "Admin" && (
            <>
              <Typography variant="h6" sx={{ fontWeight: "600", mb: 2 }}>
                Flat Cost
              </Typography>
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#6E76E5" }}>
                      {tableHeaders.map((header) => (
                        <TableCell
                          key={header}
                          sx={{
                            color: "#fff",
                            fontWeight: "700",
                            fontSize: "0.875rem",
                          }}
                        >
                          {header}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {overallCostDetails && overallCostDetails.length > 0 ? (
                      overallCostDetails.map((row, index) => (
                        <TableRow
                          key={index}
                          sx={{
                            backgroundColor:
                              index % 2 === 0 ? "#f1f1f1" : "#fff",
                          }}
                        >
                          <TableCell sx={{ fontWeight: "500" }}>
                            {row.flat_cost_title}
                          </TableCell>
                          <TableCell>{row.flat_cost_type}</TableCell>
                          <TableCell>
                            ₹ {parseFloat(row.amount).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            ₹{" "}
                            {parseFloat(
                              (row.gst_rate / 100) * row.amount
                            ).toLocaleString()}
                          </TableCell>
                          <TableCell sx={{ fontWeight: "600" }}>
                            ₹{" "}
                            {parseFloat(
                              (row.gst_rate / 100 + 1) * row.amount
                            ).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center">
                          No Flat Cost Details Available.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}
        </Paper>

        {/* Client Details */}
        <Paper
          elevation={3}
          sx={{
            borderRadius: 2,
            padding: 3,
            backgroundColor: "#fff",
            mb: 4,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "600", mb: 2 }}>
            Client Details
          </Typography>
          <Divider sx={{ mb: 3, backgroundColor: "#ddd" }} />
          <form onSubmit={handleSubmit}>
            <ParentComponent
              customer_details={customer_details}
              gstRate={gstRate}
              totalAgreementAmountWithoutGST={
                totalAgreementAmountWithoutGST +
                totalNonAgreementAmountWithoutGST
              }
              flatId={flatData.flatId}
            />

            <Divider sx={{ my: 4, backgroundColor: "#ddd" }} />

            {/* Submit Button */}
          </form>
        </Paper>
      </Box>
    </DashboardLayout>
  );
};

export default BookFlat;
