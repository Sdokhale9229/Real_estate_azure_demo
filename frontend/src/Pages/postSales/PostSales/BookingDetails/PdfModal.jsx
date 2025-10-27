import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Snackbar,
  Alert,
  Popover,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ShareIcon from "@mui/icons-material/Share";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";

// --- MODIFIED: Added planId prop ---
const PdfModal = ({ open, handleClose, pdfUrl, letterType, customerId, planId }) => {
  const [menuAnchorEl, setMenuAnchorEl] = useState(null); // For the Share Menu
  const [copySnackbarOpen, setCopySnackbarOpen] = useState(false);

  const [toastPopover, setToastPopover] = useState({
    open: false,
    anchorEl: null,
    message: "",
    severity: "info",
  });

  const shareMenuOpen = Boolean(menuAnchorEl);

  const handleShareClick = (event) => {
    setMenuAnchorEl(event.currentTarget);
  };

  const handleShareMenuClose = () => {
    setMenuAnchorEl(null);
  };

  const handleCopyLink = () => {
    if (pdfUrl) {
      navigator.clipboard.writeText(pdfUrl);
      setCopySnackbarOpen(true);
    }
    handleShareMenuClose();
  };

  const handleWhatsAppShare = () => {
    if (pdfUrl) {
      const message = `Here is the document: ${pdfUrl}`;
      window.open(
        `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`,
        "_blank"
      );
    }
    handleShareMenuClose();
  };

  // --- MODIFIED handleEmailShare ---
  const handleEmailShare = async () => {
    // 1. Store the anchor (the "Share" button)
    const popoverAnchor = menuAnchorEl;

    // 2. Close the Share menu
    handleShareMenuClose();

    if (letterType === "welcome") {
      try {
        const response = await fetch(
          "https://uponlytech.com//uponly_one_realestate_uat_backend/api/letters/send_welcome_letter.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              customer_id: parseInt(customerId),
            }),
          }
        );

        const data = await response.json();

        if (data.status) {
          const successMessage = data.sent_to
            ? `${data.message} (Sent to: ${data.sent_to})`
            : data.message || "Welcome letter sent successfully!";

          setToastPopover({
            open: true,
            anchorEl: popoverAnchor,
            message: successMessage,
            severity: "success",
          });
        } else {
          setToastPopover({
            open: true,
            anchorEl: popoverAnchor,
            message: data.message || "Error sending welcome letter.",
            severity: "error",
          });
        }
      } catch (error) {
        setToastPopover({
          open: true,
          anchorEl: popoverAnchor,
          message: "A network error or API error occurred.",
          severity: "error",
        });
      }
    } 
    // --- START: ADDED BLOCK FOR ALLOTMENT LETTER ---
    else if (letterType === "allotment") {
      try {
        const response = await fetch(
          "https://uponlytech.com//uponly_one_realestate_uat_backend/api/letters/send_allotment_letter.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              customer_id: parseInt(customerId),
            }),
          }
        );

        const data = await response.json();

        if (data.status) {
          const successMessage = data.sent_to
            ? `${data.message} (Sent to: ${data.sent_to})`
            : data.message || "Allotment letter sent successfully!";

          setToastPopover({
            open: true,
            anchorEl: popoverAnchor,
            message: successMessage,
            severity: "success",
          });
        } else {
          setToastPopover({
            open: true,
            anchorEl: popoverAnchor,
            message: data.message || "Error sending allotment letter.",
            severity: "error",
          });
        }
      } catch (error) {
        setToastPopover({
          open: true,
          anchorEl: popoverAnchor,
          message: "A network error or API error occurred.",
          severity: "error",
        });
      }
    } 
    // --- START: NEW BLOCK FOR DEMAND LETTER ---
    else if (letterType === "demand") {
      if (!planId) {
        setToastPopover({
          open: true,
          anchorEl: popoverAnchor,
          message: "Error: Missing Payment Plan ID. Cannot send email.",
          severity: "error",
        });
        return; // Stop execution if planId is missing
      }

      try {
        const response = await fetch(
          "https://uponlytech.com//uponly_one_realestate_uat_backend/api/letters/send_demand_letter.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              customer_id: parseInt(customerId),
              payment_plan_id: parseInt(planId),
            }),
          }
        );

        const data = await response.json();

        if (data.status) {
          const successMessage = data.sent_to
            ? `${data.message} (Sent to: ${data.sent_to})`
            : data.message || "Demand letter sent successfully!";

          setToastPopover({
            open: true,
            anchorEl: popoverAnchor,
            message: successMessage,
            severity: "success",
          });
        } else {
          setToastPopover({
            open: true,
            anchorEl: popoverAnchor,
            message: data.message || "Error sending demand letter.",
            severity: "error",
          });
        }
      } catch (error) {
        setToastPopover({
          open: true,
          anchorEl: popoverAnchor,
          message: "A network error or API error occurred.",
          severity: "error",
        });
      }
    }
    // --- END: NEW BLOCK ---
    else {
      // Fallback for other letter types (e.g., Demand Letter)
      if (pdfUrl) {
        const subject = "Document Share";
        const body = `Hello,\n\nHere is the document you requested:\n${pdfUrl}`;
        window.location.href = `mailto:?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
      }
    }
  };
  // --- END OF MODIFICATION ---

  const handleToastPopoverClose = () => {
    setToastPopover({
      open: false,
      anchorEl: null,
      message: "",
      severity: "info",
    });
  };

  return (
    <>
      <Dialog fullScreen open={open} onClose={handleClose}>
        <AppBar sx={{ position: "relative" }}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              onClick={handleClose}
              aria-label="close"
            >
              <CloseIcon />
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
              Document Preview
            </Typography>

            <Button
              color="inherit"
              startIcon={<ShareIcon />}
              onClick={handleShareClick}
              disabled={!pdfUrl}
            >
              Share
            </Button>

            <Menu
              anchorEl={menuAnchorEl}
              open={shareMenuOpen}
              onClose={handleShareMenuClose}
            >
              <MenuItem onClick={handleCopyLink}>
                <ListItemIcon>
                  <ContentCopyIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Copy Link</ListItemText>
              </MenuItem>
              <MenuItem onClick={handleWhatsAppShare}>
                <ListItemIcon>
                  <WhatsAppIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>WhatsApp</ListItemText>
              </MenuItem>
              <MenuItem onClick={handleEmailShare}>
                <ListItemIcon>
                  <EmailIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Mail</ListItemText>
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>
        <DialogContent sx={{ height: "100vh", padding: 0 }}>
          {pdfUrl ? (
            <iframe
              src={pdfUrl}
              width="100%"
              height="100%"
              style={{ border: "none" }}
              title="PDF Preview"
            />
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
              }}
            >
              <CircularProgress />
              <Typography sx={{ mt: 2 }}>Generating document...</Typography>
            </Box>
          )}
        </DialogContent>
      </Dialog>

      <Snackbar
        open={copySnackbarOpen}
        autoHideDuration={3000}
        onClose={() => setCopySnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setCopySnackbarOpen(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          Link copied to clipboard!
        </Alert>
      </Snackbar>

      <Popover
        open={toastPopover.open}
        anchorEl={toastPopover.anchorEl}
        onClose={handleToastPopoverClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{ zIndex: (theme) => theme.zIndex.modal + 100 }}
      >
        <Alert
          severity={toastPopover.severity}
          onClose={handleToastPopoverClose}
        >
          {toastPopover.message}
        </Alert>
      </Popover>
    </>
  );
};

export default PdfModal;