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

const ConfigurationSelect = ({ formValues, setFormValues }) => {
  const theme = useTheme();

  const [newConfiguration, setNewConfiguration] = useState([
    "1 BHK",
    "2 BHK",
    "3 BHK",
    // Add more initial options as needed
  ]);

  const handleChange = (event, value) => {
    setFormValues((prev) => ({
      ...prev,
      configuration: value,
    }));
  };

  const handleAddConfiguration = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      const newValue = event.target.value.trim();
      if (
        newValue &&
        !newConfiguration.some(
          (option) => option.toLowerCase() === newValue.toLowerCase()
        )
      ) {
        setNewConfiguration((prev) => [...prev, newValue]);
        setFormValues((prev) => ({
          ...prev,
          configuration: [...prev.configuration, newValue],
        }));
      }
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        marginBottom: "20px",
        width: "100%",
      }}
    >
      <InputLabel sx={{ marginBottom: "8px" }}>
        <Typography
          component="div"
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#333" }}
          fontSize={"16px"}
        >
          Configuration <sup style={{ color: "red" }}>*</sup>
        </Typography>
      </InputLabel>

      <Autocomplete
        multiple
        freeSolo
        options={newConfiguration}
        value={formValues.configuration}
        onChange={handleChange}
        onKeyDown={handleAddConfiguration}
        renderTags={(value, getTagProps) =>
          value.map((option, index) => (
            <Chip
              variant="outlined"
              label={option}
              {...getTagProps({ index })}
              key={option}
              sx={{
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
              }}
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
        popupIcon={
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20"
            width="20"
            viewBox="0 0 20 20"
            fill="#6E76E5"
          >
            <path d="M5.516 7.548a.75.75 0 011.06 0L10 11.022l3.424-3.474a.75.75 0 111.06 1.06l-3.95 4a.75.75 0 01-1.06 0l-3.95-4a.75.75 0 010-1.06z" />
          </svg>
        }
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
    </Box>
  );
};

export default ConfigurationSelect;
