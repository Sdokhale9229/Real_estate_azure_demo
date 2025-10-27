import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Button, Box, Typography } from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
const data = [
  { name: "1 July - 7 July", DialOut: 50, ConnectedCall: 30 },
  { name: "8 July - 14 July", DialOut: 150, ConnectedCall: 90 },
  { name: "15 July - 21 July", DialOut: 200, ConnectedCall: 150 },
  { name: "22 July - 28 July", DialOut: 250, ConnectedCall: 180 },
  { name: "29 July - 5 Aug", DialOut: 220, ConnectedCall: 160 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="custom-tooltip"
        style={{
          backgroundColor: "#F3F4FF80",
          padding: "10px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <p style={{ fontWeight: "bold", margin: 0 }}>{label}</p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "10px",
            borderBottom: "1px solid #ddd",
            paddingBottom: "5px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                backgroundColor: "#8884d8",
                borderRadius: "50%",
                marginRight: "10px",
              }}
            ></div>
            <p style={{ margin: 0 }}>Dial Out</p>
          </div>
          <p style={{ margin: 0 }}>{payload[0].value}</p>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "10px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                backgroundColor: "#82ca9d",
                borderRadius: "50%",
                marginRight: "10px",
              }}
            ></div>
            <p style={{ margin: 0 }}>Connected</p>
          </div>
          <p style={{ margin: 0 }}>{payload[1].value}</p>
        </div>
      </div>
    );
  }

  return null;
};

const CallVolumeChart = () => {
  return (
    <Box padding={2} boxShadow={2} borderRadius={2} bgcolor={"#fff"}mb={'2px'}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        marginBottom={2}
      >
        <Typography fontSize={"18px"} fontWeight={"600"}>
          Call Volume
        </Typography>
        <Button
          sx={{
            backgroundColor: "#6E76E5",
            color: "#fff",
            marginRight: "15px",
            width: "auto",
            "&:hover": {
              backgroundColor: "#fff",
              color: "#6E76E5",
              border: "#6E76E5",
            },
          }}
        >
          <FileDownloadIcon sx={{flexGrow:1}} /> Download Report
        </Button>
      </Box>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="DialOut"
            stroke="#8884d8"
            activeDot={{ r: 8 }}
          />
          <Line type="monotone" dataKey="ConnectedCall" stroke="#82ca9d" />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default CallVolumeChart;
