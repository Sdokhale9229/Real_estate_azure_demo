import React from "react";
import DashboardLayout from "../../../../../component/DashboardLayout";
import AddProperties from "./AddProperties";
import AddFlatDetails from "./AddFlatDetails";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import API from "../../../../../call_api/BaseURL";
const AddProperty = () => {
  const navigate = useNavigate();
  return (
    <>
      <DashboardLayout>
        {/* <AddFlatDetails /> */}

        <Button
          onClick={() => {
            navigate(API.routerLink + "/inventory/propertyGrid");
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
          Back to Table View
        </Button>
        <AddProperties />
      </DashboardLayout>
    </>
  );
};

export default AddProperty;
