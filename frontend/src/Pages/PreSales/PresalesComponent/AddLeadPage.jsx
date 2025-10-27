import { Grow, IconButton, TextField, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import React, { useEffect, useState } from "react";
import CloseTwoToneIcon from "@mui/icons-material/CloseTwoTone";
import { Box, Stack } from "@mui/system";
// import { City, Country, State } from "country-state-city";
import Selector from "./Selector";
import { add, set } from "date-fns";
import API from "../../../call_api/BaseURL";
import LeadAddedSuccessPage from "./LeadAddedSuccessPage";
import useLeadPagination from "./hooks/useLeadPagination";
import { userInfo } from "../../../common_component/CurrentUserDetails";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";
import { useFinalDataContext } from "./preSales_Context/FinalDataContext";
import EastIcon from "@mui/icons-material/East";
import DashboardLayout from "../../../component/DashboardLayout";
import { useNavigate } from "react-router-dom";
import AddNewLeadLottie from "./AddNewLeadLootie";
import { useWidthContext } from "../../../context/widthContext";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Grow in="true" direction="up" ref={ref} {...props} />;
});

const AddNewLeadPage = () => {
  const [resultData, setResultData] = useState({
    lname: "",
    lemail: "",
    contactNo: "",
    otherDetails: "",
    country: "",
    state: "",
    city: "",
  });
  let countryData = [];
  const [stateData, setStateData] = useState();
  const [cityData, setCityData] = useState();
  const [country, setCountry] = useState();
  const [state, setState] = useState();
  const [city, setCity] = useState();
  const [propertyType, setPropertyType] = useState("");
  const [propertyCategory, setPropertyCategory] = useState("");
  const [propertyFurnished, setPropertyFurnished] = useState("");
  const [propertyFacing, setPropertyFacing] = useState("");
  const [statusOptions, setStatusOptions] = useState([]);
  const [propertyOptions, setPropertyOptions] = useState([]);
  const [propertyTypeOptions, setPropertyTypeOptions] = useState([]);
  const [propertyCategoryOptions, setPropertyCategoryOptions] = useState([]);
  const [propertyFurnishedOptions, setPropertyFurnishedOptions] = useState([]);
  const [propertyFacingOptions, setPropertyFacingOptions] = useState([]);
  const [assignedOptions, setAssignedOptions] = useState([]);
  const [sourceOptions, setSourceOptions] = useState([]);
  const [configurationOptions, setConfigurationOptions] = useState([]);
  const [status, setStatus] = useState(statusOptions[0]);
  const [property, setProperty] = useState(propertyOptions[0]);
  const [assigned, setAssigned] = useState(assignedOptions[0]);
  const [source, setSource] = useState(sourceOptions[0]);
  const [configuration, setConfiguration] = useState([configurationOptions[0]]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { changePage, currentPage, resetPage } = useFinalDataContext();
  const [newFieldOptions, setNewFieldOptions] = React.useState([]);
  const [newField, setNewField] = React.useState([]);
  const { screenWidth } = useWidthContext();

  useEffect(() => {
    stateData && setState(stateData[0]);
  }, [stateData]);

  useEffect(() => {
    cityData && setCity(cityData[0]);
  }, [cityData]);

  const handleInputFieldChange = (e) => {
    setResultData({ ...resultData, [e.target.id]: e.target.value });
  };

 const handleSubmit = async (e) => {
   setLoading(true);
   e.preventDefault(); // Prevent default form submission behavior

   // Prepare the form data
   let formData = {};

   if (!resultData.lname) {
     toast.error("Name is required");
     setLoading(false);
     return;
   } else {
     formData.name = resultData.lname;
   }

   // const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
   if (resultData.lemail) {
     //   toast.error("Email is required");
     //   setLoading(false);
     //   return;
     // } else if (!emailRegex.test(resultData.lemail)) {
     //   toast.error("Invalid email format");
     //   setLoading(false);
     //   return;
     // } else {
     formData.email = resultData.lemail;
   }

   const mobileRegex = /^[6-9]\d{9}$/;
   if (!resultData.contactNo) {
     toast.error("Contact number is required");
     setLoading(false);
     return;
   } else if (!mobileRegex.test(resultData.contactNo)) {
     toast.error(
       "Invalid mobile number format. Please enter a 10-digit number starting with 6-9"
     );
     setLoading(false);
     return;
   } else {
     formData.contact = resultData.contactNo;
   }

   if (country) {
     //   toast.error("Country is required");
     //   setLoading(false);
     //   return;
     // } else {
     formData.country = country.name;
   }

   if (state) {
     //   toast.error("State is required");
     //   setLoading(false);
     //   return;
     // } else {
     formData.state = state.name;
   }

   if (city) {
     //   toast.error("City is required");
     //   setLoading(false);
     //   return;
     // } else {
     formData.city = city.name;
   }

   if (status) {
     //   toast.error("Status is required");
     //   setLoading(false);
     //   return;
     // } else {
     formData.status = status.name;
   } else {
     formData.status = "New Lead";
   }

   if (property) {
     formData.property = property.name;
   }

   if (!assigned) {
     toast.error("Assigned To is required");
     setLoading(false);
     return;
   } else {
     formData.assigned_to_id = assigned.id;
   }

   if (source) {
     //   toast.error("Source is required");
     //   setLoading(false);
     //   return;
     // } else {
     formData.source = source.name;
   }
   if (configuration) {
     formData.configuration = configuration.name;
   }

   if (resultData.otherDetails.length > 0) {
     formData.otherDetails = resultData.otherDetails;
   }

   if (newField) {
     formData = { ...formData, ...newField };
   }

   console.log("Form data:", formData);

   try {
     // Make the API call
     const response = await fetch(API.addLead, {
       method: "POST",
       headers: {
         "Content-Type": "application/json",
       },
       body: JSON.stringify(formData), // Serialize the form data to JSON
     });

     // Check if the response is successful (status 200-299)
     if (!response.ok) {
       throw new Error(`HTTP error! status: ${response.status}`);
     }
     const data = await response.json();
     console.log("Response:", data);

     if (data.status === false) {
       toast.error(
         data.data.errors[0] || "An error occurred. Please try again."
       );
       setLoading(false);
     } else {
       setIsSubmitted(true);
       setTimeout(() => {
         handleClose();
       }, 4000);
     }
   } catch (error) {
     console.error("Error during form submission:", error);
     toast.error("An error occurred. Please try again.");
   } finally {
     setTimeout(() => {
       setIsSubmitted(false);
       setLoading(false);
     }, 4000);
     // changePage(currentPage);
     resetPage(1);
   }
 };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(API.getLeadFormFeilds, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        const data = result.data;

        // console.log("Hurray Property options received : ", propertyOptions);
        setAssignedOptions(data.assignedOptions);
        setPropertyOptions(data.propertyOptions);
        setStatusOptions(data.statusOptions);
        setConfigurationOptions(data.configurationOptions);
        setSourceOptions(data.sourceOptions);
        setNewFieldOptions(data.newFields);

        if (JSON.parse(userInfo).department !== "Admin") {
          const currentAssignedTo = data.assignedOptions.filter((item) => {
            return parseInt(item.id) === parseInt(JSON.parse(userInfo).emp_id)
              ? item
              : null;
          });
          console.log("Current Assigned To: ", currentAssignedTo);
          setAssigned(currentAssignedTo[0]);
        }
        // setNewField(
        //   data.newFields.reduce((acc, field) => {
        //     acc[field.name] = ""; // Initialize all fields with an empty string
        //     return acc;
        //   }, {})
        // );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []); // Dependency array ensures this runs when `open` changes

  // console.log("This is your property options : ", source);

  const handleNewFieldChange = (e) => {
    const { name, value } = e.target;
    setNewField((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <DashboardLayout>
      {isSubmitted ? (
        <LeadAddedSuccessPage />
      ) : (
        <Box borderRadius={"10px"}>
          <Box
            bgcolor={"#FFFFFF"}
            // mr={"3px"}
            padding={2}
            //   borderRadius={"10px"}
            position={"sticky"} // Make the box fixed
            left={0}
            right={0}
            top={-10} // 0; /* Stick to the top of the container */
            z-index={10} /* Ensure it stays above other content */
            boxShadow="rgba(0, 0, 0, 0.4) 0px 2px 4px, hsla(0, 0.00%, 0.00%, 0.30) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset"
            sx={{
              marginTop: { xs: 0, sm: -1.5 },
              background: "rgba(255, 255, 255, 0.2)", // Semi-transparent background
              backdropFilter: "blur(10px)", // Blur effect
              WebkitBackdropFilter: "blur(10px)", // Safari support
              border: "1px solid rgba(255, 255, 255, 0.3)", // Subtle white border
              borderRadius: "12px", // Rounded corners
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", // Soft shadow for depth
              padding: "10px 20px",
              zIndex: 10,
              borderTop: "8px solid #6E76E5",
              mb: 1.5,
              bgcolor: "white",
            }}
            border={2}
          >
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              // border={2}
              alignContent={"center"}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "16px", sm: "19px" },
                    fontWeight: "600",
                    color: "#000",
                  }}
                >
                  Add Lead
                </Typography>
                <Typography
                  fontSize={"14px"}
                  sx={{ fontSize: { xs: "12px", sm: "14px" } }}
                  fontWeight={"600"}
                  color={"#858585"}
                >
                  Track your lead additions to boost your sales performance
                </Typography>
              </Box>
            </Stack>
          </Box>
          <Box
            padding={2}
            bgcolor={"white"}
            borderRadius={"15px"}
            border={"0.5px solid #6E76E5"}
            borderTop={"8px solid #6E76E5"}
          >
            <Box
              display={"flex"}
              justifyContent={{ xs: "center", sm: "start" }}
              flexWrap={"wrap"}
              gap={1.8}
            >
              <Box
                //   border={2}
                width={"100%"}
                paddingY={0}
                display={"flex"}
                gap={1.5}
                alignItems={"center"}
              >
                <Box padding={0} border={"2px solid #6E76E5 "} borderRadius={2}>
                  <AddNewLeadLottie
                    width={"40px"}
                    height={"40px"}
                    src={
                      "https://lottie.host/fd8523bc-fee5-4b06-9054-2e97b84bcc63/mHfmxYdK9H.lottie"
                    }
                  />
                </Box>
                <Typography fontWeight={"600"} fontSize={"18px"}>
                  {" "}
                  Lead Details
                </Typography>
              </Box>
              <hr color="lightgrey" size="0.5" width={"100%"} />
              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Name<sup style={{ color: "red" }}>*</sup>
                </Typography>
                <TextField
                  id="lname"
                  variant="outlined"
                  placeholder="Enter Name"
                  required
                  onChange={handleInputFieldChange}
                  size="small"
                  sx={{
                    width: "100%",

                    // backgroundColor: "#f0f0f0",
                    // borderRadius: "10px",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                    },
                  }}
                  error={
                    resultData.lname &&
                    !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(resultData.lname)
                  }
                  helperText={
                    resultData.lname &&
                    !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(resultData.lname)
                      ? "Please enter a valid name"
                      : null
                  }
                />
              </Stack>
              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Contact Number<sup style={{ color: "red" }}>*</sup>
                </Typography>
                <TextField
                  id="contactNo"
                  variant="outlined"
                  placeholder="Enter Contact Number"
                  onChange={handleInputFieldChange}
                  size="small"
                  required
                  sx={{
                    width: "100%",
                    // backgroundColor: "#f0f0f0",

                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                    },
                  }}
                  error={
                    resultData.contactNo &&
                    !/^\d{10}$/.test(resultData.contactNo)
                  }
                  helperText={
                    resultData.contactNo &&
                    !/^\d{10}$/.test(resultData.contactNo)
                      ? "Please enter a valid 10-digit contact number"
                      : null
                  }
                />
              </Stack>
              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Email Id
                </Typography>
                <TextField
                  id="lemail"
                  variant="outlined"
                  placeholder="Enter Email Id"
                  onChange={handleInputFieldChange}
                  size="small"
                  required
                  sx={{
                    width: "100%",
                    // backgroundColor: "#f0f0f0",

                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                    },
                  }}
                  error={
                    resultData.lemail &&
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resultData.lemail)
                  }
                  helperText={
                    resultData.lemail &&
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resultData.lemail)
                      ? "Please enter a valid email address"
                      : null
                  }
                />
              </Stack>
              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Country
                </Typography>
                <TextField
                  id="country"
                  variant="outlined"
                  placeholder="Enter Country"
                  required
                  onChange={handleInputFieldChange}
                  value={resultData.country}
                  size="small"
                  sx={{
                    width: "100%",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                    },
                  }}
                  error={
                    resultData.country &&
                    !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(resultData.country)
                  }
                  helperText={
                    resultData.country &&
                    !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(resultData.country)
                      ? "Please enter a valid country"
                      : null
                  }
                />
              </Stack>

              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  State
                </Typography>
                <TextField
                  id="state"
                  variant="outlined"
                  placeholder="Enter State"
                  required
                  onChange={handleInputFieldChange}
                  size="small"
                  value={resultData.state}
                  sx={{
                    width: "100%",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                    },
                  }}
                  error={
                    resultData.state &&
                    !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(resultData.state)
                  }
                  helperText={
                    resultData.state &&
                    !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(resultData.state)
                      ? "Please enter a valid state"
                      : null
                  }
                />
              </Stack>

              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  City
                </Typography>
                <TextField
                  id="city"
                  variant="outlined"
                  placeholder="Enter City"
                  required
                  onChange={handleInputFieldChange}
                  size="small"
                  value={resultData.city}
                  sx={{
                    width: "100%",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                    },
                  }}
                  error={
                    resultData.city &&
                    !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(resultData.city)
                  }
                  helperText={
                    resultData.city &&
                    !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(resultData.city)
                      ? "Please enter a valid city"
                      : null
                  }
                />
              </Stack>

              <Box
                //   border={2}
                width={"100%"}
                paddingY={0}
                display={"flex"}
                gap={1.5}
                alignItems={"center"}
                mt={2}
              >
                <Box padding={0} border={"2px solid #6E76E5 "} borderRadius={2}>
                  <AddNewLeadLottie
                    width={"40px"}
                    height={"40px"}
                    src={
                      "https://lottie.host/1db49c4a-d8ef-48fb-8957-027e5f966c44/GMZceinJ7y.lottie"
                    }
                  />
                </Box>
                <Typography fontWeight={"600"} fontSize={"18px"}>
                  Interested Project
                </Typography>
              </Box>
              <hr color="lightgrey" size="0.5" width={"100%"} />
              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Property
                </Typography>
                <Selector
                  data={propertyOptions}
                  selected={property}
                  setSelected={setProperty}
                  placeholder={"Select Property"}
                />
              </Stack>
              {/* <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Property Type
                </Typography>
                <Selector
                  data={propertyTypeOptions}
                  selected={propertyType}
                  setSelected={setPropertyType}
                  placeholder={"Select Property Type"}
                />
              </Stack> */}
              {/* <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Property Category
                </Typography>
                <Selector
                  data={propertyCategoryOptions}
                  selected={propertyCategory}
                  setSelected={setPropertyCategory}
                  placeholder={"Select Property Category"}
                />
              </Stack> */}
              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Configuration
                </Typography>
                <Selector
                  data={configurationOptions}
                  selected={configuration}
                  setSelected={setConfiguration}
                  placeholder={"Select Configuration"}
                />
              </Stack>

              {/* <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Facing
                </Typography>
                <Selector
                  data={propertyFacingOptions}
                  selected={propertyFacing}
                  setSelected={setPropertyFacing}
                  placeholder={"Select Property Type"}
                />
              </Stack> */}

              <Box
                //   border={2}
                width={"100%"}
                paddingY={0}
                display={"flex"}
                gap={1.5}
                alignItems={"center"}
                mt={2}
              >
                <Box padding={0} border={"2px solid #6E76E5 "} borderRadius={2}>
                  <AddNewLeadLottie
                    width={"40px"}
                    height={"40px"}
                    src={
                      "https://lottie.host/a750f176-cb86-42fb-af63-596a1437aac8/ElLPxpirAk.lottie"
                    }
                  />
                </Box>
                <Typography fontWeight={"600"} fontSize={"18px"}>
                  Other Details
                </Typography>
              </Box>
              <hr color="lightgrey" size="0.5" width={"100%"} />
              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Status
                </Typography>
                <Selector
                  data={statusOptions}
                  selected={status}
                  setSelected={setStatus}
                  placeholder={"Select Status"}
                />
              </Stack>

              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Assigned To <sup style={{ color: "red" }}>*</sup>
                </Typography>
                <Selector
                  data={assignedOptions}
                  selected={assigned}
                  setSelected={setAssigned}
                  placeholder={"Select Assigned To"}
                />
              </Stack>

              <Stack width={{ xs: "98%", sm: "32%" }}>
                <Typography fontWeight={"600"} mb={"0.5rem"}>
                  Source
                </Typography>
                <Selector
                  data={sourceOptions}
                  selected={source}
                  setSelected={setSource}
                  placeholder={"Select Source"}
                />
              </Stack>
              {source && source.name === "Other" ? (
                <Stack width={{ xs: "98%", sm: "32%" }}>
                  <Typography fontWeight={"600"} mb={"0.7rem"}>
                    {source && source.name === "Broker"
                      ? "Broker Name"
                      : "Other Source Name"}
                  </Typography>
                  <TextField
                    id="otherDetails"
                    variant="outlined"
                    placeholder={
                      source && source.name === "Broker"
                        ? "Enter Broker Name"
                        : "Enter Other Source"
                    }
                    onChange={handleInputFieldChange}
                    size="small"
                    required
                    sx={{
                      width: "100%",
                      // backgroundColor: "#f0f0f0",
                      borderRadius: 5,
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "&:hover fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#6E76E5",
                        },
                      },
                    }}
                  />
                </Stack>
              ) : null}

              {newFieldOptions.length > 0 &&
                newFieldOptions.map((field) => (
                  <Stack width={{ xs: "98%", sm: "32%" }} key={field.name}>
                    <Typography
                      fontWeight={"600"}
                      mb={"0.5rem"}
                      textTransform={"capitalize"}
                    >
                      {field.name}
                      {field.required && <sup style={{ color: "red" }}>*</sup>}
                    </Typography>
                    <TextField
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      value={newField[field.name]}
                      onChange={handleNewFieldChange}
                      variant="outlined"
                      placeholder={`Enter ${field.name}`}
                      required
                      size="small"
                      sx={{
                        width: "100%",
                        // backgroundColor: "#f0f0f0",
                        // borderRadius: "10px",
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "8px",
                          "& fieldset": {
                            borderColor: "#6E76E5",
                          },
                          "&:hover fieldset": {
                            borderColor: "#6E76E5",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#6E76E5",
                          },
                        },
                      }}
                    />
                  </Stack>
                ))}
            </Box>
            {loading ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  marginBottom: "2rem",
                }}
              >
                <PropagateLoader color="#6E76E5" />
              </Box>
            ) : (
              <Box
                sx={{ justifyContent: "center", my: "2rem", display: "flex" }}
              >
                {screenWidth > 480 ? (
                  <Button
                    variant="contained"
                    onClick={handleSubmit}
                    sx={{
                      width: { xs: "90%", sm: "22%" },
                      borderRadius: "10px",
                      boxShadow:
                        "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
                      // marginTop: "1rem",
                      bgcolor: "#6E76E5",
                    }}
                  >
                    Add lead
                  </Button>
                ) : (
                  <Stack
                    gap={1}
                    width={"91%"}
                    // border={2}
                    position={"fixed"}
                    bottom={0}
                    left={0}
                    right={0}
                    padding={2}
                    bgcolor={"white"}
                    flexDirection={"row"}
                    justifyContent={"end"}
                    // borderTop={"2px solid #6E76E5"}
                    boxShadow="rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset"
                  >
                    <Button
                      variant="contained"
                      onClick={handleSubmit}
                      sx={{
                        width: "30%",
                        borderRadius: "10px",
                        boxShadow:
                          "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
                        // marginTop: "1rem",
                        bgcolor: "#6E76E5",
                        fontSize:"10px"
                      }}
                    >
                      Add lead
                    </Button>
                  </Stack>
                )}
              </Box>
            )}
          </Box>
        </Box>
      )}
    </DashboardLayout>
  );
};

export default AddNewLeadPage;
