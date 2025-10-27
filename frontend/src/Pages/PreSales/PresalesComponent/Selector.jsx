import React, { useState } from "react";
import {
  Autocomplete,
  TextField,
  MenuItem,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Check, ExpandMore } from "@mui/icons-material";

function Selector({
  data,
  selected,
  setSelected,
  placeholder,
  height,
  borderColor,
  label,
  backgroundColor,
  borderRadius,
  fontSize,
  disabled,
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  // Filter data based on query input
  const filteredPeople =
    query === ""
      ? data
      : data.filter((person) =>
          person.name
            .toLowerCase()
            .replace(/\s+/g, "")
            .includes(query.toLowerCase().replace(/\s+/g, ""))
        );

  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleSelectionChange = (event, value) => {
    setSelected(value);
    setQuery(""); // Clear query after selection
    setOpen(false); // Close dropdown after selection
  };

  const toggleDropdown = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  return (
    <div>
      <Autocomplete
        value={selected}
        onChange={handleSelectionChange}
        options={filteredPeople}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        getOptionLabel={(option) => option.name || ""}
        noOptionsText="Nothing found."
        disabled={disabled}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={placeholder}
            onChange={handleInputChange}
            variant="outlined"
            size="small"
            label={label || ""}
            sx={{
              width: "100%",
              backgroundColor: backgroundColor || "transparent",
              borderRadius: borderRadius || 5,
              "& .MuiOutlinedInput-root": {
                height: height || "auto",
                fontSize: fontSize || "auto",
                "& fieldset": {
                  borderColor: borderColor || "#6E76E5",
                  borderRadius: borderRadius || 2,
                  alignItems: "center",
                },
                "&:hover fieldset": {
                  borderColor: disabled ? "" : "#6E76E5",
                },
                "&.Mui-focused fieldset": {
                  borderColor: disabled ? "" : "#6E76E5",
                },
                "& .MuiInputAdornment-root": {
                  height: height || "auto", // Ensures adornment matches input height
                  alignItems: "center", // Align adornment to the middle
                },
              },
            }}
            componentsProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={toggleDropdown}
                      edge="end"
                      size="small"
                    >
                      <ExpandMore />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        )}
        renderOption={(props, option, { selected }) => (
          <MenuItem
            {...props}
            key={option.id}
            selected={selected}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: selected ? "bold" : "normal",
              fontSize: fontSize || "auto",
              "&:hover": {
                backgroundColor: "skyblue", // This sets the hover background color to skyblue
              },
              backgroundColor: selected ? "skyblue" : "transparent", // Optional: Sets background color when selected
            }}
          >
            <span style={{ flexGrow: 1 }}>{option.name}</span>
            {selected && <Check fontSize="small" color="primary" />}
          </MenuItem>
        )}
        ListboxProps={{
          sx: {
            maxHeight: 240,
            overflow: "auto",
            boxShadow: 3,
            borderRadius: 1,
            backgroundColor: "background.paper",
          },
        }}
        sx={{
          width: "100%",
          "& .MuiAutocomplete-endAdornment": { right: 8 },
        }}
      />
    </div>
  );
}

export default Selector;
