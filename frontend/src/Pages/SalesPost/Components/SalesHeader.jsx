import { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  FormControlLabel,
  Checkbox,
  Button,
  Menu,
  MenuItem,
  Paper,
  Divider,
  Chip,
} from "@mui/material";
import {
  FilterAlt,
  TouchApp,
  WhatsApp,
  Email,
  BarChart,
} from "@mui/icons-material";
import SearchComponentPost from "./SearchComponentPost";

const SalesHeader = ({
  data,
  activeData,
  selectAll,
  handleSelectAll,
  handleSearchResults,
  handleFilter,
  // handleNudgeOption,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const buttonStyle = {
    bgcolor: "#6E76E5",
    color: "#fff",
    height: "44px",
    padding: "0 20px",
    fontWeight: "600",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(110, 118, 229, 0.3)",
    "&:hover": {
      bgcolor: "#4752C4",
      boxShadow: "0 4px 12px rgba(110, 118, 229, 0.4)",
    },
    transition: "all 0.2s ease-in-out",
  };

  return (
    <Paper
      elevation={2}
      sx={{
        p: "20px 24px",
        borderRadius: "12px",
        background: "linear-gradient(to right, #fcfcff, #f5f7ff)",
        mb: 3,
      }}
    >
      <Box
        display="flex"
        flexDirection={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        gap={2}
      >
        <Box>
          <Box display="flex" alignItems="center" gap={1}>
            <BarChart sx={{ color: "#6E76E5", fontSize: 32 }} />
            <Typography
              fontSize="24px"
              fontWeight="700"
              sx={{
                letterSpacing: "-0.5px",
                background: "linear-gradient(90deg, #333 0%, #6E76E5 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Sales Details
            </Typography>
          </Box>
          <Box display="flex" alignItems="center" mt={1}>
            <Typography fontSize="17px" fontWeight="500" color="#555">
              Total Customers:
            </Typography>
            <Chip
              label={activeData.length}
              sx={{
                ml: 1,
                bgcolor: "#6E76E5",
                color: "white",
                fontWeight: "bold",
              }}
            />
          </Box>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: "none", md: "block" } }}
        />

        <Box width={{ xs: "100%", md: "auto" }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            width="100%"
            alignItems="center"
            flexWrap="wrap"
          >
            <SearchComponentPost
              data={data}
              onSearchResults={handleSearchResults}
              sx={{ minWidth: "200px" }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={selectAll}
                  onChange={handleSelectAll}
                  sx={{
                    color: "#6E76E5",
                    "&.Mui-checked": { color: "#6E76E5" },
                  }}
                />
              }
              label="Select All"
            />
            <Button
              variant="contained"
              startIcon={<FilterAlt />}
              onClick={handleFilter}
              sx={buttonStyle}
            >
              Filter
            </Button>
            {/* <Button
              variant="contained"
              startIcon={<TouchApp />}
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={buttonStyle}
            >
              Nudge
            </Button> */}

            {/* <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
              transformOrigin={{ vertical: "top", horizontal: "center" }}
              PaperProps={{
                elevation: 3,
                sx: { mt: 1, borderRadius: "8px", minWidth: "160px" },
              }}
            >
              <MenuItem
                onClick={() => {
                  handleNudgeOption("WhatsApp");
                  setAnchorEl(null);
                }}
                sx={{
                  py: 1.5,
                  "&:hover": { bgcolor: "rgba(110, 118, 229, 0.1)" },
                }}
              >
                <WhatsApp sx={{ mr: 1, color: "#25D366" }} />
                WhatsApp
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleNudgeOption("Email");
                  setAnchorEl(null);
                }}
                sx={{
                  py: 1.5,
                  "&:hover": { bgcolor: "rgba(110, 118, 229, 0.1)" },
                }}
              >
                <Email sx={{ mr: 1, color: "#6E76E5" }} />
                Email
              </MenuItem>
            </Menu> */}
          </Stack>
        </Box>
      </Box>
    </Paper>
  );
};

export default SalesHeader;
