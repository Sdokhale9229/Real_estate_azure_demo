// components/RegistrationForm.jsx
import React from "react";
import PropTypes from "prop-types";
import { Grid, Typography, Paper, Button, Divider } from "@mui/material";
import { Box, styled } from "@mui/system";
import CustomerDetails from "./CustomerDetails";
import CoPurchaserDetails from "./CoPurchaserDetails";
import AddressDetails from "./AddressDetails";
import BrokerDetails from "./BrokerDetails";
import OtherDetails from "./OtherDetails";
import DocumentUpload from "./DocumentUpload";
import Remarks from "./Remarks";
import OverallPaymentPlanTable from "./OverallPaymentPlanTable";

const FormContainer = styled(Paper)(({ theme }) => ({
  // padding: theme.spacing(4),
  margin: "auto",
  //   maxWidth: 1200,
  //   marginTop: theme.spacing(5),
  //   boxShadow: theme.shadows[2],
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(3),
}));

const RegistrationForm = ({
  formData,
  handleInputChange,
  handleDropDownChange,
  handleDateChange,
  handleSubmit,
  salutations,
  genders,
  maritalStatuses,
  coPurchasers,
  handleAddCoPurchaser,
  handleRemoveCoPurchaser,
  handleCoPurchaserChange,
  brokers,
  handleAddBroker,
  handleRemoveBroker,
  handleBrokerChange,
  paymentSchemes,
  specialSchemes,
  loanProviders,
  selectedFiles,
  handleFileChange,
  handleRemoveFile,
  handleSetFormID,
  setPaymentPlans,
  paymentPlans,
  gstRate,
  totalAgreementAmountWithoutGST,
  selectedBrokeragePlan,
  entries,
  setEntries,
  setNextPaymentDate,
  tableData,
  setTableData,
  // NEW PROPS
  termsAccepted,
  setTermsAccepted,
  signatureRequired,
  setSignatureRequired,
  isSubmitting,
}) => {
  console.log("Form Data : ", formData);

  // Validation function to check if form can be submitted
  const isFormValid = () => {
    const hasRemarks = formData.remarks && formData.remarks.trim() !== "";
    const hasTermsAccepted = termsAccepted === true;
    const hasSignatureSelected = signatureRequired !== "";

    // Console log validation status for debugging
    console.log("=== Form Validation Status ===");
    console.log("Has Remarks:", hasRemarks);
    console.log("Terms Accepted:", hasTermsAccepted);
    console.log("Signature Selected:", hasSignatureSelected);
    console.log(
      "Is Form Valid:",
      hasRemarks && hasTermsAccepted && hasSignatureSelected
    );

    return hasRemarks && hasTermsAccepted && hasSignatureSelected;
  };

  return (
    <form noValidate>
      {/* Customer Details */}
      <CustomerDetails
        formData={formData}
        handleInputChange={handleInputChange}
        handleDropDownChange={handleDropDownChange}
        handleDateChange={handleDateChange}
        salutations={salutations}
        genders={genders}
        maritalStatuses={maritalStatuses}
        handleSetFormID={handleSetFormID}
      />

      {/* Co-Purchaser Details */}
      <CoPurchaserDetails
        coPurchasers={coPurchasers}
        handleCoPurchaserChange={handleCoPurchaserChange}
        handleAddCoPurchaser={handleAddCoPurchaser}
        handleRemoveCoPurchaser={handleRemoveCoPurchaser}
        salutations={salutations}
        genders={genders}
        maritalStatuses={maritalStatuses}
        formData={formData}
      />

      {/* Address Details */}
      <AddressDetails
        formData={formData}
        handleInputChange={handleInputChange}
      />

      {/* Broker Details */}
      <BrokerDetails
        brokers={brokers}
        handleBrokerChange={handleBrokerChange}
        handleAddBroker={handleAddBroker}
        handleRemoveBroker={handleRemoveBroker}
        formData={formData}
      />

      {/* Other Details */}
      <OtherDetails
        formData={formData}
        handleInputChange={handleInputChange}
        handleDropDownChange={handleDropDownChange}
        handleDateChange={handleDateChange}
        paymentSchemes={paymentSchemes}
        specialSchemes={specialSchemes}
        loanProviders={loanProviders}
        paymentPlans={paymentPlans}
        setPaymentPlans={setPaymentPlans}
        gstRate={gstRate}
        totalAgreementAmountWithoutGST={totalAgreementAmountWithoutGST}
        selectedBrokeragePlan={selectedBrokeragePlan}
        entries={entries}
        setEntries={setEntries}
      />

      {entries && entries.length > 0 && (
        <OverallPaymentPlanTable
          totalFlatAmount={totalAgreementAmountWithoutGST}
          gstRate={gstRate}
          initialPaymentPlans={entries}
          customerId={formData.id}
          setNextPaymentDate={setNextPaymentDate}
          tableData={tableData}
          setTableData={setTableData}
        />
      )}

      {/* Document Upload */}
      <DocumentUpload
        selectedFiles={selectedFiles}
        handleFileChange={handleFileChange}
        handleRemoveFile={handleRemoveFile}
        customer_id={formData.id}
      />

      {/* Remarks with Terms & Conditions and Signature Requirement */}
      <Remarks
        remarks={formData.remarks}
        handleInputChange={handleInputChange}
        termsAccepted={termsAccepted}
        setTermsAccepted={setTermsAccepted}
        signatureRequired={signatureRequired}
        setSignatureRequired={setSignatureRequired}
      />

      {/* Submit Button */}
      <Divider sx={{ my: 4, backgroundColor: "#ddd" }} />
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          mt: 4,
        }}
      >
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={!isFormValid() || isSubmitting}
          sx={{
            paddingX: 5,
            paddingY: 1.5,
            backgroundColor: "#6E76E5",
            textTransform: "none",
            fontWeight: "700",
            "&:hover": {
              backgroundColor: "#5e4ecb",
            },
            "&:disabled": {
              backgroundColor: "#bdbdbd",
              color: "#ffffff",
              cursor: "not-allowed",
            },
          }}
          onClick={handleSubmit}
        >
          {isSubmitting ? "Booking..." : "Book"}
        </Button>
      </Box>
    </form>
  );
};

