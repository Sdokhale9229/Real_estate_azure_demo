import * as React from "react";
import Stack from "@mui/material/Stack";
import { MenuItem, Select, Typography } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import ListItemText from "@mui/material/ListItemText";
import OutlinedInput from "@mui/material/OutlinedInput";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

export default function CustomizedSteppers({
  featureOptions,
  text,
  feature,
  setFeature,
}) {
  // console.log('These are the feature options-',featureOptions);
  // console.log('first value',featureOptions[0]);
  const [selectedFeatures, setSelectedFeatures] = React.useState(
    feature || [featureOptions[0]]
  );
  const handleFeatureChange = (event) => {
    const value = event.target.value;

    // If "All" is clicked, toggle the selection of all features
    if (value.includes("All")) {
      if (selectedFeatures.length === featureOptions.length) {
        // If all are selected, deselect them
        setSelectedFeatures([]);
      } else {
        // Otherwise, select all options
        setSelectedFeatures(featureOptions.map((option) => option.name));
      }
    } else {
      setSelectedFeatures(value);
    }
  };

  React.useEffect(() => {
    setFeature(selectedFeatures);
  }, [selectedFeatures, setFeature]);

  return (
    <>
      <Stack width={"65%"}>
        <Typography fontWeight={"bold"} mb={"0.5rem"}>
          {text}
          <sup style={{ color: "red" }}>*</sup>
        </Typography>
        <Select
          id="demo-multiple-checkbox"
          multiple
          value={selectedFeatures}
          onChange={handleFeatureChange}
          input={<OutlinedInput />}
          renderValue={
            (selected) =>
              selected.length > 0 ? selected.join(", ") : "Select an option" // Placeholder
          }
          MenuProps={MenuProps}
          size="small"
          sx={{
            width: "300px",
            backgroundColor: "white",
            borderRadius: "12px",
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "black",
              },
              "&:hover fieldset": {
                borderColor: "#6E76E5",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#6E76E5",
              },
            },
          }}
        >
          <MenuItem key="all" value="All">
            <Checkbox
              checked={selectedFeatures.length === featureOptions.length}
            />
            <ListItemText primary="All" />
          </MenuItem>

          {featureOptions.map((name, index) => (
            <MenuItem key={index} value={name}>
              <Checkbox checked={selectedFeatures.includes(name)} />
              <ListItemText primary={name} />
            </MenuItem>
          ))}
        </Select>
      </Stack>
    </>
  );
}
