import React, { useEffect, lazy, useState } from "react";
import useWidth from "../../hooks/useWidth";
import { Box, Button, Typography } from "@mui/material";
import { useApartmentsMenuContext } from "../../context/AppartmentMenuContext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Link, useLocation, useNavigate } from "react-router-dom";
import API from "../../../../../../call_api/BaseURL";
import useFetchButtonMenu from "../../hooks/useFetchButtonMenu";
import { getSelectedPropertyId, getSelectedPropertyName } from "../../../../../../redux/slices/property.slice";
import { useSelector } from "react-redux";
// import HeadingStack from "../HeadingStack/HeadingStack";
// import SelectElement from "../SelectElement/SelectElement";
// import GroupedButton from "../GroupedButton/GroupedButton";
import GroupedButtonMenu from "../GroupedButtonMenu/GroupedButtonMenu";
import AddBulkFlatsModal from "../../../AddProject/AddProperties/AddBulkFlatsModal";
const MainHeader = () => {
  const { headerButtonMenu, fetchHeaderButtonMenu } = useFetchButtonMenu();
  const width = useWidth();
  const { currentMenuItem, setCurrentMenuItem } = useApartmentsMenuContext();
  const navigate = useNavigate();
  const propertyName = useSelector(getSelectedPropertyName);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const propertyId = useSelector(getSelectedPropertyId);

  useEffect(() => {
    fetchHeaderButtonMenu();
  }, []);

  const handleButtonClick = (text) => {
    setCurrentMenuItem(text);
  };

  const handleOpenBulkModal = () => {
    setIsBulkModalOpen(true);
  };

  const handleCloseBulkModal = () => {
    setIsBulkModalOpen(false);
  };

  return (
    <Box
      paddingX={3}
      paddingY={1}
      mt={"-0.5rem"}
      marginBottom={"1rem"}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky", // Sticky positioning
        top: "-8px", // Stick to the top of the viewport
        zIndex: 1000, // Ensure it stays above other elements
        backgroundColor: "white", // Prevent overlapping issues with other content
        borderRadius: "10px",
        borderTop: "8px solid #6E76E5",
        boxShadow:
          "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px",
        fontFamily: "Montserrat",
      }}
    >
      {/* Title Section */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Button
          onClick={() => {
            navigate(-1);
          }}
          startIcon={<ArrowBackIcon />}
          variant="contained"
          sx={(theme) => ({
            marginRight: "1rem",
            fontSize: "10px",
            fontWeight: "bold",
            backgroundColor: "#6E76E5",
            color: "#fff",
            textTransform: "none",
            // padding: "8px 16px",
            borderRadius: "8px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
            "&:hover": {
              backgroundColor: "#5a64d1",
            },
            transition: theme.transitions.create("transform", {
              duration: theme.transitions.duration.shortest,
            }),
            "&:active": {
              transform: "translateX(-5px)",
            },
          })}
        ></Button>
        <Box padding={0}>
          <Typography
            component={"h4"}
            fontWeight={600}
            fontSize={"21px"}
            // color={"#858585"}
          >
            {propertyName}
          </Typography>
          <Typography
            variant={"h5"}
            fontSize={"0.9rem"}
            fontWeight={"600"}
            component="h2"
            color={"#858585"}
          >
            {currentMenuItem === "Manage Flat"
              ? propertyName
              : "Properties Workflow"}{" "}
            / {"Property List"}
          </Typography>
        </Box>
      </Box>

      {/* Buttons Section */}
      {headerButtonMenu && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "end",
          }}
          gap={2}
          width={"70%"}
        >
          {width === "xl" || width === "lg" ? (
            <>
              <Button
                variant={
                  currentMenuItem === "Manage Flat" ? "contained" : "outlined"
                }
                sx={{
                  bgcolor:
                    currentMenuItem === "Manage Flat" ? "#6E76E5" : "#F3F4FF",
                  color: currentMenuItem === "Manage Flat" ? "#fff" : "#6E76E5",
                  "&.Mui-disabled": {
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    cursor: "not-allowed",
                  },
                }}
                disabled={currentMenuItem === "Manage Flat"}
                onClick={() => {
                  setCurrentMenuItem("Manage Flat");
                  navigate(API.routerLink + "/inventory/building");
                }}
              >
                {"Manage Flat"}
              </Button>
              <Button
                variant={
                  currentMenuItem === "Manage Parking"
                    ? "contained"
                    : "outlined"
                }
                sx={{
                  bgcolor:
                    currentMenuItem === "Manage Parking"
                      ? "#6E76E5"
                      : "#F3F4FF",
                  color:
                    currentMenuItem === "Manage Parking" ? "#fff" : "#6E76E5",
                  "&.Mui-disabled": {
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    cursor: "not-allowed",
                  },
                }}
                onClick={() => {
                  setCurrentMenuItem("Manage Parking");
                  navigate(
                    API.routerLink + "/inventory/building/manage-parking"
                  );
                }}
              >
                {"Manage Parking"}
              </Button>
              <Button
                variant={
                  currentMenuItem === "Payment Plan" ? "contained" : "outlined"
                }
                sx={{
                  bgcolor:
                    currentMenuItem === "Payment Plan" ? "#6E76E5" : "#F3F4FF",
                  color:
                    currentMenuItem === "Payment Plan" ? "#fff" : "#6E76E5",
                  "&.Mui-disabled": {
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    cursor: "not-allowed",
                  },
                }}
                onClick={() => {
                  setCurrentMenuItem("Payment Plan");
                  navigate(
                    API.routerLink + "/inventory/building/manage-payment"
                  );
                }}
              >
                {"Payment Plan"}
              </Button>

              <Button
                variant={
                  currentMenuItem === "Add Flat" ? "contained" : "outlined"
                }
                sx={{
                  bgcolor:
                    currentMenuItem === "Add Flat" ? "#6E76E5" : "#F3F4FF",
                  color: currentMenuItem === "Add Flat" ? "#fff" : "#6E76E5",
                  "&.Mui-disabled": {
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    cursor: "not-allowed",
                  },
                }}
                onClick={() => {
                  navigate(`${API.routerLink}/inventory/addFlat`);
                }}
              >
                Add Flat
              </Button>
              <Button
                variant="outlined"
                sx={{
                  bgcolor: "#F3F4FF",
                  color: "#6E76E5",
                  borderColor: "#6E76E5",
                  "&:hover": {
                    bgcolor: "#6E76E5",
                    color: "#fff",
                  },
                }}
                onClick={handleOpenBulkModal}
              >
                Add Bulk Flats
              </Button>
            </>
          ) : (
            <GroupedButtonMenu menu={headerButtonMenu} />
          )}
        </Box>
      )}
      {/* Add Bulk Flats Modal */}
      <AddBulkFlatsModal
        open={isBulkModalOpen}
        onClose={handleCloseBulkModal}
        propertyId={propertyId}
      />
    </Box>
  );
};

export default MainHeader;
