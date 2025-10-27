import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
} from "@mui/material";
import { useWidthContext } from "../../../context/widthContext";

const call = [
  {
    date: "12-july-2024",
    time: "11:15 am",
    disposition: "Picked",
    remarks: "Asked to call back",
    duration: "0.15 sec",
    recordingUrl: "/path/to/recording2.mp3",
  },
  {
    date: "12-july-2024",
    time: "12:00 pm",
    disposition: "Picked",
    remarks: "Asked to call back",
    duration: "0.15 sec",
    recordingUrl: "/path/to/recording2.mp3",
  },
  {
    date: "12-july-2024",
    time: "12:00 pm",
    disposition: "Picked",
    remarks: "Asked to call back",
    duration: "0.15 sec",
    recordingUrl: "/path/to/recording2.mp3",
  },
  {
    date: "12-july-2024",
    time: "12:00 pm",
    disposition: "Picked",
    remarks: "Asked to call back",
    duration: "0.15 sec",
    recordingUrl: "/path/to/recording2.mp3",
  },
  // More call records...
];

const CallHistoryTable = () => {
  const { screenWidth } = useWidthContext();
  return (
    <TableContainer
      component={Paper}
      sx={{ margin: "16px 0", borderRadius: "8px" }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                }}
              >
                Call Date
              </Typography>
            </TableCell>
            <TableCell>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                }}
              >
                Disposition
              </Typography>
            </TableCell>
            <TableCell>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                }}
              >
                Call Duration
              </Typography>
            </TableCell>
            {screenWidth > 480 && (
              <TableCell>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                  }}
                >
                  Recording URL
                </Typography>
              </TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {call.map((call, index) => (
            <TableRow key={index}>
              <TableCell>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                  }}
                >
                  {call.date}
                </Typography>
                <Typography
                  sx={{
                    color: "gray",
                    fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                  }}
                >
                  {call.time}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography
                  sx={{
                    fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                  }}
                >
                  {call.disposition}
                </Typography>
                <Typography
                  fontWeight={"bold"}
                  sx={{
                    fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                  }}
                >
                  Remarks
                </Typography>
                <Typography
                  sx={{
                    color: "gray",
                    fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                  }}
                >
                  {call.remarks}
                </Typography>
              </TableCell>
              <TableCell
                sx={{
                  fontSize: `${screenWidth > 480 ? "" : "0.8rem"}`,
                }}
              >
                {call.duration}
              </TableCell>
              {screenWidth > 480 && (
                <TableCell>
                  <audio controls>
                    <source src={call.recordingUrl} type="audio/mp3" />
                    Your browser does not support the audio element.
                  </audio>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CallHistoryTable;
