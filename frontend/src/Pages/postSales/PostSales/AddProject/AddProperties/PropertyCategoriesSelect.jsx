import React, { useState } from "react";
import {
  Box,
  InputLabel,
  Typography,
  TextField,
  Chip,
  useTheme,
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { styled } from "@mui/material/styles";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// Custom Styled Components
const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  marginBottom: "20px",
  width: "100%",
}));

const StyledInputLabel = styled(InputLabel)(({ theme }) => ({
  marginBottom: "8px",
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
  color: "#333",
  fontWeight: "bold",
  fontSize: "16px",
}));

const StyledChip = styled(Chip)(({ theme }) => ({
  margin: "2px",
  backgroundColor: "#f1f1f1",
  borderColor: "#6E76E5",
  color: "#333",
  "& .MuiChip-deleteIcon": {
    color: "#6E76E5",
    "&:hover": {
      color: "#3f51b5",
    },
  },
}));

const PropertyCategoriesSelect = ({formValues, setFormValues , propertyOptions, setPropertyOptions}) => {
  const theme = useTheme();

//   const [formValues, setFormValues] = useState({
//     propertyCategory: [],
//   });

//   const [propertyOptions, setPropertyOptions] = useState([
//     { name: "Residential" },
//     { name: "Commercial" },
//     { name: "Industrial" },
//     { name: "Agricultural" },
//     // Add more initial options as needed
//   ]);

  const handleChange = (event, value) => {
    setFormValues((prev) => ({
      ...prev,
      propertyCategory: value,
    }));
  };

  const handleAddCategory = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      const newValue = event.target.value.trim();
      if (
        newValue &&
        !propertyOptions.some(
          (option) => option.name.toLowerCase() === newValue.toLowerCase()
        )
      ) {
        setPropertyOptions((prev) => [...prev, { name: newValue }]);
        setFormValues((prev) => ({
          ...prev,
          propertyCategory: [...prev.propertyCategory, newValue],
        }));
      }
    }
  };

  return (
    <StyledBox>
      <StyledInputLabel>
        <StyledTypography>
          Property Categories <sup style={{ color: "red" }}>*</sup>
        </StyledTypography>
      </StyledInputLabel>

      <Autocomplete
        multiple
        freeSolo
        options={propertyOptions.map((option) => option.name)}
        value={formValues.propertyCategory}
        onChange={handleChange}
        onKeyDown={handleAddCategory}
        renderTags={(value, getTagProps) =>
          value.map((option, index) => (
            <StyledChip
              variant="outlined"
              label={option}
              {...getTagProps({ index })}
              key={option}
            />
          ))
        }
        renderInput={(params) => (
          <TextField
            {...params}
            variant="outlined"
            placeholder="Select or type to add"
            size="small"
            sx={{
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#6E76E5",
                },
                "&:hover fieldset": {
                  borderColor: "#5a5ac7",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#6E76E5",
                  boxShadow: "0 0 0 2px rgba(110, 118, 229, 0.2)",
                },
              },
              "& .MuiInputBase-input": {
                padding: "10.5px 14px",
              },
            }}
          />
        )}
        popupIcon={<ExpandMoreIcon sx={{ color: "#6E76E5" }} />}
        ListboxProps={{
          sx: {
            backgroundColor: "#ffffff",
            border: "1px solid #6E76E5",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            "& .MuiAutocomplete-option": {
              fontSize: "14px",
              color: "#333",
              '&[data-focus="true"]': {
                backgroundColor: "#e0e0ff",
                color: "#000",
              },
              "&:hover": {
                backgroundColor: "#e0e0ff",
                color: "#000",
              },
            },
          },
        }}
        sx={{
          width: "100%",
        }}
      />
    </StyledBox>
  );
};

export default PropertyCategoriesSelect;
