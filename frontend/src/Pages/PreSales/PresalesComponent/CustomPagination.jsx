// StyledPagination.jsx
import React from "react";
import Pagination from "@mui/material/Pagination";
import { styled } from "@mui/material/styles";

const StyledPagination = styled(Pagination)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  padding: theme.spacing(2),
  "& .MuiPaginationItem-root": {
    minWidth: "32px",
    height: "32px",
    padding: 2,
    margin: "0 4px",
    borderRadius: "8px",
    fontSize: "0.875rem", // 14px
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.grey[300]}`,
    backgroundColor: theme.palette.background.paper,
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: theme.palette.grey[100],
      borderColor: theme.palette.primary.main,
    },
    "&.Mui-selected": {
      backgroundColor: ` #6E76E5`,
      color: theme.palette.primary.contrastText,
      borderColor: ` #6E76E5`,
      "&:hover": {
        backgroundColor: theme.palette.primary.dark,
        borderColor: theme.palette.primary.dark,
      },
    },
    "&.Mui-disabled": {
      opacity: 0.5,
    },
    // Responsive adjustments
    [theme.breakpoints.down("sm")]: {
      minWidth: "28px",
      height: "28px",
      fontSize: "0.75rem", // 12px
      margin: "0 2px",
    },
  },
  // Adjust first and last buttons if using icons
  "& .MuiPaginationItem-icon": {
    fontSize: "1rem",
    [theme.breakpoints.down("sm")]: {
      fontSize: "0.875rem",
    },
  },
}));

const CustomPagination = ({
  totalPages,
  currentPage,
  handlePageChange,
  ...props
}) => {
  return (
    <StyledPagination
      count={totalPages}
      page={currentPage}
      onChange={handlePageChange}
      variant="outlined"
      color="#6E76E5"
      shape="rounded"
      size="small"
      showFirstButton
      showLastButton
      {...props} // Allow additional props like sx
    />
  );
};

export default CustomPagination;
