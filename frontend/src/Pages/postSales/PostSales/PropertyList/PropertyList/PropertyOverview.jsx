import {
  Box,
  Typography,
  Button,
  IconButton,
  Avatar,
  Rating,
  Stack,
  Modal,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { React, useEffect, useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import ShareIcon from "@mui/icons-material/Share";
import "swiper/css";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import MessageIcon from "@mui/icons-material/Message";
import CircleIcon from "@mui/icons-material/Circle";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import DashboardLayout from "../../../../../component/DashboardLayout";
import CloseIcon from "@mui/icons-material/Close";
import combinedData from "../../constant/propertyOverviewData";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import API from "../../../../../call_api/BaseURL";
import { useEditContext } from "../../context/EditContext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { userInfo } from "../../../../../common_component/CurrentUserDetails";
import { useParams } from "react-router-dom";
import { border } from "@mui/system";
Chart.register(ArcElement, Tooltip, Legend);

const PropertyOverview = () => {
  const { currentSelectedId } = useParams(); // Get the dynamic ID from the route
  const [propertyData, setPropertyData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [openPlan, setOpenPlan] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({ name: "", path: "" });
  const navigate = useNavigate();

  const requestBody = { id: currentSelectedId };

  // Fetch data from API when component mount

  useEffect(() => {
    const fetchPropertyData = async () => {
      try {
        const response = await fetch(API.getPropertyOverview, {
          method: "POST",
          headers: {
            "Content-Type": " application/json",
          },
          body: JSON.stringify(requestBody),
        });
        const data = await response.json();
        if (data.status) {
          // console.log("Property data:", data.data);
          setPropertyData(data.data);
        } else {
          console.error("Failed to fetch property data");
        }
      } catch (error) {
        console.error("Error fetching property data:", error);
      }
    };
    fetchPropertyData();
  }, []);

  const data = useMemo(
    () => ({
      labels: ["Booked", "Available", "Blocked"],
      datasets: [
        {
          data: propertyData
            ? [
                propertyData.flats?.BookedFlats || 0,
                propertyData.flats?.availableFlats || 0,
                propertyData.flats?.blockedFlats || 0,
              ]
            : [0, 0, 0],
          backgroundColor: ["red", "green", "gray"],
        },
      ],
    }),
    [propertyData]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: "70%",
      plugins: {
        legend: {
          display: false,
        },
      },
    }),
    []
  );

  const handleNext = () => {
    if (swiperInstance) {
      swiperInstance.slideNext();
    }
  };

  const handlePrevious = () => {
    if (swiperInstance) {
      swiperInstance.slidePrev();
    }
  };

  const handleShare = async () => {
    try {
      const currentUrl = `${API.propertyShare}/${currentSelectedId}`;
      await navigator.clipboard.writeText(currentUrl);
      alert("URL copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy URL: ", err);
      alert("Failed to copy URL.");
    }
  };

  // Document Section

  // Function to check if file is PDF
  const isPDF = (url) => {
    return url.toLowerCase().endsWith(".pdf");
  };

  // Plans Section

  // Function to open the modal with selected plan
  const handlePlanPreview = (plan) => {
    setSelectedPlan(plan);
    setOpenPlan(true);
  };

  // Function to close the plan modal
  const handlePlanClose = () => {
    setOpenPlan(false);
    setSelectedPlan({ name: "", path: "" });
  };

  // Function to download plan directly
  const handlePlanDownload = (planPath) => {
    const link = document.createElement("a");
    link.href = planPath;
    link.setAttribute("download", getDocumentName(planPath));
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Function to open the modal with selected document
  const handlePreview = (doc) => {
    setSelectedDoc(doc);
    setOpen(true);
  };

  // Function to close the modal
  const handleClose = () => {
    setOpen(false);
    setSelectedDoc("");
  };

  // Function to extract document name from URL
  const getDocumentName = (url) => {
    return url.split("/").pop();
  };

  // Function to download document directly
  const handleDownload = (doc) => {
    const link = document.createElement("a");
    link.href = doc;
    link.setAttribute("download", getDocumentName(doc));
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Check if documents exist
  const documentData = propertyData?.docs || [];

  const planData = propertyData?.plans || [];

  return (
    <>
      <DashboardLayout>
        {/* Top Header */}
        <Box
          sx={{ display: "flex", justifyContent: "space-between", mb: "5px" }}
        >
          <Button
            onClick={() => {
              navigate(API.routerLink + "/inventory/propertyGrid");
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

          <Button
            sx={{
              bgcolor: "#6E76E5",
              color: "#fff",
              height: "40px",
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "600",
              width: "auto",
              whiteSpace: "nowrap",
              label: "Filter",
              "&:hover": {
                bgcolor: "#4752C4", // Darker background on hover
              },
              "&:active": {
                bgcolor: "#6E76E5", // Even darker background when clicked
              },
            }}
            onClick={handleShare}
          >
            <ShareIcon /> &nbsp; Share Property
          </Button>
        </Box>
        {/* Main Container */}
        <Box borderRadius="10px">
          <Box
            sx={{
              // border: "2px solid red",
              borderRadius: "10px",
              boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
              width: "100%",
            }}
            bgcolor={"white"}
          >
            <Box
              sx={{
                width: "100%",
                borderRadius: "10px 10px 0 0",
              }}
              bgcolor={"#F3F4FF"}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginLeft: "20px",
                  width: "250px",
                  padding: "10px",
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: "25px",
                    fontWeight: "600",

                    lineHeight: "30.50px",
                  }}
                >
                  Inventory
                </Typography>
                <Typography
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color="#858585"
                >
                  Property Details
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                height: "78vh",
                overflowY: "scroll",
                scrollbarWidth: "none",
              }}
            >
              <Box
                sx={{
                  padding: "0px 40px",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                mt={2}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: "500px",
                    borderRadius: "20px",
                    background: propertyData
                      ? `url(${propertyData.cover})`
                      : "none",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "50% 15%;",
                    backgroundSize: "cover",
                    boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      paddingLeft: "130px",
                      color: "#fff",
                      maxWidth: "500px",
                      fontWeight: "800",
                      fontSize: "35px",
                    }}
                  >
                    {propertyData ? propertyData.title : ""}
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  position: "relative",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: { xs: "90%", md: "70%" },
                  maxWidth: "900px",
                  padding: "20px",
                  borderRadius: "10px",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#fff",
                  boxShadow: 3,
                  marginTop: "60px",
                }}
              >
                <Box sx={{ backgroundColor: "#F3F4FF", padding: "10px" }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontSize: "19px",
                      fontWeight: "600",
                      color: "#333",
                    }}
                  >
                    Summary
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    alignItems: "center",
                    justifyContent: "center",
                    gap: { xs: "40px", md: "80px" },
                    padding: "20px",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      width: "40%",
                    }}
                  >
                    <Box sx={{ display: "flex", flexDirection: "row", mb: 2 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Stack direction="row" spacing={1} alignItems="center">
                          <CircleIcon sx={{ color: "red" }} />
                          <Typography
                            sx={{ fontSize: "15px", fontWeight: "600" }}
                          >
                            Booked
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <CircleIcon sx={{ color: "green" }} />
                          <Typography
                            sx={{ fontSize: "15px", fontWeight: "600" }}
                          >
                            Available
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <CircleIcon sx={{ color: "grey" }} />
                          <Typography
                            sx={{ fontSize: "15px", fontWeight: "600" }}
                          >
                            Blocked
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                    <Box sx={{ width: 250, height: 250 }}>
                      <Doughnut data={data} options={options} />
                    </Box>
                  </Box>
                  <Box sx={{ width: "40%" }}>
                    {JSON.parse(userInfo).department !== "Pre Sales" ? (
                      <Box
                        sx={{
                          backgroundColor: "#6E76E5",
                          marginBottom: "2rem",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            padding: 1,
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontSize: "15px",
                              fontWeight: "600",
                              color: "white",
                            }}
                          >
                            {
                              propertyData &&
                                Object.keys(propertyData.amounts)[0]
                                  .replace(/([a-z])([A-Z])/g, "$1 $2") // Add space between word
                                  .replace(/\b\w/g, (char) =>
                                    char.toUpperCase()
                                  ) // Capitalize the first letter of each word
                            }
                          </Typography>
                          <Typography
                            variant="h6"
                            sx={{
                              color: "white",
                              fontSize: "15px",
                              fontWeight: "600",
                            }}
                          >
                            {propertyData
                              ? propertyData.amounts.totalAggregateAmount
                              : ""}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            color: "black",
                            backgroundColor: "#fff",
                            display: "flex",
                            justifyContent: "space-between",
                            padding: 1,
                          }}
                        >
                          <Typography
                            sx={{ fontWeight: "600", fontSize: "14px" }}
                          >
                            {
                              propertyData &&
                                Object.keys(propertyData.amounts)[1]
                                  .replace(/([a-z])([A-Z])/g, "$1 $2") // Add space between word
                                  .replace(/\b\w/g, (char) =>
                                    char.toUpperCase()
                                  ) // Capitalize the first letter of each word
                            }
                          </Typography>
                          <Typography
                            sx={{ fontSize: "15px", fontWeight: "600" }}
                          >
                            {" "}
                            {propertyData
                              ? propertyData.amounts.totalCollectedAmount
                              : ""}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            color: "black",
                            backgroundColor: "#fff",
                            display: "flex",
                            justifyContent: "space-between",
                            padding: 1,
                          }}
                        >
                          <Typography
                            sx={{ fontWeight: "600", fontSize: "14px" }}
                          >
                            {
                              propertyData &&
                                Object.keys(propertyData.amounts)[2]
                                  .replace(/([a-z])([A-Z])/g, "$1 $2") // Add space between word
                                  .replace(/\b\w/g, (char) =>
                                    char.toUpperCase()
                                  ) // Capitalize the first letter of each word
                            }
                          </Typography>
                          <Typography
                            sx={{ fontSize: "15px", fontWeight: "600" }}
                          >
                            {propertyData
                              ? propertyData.amounts.totalPendingAmount
                              : ""}
                          </Typography>
                        </Box>
                      </Box>
                    ) : null}
                    <Box sx={{ backgroundColor: "#6E76E5" }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: 1,
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{
                            color: "white",
                            fontSize: "15px",
                            fontWeight: "600",
                          }}
                        >
                          {
                            propertyData &&
                              Object.keys(propertyData.flats)[0]
                                .replace(/([a-z])([A-Z])/g, "$1 $2") // Add space between word
                                .replace(/\b\w/g, (char) => char.toUpperCase()) // Capitalize the first letter of each word
                          }
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{
                            color: "white",
                            fontSize: "15px",
                            fontWeight: "600",
                          }}
                        >
                          {propertyData ? propertyData.flats.totalFlats : ""}
                        </Typography>
                      </Box>
                      {propertyData?.flats &&
                        [
                          {
                            label: "Flats Sold",
                            value: propertyData.flats.BookedFlats,
                            color: "red",
                          },
                          {
                            label: "Available Flats",
                            value: propertyData.flats.availableFlats,
                            color: "green",
                          },
                          {
                            label: "Blocked Flats",
                            value: propertyData.flats.blockedFlats,
                            color: "gray",
                          },
                        ].map((status, index) => (
                          <Box
                            key={index}
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              padding: "8px",
                              backgroundColor: "#fff",
                            }}
                          >
                            <Box>
                              <CircleIcon
                                sx={{ color: status.color, marginRight: 1 }}
                              />
                            </Box>

                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "85%",
                              }}
                            >
                              <Typography
                                sx={{
                                  color: "black",
                                  fontSize: "14px",
                                  fontWeight: "600",
                                }}
                              >
                                {status.label}
                              </Typography>
                              <Typography
                                sx={{
                                  color: "black",
                                  fontSize: "15px",
                                  fontWeight: "600",
                                }}
                              >
                                {status.value}
                              </Typography>
                            </Box>
                          </Box>
                        ))}
                    </Box>
                  </Box>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  gap: "65px",
                  marginTop: "-10rem",
                  paddingLeft: "5rem",
                }}
              >
                {/* Main Box */}
                <Box
                  sx={{
                    width: "30%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Box>
                    <Box sx={{}}>
                      <Typography sx={{ fontSize: "25px", fontWeight: "600" }}>
                        Price
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Box
                        sx={{
                          backgroundColor: "#6E76E5",
                          padding: 2,
                          borderRadius: 2,
                          color: "white",
                          marginTop: 3,
                          textAlign: "center",
                        }}
                      >
                        <Typography
                          sx={{ fontSize: "15px", fontWeight: "400" }}
                          variant="subtitle1"
                        >
                          Ranges from
                        </Typography>
                        <Typography
                          variant="h4"
                          sx={{
                            fontSize: "25px",
                            fontWeight: "700",
                          }}
                        >
                          &#x20B9;&nbsp;
                          {Number(propertyData?.price?.[0]).toLocaleString(
                            "en-IN"
                          )}{" "}
                          - &#x20B9;&nbsp;
                          {Number(propertyData?.price?.[1]).toLocaleString(
                            "en-IN"
                          )}
                        </Typography>
                        <Typography
                          sx={{ fontSize: "15px", fontWeight: "400" }}
                          variant="subtitle2"
                        >
                          {propertyData?.sqft?.[0]} Sqft -{""}{" "}
                          {propertyData?.sqft?.[1]} Sqft
                        </Typography>
                      </Box>
                      <Box>
                        <Button
                          variant="contained"
                          sx={{
                            backgroundColor: "#4CAF50",
                            fontSize: "15px",
                            color: "white",
                            borderRadius: 2,
                            marginTop: 2,
                            padding: "5px 35px",
                            width: "100%",

                            "&:hover": {
                              backgroundColor: "#43A047",
                            },
                          }}
                          onClick={() => setIsModalOpen(true)}
                        >
                          <MessageIcon
                            sx={{
                              color: "white",
                              fontSize: "25px",
                              fontWeight: "500",
                              padding: "10px",
                            }}
                          />
                          Get in touch
                        </Button>
                        <Modal
                          open={isModalOpen}
                          onClose={() => setIsModalOpen(false)}
                          aria-labelledby="modal-modal-title"
                          aria-describedby="modal-modal-description"
                        >
                          <Box
                            sx={{
                              position: "absolute",
                              top: "50%",
                              left: "50%",
                              transform: "translate(-50%, -50%)",
                              backgroundColor: "#F3F4FF",
                              boxShadow: 24,
                              padding: 2,
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "flex-end",
                              border: "1px solid #6E76E5",
                              borderTop: "16px solid #6E76E5",
                              borderRadius: "10px",
                              fontFamily: "Montserrat",
                              width: "450px",
                            }}
                          >
                            <Box
                              sx={{
                                position: "relative",
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "space-between",
                                backgroundColor: "#F3F4FF",
                              }}
                            >
                              <IconButton
                                onClick={() => setIsModalOpen(false)}
                                sx={{ position: "absolute", right: 0, top: 0 }}
                              >
                                <CloseIcon sx={{ cursor: "pointer" }} />
                              </IconButton>
                              <Typography
                                sx={{
                                  fontWeight: "bold",
                                  fontSize: "25px",
                                  backgroundColor: "#F3F4FF",
                                }}
                                id="modal-modal-title"
                                variant="h6"
                                component="h2"
                              >
                                Owner Details
                              </Typography>
                            </Box>
                            <Typography
                              id="modal-modal-description"
                              sx={{ mt: 2, fontSize: "16px" }}
                            >
                              Name: {propertyData?.owner_name}
                            </Typography>
                            <Typography
                              id="modal-modal-description"
                              sx={{ mt: 2, fontSize: "16px" }}
                            >
                              Contact Number:{" "}
                              {propertyData?.owner_mobile_number}
                            </Typography>
                          </Box>
                        </Modal>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          padding: "20px",
                          justifyContent: "space-between",
                        }}
                      >
                        <IconButton
                          sx={{
                            backgroundColor: "rgba(128, 128, 255, 0.1)",
                            "&:hover": {
                              backgroundColor: "rgba(128, 128, 255, 0.2)",
                            },
                          }}
                          onClick={() =>
                            window.open(propertyData?.facebook_url, "_blank")
                          }
                        >
                          <FacebookIcon
                            sx={{ color: "#3f769f", fontSize: "40px" }}
                          />
                        </IconButton>

                        <IconButton
                          sx={{
                            backgroundColor: "rgba(128, 128, 255, 0.1)",
                            "&:hover": {
                              backgroundColor: "rgba(128, 128, 255, 0.2)",
                            },
                          }}
                          onClick={() =>
                            window.open(propertyData?.instagram_url, "_blank")
                          }
                        >
                          <InstagramIcon
                            sx={{ color: "#3f769f", fontSize: "40px" }}
                          />
                        </IconButton>

                        <IconButton
                          sx={{
                            backgroundColor: "rgba(128, 128, 255, 0.1)",
                            "&:hover": {
                              backgroundColor: "rgba(128, 128, 255, 0.2)",
                            },
                          }}
                          onClick={() =>
                            window.open(propertyData?.whatsapp_url, "_blank")
                          }
                        >
                          <WhatsAppIcon
                            sx={{ color: "#3f769f", fontSize: "40px" }}
                          />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                  <Box
                    // border={2}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      marginTop: "50px",
                    }}
                  >
                    <Box>
                      <Typography sx={{ fontSize: "25px", fontWeight: "600" }}>
                        Partners
                      </Typography>
                    </Box>
                    <Box sx={{ padding: "21px 0px" }}>
                      {combinedData.partnerData.map((person, index) => (
                        <Box
                          sx={{
                            display: "flex",
                            gap: "20px",
                            paddingBottom: "25px",
                          }}
                          key={index}
                        >
                          <Box>
                            <Avatar
                              alt={person.name}
                              src={person.avatar}
                              sx={{ width: 56, height: 56 }}
                            />
                          </Box>
                          <Box
                            sx={{ display: "flex", flexDirection: "column" }}
                          >
                            <Typography sx={{ fontWeight: "bold" }}>
                              {person.name}
                            </Typography>
                            <Typography>{person.date}</Typography>
                            <Rating
                              name="read-only"
                              value={person.rating}
                              readOnly
                            />
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      marginTop: "50px",
                      // padding: "30px",
                      // background: "linear-gradient(135deg, #f3f4f6, #e5e7eb)",
                      borderRadius: "12px",
                      // boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    {/* Title */}
                    <Box>
                      <Typography sx={{ fontSize: "25px", fontWeight: "600" }}>
                        Documents
                      </Typography>
                    </Box>

                    {/* Document Cards */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "20px",
                        marginTop: "20px",
                      }}
                    >
                      {documentData.map((doc, index) => (
                        <Card
                          key={index}
                          sx={{
                            border: "3px solid #6e76e5",
                            // background: `linear-gradient(135deg, rgba(110, 118, 229, 0.2), rgba(110, 118, 229, 0.1))`,
                            boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.15)",
                            borderRadius: "16px",
                            display: "flex",
                            alignItems: "center",
                            padding: "20px",
                            transition:
                              "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                            "&:hover": {
                              transform: "scale(1.05)",
                              boxShadow: "0px 12px 24px rgba(0, 0, 0, 0.2)",
                            },
                          }}
                        >
                          <CardContent
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                            }}
                          >
                            {/* PDF Icon */}
                            <PictureAsPdfIcon
                              sx={{ fontSize: 50, color: "#D32F2F" }}
                            />

                            {/* Document Details */}
                            <Box>
                              <Typography
                                variant="body1"
                                sx={{
                                  fontSize: "18px",
                                  fontWeight: "600",
                                  color: "#444",
                                  marginBottom: "5px",
                                }}
                              >
                                {getDocumentName(doc)}
                              </Typography>
                              {/* Button Actions */}
                              <Box sx={{ display: "flex", gap: 2 }}>
                                <Button
                                  variant="contained"
                                  startIcon={<VisibilityIcon />}
                                  sx={{
                                    bgcolor: "#6E76E5",
                                    "&:hover": { bgcolor: "#5a65c8" },
                                  }}
                                  onClick={() => handlePreview(doc)}
                                >
                                  View
                                </Button>
                                <Button
                                  variant="contained"
                                  startIcon={<DownloadIcon />}
                                  sx={{
                                    bgcolor: "#6E76E5",
                                    "&:hover": { bgcolor: "#5a65c8" },
                                  }}
                                  onClick={() => handleDownload(doc)}
                                >
                                  Download
                                </Button>
                              </Box>
                            </Box>
                          </CardContent>
                        </Card>
                      ))}
                    </Box>

                    {/* Document Preview Modal */}
                    <Dialog
                      open={open}
                      onClose={handleClose}
                      maxWidth="md"
                      fullWidth
                    >
                      <DialogTitle sx={{ fontWeight: "600", color: "#333" }}>
                        Document Preview
                        <IconButton
                          onClick={handleClose}
                          sx={{
                            position: "absolute",
                            right: 10,
                            top: 10,
                            color: "#666",
                            "&:hover": { color: "#000" },
                          }}
                        >
                          <CloseIcon />
                        </IconButton>
                      </DialogTitle>
                      <DialogContent dividers>
                        {isPDF(selectedDoc) ? (
                          <iframe
                            src={selectedDoc}
                            title="Document Preview"
                            style={{
                              width: "100%",
                              height: "600px",
                              border: "none",
                            }}
                          />
                        ) : (
                          <img
                            src={selectedDoc}
                            alt="Document Preview"
                            style={{ width: "100%", height: "auto" }}
                          />
                        )}
                      </DialogContent>
                      <DialogActions>
                        <Button
                          variant="contained"
                          startIcon={<DownloadIcon />}
                          sx={{
                            bgcolor: "#6E76E5",
                            "&:hover": { bgcolor: "#5a65c8" },
                          }}
                          onClick={() => handleDownload(selectedDoc)}
                        >
                          Download
                        </Button>
                        <Button
                          onClick={handleClose}
                          variant="contained"
                          sx={{
                            bgcolor: "#6E76E5",
                            "&:hover": { bgcolor: "#5a65c8" },
                          }}
                        >
                          Close
                        </Button>
                      </DialogActions>
                    </Dialog>
                  </Box>
                  {/* Plan Section Code Start here */}
                  <Box
                    sx={{
                      backgroundColor: "white",
                      borderRadius: "10px",
                      padding: "20px",
                      boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{ fontSize: "25px", fontWeight: "600" }}
                    >
                      Plans
                    </Typography>

                    {planData.length > 0 ? (
                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        {planData.map((plan, index) => (
                          <Box
                            key={index}
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              padding: "10px",
                              backgroundColor: "#F9F9F9",
                              borderRadius: "8px",
                              marginBottom: "10px",
                              boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                            }}
                          >
                            {/* Plan Icon and Name */}
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <PictureAsPdfIcon
                                sx={{ color: "#6E76E5", marginRight: "10px" }}
                              />
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: "500" }}
                              >
                                {plan.name}
                              </Typography>
                            </Box>

                            {/* Action Buttons */}
                            <Box>
                              <IconButton
                                onClick={() => handlePlanPreview(plan)}
                                sx={{ color: "#6E76E5" }}
                              >
                                <VisibilityIcon />
                              </IconButton>
                              <IconButton
                                onClick={() => handlePlanDownload(plan.path)}
                                sx={{ color: "#6E76E5" }}
                              >
                                <DownloadIcon />
                              </IconButton>
                            </Box>
                          </Box>
                        ))}
                      </Box>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        No plans available
                      </Typography>
                    )}

                    {/* Preview Modal for Plans */}
                    <Dialog
                      open={openPlan}
                      onClose={handlePlanClose}
                      maxWidth="md"
                      fullWidth
                    >
                      <DialogTitle>
                        Plan Preview - {selectedPlan.name}
                        <IconButton
                          onClick={handlePlanClose}
                          sx={{
                            position: "absolute",
                            right: 8,
                            top: 8,
                            color: (theme) => theme.palette.grey[500],
                          }}
                        >
                          <CloseIcon />
                        </IconButton>
                      </DialogTitle>
                      <DialogContent dividers>
                        {isPDF(selectedPlan.path) ? (
                          <iframe
                            src={selectedPlan.path}
                            title="Plan Preview"
                            style={{
                              width: "100%",
                              height: "600px",
                              border: "none",
                            }}
                          />
                        ) : (
                          <img
                            src={selectedPlan.path}
                            alt="Plan Preview"
                            style={{ width: "100%", height: "auto" }}
                          />
                        )}
                      </DialogContent>
                      <DialogActions>
                        <Button
                          variant="contained"
                          startIcon={<DownloadIcon />}
                          sx={{
                            bgcolor: "#6E76E5",
                            "&:hover": { bgcolor: "#5a65c8" },
                          }}
                          onClick={() => handlePlanDownload(selectedPlan.path)}
                        >
                          Download
                        </Button>
                        <Button
                          onClick={handlePlanClose}
                          variant="contained"
                          sx={{
                            bgcolor: "#6E76E5",
                            "&:hover": { bgcolor: "#5a65c8" },
                          }}
                        >
                          Close
                        </Button>
                      </DialogActions>
                    </Dialog>
                  </Box>
                  {/* Plan Section Code End here */}
                </Box>
                <Box
                  sx={{
                    width: "60%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Box sx={{}}>
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{ fontSize: "25px", fontWeight: "600" }}
                    >
                      Description
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{ textAlign: "justify" }}
                    >
                      {propertyData ? propertyData.description : ""}
                    </Typography>
                  </Box>

                  {/* Gallery Section code starts here */}
                  <Box sx={{ paddingTop: "40px" }}>
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{ fontSize: "25px", fontWeight: "600" }}
                    >
                      Gallery
                    </Typography>
                    {propertyData?.gallery ? (
                      <Box sx={{ paddingTop: "30px", position: "relative" }}>
                        <Swiper
                          onSwiper={setSwiperInstance}
                          spaceBetween={10}
                          slidesPerView={2}
                          loop={true}
                          style={{ width: "100%", height: "auto" }}
                        >
                          {propertyData.gallery.map((image, index) => (
                            <SwiperSlide key={index}>
                              <Box
                                component="img"
                                src={image} // Use image URL from gallery
                                alt={`Gallery image ${index + 1}`}
                                sx={{
                                  width: "100%",
                                  height: "300px", // Adjust height as needed
                                  objectFit: "cover",
                                  borderRadius: "10px",
                                }}
                              />
                            </SwiperSlide>
                          ))}
                        </Swiper>

                        <button
                          style={{
                            position: "absolute",
                            left: 0,
                            top: "50%",
                            transform: "translateY(-50%)",
                            background: "rgba(0, 0, 0, 0.5)",
                            color: "white",
                            border: "none",
                            padding: "10px",
                            zIndex: 10,
                            cursor: "pointer",
                          }}
                          onClick={handlePrevious}
                        >
                          <ArrowBackIosIcon />
                        </button>

                        <button
                          style={{
                            position: "absolute",
                            right: 0,
                            top: "50%",
                            transform: "translateY(-50%)",
                            background: "rgba(0, 0, 0, 0.5)",
                            color: "white",
                            border: "none",
                            padding: "10px",
                            zIndex: 10,
                            cursor: "pointer",
                          }}
                          onClick={handleNext}
                        >
                          <ArrowForwardIosIcon />
                        </button>
                      </Box>
                    ) : (
                      <Typography variant="body1">
                        No images available
                      </Typography>
                    )}
                  </Box>
                  {/* Gallery Section code ends here */}

                  {/* Location Section code starts here */}
                  <Box sx={{ paddingTop: "35px" }}>
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{ fontSize: "25px", fontWeight: "600" }}
                    >
                      Location
                    </Typography>
                    <Box sx={{ width: "100%", height: "400px" }}>
                      {/* Map Section */}
                      <Box item sx={{ width: "100%" }}>
                        <Box
                          sx={{
                            padding: "20px",
                            backgroundColor: "white",
                            borderRadius: "10px",
                            height: "360px",
                          }}
                        >
                          <MapContainer
                            center={
                              propertyData
                                ? propertyData.coordinates
                                : [19.076, 72.8777]
                            }
                            zoom={7}
                            style={{ height: "100%", width: "100%" }}
                          >
                            <TileLayer
                              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                              attribution="&copy; OpenStreetMap contributors"
                            />
                            {propertyData && propertyData.coordinates && (
                              <Marker position={propertyData.coordinates}>
                                <Popup>
                                  <b>{propertyData.title}</b>
                                  <br />
                                  {propertyData.location}
                                </Popup>
                              </Marker>
                            )}
                          </MapContainer>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{ paddingTop: "40px" }}>
                    <Typography
                      variant="h5"
                      gutterBottom
                      sx={{ fontSize: "25px", fontWeight: "600" }}
                    >
                      Features
                    </Typography>
                    <Box display="flex" flexWrap="wrap">
                      {propertyData?.accessibilityFeatures.map(
                        (feature, index) => (
                          <Box
                            key={index}
                            display="flex"
                            alignItems="center"
                            width={{ xs: "100%", sm: "50%", md: "33%" }}
                            mb={2}
                          >
                            <CheckCircleIcon
                              style={{
                                color: "green",
                                marginRight: 8,
                                fontSize: "2rem",
                              }}
                            />
                            <Typography
                              sx={{ fontSize: "17px", fontWeight: "500" }}
                            >
                              {propertyData?.accessibilityFeatures[index]}
                            </Typography>
                          </Box>
                        )
                      )}
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </DashboardLayout>
    </>
  );
};

export default PropertyOverview;