import React from "react";
import {
  Box,
  Typography,
  Stack,
  IconButton,
  Collapse,
  CardContent,
  TextField,
} from "@mui/material";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import ClearIcon from "@mui/icons-material/Clear";

const LeadDetailsBox = ({
  dataCount,
  finalData,
  handleSearchResults,
  clearFilter,
  handleClearClick,
  filterModalOpen,
  setFilterModalOpen,
  solvingError,
  isReassignModalOpen,
  setIsReassignModalOpen,
  handleReassignSave,
  currentAssignedTo,
  searchExpanded,
  searchQuery,
  handleInputChange,
  SearchMobileComponent,
  ReassignModal,
}) => {
  return (
    <Box
      bgcolor={"#FFFFFF"}
      padding={2}
      paddingBottom={searchExpanded ? 0 : "2"}
      mt={1}
      borderRadius={"10px"}
      borderTop={"5px solid #6E76E5"}
      boxShadow="rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset"
    >
      <Stack direction={"row"} justifyContent={"space-between"}>
        <Box>
          <Typography fontSize={"16px"} fontWeight={"600"} color={"#000"}>
            Lead Details
          </Typography>
          <Typography fontSize={"12px"} fontWeight={"600"} color={"#858585"}>
            Total Leads - {dataCount}
          </Typography>
        </Box>

        <Box>
          <Stack
            direction={"row"}
            spacing={2}
            width={"100%"}
            alignItems={"center"}
          >
            {/* Search Component */}
            <SearchMobileComponent
              leads={finalData}
              onSearchResults={handleSearchResults}
            />

            {/* Button to toggle filter section */}
            <IconButton
              sx={{
                bgcolor: clearFilter ? "black" : "#6E76E5",
                color: "#fff",
                height: "35px",
                width: "35px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "600",
                fontSize: "0.5rem",
                whiteSpace: "nowrap",
                "&:hover": { bgcolor: "grey" },
                label: "Filter",
              }}
              onClick={
                clearFilter
                  ? handleClearClick
                  : () => {
                      setFilterModalOpen(!filterModalOpen);
                      solvingError();
                    }
              }
            >
              {clearFilter ? <ClearIcon /> : <FilterAltIcon />}
            </IconButton>

            {/* Modal for Reassign */}
            {isReassignModalOpen && (
              <ReassignModal
                open={isReassignModalOpen}
                onClose={() => setIsReassignModalOpen(false)}
                onSave={handleReassignSave}
                currentAssignedTo={currentAssignedTo} // Pass current assignedTo to the modal
              />
            )}
          </Stack>
        </Box>
      </Stack>
      <Collapse
        in={searchExpanded}
        timeout="auto"
        unmountOnExit
        sx={{ margin: 0, paddingBottom: 0 }}
      >
        <CardContent
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 0,
            m: 0,
            mt: "1rem",
          }}
        >
          <TextField
            label="Search by Lead Name, Phone Number"
            variant="outlined"
            value={searchQuery}
            onChange={handleInputChange}
            placeholder="Search.."
            size="small"
            sx={{ width: "350px", pb: 0, mb: 0 }}
          />
        </CardContent>
      </Collapse>
    </Box>
  );
};

export default LeadDetailsBox;