RegistrationForm.propTypes = {
  // Customer Details Props
  formData: PropTypes.object.isRequired,
  handleInputChange: PropTypes.func.isRequired,
  handleDropDownChange: PropTypes.func.isRequired,
  handleDateChange: PropTypes.func.isRequired,
  salutations: PropTypes.array.isRequired,
  genders: PropTypes.array.isRequired,
  maritalStatuses: PropTypes.array.isRequired,

  // Co-Purchaser Details Props
  coPurchasers: PropTypes.array.isRequired,
  handleAddCoPurchaser: PropTypes.func.isRequired,
  handleRemoveCoPurchaser: PropTypes.func.isRequired,
  handleCoPurchaserChange: PropTypes.func.isRequired,

  // Broker Details Props
  brokers: PropTypes.array.isRequired,
  handleAddBroker: PropTypes.func.isRequired,
  handleRemoveBroker: PropTypes.func.isRequired,
  handleBrokerChange: PropTypes.func.isRequired,

  // Other Details Props
  paymentSchemes: PropTypes.array.isRequired,
  specialSchemes: PropTypes.array.isRequired,
  loanProviders: PropTypes.array.isRequired,

  // Document Upload Props
  selectedFiles: PropTypes.array.isRequired,
  handleFileChange: PropTypes.func.isRequired,
  handleRemoveFile: PropTypes.func.isRequired,

  // Payment Plans Props
  setPaymentPlans: PropTypes.func.isRequired,
  paymentPlans: PropTypes.array.isRequired,
  gstRate: PropTypes.number.isRequired,
  totalAgreementAmountWithoutGST: PropTypes.number.isRequired,
  selectedBrokeragePlan: PropTypes.array.isRequired,
  entries: PropTypes.array.isRequired,
  setEntries: PropTypes.func.isRequired,
  setNextPaymentDate: PropTypes.func.isRequired,
  tableData: PropTypes.array.isRequired,
  setTableData: PropTypes.func.isRequired,

  // NEW PROPTYPES
  termsAccepted: PropTypes.bool.isRequired,
  setTermsAccepted: PropTypes.func.isRequired,
  signatureRequired: PropTypes.string.isRequired,
  setSignatureRequired: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool,
  handleSetFormID: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
};

export default RegistrationForm;
