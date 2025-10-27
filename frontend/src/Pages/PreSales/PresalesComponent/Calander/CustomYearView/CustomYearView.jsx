import { useMemo } from "react";
import { Navigate, Views } from "react-big-calendar";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./style.css";
import moment from "moment";
import { Box, Grid, Typography } from "@mui/material";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function YearView({
  date,
  localizer,
  onView,
  onNavigate,
  events,
}) {
  const currRange = YearView.range(date, { localizer });

  return (
    <Grid
      container
      gap={1}
      justifyContent={"center"}
      sx={{
        overflowY: "scroll",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {currRange.map((month, index) => {
        return (
          <Box
            key={index}
            width={290}
            sx={{
              border: `${
                new Date().getMonth() === month.getMonth() &&
                new Date().getFullYear() === month.getFullYear()
                  ? "3px solid #5880de"
                  : "3px solid black"
              }`,
              padding: "2rem",
              boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
              position: "relative",
              backgroundColor: `${
                new Date().getMonth() === month.getMonth() &&
                new Date().getFullYear() === month.getFullYear()
                  ? "#f4f4ff"
                  : "none"
              }`,
              cursor: "pointer",
            }}
            flexDirection={"column"}
            onClick={(e) => {
              onView && onView(Views.MONTH);
              onNavigate(month);
            }}
          >
            <Typography variant="h5" marginBottom={1.5} fontWeight={800}>
              {months[month.getMonth()]}
            </Typography>
            <Calendar
              activeStartDate={month}
              showNavigation
              onClickYear={(month) => {
                onView && onView(Views.MONTH);
                onNavigate(month);
              }}
              onChange={(month) => {
                onView && onView(Views.MONTH);
                onNavigate(month);
              }}
              onClickDecade={(month) => {
                onView && onView(Views.MONTH);
                onNavigate(month);
              }}
              onViewChange={(month) => {
                onView && onView(Views.MONTH);
                onNavigate(month);
              }}
            />
          </Box>
        );
      })}
    </Grid>
  );
}

YearView.range = (date, { localizer }) => {
  const start = localizer.startOf(date, "year");
  const end = localizer.endOf(date, "year");

  const range = [];
  let current = start;

  while (localizer.lte(current, end, "year")) {
    range.push(current);
    current = localizer.add(current, 1, "month");
  }

  return range;
};

YearView.navigate = (date, action, { localizer }) => {
  if (action instanceof Date) return action;

  switch (action) {
    case Navigate.NEXT:
      return localizer.add(date, 1, "year");
    case Navigate.PREVIOUS:
      return localizer.add(date, -1, "year");
    default:
      return date;
  }
};

YearView.title = (date, { localizer }) => {
  return localizer.format(date, "yyyy");
};
