import { Box, FormControl, MenuItem, Select } from "@mui/material";
import React from "react";
import HeadingWithStar from "./HeadingWithStar";
import { styled } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  "label + &": {
    marginTop: theme.spacing(3),
  },
  "& .MuiInputBase-input": {
    borderRadius: 4,
    position: "relative",
    backgroundColor: theme.palette.background.paper,
    border: "1px solid lightGrey",
    fontSize: 16,
    padding: "10px 26px 10px 12px",
    transition: theme.transitions.create(["#5880de", "box-shadow"]),
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(","),
    "&:focus": {
      borderRadius: 4,
      borderColor: "#5880de",
      boxShadow: "0 0 0 0.2rem rgba(0,123,255,.25)",
    },
  },
}));

const HeadingWithDropdown = ({ width, menuItem, selected, heading }) => {
  return (
    <Box width={width} marginBottom={"0.8rem"}>
      <HeadingWithStar
        fontSize={"1rem"}
        fontWeight={600}
        starColor={"red"}
        text={heading}
        isStar
      />

      <FormControl sx={{ my: 1, position: "relative" }} variant="standard">
        <KeyboardArrowDownIcon
          sx={{
            position: "absolute",
            top: "25%",
            zIndex: 999,
            right: "10px",
            color: "#5880de",
          }}
        />
        <Select
          labelId="demo-customized-select-label"
          id="demo-customized-select"
          input={<BootstrapInput />}
          sx={{ width: width }}
          defaultValue={selected}
          IconComponent="KeyboardArrowDownIcon"
        >
          {menuItem.map((item, index) => (
            <MenuItem value={item} key={index}>
              {item}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default HeadingWithDropdown;
