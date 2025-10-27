import React, { useState } from "react";
import {
  Button,
  Box,
  Typography,
  Modal,
  IconButton,
  Stack,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import HeadingWithStar from "./CustomComponents/HeadingWithStar";
import HeadingWithDropdown from "./CustomComponents/HeadingWithDropdown";
import { LocalizationProvider } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { AssignedToList, statusList, comments } from "./constants/data";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60vw",
  bgcolor: "#FFFFFF",
  boxShadow: 24,
  paddingBottom: 1,
  borderRadius: "10px",
  borderTop: "1rem solid #6E76E5",
  display: "flex",
  flexDirection: "column",
  scrollbarWidth: "none",
  msOverflowStyle: "none",
  WebkitScrollSnapType: "none",
  overflowY: "scroll",
};

const EventInfoModal = ({ open, handleClose, onDeleteEvent, currentEvent }) => {
  const [currentAssignee, setCurrentAssignee] = useState("Aditya Roy");
  const [currentStatus, setCurrentStatus] = useState("Follow Up");

  const onClose = () => {
    handleClose();
  };
  const [value, setValue] = React.useState(dayjs("2022-04-17T15:30"));

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} gap={1.5} maxHeight={"92vh"}>
        <Box
          sx={{
            width: "96.1%",
          }}
          paddingY={2}
          paddingX={2}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: "600", fontSize: "1.6rem" }}
          >
            Edit Events
          </Typography>
          <IconButton aria-label="delete" onClick={handleClose}>
            <ClearIcon sx={{ fontSize: "1.3rem", fontWeight: "bolder" }} />
          </IconButton>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            flexDirection: "column",
          }}
          padding={2}
          paddingBottom={0}
          gap={1.3}
        >
          <Typography sx={{ mt: -1 }} width={"100%"}>
            Lead Name: <span style={{ fontWeight: "700" }}>Testing</span>
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <HeadingWithDropdown
              width={"420px"}
              menuItem={AssignedToList}
              selected={currentAssignee}
              heading="Assigned To"
            />{" "}
            <HeadingWithDropdown
              width={"420px"}
              menuItem={statusList}
              selected={currentStatus}
              heading="Status"
            />{" "}
            <Box width={"420px"} marginBottom={"0.8rem"}>
              <HeadingWithStar
                fontSize={"1rem"}
                fontWeight={600}
                starColor={"red"}
                text="Tentative Visit Planned"
                isStar
              />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer
                  components={["DateTimePicker", "DateTimePicker"]}
                >
                  <DateTimePicker
                    value={value}
                    onChange={(newValue) => setValue(newValue)}
                    sx={{ width: "420px" }}
                    slots={{
                      openPickerIcon: KeyboardArrowDownIcon,
                    }}
                    slotProps={{
                      openPickerIcon: { fontSize: "1.2rem" },
                      openPickerButton: { color: "primary" },
                    }}
                  />
                </DemoContainer>
              </LocalizationProvider>
            </Box>
            <Box width={"420px"} marginBottom={"0.8rem"}>
              <HeadingWithStar
                fontSize={"1rem"}
                fontWeight={600}
                starColor={"red"}
                text="Next Call Date"
                isStar
              />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer
                  components={["DateTimePicker", "DateTimePicker"]}
                >
                  <DateTimePicker
                    value={value}
                    onChange={(newValue) => setValue(newValue)}
                    sx={{ width: "420px" }}
                    slots={{
                      openPickerIcon: KeyboardArrowDownIcon,
                    }}
                    slotProps={{
                      openPickerIcon: { fontSize: "1.2rem" },
                      openPickerButton: {
                        color: "primary",
                      },
                    }}
                  />
                </DemoContainer>
              </LocalizationProvider>
            </Box>
          </Box>
          <Box width={"100%"}>
            <HeadingWithStar
              fontSize={"1rem"}
              fontWeight={600}
              starColor={"red"}
              text="Previous Comments"
              isStar
              marginBottom="0.5rem"
            />
            <Stack
              width={"98%"}
              padding={1}
              sx={{ border: "1px solid #000000" }}
              borderRadius={1}
            >
              {comments.map((comment, index) => (
                <Box key={index}>
                  <HeadingWithStar
                    fontSize={"1rem"}
                    fontWeight={600}
                    text={`Comment ${index + 1}`}
                    headingColor={"#737373"}
                  />
                  <Typography>{`${comment.date.toUTCString()} (${
                    comment.name
                  }) : ${comment.type}`}</Typography>
                </Box>
              ))}
            </Stack>
          </Box>
          <Box width={"100%"}>
            <HeadingWithStar
              fontSize={"1rem"}
              fontWeight={600}
              text="Comments"
              starColor={"red"}
              isStar
              marginBottom="0.5rem"
            />
            <textarea
              rows={5}
              style={{
                width: "100%",
                borderRadius: "5px",
                border: "1px solid #000000",
              }}
            ></textarea>
          </Box>
          <Box
            // border={2}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Stack direction={"row"} gap={3}>
              <Button
                variant="contained"
                sx={{ width: "420px", background: "#FF0000" }}
                onClick={handleClose}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                sx={{ width: "420px", background: "#6E76E5" }}
              >
                Save
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default EventInfoModal;
