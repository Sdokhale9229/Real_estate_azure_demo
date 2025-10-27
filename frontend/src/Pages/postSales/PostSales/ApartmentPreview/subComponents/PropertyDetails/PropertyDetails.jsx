import { Button, Grid } from "@mui/material";
import React, { useEffect } from "react";
import HeadingStack from "../HeadingStack/HeadingStack";
import GroupedButton from "../GroupedButton/GroupedButton";
import ApartmentFloors from "../ApartmentFloors/ApartmentFloors";
import GroupedButtonMenu from "../GroupedButtonMenu/GroupedButtonMenu";
import { useCurrentApartmentsContext } from "../../context/CurrentApartmentContext";
import useFetchButtonMenu from "../../hooks/useFetchButtonMenu";
import useBookingMenu from "../../hooks/useBookingMenu";
import useWidth from "../../hooks/useWidth";
import CustomPagination from "../CustomPagination/CustomPagination";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ExitToAppRoundedIcon from "@mui/icons-material/ExitToAppRounded";
import { Box } from "@mui/system";
import FilterListTwoToneIcon from "@mui/icons-material/FilterListTwoTone";
import ApartmentFilter from "../ApartmentFilter/ApartmentFilter";
import { useCurrentScrollingWing } from "../../context/CurrentScrollingWingContext";
import { useApartmentsContext } from "../../context/ApartmentContext";
import { useShowExportTableContext } from "../../context/ShowExportTableContext";
import * as XLSX from "xlsx";

const PropertyDetails = () => {
  const { currentWing } = useCurrentApartmentsContext();
  const { wingsButtonMenu, fetchWingsButtonMenu } = useFetchButtonMenu();
  const { fetchBookingMenu } = useBookingMenu();
  const width = useWidth();
  const { currentScrollWing } = useCurrentScrollingWing();
  const { apartments } = useApartmentsContext();
  const { showTable, setShowTable } = useShowExportTableContext();

  useEffect(() => {
    fetchWingsButtonMenu();
  }, []);

  useEffect(() => {
    fetchBookingMenu();
  }, []);

  const currentWingData = apartments.find(
    (apartment) => apartment.wing === currentScrollWing
  );

  const totalFloors = currentWingData ? currentWingData.floors.length : 0;

  const handleExportClick = () => {
    const wb = XLSX.utils.book_new();
    apartments.forEach((wing) => {
      const sheetData = [];
      wing.floors.forEach((floor) => {
        floor.flats.forEach((flat) => {
          sheetData.push({
            Wing: wing.wing,
            Floor: floor.floorNumber,
            FlatNumber: flat.flatNumber,
            Status: flat.status,
          });
        });
      });

      // Convert JSON data to worksheet
      const ws = XLSX.utils.json_to_sheet(sheetData);
      XLSX.utils.book_append_sheet(wb, ws, `Wing ${wing.wing}`);
    });

    // Export the workbook to an XLSX file
    XLSX.writeFile(wb, "Available_Flats.xlsx");
  };

  return (
    <>
      {wingsButtonMenu && (
        <Grid
          height="77px"
          borderRadius="10px 10px 0 0"
          width="100%"
          bgcolor="#eafafe"
          paddingX={2}
          container
          justifyContent="space-between"
          alignItems="center"
          fontFamily={"Montserrat"}
        >
          <HeadingStack
            gridPadding={1}
            heading={`${currentScrollWing} - Wing`}
            subHeading={`Total Floor : ${totalFloors}`}
            subHeadingColor="grey"
            mainHeadingVariant="h6"
            subHeadingFontSize={12}
            subHeadingFontWeight={400}
            headingFontSize={
              width === "xl" || width === "lg" || width === "md"
                ? "1rem"
                : "0.8rem"
            }
          />

          {width === "xl" || width === "lg" || width === "md" ? (
            <Box
              spacing={3}
              container
              direction="row"
              height={40}
              display={"flex"}
              gap={3}
            >
              <Button
                variant={"contained"}
                sx={{ bgcolor: "#6E76E5" }}
                startIcon={<AddRoundedIcon />}
                onClick={handleExportClick}
              >
                Export Details
              </Button>
              <Button
                variant={"contained"}
                sx={{ bgcolor: "#6E76E5" }}
                startIcon={<FilterListTwoToneIcon />}
              >
                Filter
              </Button>
            </Box>
          ) : (
            // <GroupedButton
            //   gridSpacing={3}
            //   container
            //   direction="row"
            //   height={40}
            //   menu={wingsButtonMenu}
            //   isIcon
            // />
            <GroupedButtonMenu menu={wingsButtonMenu} />
          )}
        </Grid>
      )}
      {/* <ApartmentFilter /> */}
      <Grid height="80%">
        <ApartmentFloors />
      </Grid>
    </>
  );
};

export default PropertyDetails;
