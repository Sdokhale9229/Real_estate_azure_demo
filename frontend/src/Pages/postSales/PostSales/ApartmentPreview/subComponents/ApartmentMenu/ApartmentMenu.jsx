// import React, { useState } from "react";
// import {
//   Box,
//   Avatar,
//   Menu,
//   IconButton,
//   MenuItem,
//   Typography,
//   Grid,
// } from "@mui/material";
// import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
// import * as Icons from "@mui/icons-material";
// import { useNavigate } from "react-router-dom";

// import BlockFlatModal from "../BlockFlatModal/BlockFlatModal";
// import { bookingSchemaList } from "../../constants";

// export default function AccountMenu({ flat }) {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [blockFlatModalOpen, setBlockFlatModalOpen] = useState(false);
//   const open = Boolean(anchorEl);

//   const navigate = useNavigate();

//   const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
//   const handleMenuClose = () => setAnchorEl(null);

//   const handleBlockClickOpen = () => {
//     setBlockFlatModalOpen(true);
//     handleMenuClose();
//   };

//   const handleBlockClickClose = () => setBlockFlatModalOpen(false);

//   const handleNavigate = (href) => {
//     if (href) navigate(href);
//   };

//   const getMenuItems = () => {
//     const schemaKey =
//       flat.status === "Available"
//         ? "available"
//         : flat.status === "Booked"
//         ? "booked"
//         : "blocked";

//     return bookingSchemaList[schemaKey] || [];
//   };

//   return (
//     <>
//       <Box
//         sx={{
//           display: "flex",
//           alignItems: "center",
//           position: "absolute",
//           top: "0px",
//           right: "-5px",
//         }}
//       >
//         <IconButton
//           onClick={handleMenuOpen}
//           size="small"
//           sx={{
//             cursor: "pointer",
//             border: "1px solid #ddd",
//             borderRadius: "8px",
//             padding: "4px",
//             background: "#f9f9f9",
//             "&:hover": {
//               background: "#eaeaea",
//             },
//           }}
//           aria-controls={open ? "account-menu" : undefined}
//           aria-haspopup="true"
//           aria-expanded={open ? "true" : undefined}
//         >
//           <Avatar
//             sx={{
//               width: 10,
//               height: 10,
//               background: "transparent",
//               color: "#555",
//             }}
//           >
//             <KeyboardArrowDownRoundedIcon />
//           </Avatar>
//         </IconButton>
//       </Box>

//       <Menu
//         anchorEl={anchorEl}
//         id="account-menu"
//         open={open}
//         onClose={handleMenuClose}
//         transformOrigin={{ horizontal: "right", vertical: "top" }}
//         anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
//         PaperProps={{
//           elevation: 4,
//           sx: {
//             overflow: "visible",
//             mt: 1.5,
//             borderRadius: 2,
//             boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//             minWidth: 220,
//             "&:before": {
//               content: '""',
//               display: "block",
//               position: "absolute",
//               top: 0,
//               right: 18,
//               width: 12,
//               height: 12,
//               bgcolor: "background.paper",
//               transform: "translateY(-50%) rotate(45deg)",
//               zIndex: 0,
//             },
//           },
//         }}
//       >
//         <Box
//           sx={{
//             background: "#e3f2fd",
//             padding: "8px 16px",
//             fontSize: "0.95rem",
//             fontWeight: 600,
//             color: "#1976d2",
//             textAlign: "center",
//             borderBottom: "1px solid #ddd",
//           }}
//         >
//           Flat No. - {flat.flatNumber}
//         </Box>

//         <Grid sx={{ py: 1 }}>
//           {getMenuItems().map((item, index) => {
//             const IconComponent = Icons[item.iconName] || null;
//             return (
//               <MenuItem
//                 key={index}
//                 onClick={() =>
//                   item.type === "Block Flat"
//                     ? handleBlockClickOpen()
//                     : handleNavigate(item.href)
//                 }
//                 sx={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 1.5,
//                   color: "#333",
//                   "&:hover": {
//                     backgroundColor: "#f5f5f5",
//                   },
//                 }}
//               >
//                 {IconComponent && (
//                   <IconComponent fontSize="small" sx={{ color: "#1976d2" }} />
//                 )}
//                 <Typography>{item.type}</Typography>
//               </MenuItem>
//             );
//           })}
//         </Grid>
//       </Menu>

//       <BlockFlatModal
//         open={blockFlatModalOpen}
//         handleClose={handleBlockClickClose}
//       />
//     </>
//   );
// }

import * as React from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { Grid, MenuItem } from "@mui/material";
import ApartmentMenuItem from "../ApartmentMenuItem/ApartmentMenuItem";
import { useBookingMenuContext } from "../../context/BookingMenuContext";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import DoneIcon from "@mui/icons-material/Done";
import InsertInvitationIcon from "@mui/icons-material/InsertInvitation";
import BlockFlatModal from "../BlockFlatModal/BlockFlatModal";
import BookFlat from "../BookFlat/BookFlat";
import { useNavigate } from "react-router-dom";
import API from "../../../../../../call_api/BaseURL";
import CancelBookingModal from "../CancelBookingModal/CancelBookingModal";
import { useDispatch, useSelector } from "react-redux";
import {
  getSelectedPropertyId,
  propertyActions,
} from "../../../../../../redux/slices/property.slice";

