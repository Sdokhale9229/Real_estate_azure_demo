import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { Button, IconButton, Stack, Tab, Tabs } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandCircleDownOutlinedIcon from "@mui/icons-material/ExpandCircleDownOutlined";
import AddVisitModal from "./CustomComponents/AddVisitModel";
import ConfirmDeleteModal from "./CustomComponents/ConfirmDeleteModal";
import VisitsTables from "./CustomComponents/VisitsTable";

const style = {
  position: "absolute",
  top: "50%",
  right: "1%",
  transform: "translate(0, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderTop: "1rem solid #5880de",
  borderRadius: "10px",
  scrollbarWidth: "none",
  msOverflowStyle: "none",
  WebkitScrollSnapType: "none",
  overflowY: "scroll",
  paddingBottom: 1,
};

const data = {
  "Lead Details": {
    "Lead Basic Details": [
      { key: "Lead Number", value: "1234533" },
      { key: "Name", value: "Yash" },
      { key: "Mobile Number", value: "1234533" },
      { key: "Email", value: "1234533" },
      { key: "Enquiry Source", value: "Incoming Call" },
      { key: "Created At", value: "22 July 2024 14:14 PM" },
      { key: "Enquired / Interested For", value: "Avdhut" },
    ],
    "Other Details": [
      { key: "Configuration", value: "1234533" },
      { key: "Budget", value: "Test" },
      { key: "Gender", value: "Male" },
      { key: "Ethnicity", value: "Test" },
      { key: "Age", value: "24" },
      { key: "Nationality", value: "Indian" },
      { key: "Indian", value: "" },
      { key: "Profession", value: "Engineer" },
      { key: "Purpose of Buying", value: "Test" },
      { key: "Fund Source", value: "Test" },
      { key: "Resident Location", value: "Test" },
      { key: "Office Location", value: "Test" },
      { key: "Possession", value: "Test" },
    ],
    "Enquiry Assignment": [
      { key: "Enquiry Status", value: "Site Visit Planned" },
      { key: "Tentative Visit Planned", value: "12-09-2024 04:40 PM" },
      { key: "Next Action Date", value: "12-09-2024 04:40 PM" },
      { key: "Assigned To", value: "Bhumit Furia" },
      { key: "Updated At", value: "54564" },
      { key: "Possession Required", value: "Test" },
    ],
    "Enquiry Comment": [
      { key: "Comment 1", value: "12-09-24 16:40 PM (Aakash Naik) : Meet Up" },
      { key: "Comment 2", value: "12-09-24 16:40 PM (Aakash Naik) : Meet Up" },
    ],
  },
  Visits: {
    Visits: [
      {
        Date: "10-jul-24",
        "Visit Executed": "Yes",
        Comments: 9356782450,
        Form: "Facebook",
      },
      {
        Date: "10-jul-24",
        "Visit Executed": "No",
        Comments: 9356782450,
        Form: "Facebook",
      },
      {
        Date: "10-jul-24",
        "Visit Executed": "No",
        Comments: 9356782450,
        Form: "Facebook",
      },
    ],
  },
};

export default function EventViewModel({ open, handleClose, currentEvent }) {
  const [value, setValue] = React.useState("Lead Details");
  const [leadData, setLeadData] = React.useState({ ...data });
  const [modalOpen, setModalOpen] = React.useState(false);
  const [confirmDeleteModalOpen, setConfirmDeleteModalOpen] =
    React.useState(false);

  const handleModalOpen = () => setModalOpen(true);
  const handleModalClose = () => setModalOpen(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleConfirmDeleteModalOpen = () => setConfirmDeleteModalOpen(true);
  const handleConfirmDeleteModalClose = () => setConfirmDeleteModalOpen(false);

  const handleConfirmDeleteModalConfirm = () => {
    // console.log("Visit deleted!");
    setConfirmDeleteModalOpen(false);
  };

  return (
    <>
      <AddVisitModal open={modalOpen} handleClose={handleModalClose} />
      <ConfirmDeleteModal
        open={confirmDeleteModalOpen}
        handleClose={handleConfirmDeleteModalClose}
        handleConfirm={handleConfirmDeleteModalConfirm}
      />
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} gap={1.5} height={"92vh"} minWidth={"50vw"}>
          <Box
            sx={{
              bgcolor: "#F3F4FF",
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
              Preview Lead
            </Typography>
            <IconButton aria-label="delete" onClick={handleClose}>
              <ClearIcon sx={{ fontSize: "1.3rem", fontWeight: "bolder" }} />
            </IconButton>
          </Box>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="wrapped label tabs example"
            sx={{ color: "#6E76E5", paddingX: "1.2rem", marginBottom: "1rem" }}
          >
            {Object.keys(leadData).map((key, index) => (
              <Tab value={key} label={key} key={index} />
            ))}
          </Tabs>
          <Box
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"center"}
            gap={2}
          >
            {value === "Lead Details"
              ? Object.entries(leadData[value]).map(
                  ([outerKey, outerValue]) => (
                    <Accordion
                      key={outerKey}
                      defaultExpanded={
                        outerKey === "Lead Basic Details" ? true : false
                      }
                    >
                      <AccordionSummary
                        expandIcon={
                          <ExpandCircleDownOutlinedIcon
                            sx={{ color: "#6E76E5" }}
                          />
                        }
                        aria-controls="panel1-content"
                        id="panel1-header"
                        sx={{ bgcolor: "#F3F4FF", paddingX: "1.5rem" }}
                      >
                        <Typography
                          sx={{ textDecoration: "underline", color: "#6E76E5" }}
                        >
                          {outerKey}
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "flex-start",
                          gap: "1rem",
                          flexWrap: "wrap",
                        }}
                      >
                        {outerValue.map((item, index) => (
                          <Stack key={index} sx={{ width: "48%" }}>
                            <Typography sx={{ color: "#737373" }}>
                              {item.key}
                            </Typography>
                            <Typography>{item.value}</Typography>
                          </Stack>
                        ))}
                      </AccordionDetails>
                    </Accordion>
                  )
                )
              : Object.entries(leadData[value]).map(
                  ([outerKey, outerValue]) => (
                    <Accordion
                      key={outerKey}
                      defaultExpanded={outerKey === "Visits" ? true : false}
                    >
                      <AccordionSummary
                        expandIcon={
                          <ExpandCircleDownOutlinedIcon
                            sx={{ color: "#6E76E5" }}
                          />
                        }
                        aria-controls="panel1-content"
                        id="panel1-header"
                        sx={{ bgcolor: "#F3F4FF", paddingX: "1.5rem" }}
                      >
                        <Typography
                          sx={{ textDecoration: "underline", color: "#6E76E5" }}
                        >
                          {outerKey}
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <VisitsTables
                          visits={outerValue}
                          handleConfirmDeleteModalOpen={
                            handleConfirmDeleteModalOpen
                          }
                        />
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-end",
                            marginTop: "1rem",
                          }}
                        >
                          <Button
                            variant="contained"
                            sx={{ bgcolor: "#6E76E5" }}
                            onClick={handleModalOpen}
                          >
                            Add Visits
                          </Button>
                        </Box>
                      </AccordionDetails>
                    </Accordion>
                  )
                )}
          </Box>
        </Box>
      </Modal>
    </>
  );
}
