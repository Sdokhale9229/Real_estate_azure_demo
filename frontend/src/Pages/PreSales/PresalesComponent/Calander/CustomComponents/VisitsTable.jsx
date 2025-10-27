import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { IconButton } from "@mui/material";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#6E76E5",
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export default function VisitsTables({ visits, handleConfirmDeleteModalOpen }) {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>#</StyledTableCell>
            <StyledTableCell align="center">Date</StyledTableCell>
            <StyledTableCell align="center">Visit Executed</StyledTableCell>
            <StyledTableCell align="center">Comments</StyledTableCell>
            <StyledTableCell align="center">Form</StyledTableCell>
            <StyledTableCell align="center">Action</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {visits.map((row, i) => (
            <StyledTableRow key={i}>
              <StyledTableCell component="th" scope="row">
                {i + 1}
              </StyledTableCell>
              <StyledTableCell align="center">{row.Date}</StyledTableCell>
              <StyledTableCell align="center">
                {row["Visit Executed"]}
              </StyledTableCell>
              <StyledTableCell align="center">{row.Comments}</StyledTableCell>
              <StyledTableCell align="center">{row.Form}</StyledTableCell>
              <StyledTableCell align="center">
                <IconButton
                  aria-label="Edit"
                  sx={{ bgcolor: "#FFB266", "&:hover": { bgcolor: "#6E76E5" } }}
                >
                  <ModeEditOutlineOutlinedIcon sx={{ color: "white" }} />
                </IconButton>
                <IconButton
                  aria-label="delete"
                  sx={{
                    bgcolor: "#FF0000",
                    marginLeft: "1rem",
                    "&:hover": { bgcolor: "#6E76E5" },
                  }}
                  onClick={handleConfirmDeleteModalOpen}
                >
                  <DeleteOutlineOutlinedIcon sx={{ color: "white" }} />
                </IconButton>
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
