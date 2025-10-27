import PropTypes from "prop-types";
import React from "react";
import clsx from "clsx";
import { Box, Button, Grid, Stack, Typography } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import SendIcon from "@mui/icons-material/Send";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import { Link, Navigate } from "react-router-dom";
import API from "../../../../call_api/BaseURL";

export let navigate = {
  PREVIOUS: "PREV",
  NEXT: "NEXT",
  TODAY: "TODAY",
  DATE: "DATE",
};

class CustomToolbar extends React.Component {
  render() {
    let {
      localizer: { messages },
      label,
      view,
      date,
    } = this.props;

    return (
      <>
        {/* {view !== "year" && (
          <Box
            sx={{
              padding: "1rem",
              borderRadius: "1rem 1rem 0 0",
              color: "#6E76E5",
              display: "flex",
              alignItems: "center",
              bgcolor: "#F3F4FF",
            }}
            gap={2}
          >
            <Link to={API.routerLink + "/preSales"}>
              <ArrowBackOutlinedIcon
                sx={{ fontSize: "2rem", color: "#6E76E5" }}
              />
            </Link>
            <Typography variant="h5">
              <Link
                to={API.routerLink + "/preSales"}
                style={{ color: "#6E76E5", textDecoration: "none " }}
              >
                Back to Table View
              </Link>
            </Typography>
          </Box>
        )} */}
        {view === "year" ? (
          <Grid
            container
            alignItems={"center"}
            justifyContent={"center"}
            position={"relative"}
            marginBottom={3}
            marginTop={2}
          >
            <Typography
              variant="h4"
              sx={{ textDecoration: "underline", color: "#5880de" }}
            >
              Select-Month - {date.toLocaleString("default", { month: "long" })}
            </Typography>
            <ArrowBackIcon
              sx={{
                position: "absolute",
                left: 30,
                color: "#5880de",
                fontSize: "2rem",
                cursor: "pointer",
              }}
              onClick={this.view.bind(null, "month")}
            />
          </Grid>
        ) : (
          <>
            <Box
              sx={{
                display: "flex",
                width: "100%",
                alignItems: "center",
                justifyContent: "space-between",
                marginY: "0.5rem",
                paddingX: "1rem",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }} gap={1}>
                <SendIcon
                  sx={{
                    transform: "rotate(-45deg)",
                    color: "#6E76E5",
                    marginRight: "0.2rem",
                  }}
                />
                <Typography className="rbc-toolbar-label" variant="h4">
                  {label}
                </Typography>
                <Stack flexDirection={"row"} gap={2}>
                  <IconButton
                    aria-label="delete"
                    sx={{ border: "1px solid #6E76E5", color: "#6E76E5" }}
                    onClick={this.navigate.bind(null, navigate.PREVIOUS)}
                  >
                    <ArrowBackIosNewIcon />
                  </IconButton>
                  <IconButton
                    aria-label="delete"
                    sx={{ border: "1px solid #6E76E5", color: "#6E76E5" }}
                    onClick={this.navigate.bind(null, navigate.NEXT)}
                  >
                    <ArrowForwardIosIcon />
                  </IconButton>
                </Stack>
                <Box marginLeft={2}>{this.viewNamesGroup(messages)}</Box>
                <Button
                  variant="filled"
                  size="small"
                  onClick={this.navigate.bind(null, navigate.TODAY)}
                  sx={{
                    backgroundColor: "#6E76E5",
                    color: "white",
                    "&:hover": { backgroundColor: "#0C41FF" },
                  }}
                >
                  {messages.today}
                </Button>
              </Box>
              {/* <Box sx={{ display: "flex" }} gap={3}>
                <Button
                  variant="contained"
                  endIcon={<AddCircleOutlinedIcon />}
                  onClick={() => this.props.setOpenDatepickerModal(true)}
                  sx={{
                    backgroundColor: "#0943fe",
                  }}
                >
                  Add Event
                </Button>
              </Box> */}
            </Box>
          </>
        )}
      </>
    );
  }

  navigate = (action) => {
    this.props.onNavigate(action);
  };

  view = (view) => {
    this.props.onView(view);
  };

  viewNamesGroup(messages) {
    let viewNames = this.props.views;
    const view = this.props.view;

    if (viewNames.length > 1) {
      return (
        <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
          <Select
            labelId="demo-select-small-label"
            id="demo-select-small"
            defaultValue="Month"
            size="small"
            IconComponent={() => <KeyboardArrowDownIcon />}
            sx={{
              color: "#6e76e5",
              // paddingX: "5px",
              ".MuiOutlinedInput-notchedOutline": {
                borderColor: "#6e76e5",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#6e76e5",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#6e76e5",
              },
              ".MuiSvgIcon-root ": {
                fill: "#6e76e5 !important",
              },
            }}
          >
            {viewNames.map((name, index) => (
              <MenuItem
                className={clsx({ "rbc-active": view === name })}
                value={messages[name]}
                onClick={this.view.bind(null, name)}
                key={index}
              >
                {messages[name]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );
    }
  }
}

CustomToolbar.propTypes = {
  view: PropTypes.string.isRequired,
  views: PropTypes.arrayOf(PropTypes.string).isRequired,
  label: PropTypes.node.isRequired,
  localizer: PropTypes.object,
  onNavigate: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
};

export default CustomToolbar;
