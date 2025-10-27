import React, { useContext } from "react";
import { FilterContext } from "../Filter/FilterContext";
import {
  Grid,
  Select,
  MenuItem,
  Button,
  Box,
  Typography,
  TextField
} from "@mui/material";

const FilterComponent = () => {
  const {
    location,
    propertyType,
    searchQuery,
    created,
    source,
    status,
    handleFilterChange,
  } = useContext(FilterContext);

  const handleLocationChange = (event) => {
    handleFilterChange("location", event.target.value);
  };

  const handlePropertyTypeChange = (event) => {
    handleFilterChange("propertyType", event.target.value);
  };

  const handleSearchQueryChange = (event) => {
    handleFilterChange("searchQuery", event.target.value);
  };

  const handleCreatedChange = (event) => {
    handleFilterChange("created", event.target.value);
  };

  const handleSourceChange = (event) => {
    handleFilterChange("source", event.target.value);
  };

  const handleStatusChange = (event) => {
    handleFilterChange("status", event.target.value);
  };

  // Handle filter submission
  const handleSubmit = (event) => {
    event.preventDefault();
    handleFilterChange("submit");
  };

  return (
    <form onSubmit={handleSubmit}>
       <Grid container spacing={2} sx={{ padding: 2 }} >
        {/* Created Filter with Date Picker */}
        <Grid item xs={12} sm={3}>
          <TextField
            label="Created"
            type="date"
            value={created}
            onChange={handleCreatedChange}
            fullWidth
            sx={{ mb: 2  ,backgroundColor:"white"}}
            InputLabelProps={{
              shrink: true,
            }}
          />
        </Grid>


        {/* Source Filter */}
        <Grid item xs={12} sm={3}>
          <Select
            labelId="source-label"
            id="source"
            value={source}
            onChange={handleSourceChange}
            fullWidth
            sx={{ backgroundColor: "#fff", mb: 2 }}
            displayEmpty
            renderValue={(selected) => {
              if (!selected) {
                return <Typography color="textSecondary">Source</Typography>;
              }
              return selected;
            }}
          >
            <MenuItem disabled value="">
              <em>Select Source</em>
            </MenuItem>
            <MenuItem value="Facebook">Facebook</MenuItem>
            <MenuItem value="Whatsapp">Whatsapp</MenuItem>
            <MenuItem value="LinkedIn">LinkedIn</MenuItem>
            <MenuItem value="Personal">Personal</MenuItem>
          </Select>
        </Grid>

        {/* Status Filter */}
        <Grid item xs={12} sm={3}>
          <Select
            labelId="status-label"
            id="status"
            value={status}
            onChange={handleStatusChange}
            fullWidth
            sx={{ backgroundColor: "#fff", mb: 2 }}
            displayEmpty
            renderValue={(selected) => {
              if (!selected) {
                return <Typography color="textSecondary">Status</Typography>;
              }
              return selected;
            }}
          >
            <MenuItem disabled value="">
              <em>Select Status</em>
            </MenuItem>
            <MenuItem value="Follow Up">Follow Up</MenuItem>
            <MenuItem value="Backlog">Backlog</MenuItem>
            <MenuItem value="Hot Lead">Hot Lead</MenuItem>
            <MenuItem value="New Lead">New Lead</MenuItem>
            <MenuItem value="Booked Lead">Booked</MenuItem>
            <MenuItem value="Inactive Lead">Inactive Lead</MenuItem>
          </Select>
        </Grid>

        {/* City Filter */}
        <Grid item xs={12} sm={3}>
          <Select
            labelId="city-label"
            id="city"
            value={searchQuery}
            onChange={handleSearchQueryChange}
            fullWidth
            sx={{ backgroundColor: "#fff" }}
            displayEmpty
            renderValue={(selected) => {
              if (!selected) {
                return <Typography color="textSecondary">City</Typography>;
              }
              return selected;
            }}
          >
            <MenuItem disabled value="">
              <em>Select City</em>
            </MenuItem>
            <MenuItem value="Mumbai">Mumbai</MenuItem>
            <MenuItem value="Delhi">Delhi</MenuItem>
            <MenuItem value="Bangalore">Bangalore</MenuItem>
            <MenuItem value="Pune">Pune</MenuItem>
            <MenuItem value="Lucknow">Lucknow</MenuItem>
          </Select>
        </Grid>

        <Grid item xs={12}>
          <Grid container justifyContent="center">
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#6E76E5",
                color: "#fff",
                "&:hover": {
                  background: "#6E76E5",
                  color: "#fff",
                },
              }}
              type="submit"
            >
              Submit
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </form>
  );
};

export default FilterComponent;
