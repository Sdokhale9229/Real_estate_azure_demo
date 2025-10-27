import { Button, MenuItem, Select, TextField, Typography } from "@mui/material";
import { Box, Stack } from "@mui/system";
import React from "react";
import DashboardLayout from "../../../../../component/DashboardLayout";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/system";
import NoDataAvailable from "../../../../PreSales/PresalesComponent/NoDataAvailable";
import { PropagateLoader } from "react-spinners";

// import API from "../../../../../call_api/BaseURL";
const configurationOptions = [
  { id: "1", value: "1bhk", label: "1 BHK" },
  { id: "2", value: "2bhk", label: "2 BHK" },
  { id: "3", value: "3bhk", label: "3 BHK" },
  { id: "4", value: "4bhk", label: "4 BHK" },
  { id: "5", value: "5bhk", label: "5 BHK" },
  { id: "6", value: "6bhk", label: "6 BHK" },
];

const facing = [
  { id: "north", value: "North - Facing", label: "North - Facing" },
  { id: "south", value: "South - Facing", label: "South - Facing" },
  { id: "east", value: "East - Facing", label: "East - Facing" },
  { id: "west", value: "West - Facing", label: "West - Facing" },
];
const EditFlat = () => {
  const [editFlatDetails, setEditFlatDetails] = React.useState({
    flatno: "",
    carpetArea: "",
    salesArea: "",
    floorNumber: "",
    configuration: "",
    facing: "",
    balconyArea: "",
    title: "",
    amount: "",
    type: "",
  });
  const navigate = useNavigate();

  const handleEditFlatDetails = (event) => {
    const { id, value } = event.target;

    setEditFlatDetails((prevDetails) => ({
      ...prevDetails,
      [id]: value,
    }));
    // Log the entered value to the console
    console.log(`Updated Flat No: ${value}`);
  };

  const handleDropDownChange = (event) => {
    const { name, value } = event.target;
    setEditFlatDetails({ ...editFlatDetails, [name]: value });
    console.log({ [name]: value });
  };

  const CustomButton = styled((props) => <Button {...props} size="small" />)(
    ({ theme, color, width }) => ({
      backgroundColor: color, // Adjust color to match your screenshot
      color: "white",
      "&:hover": {
        backgroundColor: "#7d6bc1",
      },
      // height: "30px",
      width: width,
      borderRadius: "10px",
      fontSize: "16px",
    })
  );

  const CancelButton = styled(Button)(({ theme }) => ({
    backgroundColor: "#FF3B3B",
    color: "#fff",
    "&:hover": {
      backgroundColor: "#cc3232",
    },
  }));
  return (
    <DashboardLayout>
      <Button
        onClick={() => {
          navigate(-1);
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
        Back
      </Button>
      <Box
        // border={2}
        sx={{
          mt: 0.5,
          borderRadius: "10px",
          backgroundColor: "white",
          border: "1px solid #6E76E5",
        }}
      >
        <Box sx={{ backgroundColor: "#f3f4ff" }}>
          <Typography
            sx={{
              fontSize: "25px",
              fontWeight: "600",
              fontFamily: "Monsterrat",
              px: 3,
              pt: 2,
              pb: 1,
              lineHeight: "30.48px",
            }}
          >
            Edit Flat
          </Typography>
        </Box>
        <form>
          <Box
            sx={{
              padding: "1rem 2rem 1rem 2rem",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            <Stack sx={{ width: "31%", mt: "0.5rem" }}>
              <Typography
                sx={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  mb: "0.4rem",
                  fontFamily: "Monsterrat",
                }}
              >
                Flat No. <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <TextField
                required
                type="number"
                variant="outlined"
                placeholder="Enter Flat No."
                size="small"
                id="flatno"
                value={editFlatDetails.flatno}
                onChange={handleEditFlatDetails}
                sx={{}}
              />
            </Stack>
            <Stack sx={{ width: "31%", mt: "0.5rem" }}>
              <Typography
                sx={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  mb: "0.4rem",
                  fontFamily: "Monsterrat",
                }}
              >
                Carpet Area <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <TextField
                required
                type="number"
                variant="outlined"
                placeholder="Enter Carpet Area"
                size="small"
                id="carpetArea"
                value={editFlatDetails.carpetArea}
                onChange={handleEditFlatDetails}
                sx={{}}
              />
            </Stack>
            <Stack sx={{ width: "31%", mt: "0.5rem" }}>
              <Typography
                sx={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  mb: "0.4rem",
                  fontFamily: "Monsterrat",
                }}
              >
                Sales Area <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <TextField
                required
                type="number"
                variant="outlined"
                placeholder="Enter Sales Area"
                size="small"
                id="salesArea"
                value={editFlatDetails.salesArea}
                onChange={handleEditFlatDetails}
                sx={{}}
              />
            </Stack>
            <Stack sx={{ width: "31%", mt: "0.5rem" }}>
              <Typography
                sx={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  mb: "0.4rem",
                  fontFamily: "Monsterrat",
                }}
              >
                Floor <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <TextField
                required
                type="number"
                variant="outlined"
                placeholder="Enter Floor Number"
                size="small"
                id="floorNumber"
                value={editFlatDetails.floorNumber}
                onChange={handleEditFlatDetails}
                sx={{}}
              />
            </Stack>
            <Stack sx={{ width: "31%", mt: "0.5rem" }}>
              <Typography
                sx={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  mb: "0.4rem",
                  fontFamily: "Monsterrat",
                }}
              >
                Configuration <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <Select
                required
                variant="outlined"
                placeholder="Select"
                size="small"
                name="configuration"
                value={editFlatDetails.configuration}
                onChange={handleDropDownChange}
              >
                {configurationOptions.map((option) => (
                  <MenuItem key={option.id} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </Stack>
            {/* facing */}

            <Stack sx={{ width: "31%", mt: "0.5rem" }}>
              <Typography
                sx={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  mb: "0.4rem",
                  fontFamily: "Monsterrat",
                }}
              >
                Facing <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <Select
                required
                variant="outlined"
                placeholder="Select"
                size="small"
                name="facing"
                value={editFlatDetails.facing}
                onChange={handleDropDownChange}
              >
                {facing.map((option) => (
                  <MenuItem key={option.id} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </Stack>
            {/* Balcony Area */}

            <Stack sx={{ width: "31%", mt: "0.5rem" }}>
              <Typography
                sx={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  mb: "0.4rem",
                  fontFamily: "Monsterrat",
                }}
              >
                Balcony Area <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <Select
                required
                variant="outlined"
                placeholder="Select"
                size="small"
                name="balconyArea"
                value={editFlatDetails.balconyArea}
                onChange={handleDropDownChange}
              >
                <MenuItem value="">Select</MenuItem>
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </Select>
            </Stack>
          </Box>

          <Box
            // direction={"row"}
            sx={{
              mt: 4,
              backgroundColor: "#f3f4ff",
              display: "flex",
              flexDirection: "row",
            }}
            gap={2}
            // border={2}
            // mb={2}
          >
            <Typography
              sx={{
                fontSize: "25px",
                fontWeight: "600",
                fontFamily: "Monsterrat",
                px: 3,
                pt: 2,
                pb: 1,
                lineHeight: "30.48px",
              }}
            >
              Flat Costs
            </Typography>
            <CustomButton
              //   border={2}
              color={"#6E76E5"}
              width={"100px"}
              height={"40px"}
            >
              Add
            </CustomButton>
          </Box>
          {/* ******************************************* */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "center",
              mb: "10px",
              padding: "1rem 2rem 1rem 2rem",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            <Stack sx={{ width: "25%" }}>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  mb: "0.5rem",
                }}
              >
                Title <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <TextField
                placeholder="Enter Title"
                variant="outlined"
                sx={{
                  width: "100%",
                  backgroundColor: "transparent",
                  borderRadius: 5,
                  "& .MuiOutlinedInput-root": {
                    height: "auto",
                    fontSize: "16px",
                    "& fieldset": {
                      borderColor: "#6E76E5",
                      borderRadius: 2,
                      alignItems: "center",
                    },
                    "&:hover fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "& .MuiInputAdornment-root": {
                      height: "auto", // Ensures adornment matches input height
                      alignItems: "center", // Align adornment to the middle
                    },
                  },
                }}
                size="small"
                value={editFlatDetails.title}
                required
                // onChange={}
              />
            </Stack>
            <Stack sx={{ width: "25%" }}>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  mb: "0.5rem",
                }}
              >
                Amount <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <TextField
                placeholder="Enter Amount"
                variant="outlined"
                sx={{
                  width: "100%",
                  backgroundColor: "transparent",
                  borderRadius: 5,
                  "& .MuiOutlinedInput-root": {
                    height: "auto",
                    fontSize: "16px",
                    "& fieldset": {
                      borderColor: "#6E76E5",
                      borderRadius: 2,
                      alignItems: "center",
                    },
                    "&:hover fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "& .MuiInputAdornment-root": {
                      height: "auto", // Ensures adornment matches input height
                      alignItems: "center", // Align adornment to the middle
                    },
                  },
                }}
                size="small"
                value={editFlatDetails.amount}
                required
                // onChange={}
              />
            </Stack>
            <Stack sx={{ width: "25%" }}>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  mb: "0.5rem",
                }}
              >
                Type <sup style={{ color: "red" }}>*</sup>
              </Typography>
              <Select
                placeholder="Enter Type"
                variant="outlined"
                sx={{
                  width: "100%",
                  backgroundColor: "transparent",
                  borderRadius: 5,
                  "& .MuiOutlinedInput-root": {
                    height: "auto",
                    fontSize: "16px",
                    "& fieldset": {
                      borderColor: "#6E76E5",
                      borderRadius: 2,
                      alignItems: "center",
                    },
                    "&:hover fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "& .MuiInputAdornment-root": {
                      height: "auto", // Ensures adornment matches input height
                      alignItems: "center", // Align adornment to the middle
                    },
                  },
                }}
                size="small"
                value={editFlatDetails.type}
                required
                onChange={handleDropDownChange}
              >
                <MenuItem value="">Select</MenuItem>
                <MenuItem value="agreemental">Agreemental</MenuItem>
                <MenuItem value="non-agreemental">Non-Agreemental</MenuItem>
              </Select>
            </Stack>
            <Stack sx={{ pt: "1.8rem" }}>
              <CancelButton variant="contained">Cancel</CancelButton>
            </Stack>
          </Box>
        </form>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: "1.5rem",
            mb: "1.5rem",
          }}
        >
          <CustomButton
            variant="contained"
            // onClick={handleSubmit}
            color="#6E76E5"
            width="300px"
          >
            Save Changes
          </CustomButton>
        </Box>
      </Box>
    </DashboardLayout>
  );
};

export default EditFlat;
