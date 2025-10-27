import React, { useState } from "react";
import "./style.css";
import {
  Box,
  Card,
  CardContent,
  Container,
  Typography,
  Button,
} from "@mui/material";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import enUS from "date-fns/locale/en-US";

import "react-big-calendar/lib/css/react-big-calendar.css";

import EventEditModal from "./EventEditModel";
import AddDatePickerEventModal from "./DatePickerEventModel";
import AddEventModal from "./EventModel";
import EventInfo from "./EventInfo";
import CustomToolbar from "./CustomToolbar";
import eventList from "./constants/events";
import YearView from "./CustomYearView/CustomYearView";
import EventViewModel from "./EventViewModel";
import DashboardLayout from "../../../../component/DashboardLayout";
import { useEventContext } from "../preSales_Context/EventContext";
import API from "../../../../call_api/BaseURL";
import { userInfo } from "../../../../common_component/CurrentUserDetails";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export const generateId = () =>
  (Math.floor(Math.random() * 10000) + 1).toString();

const initialEventFormState = {
  title: "",
  todoId: undefined,
  remark: "",
};

const initialDatePickerEventFormData = {
  title: "",
  todoId: undefined,
  allDay: false,
  start: undefined,
  end: undefined,
};

const EventCalendar = () => {
  const [openSlot, setOpenSlot] = useState(false);
  const navigate = useNavigate();
  const [openDatepickerModal, setOpenDatepickerModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [eventEditModal, setEventEditModal] = useState(false);
  const [eventViewModal, setEventViewModal] = useState(false);
  const { eventsData, setEventsData, fetchEventsData } = useEventContext();
  const [todos, setTodos] = useState([]);
  const [eventFormData, setEventFormData] = useState(initialEventFormState);
  const [datePickerEventFormData, setDatePickerEventFormData] = useState(
    initialDatePickerEventFormData
  );

  // console.log("This is my new fresh event list : ", eventsData);

  const formatDate = (dateString) => {
    const date = new Date(dateString);

    // Extract components
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  const handleSelectSlot = (event) => {
    // console.log("Events : ", event.start.getDate());
    if (event.start < new Date()) {
      toast.error("You cannot add events before today.");
      return;
    }
    setOpenSlot(true);
    setCurrentEvent(event);
  };

  const handleSelectEvent = (event) => {
    setCurrentEvent(event);
    setEventEditModal(true);
  };

  const handleEventViewModel = (event) => {
    setCurrentEvent(event);
    setEventViewModal(true);
  };

  const handleClose = () => {
    setEventFormData(initialEventFormState);
    setOpenSlot(false);
  };

  const handleDatePickerClose = () => {
    setDatePickerEventFormData(initialDatePickerEventFormData);
    setOpenDatepickerModal(false);
  };

  const addEventCall = async (addData) => {
    try {
      const response = await fetch(API.addCalenderEvent, {
        method: "POST", // HTTP method
        headers: {
          "Content-Type": "application/json", // Specify the content type
        },
        body: JSON.stringify({
          ...addData,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      // console.log("This is my Event Add results", data);
      fetchEventsData();
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    } finally {
    }
  };

  const onAddEvent = (e) => {
    e.preventDefault();

    if (!eventFormData.title) {
      alert("Title is required!");
      return;
    }

    if (!eventFormData.remark) {
      alert("Remark is required!");
      return;
    }

    // console.log("Current Event time : ", currentEvent?.start);

    const data = {
      remark: eventFormData.remark,
      title: eventFormData.title,
      next_update_time: formatDate(currentEvent?.start),
      end: formatDate(currentEvent?.end),
      status: "Others",
      emp_id: JSON.parse(userInfo).emp_id,
      lead_id: "",
    };

    // console.log("Data : ", data);
    addEventCall(data);
    handleClose();
  };

  const onAddEventFromDatePicker = (e) => {
    e.preventDefault();

    const addHours = (date, hours) => {
      return date ? date.setHours(date.getHours() + hours) : undefined;
    };

    const setMinToZero = (date) => {
      date.setSeconds(0);
      return date;
    };

    const data = {
      ...datePickerEventFormData,
      _id: generateId(),
      start: setMinToZero(datePickerEventFormData.start),
      end: datePickerEventFormData.allDay
        ? addHours(datePickerEventFormData.start, 12)
        : setMinToZero(datePickerEventFormData.end),
    };

    const newEvents = [...eventsData, data];

    setDatePickerEventFormData(initialDatePickerEventFormData);
  };

  const onDeleteEvent = () => {
    setEvents((prevEvents) =>
      prevEvents.filter((e) => e._id !== currentEvent._id)
    );
    setEventEditModal(false);
  };

  return (
    <DashboardLayout>
      <Button
        onClick={() => {
          navigate(API.routerLink + "/preSales");
        }}
        startIcon={<ArrowBackIcon />}
        variant="contained"
        sx={{
          mb: "0.5rem",
          fontSize: "16px",
          fontWeight: "bold",
          backgroundColor: "#6E76E5",
          color: "#fff",
          textTransform: "none",
          padding: "8px 16px",
          borderRadius: "8px",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          "&:hover": {
            backgroundColor: "#5a64d1",
          },
        }}
      >
        Back to Table View
      </Button>
      <Box
        sx={{
          border: "2px solid #6E76E5",
          borderRadius: "1rem",
          // width: "82vw",
          boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
          // height: "87vh",
          overflow: "scroll",
          scrollbarWidth: "none",
        }}
      >
        <Card sx={{ padding: 0 }}>
          <CardContent sx={{ padding: 0 }}>
            <AddEventModal
              open={openSlot}
              handleClose={handleClose}
              eventFormData={eventFormData}
              setEventFormData={setEventFormData}
              onAddEvent={onAddEvent}
              todos={todos}
            />
            <AddDatePickerEventModal
              open={openDatepickerModal}
              handleClose={handleDatePickerClose}
              datePickerEventFormData={datePickerEventFormData}
              setDatePickerEventFormData={setDatePickerEventFormData}
              onAddEvent={onAddEventFromDatePicker}
              todos={todos}
            />
            <EventEditModal
              open={eventEditModal}
              handleClose={() => setEventEditModal(false)}
              onDeleteEvent={onDeleteEvent}
              currentEvent={currentEvent}
            />

            <EventViewModel
              open={eventViewModal}
              handleClose={() => setEventViewModal(false)}
              currentEvent={currentEvent}
            />
            <Calendar
              localizer={localizer}
              events={eventsData}
              // onSelectEvent={handleSelectEvent}
              onSelectSlot={handleSelectSlot}
              selectable
              components={{
                event: ({ event }) => (
                  <EventInfo
                    handleSelectEvent={handleSelectEvent}
                    event={event}
                    handleEventViewModel={handleEventViewModel}
                  />
                ),
                toolbar: CustomToolbar,
              }}
              views={{
                month: true,
                day: true,
                week: true,
                year: YearView,
              }}
              messages={{ year: "Year" }}
              style={{
                height: "84.5vh",
                margin: 0,
                padding: 0,
                // border: "2px solid black",
              }}
            />
          </CardContent>
        </Card>
      </Box>
    </DashboardLayout>
  );
};

export default EventCalendar;
