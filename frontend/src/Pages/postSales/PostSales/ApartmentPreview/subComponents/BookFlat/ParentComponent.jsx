// ParentComponent.jsx
import React, { useEffect, useState, useCallback, useMemo, memo } from "react";
import RegistrationForm from "./RegistrationForm"; // Ensure this path is correct
import dayjs from "dayjs";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import API from "../../../../../../call_api/BaseURL"; // Adjust the path as needed
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { getSelectedPropertyId } from "../../../../../../redux/slices/property.slice";
import usePersistedState from "../../../../../../hooks/usePersistedState"; // Adjust the path as needed
import deserializeDates from "../../../../../../utils/deserializeDates"; // Ensure correct import
import { Box } from "@mui/system";
import { Button, Divider } from "@mui/material";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // Customize as needed
    },
    secondary: {
      main: "#dc004e",
    },
  },
  typography: {},
});

// Memoize RegistrationForm to prevent unnecessary re-renders
const MemoizedRegistrationForm = memo(RegistrationForm);

const ParentComponent = ({
  customer_details,
  gstRate,
  totalAgreementAmountWithoutGST,
  flatId,
}) => {
  const dispatch = useDispatch();
  const propertyId = useSelector(getSelectedPropertyId);

  // Ensure propertyId is available
  const effectivePropertyId = flatId || "default";

  // Persisted states using the custom hook with propertyId
  const [formData, setFormData] = usePersistedState(
    "formData",
    effectivePropertyId,
    {
      id: "",
      salutation: "",
      name: "",
      birthDate: null,
      anniversaryDate: null,
      panNumber: "",
      gender: "",
      mobileNumber: "",
      primaryEmail: "",
      income: "",
      maritalStatus: "",
      aadhaarNumber: "",

      // Address Details
      residentialAddress: "",
      serviceAddress: "",
      residentialEmail: "",
      residentialMobileNumber: "",
      serviceEmail: "",
      serviceMobileNumber: "",
      residentialPincode: "",
      servicePincode: "",

      // Other Details
      paymentScheme: "",
      specialScheme: "",
      bookingDate: null,
      fundSource: "",
      loanAmount: "",
      loanProvider: "",
      registrationDate: null,
      applicationDate: null,
      applicationNumber: "",
      registrationNumber: "",
      parking: "",

      // Remarks
      remarks: "",
      handoverDate: null, // Changed from "" to null
      parkingAmount: "",
    },
    deserializeDates
  );

  const [paymentPlans, setPaymentPlans] = usePersistedState(
    "paymentPlans",
    effectivePropertyId,
    []
  );

  const [loanProviders, setLoanProviders] = usePersistedState(
    "loanProviders",
    effectivePropertyId,
    []
  );

  const [paymentSchemes, setPaymentSchemes] = usePersistedState(
    "paymentSchemes",
    effectivePropertyId,
    []
  );

  const [specialSchemes, setSpecialSchemes] = usePersistedState(
    "specialSchemes",
    effectivePropertyId,
    []
  );

  const [coPurchasers, setCoPurchasers] = usePersistedState(
    "coPurchasers",
    effectivePropertyId,
    [],
    (data) => deserializeDates({ coPurchasers: data }).coPurchasers
  );

  const [brokers, setBrokers] = usePersistedState(
    "brokers",
    effectivePropertyId,
    []
  );

  const [entries, setEntries] = usePersistedState(
    "entries",
    effectivePropertyId,
    [],
    (data) => deserializeDates({ entries: data }).entries
  );

  const [termsAccepted, setTermsAccepted] = usePersistedState(
    "termsAccepted",
    effectivePropertyId,
    false
  );

  const [signatureRequired, setSignatureRequired] = usePersistedState(
    "signatureRequired",
    effectivePropertyId,
    ""
  );

  const navigate = useNavigate();
  const [selectedFiles, setSelectedFiles] = useState([]); // Files can't be stored in localStorage
  const [tableData, setTableData] = useState([]);

  const [selectedBrokeragePlan, setSelectedBrokeragePlan] = usePersistedState(
    "selectedBrokeragePlan",
    effectivePropertyId,
    []
  );

  const [nextPaymentDate, setNextPaymentDate] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Loggers for debugging (optional)
  // console.log("=== Current Property ID ===", effectivePropertyId);
  // console.log("=== Form Data ===", formData);
  // console.log("=== Co-Purchasers ===", coPurchasers);
  // console.log("=== Brokers ===", brokers);
  // console.log("=== Entries ===", entries);
  // console.log("=== Payment Plans ===", paymentPlans);
  // console.log("=== Selected Brokerage Plans ===", selectedBrokeragePlan);
  // console.log("=== Selected Files ===", customer_details); // Corrected log

  // Memoized static options to prevent recreation on each render
  const salutations = useMemo(
    () => [
      { value: "mr", label: "Mr." },
      { value: "mrs", label: "Mrs." },
      { value: "ms", label: "Ms." },
      { value: "dr", label: "Dr." },
    ],
    []
  );

  const genders = useMemo(
    () => [
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
      { value: "other", label: "Other" },
    ],
    []
  );

  const maritalStatuses = useMemo(
    () => [
      { value: "single", label: "Single" },
      { value: "married", label: "Married" },
      { value: "divorced", label: "Divorced" },
      { value: "widowed", label: "Widowed" },
    ],
    []
  );

  // Handler for input changes
  const handleInputChange = useCallback(
    (e) => {
      const { id, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [id]: value,
      }));
    },
    [setFormData]
  );

  const handleSetFormID = useCallback(
    (id) => {
      setFormData((prev) => ({
        ...prev,
        id: id,
      }));
    },
    [setFormData]
  );

  // Handler for dropdown changes
  const handleDropDownChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    },
    [setFormData]
  );

  // Handler for date changes
  const handleDateChange = useCallback(
    (field, newValue) => {
      setFormData((prev) => ({
        ...prev,
        [field]: newValue,
      }));
    },
    [setFormData]
  );

  // Handlers for Co-Purchasers
  const handleAddCoPurchaser = useCallback(() => {
    setCoPurchasers((prev) => [
      ...prev,
      {
        id: Date.now(),
        salutation: "",
        name: "",
        birthDate: null,
        anniversaryDate: null,
        panNumber: "",
        gender: "",
        mobileNumber: "",
        primaryEmail: "",
        income: "",
        maritalStatus: "",
      },
    ]);
  }, [setCoPurchasers]);

  const handleRemoveCoPurchaser = useCallback(
    (id) => {
      setCoPurchasers((prev) => prev.filter((cp) => cp.id !== id));
    },
    [setCoPurchasers]
  );

  const handleCoPurchaserChange = useCallback(
    (id, e) => {
      const { name, value } = e.target;
      const updatedValue = name.includes("Date")
        ? value
          ? dayjs(value)
          : null
        : value;
      // console.log(`Co-Purchaser ${id} - ${name}:`, updatedValue);
      setCoPurchasers((prev) =>
        prev.map((cp) =>
          cp.id === id
            ? {
                ...cp,
                [name]: updatedValue,
              }
            : cp
        )
      );
    },
    [setCoPurchasers]
  );

  // Handlers for Brokers
  const handleAddBroker = useCallback(() => {
    setBrokers((prev) => [
      ...prev,
      {
        id: Date.now(),
        brokerName: "",
        brokeragePercentage: "",
      },
    ]);
  }, [setBrokers]);

  const handleRemoveBroker = useCallback(
    (id) => {
      setBrokers((prev) => prev.filter((broker) => broker.id !== id));
    },
    [setBrokers]
  );

  const handleBrokerChange = useCallback(
    (id, e) => {
      const { name, value } = e.target;
      setBrokers((prev) =>
        prev.map((broker) =>
          broker.id === id
            ? {
                ...broker,
                [name]: value,
              }
            : broker
        )
      );
    },
    [setBrokers]
  );

  // Handlers for Entries
  const handleAddEntry = useCallback(() => {
    setEntries((prev) => [
      ...prev,
      {
        id: Date.now(),
        orderDate: null, // Example date field
        description: "",
        // Add other entry fields as necessary
      },
    ]);
  }, [setEntries]);

  const handleRemoveEntry = useCallback(
    (id) => {
      setEntries((prev) => prev.filter((entry) => entry.id !== id));
    },
    [setEntries]
  );

  const handleEntryChange = useCallback(
    (id, e) => {
      const { name, value } = e.target;
      const updatedValue = name.includes("Date")
        ? value
          ? dayjs(value)
          : null
        : value;
      // console.log(`Entry ${id} - ${name}:`, updatedValue);
      setEntries((prev) =>
        prev.map((entry) =>
          entry.id === id
            ? {
                ...entry,
                [name]: updatedValue,
              }
            : entry
        )
      );
    },
    [setEntries]
  );

  // Handlers for Document Upload
  const handleFileChange = useCallback(
    (e) => {
      const files = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...files]);
      // console.log("=== Added Files ===", files);
    },
    [setSelectedFiles]
  );

  const handleRemoveFile = useCallback(
    (index) => {
      setSelectedFiles((prev) => {
        const updated = [...prev];
        // console.log(`Removing file at index ${index}:`, updated[index]);
        updated.splice(index, 1);
        return updated;
      });
    },
    [setSelectedFiles]
  );

  // Handler for form submission
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      // Frontend Validation
      if (!formData.id) {
        toast.error("Customer ID is required.");
        return;
      }

      if (!flatId) {
        toast.error("Flat ID is required.");
        return;
      }

      if (!nextPaymentDate) {
        toast.error("Next payment date is required.");
        return;
      }

      // NEW VALIDATION: Check terms and signature
      if (!termsAccepted) {
        toast.error("Please accept the Terms and Conditions.");
        return;
      }

      if (!signatureRequired) {
        toast.error("Please select signature requirement.");
        return;
      }

      // Calculate total_pending_amount
      let total_pending_amount = tableData.reduce(
        (accumulator, item) => accumulator + item.totalAmount,
        0
      );

      // Prepare the payload with new fields
      const payload = {
        customer_id: formData.id,
        flat_id: flatId,
        remark:
          formData.remarks ||
          "First payment received. Remaining balance pending.",
        total_pending_amount: total_pending_amount,
        next_payment_date: dayjs(nextPaymentDate).format("YYYY-MM-DD"),
        termsAccepted: termsAccepted, // NEW FIELD
        signatureRequired: signatureRequired === "yes", // NEW FIELD - converted to boolean
      };

      // Console log for debugging
      console.log("=== Payload to Submit ===");
      console.log("Customer ID:", payload.customer_id);
      console.log("Flat ID:", payload.flat_id);
      console.log("Remark:", payload.remark);
      console.log("Total Pending Amount:", payload.total_pending_amount);
      console.log("Next Payment Date:", payload.next_payment_date);
      console.log("Terms Accepted:", payload.termsAccepted);
      console.log("Signature Required:", payload.signatureRequired);
      console.log("Full Payload:", JSON.stringify(payload, null, 2));

      // Update the loading state
      setIsSubmitting(true);

      console.log("Form submitted with payload:", formData);

      try {
        // Make the API call
        const response = await axios.post(API.bookFlatDetails, payload, {
          headers: {
            "Content-Type": "application/json",
          },
        });

        console.log("=== API Response ===", response.data);

        // Check if the API responded with a success status
        if (response.data.status === 200) {
          toast.success("Flat booked successfully!");

          // Call confirmation API
          try {
            const confirmResponse = await axios.post(
              "https://uponlytech.com/uponly_one_realestate_uat_backend/api/mails/send_congratulation_mail.php",
              { email: formData.primaryEmail },
              { headers: { "Content-Type": "application/json" } }
            );
            console.log("Confirmation API response:", confirmResponse.data);
          } catch (confirmError) {
            console.error("Error sending confirmation email:", confirmError);
            toast.error("Failed to send confirmation email.");
          }

          // Reset all relevant form fields including new fields
          setFormData({
            id: "",
            salutation: "",
            name: "",
            birthDate: null,
            anniversaryDate: null,
            panNumber: "",
            gender: "",
            mobileNumber: "",
            primaryEmail: "",
            income: "",
            maritalStatus: "",
            aadhaarNumber: "",
            residentialAddress: "",
            serviceAddress: "",
            residentialEmail: "",
            residentialMobileNumber: "",
            serviceEmail: "",
            serviceMobileNumber: "",
            residentialPincode: "",
            servicePincode: "",
            paymentScheme: "",
            specialScheme: "",
            bookingDate: null,
            fundSource: "",
            loanAmount: "",
            loanProvider: "",
            registrationDate: null,
            applicationDate: null,
            applicationNumber: "",
            registrationNumber: "",
            parking: "",
            remarks: "",
            handoverDate: null,
            parkingAmount: "",
          });

          setTermsAccepted(false);
          setSignatureRequired("");

          setCoPurchasers([]);
          setBrokers([]);
          setEntries([]);
          setSelectedFiles([]);
          setPaymentPlans([]);
          setSelectedBrokeragePlan([]);

          localStorage.removeItem(`formData_${effectivePropertyId}`);
          localStorage.removeItem(`coPurchasers_${effectivePropertyId}`);
          localStorage.removeItem(`brokers_${effectivePropertyId}`);
          localStorage.removeItem(`entries_${effectivePropertyId}`);
          localStorage.removeItem(`paymentPlans_${effectivePropertyId}`);
          localStorage.removeItem(
            `selectedBrokeragePlan_${effectivePropertyId}`
          );
          localStorage.removeItem(`termsAccepted_${effectivePropertyId}`);
          localStorage.removeItem(`signatureRequired_${effectivePropertyId}`);

          setNextPaymentDate(null);
          setTableData([]);

          // Navigate to postSales page
          navigate(API.routerLink + "/postSales");
        } else {
          toast.error(
            response.data.message ||
              "Failed to book the flat. Please try again later."
          );
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        toast.error(
          error.response?.data?.message ||
            "An unexpected error occurred. Please try again."
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [
      formData,
      flatId,
      nextPaymentDate,
      tableData,
      termsAccepted,
      signatureRequired,
      effectivePropertyId,
      setFormData,
      setTermsAccepted,
      setSignatureRequired,
      navigate,
    ]
  );

  // Initialize formData, coPurchasers, brokers, and entries from customer_details if localStorage is empty
  useEffect(() => {
    console.log("This is rendering again and again 1");
    if (customer_details && customer_details.length > 0) {
      const customer = customer_details[0];
      // console.log("=== Customer Data ===", customer);

      // Initialize formData if not already persisted
      const formDataKey = `formData_${effectivePropertyId}`;
      // if (!localStorage.getItem(formDataKey)) {
      //   // console.log("=== Initializing Form Data ===");
      // }

      const initialFormData = {
        id: customer.id || "",
        salutation: customer.salutation || "",
        name: customer.name || "",
        birthDate: customer.dob ? dayjs(customer.dob) : null,
        anniversaryDate: customer.anniversary_date
          ? dayjs(customer.anniversary_date)
          : null,
        panNumber: customer.pan_number || "",
        gender: customer.gender || "",
        mobileNumber: customer.contact || "",
        primaryEmail: customer.email || "",
        income: customer.income || "",
        maritalStatus: customer.marital_status || "",
        aadhaarNumber: customer.aadhaar_number || "",

        // Address Details
        residentialAddress: customer.residential_address || "",
        serviceAddress: customer.service_address || "",
        residentialEmail: customer.residential_email || "",
        residentialMobileNumber: customer.residential_mobile || "",
        serviceEmail: customer.service_email || "",
        serviceMobileNumber: customer.service_mobile || "",
        residentialPincode: customer.residential_pincode || "",
        servicePincode: customer.service_pincode || "",

        // Other Details
        paymentScheme: customer.payment_scheme_id || "",
        specialScheme: customer.special_scheme_id || "",
        bookingDate: customer.booking_date
          ? dayjs(customer.booking_date)
          : null,
        fundSource: customer.fund_source || "",
        loanAmount: customer.loan_amount || "",
        loanProvider: customer.loan_provider_id || "",
        registrationDate: customer.loan_registration_date
          ? dayjs(customer.loan_registration_date)
          : null,
        applicationDate: customer.loan_application_date
          ? dayjs(customer.loan_application_date)
          : null,
        applicationNumber: customer.loan_application_no || "",
        registrationNumber: customer.loan_registration_no || "",
        parking: customer.parking || "",

        // Remarks
        remarks: customer.remarks || "",
        handoverDate: customer.handover_date
          ? dayjs(customer.handover_date)
          : null, // Changed from "" to null
        parkingAmount: customer.parking_amount || "",
      };
      // console.log("=== Setting Form Data ===", initialFormData);
      setFormData(initialFormData);

      // Initialize coPurchasers if not already persisted
      const coPurchasersKey = `coPurchasers_${effectivePropertyId}`;
      if (customer.co_purchasers_details) {
        const cps = customer.co_purchasers_details.map((cp) => ({
          ...cp,
          birthDate: cp.birthDate ? dayjs(cp.birthDate) : null,
          anniversaryDate: cp.anniversaryDate
            ? dayjs(cp.anniversaryDate)
            : null,
        }));

        // console.log("=== Co-Purchasers (cps) ===", cps);
        setCoPurchasers(cps);
      }

      // Initialize brokers if not already persisted
      const brokersKey = `brokers_${effectivePropertyId}`;
      if (customer.brokers_details) {
        // console.log("=== Setting Brokers ===", customer.brokers_details);
        setBrokers(customer.brokers_details);
      }

      // Initialize entries if not already persisted
      // const entriesKey = `entries_${effectivePropertyId}`;
      // if (
      //   !localStorage.getItem(entriesKey) &&
      //   customer.entries // Ensure 'entries' exists in customer_details
      // ) {
      //   const initialEntries = customer.entries.map((entry) => ({
      //     ...entry,
      //     orderDate: entry.orderDate ? dayjs(entry.orderDate) : null,
      //     // Add more date fields if necessary
      //   }));
      //   // console.log("=== Initializing Entries ===", initialEntries);
      //   setEntries(initialEntries);
      // }
    }
  }, [customer_details]);

  // Fetch data on component mount and when propertyId changes
  useEffect(() => {
    console.log("This is rendering again and again 2");
    const fetchLoanProviders = async () => {
      try {
        const response = await axios.get(API.getLoanProviders);
        if (response.data.status && response.data.statusCode === 200) {
          const formattedLoanProviders = response.data.data.map((bank) => ({
            value: `bank${bank.id}`,
            label: bank.bank_name,
          }));
          // console.log("=== Loan Providers Fetched ===", formattedLoanProviders);
          setLoanProviders(formattedLoanProviders);
        } else {
          throw new Error(
            response.data.message || "Failed to fetch loan providers."
          );
        }
      } catch (err) {
        console.error("Error fetching loan providers:", err);
      }
    };

    const fetchPaymentPlans = async () => {
      try {
        const response = await axios.get(
          `${API.getBuilderPaymentPlan}?property_id=${propertyId}`
        );
        if (response.data.status && response.data.status === "success") {
          // console.log("=== Payment Plans Fetched ===", response.data.data);
          setPaymentSchemes(response.data.data);
        } else {
          throw new Error(
            response.data.message || "Failed to fetch payment plans."
          );
        }
      } catch (err) {
        console.error("Error fetching payment plans:", err);
      }
    };

    const fetchPropertyScheme = async () => {
      try {
        const response = await axios.get(
          `${API.getPropertyScheme}?property_id=${propertyId}&payment_scheme_type=scheme`
        );
        if (response.data.status && response.data.statusCode === 200) {
          // console.log("=== Special Schemes Fetched ===", response.data.data);
          setSpecialSchemes(response.data.data);
        } else {
          throw new Error(
            response.data.message || "Failed to fetch special schemes."
          );
        }
      } catch (err) {
        console.error("Error fetching special schemes:", err);
      }
    };

    if (propertyId) {
      fetchLoanProviders();
      fetchPaymentPlans();
      fetchPropertyScheme();
    }
  }, [propertyId, setLoanProviders, setPaymentSchemes, setSpecialSchemes]);

  // Handle Brokers and Payment Plans
  useEffect(() => {
    console.log("This is rendering again and again 3");
    if (brokers.length > 0) {
      const mappedBrokerages = brokers
        .filter(
          (broker) =>
            broker.brokerName !== "" &&
            parseFloat(broker.brokeragePercentage) > 0
        )
        .map((broker) => {
          const brokeragePercentage = parseFloat(broker.brokeragePercentage);
          const brokerageAmount =
            (brokeragePercentage / 100) * totalAgreementAmountWithoutGST;

          const gstAmount = parseFloat(
            ((brokerageAmount * gstRate) / 100).toFixed(2)
          );
          const totalAmount = parseFloat(
            (brokerageAmount + gstAmount).toFixed(2)
          );

          return {
            id: broker.id, // Preserve the unique ID
            type: "Brokerage Fee",
            description: broker.brokerName, // Using brokerName as description
            amount: brokerageAmount,
            percentage: brokeragePercentage, // Applicable
            gstApplicable: true,
            gstPercentage: gstRate,
            gstAmount: gstAmount,
            discountPercentage: 0, // No discount
            amountAfterDiscount: brokerageAmount, // No discount applied
            totalAmount: totalAmount,
            notes: `Brokerage fee for ${broker.brokerName}`,
            discountAmount: 0, // No discount
            agreementType: "Non-Agreemental",
          };
        });

      // Only update state if mappedBrokerages differ from current state
      const areEqual =
        JSON.stringify(mappedBrokerages) ===
        JSON.stringify(selectedBrokeragePlan);

      if (!areEqual) {
        // console.log("=== Mapped Brokerage Plans ===", mappedBrokerages);
        setSelectedBrokeragePlan(mappedBrokerages);
      }
    } else {
      if (selectedBrokeragePlan.length !== 0) {
        setSelectedBrokeragePlan([]);
      }
    }
  }, [
    brokers,
    gstRate,
    totalAgreementAmountWithoutGST,
    selectedBrokeragePlan,
    setSelectedBrokeragePlan,
  ]);

  console.log("Hiii");

  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <CssBaseline />
        <MemoizedRegistrationForm
          formData={formData}
          handleInputChange={handleInputChange}
          handleDropDownChange={handleDropDownChange}
          handleDateChange={handleDateChange}
          handleSubmit={handleSubmit}
          salutations={salutations}
          genders={genders}
          maritalStatuses={maritalStatuses}
          coPurchasers={coPurchasers}
          handleAddCoPurchaser={handleAddCoPurchaser}
          handleRemoveCoPurchaser={handleRemoveCoPurchaser}
          handleCoPurchaserChange={handleCoPurchaserChange}
          brokers={brokers}
          handleAddBroker={handleAddBroker}
          handleRemoveBroker={handleRemoveBroker}
          handleBrokerChange={handleBrokerChange}
          paymentSchemes={paymentSchemes}
          specialSchemes={specialSchemes}
          loanProviders={loanProviders}
          selectedFiles={selectedFiles}
          handleFileChange={handleFileChange}
          handleRemoveFile={handleRemoveFile}
          handleSetFormID={handleSetFormID}
          setPaymentPlans={setPaymentPlans}
          paymentPlans={paymentPlans}
          gstRate={gstRate}
          totalAgreementAmountWithoutGST={totalAgreementAmountWithoutGST}
          selectedBrokeragePlan={selectedBrokeragePlan}
          entries={entries}
          handleAddEntry={handleAddEntry}
          handleRemoveEntry={handleRemoveEntry}
          handleEntryChange={handleEntryChange}
          // Pass other props as needed
          setEntries={setEntries}
          setNextPaymentDate={setNextPaymentDate}
          tableData={tableData}
          setTableData={setTableData}
          isSubmitting={isSubmitting} // Optionally pass isSubmitting
          termsAccepted={termsAccepted}
          setTermsAccepted={setTermsAccepted}
          signatureRequired={signatureRequired}
          setSignatureRequired={setSignatureRequired}
        />
      </LocalizationProvider>
    </ThemeProvider>
  );
};

// Export the memoized component to prevent re-renders unless props change
export default memo(ParentComponent);
