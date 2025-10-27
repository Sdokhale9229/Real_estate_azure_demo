import React, { useEffect, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import DashboardLayout from "../../../component/DashboardLayout";
import API from "../../../call_api/BaseURL";
import { FadeLoader } from "react-spinners";
import Selector from "../../PreSales/PresalesComponent/Selector";
// import { current } from "@reduxjs/toolkit";

function Productivity() {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = React.useState(currentYear.toString());
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState({
    totalFollowup: 0,
    totalSiteVisitPlanned: 0,
    totalSiteVisitDone: 0,
    totalBlocked: 0,
    totalOfAll: 0,
  });
  const [loading, setLoading] = useState(true);

  // Generate years dynamically from 2024 to 2030
  const yearData = Array.from({ length: 2030 - 2024 + 1 }, (_, i) => ({
    name: `${2024 + i}`,
  }));

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      if (!year) return;
      try {
        const response = await fetch(
          `${API.fetchProductivityList}?year=${year}`
        );
        const result = await response.json();
        if (result.status) {
          // Map the productivity data for the chart
          const chartData = result.data.productivity.map((item) => ({
            name: item.name,
            followup: item.followup,
            site_visit_planned: item["site_visit_planned"],
            site_visit_done: item["site_visit_done"],
            blocked: item.booked,
          }));
          setData(chartData);
          setSummary({
            totalOfAll: result.data.productivity_card.totalOfAll,
            totalFollowup: result.data.productivity_card.totalFollowup,
            totalSiteVisitPlanned:
              result.data.productivity_card.totalSiteVisitPlanned,
            totalSiteVisitDone:
              result.data.productivity_card.totalSiteVisitDone,
            totalBlocked: result.data.productivity_card.totalBooked,
          }); // Set the summary data
          console.log("API Response:", result.data.productivity);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [year]);

  if (loading) {
    return (
      <DashboardLayout>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height={"80vh"}
        >
          <FadeLoader color="#6E76E5" />
        </Box>
      </DashboardLayout>
    );
  }

  // Custom Tooltip for the chart
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const colorMapping = {
        followup: "#FFA500",
        site_visit_planned: "#4682B4",
        site_visit_done: "#32CD32",
        blocked: "#FF4500",
      };
      return (
        <Box
          style={{
            backgroundColor: "#fff",
            border: "1px solid #ccc",
            padding: "10px",
          }}
        >
          <Typography
            style={{ fontSize: "14px", fontWeight: "600", color: "#6b6b6b" }}
          >{`Month: ${label}`}</Typography>
          {payload.map((entry, index) => (
            <Box key={index} display="flex" alignItems="center" mt={1}>
              <Box
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  backgroundColor: colorMapping[entry.dataKey],
                  marginRight: "8px",
                }}
              />
              <Typography
                key={index}
              >{`${entry.name}: ${entry.value}`}</Typography>
            </Box>
          ))}
        </Box>
      );
    }
    return null;
  };

  return (
    <DashboardLayout>
      <Box>
        {/* Summary Section */}
        <Box display="flex">
          <Box
            height="40px"
            bgcolor="#6E76E5"
            display="flex"
            alignItems="center"
            flex={1}
            paddingY={1}
          >
            <Typography
              color="#fff"
              mx="12px"
              fontSize={"20px"}
              fontWeight={600}
            >
              Summary
            </Typography>
          </Box>
          <Box
            width="20%"
            bgcolor="#6E76E5"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Stack
              sx={{
                width: "90%",
                backgroundColor: "#FFFFFF",
                color: "#000000",
                borderRadius: "8px",
                border: "2px solid #FFFFFF",
                cursor: "pointer",
                ".MuiSelect-icon": {
                  color: "#000000",
                },
              }}
            >
              <Selector
                data={yearData}
                selected={
                  yearData.find((year) => year.name === year) || { name: year }
                }
                // selected={yearData.find((year) => year.name === year)}
                // selected={year}
                setSelected={(selectedYear) => setYear(selectedYear.name)} // Ensure only the name is set
                placeholder="Select Year"
                renderInput={(params) => (
                  <TextField
                    {...params}
                    InputLabelProps={{ shrink: true }}
                    value={year}
                  />
                )}
              />
            </Stack>
          </Box>
        </Box>

        <Box display="flex">
          {[
            {
              label: "Follow Up",
              value: summary.totalFollowup,
              color: "#FFA500",
            },
            {
              label: "Site Visit Planned",
              value: summary.totalSiteVisitPlanned,
              color: "#4682B4",
            },
            {
              label: "Site Visit Done",
              value: summary.totalSiteVisitDone,
              color: "#32CD32",
            },
            {
              label: "Booked",
              value: summary.totalBlocked,
              color: "#FF4500",
            },
            {
              label: "Total",
              value: summary.totalOfAll,
              color: "#808080",
            },
          ].map((item, index) => (
            <Box key={index} width="20%" boxShadow={3} p={2}>
              <Box display="flex" alignItems="center">
                {/* <Checkbox defaultChecked /> */}
                <Typography color={"grey"} mx="auto" fontSize={"14px"}>
                  {item.label}
                </Typography>
              </Box>
              <Box mb={1} mt={2}>
                <Typography
                  color="grey"
                  fontSize="2rem"
                  display="flex"
                  justifyContent="center"
                >
                  {item.value}
                </Typography>
                <Box
                  width="100%"
                  height="6px"
                  bgcolor={item.color}
                  mt={2}
                ></Box>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Bar Chart */}
        <Box display={"flex"} justifyContent={"center"} mt={"30px"}>
          <BarChart
            width={window.innerWidth - 80}
            height={500}
            data={data}
            barGap={0}
          >
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />

            <Bar dataKey="followup" fill="#FFA500" name="Follow Up" />
            <Bar
              dataKey="site_visit_planned"
              fill="#4682B4"
              name="Site Visit Planned"
            />
            <Bar
              dataKey="site_visit_done"
              fill="#32CD32"
              name="Site Visit Done"
            />
            <Bar dataKey="blocked" fill="#FF4500" name="Blocked" />
          </BarChart>
        </Box>
      </Box>
    </DashboardLayout>
  );
}

export default Productivity;