export default function AccountMenu({ flat, wingId }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const { bookingSchema } = useBookingMenuContext();
  const [blockFlatModalOpen, setBlockFlatModalOpen] = React.useState(false);
  const [cancelBookingModalOpen, setCancelBookingModalOpen] =
    React.useState(false);
  const [showBookFlat, setShowBookFlat] = React.useState(false);
  const navigate = useNavigate();
  const propertyId = useSelector(getSelectedPropertyId);
  const dispatch = useDispatch();

  console.log(flat, "flat", wingId, " ", propertyId);

  const handleBlockClickOpen = () => {
    setBlockFlatModalOpen(true);
    handleClose();
  };

  const handleBlockClickClose = () => {
    setBlockFlatModalOpen(false);
  };
  const handleCancelFlatClickOpen = () => {
    // dispatch(
    //   propertyActions.setSelectedCancelFlat({
    //     propertyId: propertyId,
    //     wingId: wingId,
    //     flatId: flat.id,
    //   })
    // );
    setCancelBookingModalOpen(true);
    handleClose();
  };
  const handleCancelBookingClickClose = () => {
    setCancelBookingModalOpen(false);
  };

  const handleMenuItemClick = () => {
    setShowBookFlat(true);
  };
  const handleBookingClick = () => {
    navigate(-1);
  };

  const handleBookFlatClick = () => {
    dispatch(
      propertyActions.setSelectedBookingFlat({
        propertyId: propertyId,
        wingId: wingId,
        flatId: flat.id,
      })
    );
    navigate(API.routerLink + "/postSales/book-flat");
  };
  const handleEditClickOpen = () => {
    navigate(API.routerLink + "/postSales/edit-flat");
  };

  const handleRecordTransactionClickOpen = () => {
    navigate(API.routerLink + "/postSales/record-transaction");
  };

  const handleClick = (event) => {
    // Close the block flat modal
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Box
        // border={2}
        sx={{
          display: "flex",
          alignItems: "center",
          textAlign: "center",
          position: "absolute",
          top: "-8px",
          right: "-20px",
        }}
      >
        <Tooltip title="Apartment settings">
          <IconButton
            onClick={handleClick}
            size="small"
            sx={{ ml: 2 }}
            aria-controls={open ? "account-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
          >
            <Avatar sx={{ width: 32, height: 32, background: "transparent" }}>
              <KeyboardArrowDownRoundedIcon
                sx={{ color: "black" }}
              ></KeyboardArrowDownRoundedIcon>
            </Avatar>
          </IconButton>
        </Tooltip>
      </Box>
      {bookingSchema && (
        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          // border={2}
          slotProps={{
            paper: {
              elevation: 2,
              sx: {
                overflow: "visible",
                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                mt: 1,
                "& .MuiAvatar-root": {
                  width: 50,
                  height: 32,
                  ml: -0.5,
                  mr: 1,
                },
                "&::before": {
                  content: '""',
                  display: "block",
                  position: "absolute",
                  top: 0,
                  right: 14,
                  width: 10,
                  height: 10,
                  bgcolor: "#1976d2",
                  transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "100%",
                  height: 10,
                  bgcolor: "#1976d2",
                  borderRadius: "4px 4px 0 0",
                  // transform: "translateY(-50%) rotate(45deg)",
                  zIndex: 0,
                },
              },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <div
            style={{
              height: "2.5rem",
              background: "#eafafe",
              padding: "0 1rem ",
              display: "flex",
              alignItems: "center",
              fontSize: "0.9rem",
              fontWeight: "bold",
              minWidth: "200px",
            }}
          >
            Flat No. - {flat.flatNumber}
          </div>

          {/* <Divider /> */}
          <Grid paddingY={2}>
            {flat.status === "Available" && (
              <>
                <MenuItem onClick={handleBookFlatClick} sx={{ gap: "1rem" }}>
                  <DoneIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  <span style={{}}>Book Flat</span>
                </MenuItem>
                <MenuItem onClick={handleBlockClickOpen} sx={{ gap: "1rem" }}>
                  <InsertInvitationIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  Block Flat
                </MenuItem>
                <MenuItem onClick={handleEditClickOpen} sx={{ gap: "1rem" }}>
                  <DriveFileRenameOutlineIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  Edit Flat
                </MenuItem>
              </>
            )}
            {flat.status === "Booked" && (
              <>
                <MenuItem onClick={handleEditClickOpen} sx={{ gap: "1rem" }}>
                  <DoneIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  <span style={{}}>Edit Flat</span>
                </MenuItem>
                <MenuItem
                  onClick={handleRecordTransactionClickOpen}
                  sx={{ gap: "1rem" }}
                >
                  <InsertInvitationIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  Record Transaction
                </MenuItem>
                <MenuItem
                  onClick={handleCancelFlatClickOpen}
                  sx={{ gap: "1rem" }}
                >
                  <DriveFileRenameOutlineIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  Cancel Booking
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    navigate(API.routerLink + "/inventory/bookingDetail");
                  }}
                  sx={{ gap: "1rem" }}
                >
                  <DriveFileRenameOutlineIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  Booking Details
                </MenuItem>
              </>
            )}

            {flat.status === "Blocked" && (
              <>
                <MenuItem onClick={handleBookFlatClick} sx={{ gap: "1rem" }}>
                  <DoneIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  <span style={{}}>Book Flat</span>
                </MenuItem>
                <MenuItem
                  onClick={handleCancelFlatClickOpen}
                  sx={{ gap: "1rem" }}
                >
                  <DriveFileRenameOutlineIcon
                    fontSize="small"
                    sx={{ color: "#6E76E5" }}
                    className="my-icon-css"
                  />
                  Cancel Booking
                </MenuItem>
              </>
            )}
          </Grid>
        </Menu>
      )}
      <BlockFlatModal
        open={blockFlatModalOpen}
        handleClose={handleBlockClickClose}
        property_id={propertyId}
        wing_id={wingId}
        flat_id={flat.id}
      />
      <CancelBookingModal
        open={cancelBookingModalOpen}
        handleClose={handleCancelBookingClickClose}
        property_id={propertyId}
        wing_id={wingId}
        flat_id={flat.id}
      />
    </>
  );
}
