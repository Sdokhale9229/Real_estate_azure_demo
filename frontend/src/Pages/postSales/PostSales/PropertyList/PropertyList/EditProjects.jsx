import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  IconButton,
  Stack,
  InputAdornment,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { styled } from "@mui/system";
import UploadIcon from "@mui/icons-material/Upload";
import uniqid from "uniqid";
import DashboardLayout from "../../../../../component/DashboardLayout";
import properties from "../../constant/properties";
import { useEditContext } from "../../context/EditContext";
import API from "../../../../../call_api/BaseURL";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import DoneIcon from "@mui/icons-material/Done";
import NoDataAvailable from "../../../../PreSales/PresalesComponent/NoDataAvailable";
import { PropagateLoader } from "react-spinners";
import Slider from "@mui/material/Slider";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import toast from "react-hot-toast";
import DeleteIcon from "@mui/icons-material/Delete";

function valuetext(value) {
  return `${value}°C`;
}

const LocationTooltip = styled(Tooltip)(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#f50057", // Customize background color
    color: "white", // Text color
    fontSize: "12px", // Tooltip font size
    borderRadius: "0 0 10px 10px", // Location pin shape
    width: "fit-content",
    padding: "8px",
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: "#f50057",
  },
}));

function ValueLabelComponent(props) {
  const { children, open, value } = props;

  return (
    <LocationTooltip open={open} arrow title={value.toString()}>
      {children}
    </LocationTooltip>
  );
}

const minDistance = 10;

const EditProjects = () => {
  const { edit, setEdit } = useEditContext();
  // console.log("this is through the edit projects context the id-", edit);
  const [buildingData, setBuildingData] = useState({
    name: edit.title,
    description: edit.description,
    photo: edit.cover,
    building: [],
  });
  const [coverPhotoFormData, setCoverPhotoFormData] = useState(new FormData());
  const [uploadedCoverPhotoFileNames, setUploadedCoverPhotoFileNames] =
    useState([]);
  const [coverPhotoFileErrors, setCoverPhotoFileErrors] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [formValues, setFormValues] = useState({
    propertyName: "",
    description: "",
    address: "",
    totalSquareFoot: "",
    parking: "Yes",
    propertyCategory: "",
    propertyType: "",
    yearBuilt: "",
    ownerName: "",
    mobileNumber: "",
    amenities: [],
    coverPhoto: null,
    gallery: [],
    profilePicture: null,
  });
  const [newPropertyOption, setNewPropertyCategoryOption] = useState([]);
  const [newOverviewOption, setNewPropertyTypeOption] = useState([]);
  const [newAminityOption, setNewAminityOption] = useState([]);
  const [value1, setValue1] = React.useState([10000000, 50000000]);
  const [value2, setValue2] = React.useState([5000000, 1000000]);
  // NEW FIELDS - Add these state variables
  const [projectStatus, setProjectStatus] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [plans, setPlans] = useState([]);

  const handleChange1 = (event, newValue, activeThumb) => {
    if (!Array.isArray(newValue)) {
      return;
    }

    if (activeThumb === 0) {
      setValue1([Math.min(newValue[0], value1[1] - minDistance), value1[1]]);
    } else {
      setValue1([value1[0], Math.max(newValue[1], value1[0] + minDistance)]);
    }
  };

  const handleAmenitiesChange = (e) => {
    const { value } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      amenities: prevValues.amenities.includes(value)
        ? prevValues.amenities.filter((amenity) => amenity !== value)
        : [...prevValues.amenities, value],
    }));
  };

  const handleChange2 = (event, newValue, activeThumb) => {
    if (!Array.isArray(newValue)) {
      return;
    }

    if (newValue[1] - newValue[0] < minDistance) {
      if (activeThumb === 0) {
        const clamped = Math.min(newValue[0], 100 - minDistance);
        setValue2([clamped, clamped + minDistance]);
      } else {
        const clamped = Math.max(newValue[1], minDistance);
        setValue2([clamped - minDistance, clamped]);
      }
    } else {
      setValue2(newValue);
    }
  };

  const handleInputChange = (index, event) => {
    const inputValue = event;
    const updatedValue = [...value1];
    updatedValue[index] = inputValue === "" ? "" : Number(inputValue);
    // console.log(updatedValue);
    setValue1(updatedValue); // Update the state with the new input value
  };

  const handleBlur = () => {
    let updatedValue = [...value1];
    // Ensure values are within the slider's range
    if (updatedValue[0] < 0) updatedValue[0] = 0;
    if (updatedValue[1] > 100000000) updatedValue[1] = 100000000;
    // Ensure min is not greater than max
    if (updatedValue[0] > updatedValue[1]) updatedValue[0] = updatedValue[1];
    setValue1(updatedValue);
  };

  const handleInputChange2 = (index, event) => {
    const inputValue = event;
    const updatedValue = [...value2];
    updatedValue[index] = inputValue === "" ? "" : Number(inputValue);
    // console.log(updatedValue);
    setValue2(updatedValue); // Update the state with the new input value
  };

  const handleBlur2 = () => {
    let updatedValue = [...value2];
    // Ensure values are within the slider's range
    if (updatedValue[0] < 0) updatedValue[0] = 0;
    if (updatedValue[1] > 10000000) updatedValue[1] = 10000000;
    // Ensure min is not greater than max
    if (updatedValue[0] > updatedValue[1]) updatedValue[0] = updatedValue[1];
    setValue2(updatedValue);
  };

  // NEW: Handle Plan Upload
  const handlePlanUpload = async (event) => {
    const files = event.target.files;
    const newPlans = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Validate file type
      if (!allowedPlanTypes.includes(file.type)) {
        toast.error(`${file.name} is not a valid PDF file.`);
        continue;
      }

      // Convert file to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        newPlans.push({
          name: file.name.replace(".pdf", ""),
          file: base64String,
        });

        // Update state when all files are processed
        if (newPlans.length === files.length) {
          setPlans((prevPlans) => [...prevPlans, ...newPlans]);
          toast.success(`${files.length} plan(s) uploaded successfully`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // NEW: Remove Plan
  const handleRemovePlan = (index) => {
    setPlans((prevPlans) => prevPlans.filter((_, i) => i !== index));
    toast.success("Plan removed successfully");
  };

  // Constants for validation
  const maxFiles = 5; // Maximum number of files
  const minFiles = 3; // Minimum number of files
  const minFileSize = 100 * 1024; // Minimum file size (100KB)
  const maxFileSize = 5 * 1024 * 1024; // Maximum file size (5MB)
  const allowedTypes = ["image/jpeg", "image/png", "image/gif"]; // Allowed MIME types
  const allowedPlanTypes = ["application/pdf"];

  // FormData created globally, to be used for appending fields

  const logFormData = (formData) => {
    for (let [key, value] of formData.entries()) {
      // console.log(key, value);
    }
  };

  const handleCoverPhotoFileUpload = async (event) => {
    const files = event.target.files;
    const newFileErrors = [];
    const validFiles = [];

    // Check for the minimum and maximum file count
    if (files.length < 1) {
      newFileErrors.push(`You must upload at least ${1} file(s).`);
    } else if (files.length > 1) {
      newFileErrors.push(`You can upload a maximum of ${1} files.`);
    } else {
      // Loop through files to apply size and type validation
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Check file type
        if (!allowedTypes.includes(file.type)) {
          newFileErrors.push(
            `${file.name} is not a valid image. Allowed formats: JPG, PNG, GIF.`
          );
        } else if (file.size < minFileSize) {
        }
        // Check minimum file size
        else if (file.size < minFileSize) {
          newFileErrors.push(
            `${file.name} is too small. Minimum size is 100KB.`
          );
        } else if (file.size > maxFileSize) {
        }
        // Check maximum file size
        else if (file.size > maxFileSize) {
          newFileErrors.push(`${file.name} is too large. Maximum size is 5MB.`);
        } else {
          // const image = new Image();
          // if (image.width !== 1366 && image.height !== 768) {
          //   newFileErrors.push(
          //     `${file.name} does not meet the required dimensions of 1366x768.`
          //   );
          // } else {
          //   validFiles.push({ file, index: i + 1 });
          // }
          validFiles.push({ file, index: i + 1 });
        }
      }
    }

    setCoverPhotoFileErrors(newFileErrors);

    if (validFiles.length > 0) {
      // Map to new names like gallery1.jpg, gallery2.png, etc.
      const newFileNames = validFiles.map(
        ({ index, file }) => `coverphoto${getExtension(file.name)}`
      );
      setUploadedCoverPhotoFileNames(newFileNames);

      // Create a new FormData instance and append the files
      const newFormData = new FormData();
      validFiles.forEach(({ index, file }) => {
        const newFileName = `coverphoto${getExtension(file.name)}`;
        const renamedFile = new File([file], newFileName, {
          type: file.type,
        });
        newFormData.append("coverphoto", renamedFile); // Append each valid file to FormData under the "gallery" key
      });

      // logFormData(newFormData);
      // Update the state with the new FormData

      setCoverPhotoFormData(newFormData);

      // Call the function to upload the files to the server
      // uploadFiles(newFormData);
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBuildingDetails = async () => {
      try {
        const response = await fetch(API.fetchBuildingDetails, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ property_id: edit.id }),
        }); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        // console.log("this is the building", data);
        setBuildingData({
          name: data.data.info.name,
          description: data.data.info.description,
          photo: data.data.info.photo,
          building: [...buildingData.building, ...data.data.info.wingList],
        });
        setFormValues({
          ownerName: data.data.info.ownerName,
          mobileNumber: data.data.info.mobileNumber,
          totalSquareFoot: data.data.info.sqft,
          propertyCategory: data.data.info.type,
          propertyType: data.data.info.category,
          amenities: data.data.info.amenities.split(", "),
        });
        setValue1([
          parseInt(data.data.info.costmin),
          parseInt(data.data.info.costmax),
        ]);
        setValue2([
          parseInt(data.data.info.areamin),
          parseInt(data.data.info.areamax),
        ]);
        setNewAminityOption([...data.data.options.amenitiesOptions]);
        setNewPropertyTypeOption([...data.data.options.typeOptions]);
        setNewPropertyCategoryOption([...data.data.options.categoryOptions]);
        if (data.data.info.project_status) {
          setProjectStatus(data.data.info.project_status);
        }

        // Set social media URLs if available
        if (data.data.info.facebook_url) {
          setFacebookUrl(data.data.info.facebook_url);
        }
        if (data.data.info.instagram_url) {
          setInstagramUrl(data.data.info.instagram_url);
        }
        if (data.data.info.whatsapp_url) {
          setWhatsappUrl(data.data.info.whatsapp_url);
        }

        // Set plans if available
        if (data.data.info.plans) {
          // If plans is a string, parse it
          if (typeof data.data.info.plans === "string") {
            try {
              const parsedPlans = JSON.parse(data.data.info.plans);
              if (Array.isArray(parsedPlans)) {
                setPlans(parsedPlans);
              }
            } catch (e) {
              console.error("Error parsing plans:", e);
            }
          }
          // If plans is already an array
          else if (Array.isArray(data.data.info.plans)) {
            setPlans(data.data.info.plans);
          }
        }
      } catch (error) {
        console.error("Error fetching building details:", error);
      }
    };

    fetchBuildingDetails();
  }, []);

  // console.log(formValues);
  // console.log(value2);
  const [file, setFile] = useState({ name: buildingData.photo });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleBuildingAdd = () => {
    // console.log("**********************");
    setBuildingData({
      ...buildingData,
      building: [
        ...buildingData.building,
        { id: uniqid(), wingName: "", floorsCount: 0, flatsCount: 0 },
      ],
    });
  };

  const handleDeleteBuilding = (id) => {
    setBuildingData({
      ...buildingData,
      building: [...buildingData.building.filter((item) => item.id !== id)],
    });
  };
  // console.log("Building Data After Setting : ", buildingData);

  const handleBBuildingInputChange = (id, field, value) => {
    setBuildingData({
      ...buildingData,
      building: [
        ...buildingData.building.map((item) =>
          item.id === id ? { ...item, [field]: value } : item
        ),
      ],
    });
  };

  const handleFormData = (e) => {
    setBuildingData({
      ...buildingData,
      [e.target.id]: e.target.value,
    });
  };

  const CustomButton = styled((props) => <Button {...props} size="small" />)(
    ({ theme, color, width }) => ({
      backgroundColor: color, // Adjust color to match your screenshot
      color: "white",
      "&:hover": {
        backgroundColor: "#7d6bc1",
      },
      // height: "50px",
      width: width,
      borderRadius: "10px",
      fontSize: "16px",
    })
  );

  const getExtension = (fileName) => {
    return fileName.substring(fileName.lastIndexOf("."));
  };

  const CancelButton = styled(Button)(({ theme }) => ({
    backgroundColor: "#FF3B3B",
    color: "#fff",
    "&:hover": {
      backgroundColor: "#cc3232",
    },
  }));

  // Function to check if an ID is a uniqid
  const isUniqid = (id) => {
    // A basic regex to check if it's a likely uniqid pattern (e.g., alphanumeric string)
    return /^[a-z0-9]{8,}$/.test(id); // Adjust the regex based on the expected length/structure
  };

  const updateBuildingList = (list) => {
    return list.map((building) => {
      // Check if `id` is generated by uniqid and set it to null
      if (isUniqid(building.id)) {
        return { ...building, id: null };
      }
      return building; // Keep the building unchanged if not `uniqid`
    });
  };

  const handleBuildingSubmit = async () => {
    const buildingList = updateBuildingList(buildingData.building);

    try {
      const response = await fetch(API.postPropertyWing, {
        method: "POST",
        body: JSON.stringify({
          property_id: edit.id,
          wingData: buildingList,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (data.statusCode === 200) {
      } else {
        toast.error("Something went wrong while adding Wing");
        setIsUploading(false);
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  };

  console.log("formValues", formValues);
  const handleSubmit = async () => {
    setIsUploading(true);
    const combinedFormData = new FormData();
    // Append cover photo
    for (const [key, value] of coverPhotoFormData.entries()) {
      combinedFormData.append(key, value);
    }

    combinedFormData.append("id", edit.id); //Need to check with dakshish
    if (buildingData.description) {
      combinedFormData.append("description", buildingData.description);
    }
    if (buildingData.name) {
      combinedFormData.append("name", buildingData.name);
    }

    if (formValues.ownerName) {
      combinedFormData.append("ownerName", formValues.ownerName);
    }
    if (formValues.mobileNumber) {
      combinedFormData.append("mobileNumber", formValues.mobileNumber);
    }

    if (formValues.propertyType) {
      combinedFormData.append("type", formValues.propertyType);
    }
    if (formValues.propertyCategory) {
      combinedFormData.append("category", formValues.propertyCategory);
    }

    if (formValues.totalSquareFoot) {
      combinedFormData.append("sqft", formValues.totalSquareFoot);
    }
    if (formValues.amenities.length > 0) {
      combinedFormData.append("amenities", formValues.amenities.join(", "));
    }
    if (projectStatus) {
      formData.append("project_status", projectStatus);
    }
    if (facebookUrl) {
      formData.append("facebook_url", facebookUrl);
    }
    if (instagramUrl) {
      formData.append("instagram_url", instagramUrl);
    }
    if (whatsappUrl) {
      formData.append("whatsapp_url", whatsappUrl);
    }
    if (plans.length > 0) {
      formData.append("plans", JSON.stringify(plans));
    }

    combinedFormData.append("costmin", value1[0]);
    combinedFormData.append("costmax", value1[1]);
    combinedFormData.append("areamin", value2[0]);
    combinedFormData.append("areamax", value2[1]);

    try {
      const response = await fetch(API.postPropertiesDetails, {
        method: "POST",
        body: combinedFormData,
      });

      const data = await response.json();

      if (data.statusCode === 200) {
        handleBuildingSubmit();
        toast.success("Project Updated Successfully");
        setIsUploading(false);
        navigate(API.routerLink + "/inventory/propertyGrid");
      } else {
        toast.error("Something went wrong");
        setIsUploading(false);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
      setIsUploading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  return (
    <>
      <DashboardLayout>
        {/* <Button
          onClick={() => {
            navigate(API.routerLink + "/inventory/propertyGrid");
          }}
          sx={{
            // mt: 1,
            mb: "1rem",
            fontSize: "18px",
            color: "#6E76E5",
          }}
        >
          {" "}
          <ArrowBackIcon />
          Back to Table View
        </Button> */}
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
        <Box
          sx={{
            // p: 3,
            // width: "auto",
            // margin: "0 auto",
            border: "2px solid #6E76E5",
            borderRadius: "10px",
            height: "89vh",
            bgcolor: "white",
            background: "white",
            width: "100%",
            overflowY: "scroll",
            scrollbarWidth: "none",
            mt: "0.2rem",
          }}
        >
          <Typography
            sx={{
              fontWeight: "bold",
              // mb: 2,
              borderRadius: "10px 10px 0 0",
              bgcolor: "#F3F4FF",
              // border: "2px solid black",
              fontSize: "1.1rem",
            }}
            // border={1}
            paddingX={3}
            paddingY={1.5}
          >
            Edit Project
          </Typography>
          <Box
            paddingX={4}
            paddingY={2}
            bgcolor={"white"}
            sx={{
              borderRadius: "0 0 10px 10px",
              overflowY: "scroll",
              height: "76.3vh",
              scrollbarWidth: "none",
              // width: "95%",
            }}
            // height={"73vh"}
            // border={2}
            pb={4}
          >
            <Stack direction={"row"} spacing={2}>
              <Stack width={"33%"}>
                <Typography
                  sx={{ fontWeight: "bold", fontSize: "16px", mb: "0.5rem" }}
                >
                  Name
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter name"
                  variant="outlined"
                  size="small"
                  value={buildingData.name}
                  required
                  id="name"
                  onChange={handleFormData}
                  sx={{
                    width: "100%",
                    mb: "0.5rem",
                    backgroundColor: "transparent",
                    borderRadius: 5,
                    "& .MuiOutlinedInput-root": {
                      height: "auto",
                      fontSize: "16px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                        borderRadius: 2,
                        alignItems: "center",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "& .MuiInputAdornment-root": {
                        height: "auto", // Ensures adornment matches input height
                        alignItems: "center", // Align adornment to the middle
                      },
                    },
                  }}
                />
              </Stack>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: "15px",
                  width: "33%",
                }}
              >
                <InputLabel>
                  <Typography
                    fontSize={"16px"}
                    mb={"0.5rem"}
                    fontWeight={"bold"}
                    sx={{ color: "#000000" }}
                  >
                    Owner Name
                  </Typography>
                </InputLabel>
                <TextField
                  type="text"
                  name="ownerName"
                  size="small"
                  value={formValues.ownerName}
                  onChange={handleChange}
                  placeholder="Enter Name"
                  fullWidth
                  error={
                    formValues.ownerName &&
                    !/^[a-zA-Z\s]*$/i.test(formValues.ownerName) &&
                    formValues.ownerName.length > 0
                  }
                  helperText={
                    formValues.ownerName &&
                    !/^[a-zA-Z\s]*$/i.test(formValues.ownerName) &&
                    formValues.ownerName.length > 0
                      ? "Only alphabets are allowed"
                      : ""
                  }
                  sx={{
                    width: "100%",
                    backgroundColor: "transparent",
                    borderRadius: 5,
                    "& .MuiOutlinedInput-root": {
                      height: "auto",
                      fontSize: "16px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                        borderRadius: 2,
                        alignItems: "center",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "& .MuiInputAdornment-root": {
                        height: "auto", // Ensures adornment matches input height
                        alignItems: "center", // Align adornment to the middle
                      },
                    },
                  }}
                />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: "15px",
                  width: "33%",
                }}
              >
                <InputLabel>
                  <Typography
                    fontSize={"16px"}
                    mb={"0.5rem"}
                    fontWeight={"bold"}
                    sx={{ color: "#000000" }}
                  >
                    Mobile Number
                  </Typography>
                </InputLabel>
                <TextField
                  type="number"
                  name="mobileNumber"
                  value={formValues.mobileNumber}
                  onChange={handleChange}
                  placeholder="Enter Mobile Number"
                  fullWidth
                  size="small"
                  error={
                    formValues.mobileNumber &&
                    !/^\d{10}$/i.test(formValues.mobileNumber) &&
                    formValues.mobileNumber.length > 0
                  }
                  helperText={
                    formValues.mobileNumber &&
                    !/^\d{10}$/i.test(formValues.mobileNumber) &&
                    formValues.mobileNumber.length > 0
                      ? "Only 10 digit numbers are allowed"
                      : ""
                  }
                  sx={{
                    width: "100%",
                    backgroundColor: "transparent",
                    borderRadius: 5,
                    "& .MuiOutlinedInput-root": {
                      height: "auto",
                      fontSize: "16px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                        borderRadius: 2,
                        alignItems: "center",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "& .MuiInputAdornment-root": {
                        height: "auto", // Ensures adornment matches input height
                        alignItems: "center", // Align adornment to the middle
                      },
                    },
                  }}
                />
              </Box>
            </Stack>
            <Stack>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "16px", mb: "0.5rem" }}
              >
                Description
              </Typography>
              <TextField
                fullWidth
                placeholder="Description"
                variant="outlined"
                multiline
                rows={2}
                value={buildingData.description}
                required
                id="description"
                onChange={handleFormData}
                sx={{
                  width: "100%",
                  mb: "0.5rem",
                  backgroundColor: "transparent",
                  borderRadius: 5,
                  "& .MuiOutlinedInput-root": {
                    height: "auto",
                    fontSize: "16px",
                    "& fieldset": {
                      borderColor: "#6E76E5",
                      borderRadius: 2,
                      alignItems: "center",
                    },
                    "&:hover fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#6E76E5",
                    },
                    "& .MuiInputAdornment-root": {
                      height: "auto", // Ensures adornment matches input height
                      alignItems: "center", // Align adornment to the middle
                    },
                  },
                }}
              />
            </Stack>
            <Stack direction={"row"} gap={2}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: "15px",
                  width: "33%",
                }}
              >
                <InputLabel>
                  <Typography
                    mb={"0.5rem"}
                    fontSize={"16px"}
                    fontWeight={"bold"}
                    sx={{ color: "#000000" }}
                  >
                    Property Type
                  </Typography>
                </InputLabel>
                <Select
                  name="propertyType"
                  value={formValues.propertyType}
                  onChange={handleChange}
                  fullWidth
                  size="small"
                  sx={{
                    width: "100%", // Make Select width 100%
                    borderRadius: "10px", // Rounded corners for the select field
                    borderColor: "#6E76E5",
                    fontSize: "16px",
                    "& .MuiSelect-icon": {
                      // color: "blue", // Color of the dropdown arrow
                    },
                    "& .MuiInputBase-root": {
                      borderRadius: "10px", // Rounded corners for the input area
                      backgroundColor: "#6E76E5", // Background color of the input field
                      padding: "8px 12px", // Padding inside the select field
                    },
                    "& .MuiMenuItem-root": {
                      fontSize: "14px", // Font size of the menu items
                      color: "#333", // Color of the menu items
                      "&:hover": {
                        backgroundColor: "#1976d2", // Hover effect on menu items
                        color: "#fff", // Text color on hover
                      },
                    },
                  }}
                >
                  {newOverviewOption.map((type) => (
                    <MenuItem key={type} value={type} sx={{ fontSize: "16px" }}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: "15px",
                  width: "33%",
                }}
              >
                <InputLabel>
                  <Typography
                    mb={"0.5rem"}
                    fontSize={"16px"}
                    fontWeight={"bold"}
                    sx={{ color: "#000000" }}
                  >
                    Property Categories
                  </Typography>
                </InputLabel>
                <Select
                  // sx={{ backgroundColor: "#fff" }}
                  name="propertyCategory"
                  value={formValues.propertyCategory}
                  onChange={handleChange}
                  fullWidth
                  size="small"
                  sx={{
                    width: "100%", // Make Select width 100%
                    borderRadius: "10px", // Rounded corners for the select field
                    borderColor: "#6E76E5",
                    fontSize: "16px",
                    "& .MuiSelect-icon": {
                      // color: "blue", // Color of the dropdown arrow
                    },
                    "& .MuiInputBase-root": {
                      borderRadius: "10px", // Rounded corners for the input area
                      backgroundColor: "#6E76E5", // Background color of the input field
                      padding: "8px 12px", // Padding inside the select field
                    },
                    "& .MuiMenuItem-root": {
                      fontSize: "14px", // Font size of the menu items
                      color: "#333", // Color of the menu items
                      "&:hover": {
                        backgroundColor: "#1976d2", // Hover effect on menu items
                        color: "#fff", // Text color on hover
                      },
                    },
                  }}
                >
                  {newPropertyOption.map((option) => (
                    <MenuItem
                      key={option}
                      value={option}
                      sx={{ fontSize: "14px" }}
                    >
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: "15px",
                  width: "33%",
                }}
              >
                <InputLabel>
                  <Typography
                    mb={"0.5rem"}
                    fontSize={"16px"}
                    fontWeight={"bold"}
                    sx={{ color: "#000000" }}
                  >
                    Total Square Foot
                  </Typography>
                </InputLabel>
                <TextField
                  type="number"
                  name="totalSquareFoot"
                  value={formValues.totalSquareFoot}
                  onChange={handleChange}
                  placeholder="Sq. Ft"
                  fullWidth
                  size="small"
                  sx={{
                    width: "100%",
                    backgroundColor: "transparent",
                    borderRadius: 5,
                    "& .MuiOutlinedInput-root": {
                      height: "auto",
                      fontSize: "16px",
                      "& fieldset": {
                        borderColor: "#6E76E5",
                        borderRadius: 2,
                        alignItems: "center",
                      },
                      "&:hover fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#6E76E5",
                      },
                      "& .MuiInputAdornment-root": {
                        height: "auto", // Ensures adornment matches input height
                        alignItems: "center", // Align adornment to the middle
                      },
                    },
                  }}
                />
              </Box>
            </Stack>
            <Stack direction={"row"} gap={5}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: "15px",
                  width: "50%",
                }}
              >
                <InputLabel>
                  <Typography
                    mb={"0.5rem"}
                    fontSize={"16px"}
                    fontWeight={"bold"}
                    sx={{ color: "#000000" }}
                  >
                    Price Range (&#8377;)
                  </Typography>
                </InputLabel>
                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <Slider
                    getAriaLabel={() => "Minimum distance"}
                    value={value1}
                    onChange={handleChange1}
                    valueLabelDisplay="auto"
                    slots={{
                      valueLabel: ValueLabelComponent, // Updated from components to slots
                    }}
                    disableSwap
                    min={0} // Minimum value
                    max={100000000} // Maximum value
                  />
                </Box>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "20px",
                    gap: "10px",
                  }}
                >
                  <TextField
                    label="Min Price"
                    value={value1[0]}
                    onChange={(e) => handleInputChange(0, e.target.value)}
                    onBlur={handleBlur}
                    type="number"
                    variant="outlined"
                    size="small"
                    sx={{
                      width: "100%",
                      backgroundColor: "transparent",
                      borderRadius: 5,
                      "& .MuiOutlinedInput-root": {
                        height: "auto",
                        fontSize: "16px",
                        "& fieldset": {
                          borderColor: "#6E76E5",
                          borderRadius: 2,
                          alignItems: "center",
                        },
                        "&:hover fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "& .MuiInputAdornment-root": {
                          height: "auto", // Ensures adornment matches input height
                          alignItems: "center", // Align adornment to the middle
                        },
                      },
                    }}
                  />
                  <TextField
                    label="Max Price"
                    value={value1[1]}
                    onChange={(e) => handleInputChange(1, e.target.value)}
                    onBlur={handleBlur}
                    type="number"
                    variant="outlined"
                    size="small"
                    sx={{
                      width: "100%",
                      backgroundColor: "transparent",
                      borderRadius: 5,
                      "& .MuiOutlinedInput-root": {
                        height: "auto",
                        fontSize: "16px",
                        "& fieldset": {
                          borderColor: "#6E76E5",
                          borderRadius: 2,
                          alignItems: "center",
                        },
                        "&:hover fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "& .MuiInputAdornment-root": {
                          height: "auto", // Ensures adornment matches input height
                          alignItems: "center", // Align adornment to the middle
                        },
                      },
                    }}
                  />
                </div>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginBottom: "15px",
                  width: "50%",
                }}
              >
                <InputLabel>
                  <Typography
                    mb={"0.5rem"}
                    fontSize={"16px"}
                    fontWeight={"bold"}
                    sx={{ color: "#000000" }}
                  >
                    Area Range ( sq.ft )
                  </Typography>
                </InputLabel>
                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <Slider
                    getAriaLabel={() => "Minimum distance"}
                    value={value2}
                    onChange={handleChange2}
                    valueLabelDisplay="auto"
                    slots={{
                      valueLabel: ValueLabelComponent, // Updated from components to slots
                    }}
                    disableSwap
                    min={0} // Minimum value
                    max={100000} // Maximum value
                  />
                </Box>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "20px",
                    gap: "10px",
                  }}
                >
                  <TextField
                    label="Min Area"
                    value={value2[0]}
                    onChange={(e) => handleInputChange2(0, e.target.value)}
                    onBlur={handleBlur2}
                    type="number"
                    variant="outlined"
                    size="small"
                    sx={{
                      width: "100%",
                      backgroundColor: "transparent",
                      borderRadius: 5,
                      "& .MuiOutlinedInput-root": {
                        height: "auto",
                        fontSize: "16px",
                        "& fieldset": {
                          borderColor: "#6E76E5",
                          borderRadius: 2,
                          alignItems: "center",
                        },
                        "&:hover fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "& .MuiInputAdornment-root": {
                          height: "auto", // Ensures adornment matches input height
                          alignItems: "center", // Align adornment to the middle
                        },
                      },
                    }}
                  />
                  <TextField
                    label="Max Area"
                    value={value2[1]}
                    onChange={(e) => handleInputChange2(1, e.target.value)}
                    onBlur={handleBlur2}
                    type="number"
                    variant="outlined"
                    size="small"
                    sx={{
                      width: "100%",
                      backgroundColor: "transparent",
                      borderRadius: 5,
                      "& .MuiOutlinedInput-root": {
                        height: "auto",
                        fontSize: "16px",
                        "& fieldset": {
                          borderColor: "#6E76E5",
                          borderRadius: 2,
                          alignItems: "center",
                        },
                        "&:hover fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#6E76E5",
                        },
                        "& .MuiInputAdornment-root": {
                          height: "auto", // Ensures adornment matches input height
                          alignItems: "center", // Align adornment to the middle
                        },
                      },
                    }}
                  />
                </div>
              </Box>
            </Stack>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                marginBottom: "15px",
              }}
            >
              <InputLabel>
                <Typography
                  mb={"0.5rem"}
                  fontSize={"16px"}
                  fontWeight={"bold"}
                  sx={{ color: "#000000" }}
                >
                  Amenities
                </Typography>
              </InputLabel>
              <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                {newAminityOption.map((amenity, index) => (
                  <Button
                    sx={{
                      width: "auto",
                      textTransform: "none",
                      fontSize: "14px",
                      cursor: "pointer",
                      margin: "5px",
                      padding: "4.5px 12px",
                      transition: "all 0.3s ease",
                      color: formValues.amenities.includes(amenity)
                        ? "white"
                        : "black",
                      borderColor: formValues.amenities.includes(amenity)
                        ? "#6E76E5"
                        : "black",
                      backgroundColor: formValues.amenities.includes(amenity)
                        ? "#6E76E5"
                        : "default",
                      "&:hover": {
                        backgroundColor: "#6E76E5",
                        color: "white",
                      },
                    }}
                    key={index}
                    variant="outlined"
                    color={
                      formValues.amenities.includes(amenity)
                        ? "primary"
                        : "default"
                    }
                    onClick={() =>
                      handleAmenitiesChange({
                        target: { value: amenity },
                      })
                    }
                  >
                    {amenity}
                  </Button>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                marginBottom: "15px",
              }}
            >
              <InputLabel>
                <Typography
                  variant="h6"
                  fontWeight={"bold"}
                  sx={{ color: "#000000", fontSize: "16px", mb: "0.5rem" }}
                >
                  Cover Photo For Profile
                </Typography>
              </InputLabel>
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  alignItems: "flex-start",
                  flexDirection: "column",
                  justifyContent: "start",
                }}
              >
                <Button
                  variant="outlined"
                  component="label"
                  sx={{
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "4.5px 12px",
                    borderRadius: "8px",
                    color: "#888",
                    fontSize: "14px",
                  }}
                >
                  Upload
                  <FileUploadIcon
                    sx={{ color: "#0000ff8a", marginLeft: "8px" }}
                  />
                  <input
                    type="file"
                    name="coverPhoto"
                    onChange={handleCoverPhotoFileUpload}
                    hidden
                    accept="image/jpeg, image/png, image/gif"
                    size={"small"}
                  />
                </Button>
                {coverPhotoFileErrors.length > 0 && (
                  <ul
                    style={{
                      color: "red",
                      marginTop: "10px",
                      listStyleType: "none",
                    }}
                  >
                    {coverPhotoFileErrors.map((error, index) => (
                      <li
                        key={index}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        {error}
                      </li>
                    ))}
                  </ul>
                )}
                {uploadedCoverPhotoFileNames.length > 0 && (
                  <ul style={{ marginTop: "10px", listStyleType: "none" }}>
                    {uploadedCoverPhotoFileNames.map((fileName, index) => (
                      <li
                        key={index}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          color: "#6E76E5",
                        }}
                      >
                        {fileName}{" "}
                        <DoneIcon color="green" sx={{ color: "green" }} />
                      </li>
                    ))}
                  </ul>
                )}
              </Box>
            </Box>
            {/* NEW: Project Status */}
            <Stack mb={2}>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "16px", mb: "0.5rem" }}
              >
                Project Status
              </Typography>
              <Select
                value={projectStatus}
                onChange={(e) => setProjectStatus(e.target.value)}
                displayEmpty
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#6E76E5",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#6E76E5",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#6E76E5",
                  },
                }}
              >
                <MenuItem value="">Select Status</MenuItem>

                <MenuItem value="Completed">Ongoing</MenuItem>
                <MenuItem value="Ready to Move">Completed</MenuItem>
              </Select>
            </Stack>
            {/* NEW: Social Media URLs Section */}
            <Box
              mb={3}
              sx={{ border: "1px solid #e0e0e0", borderRadius: 2, padding: 2 }}
            >
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Social Media Links
              </Typography>

              {/* Facebook URL */}
              <Stack mb={2}>
                <Typography
                  sx={{ fontWeight: "bold", fontSize: "16px", mb: "0.5rem" }}
                >
                  Facebook URL
                </Typography>
                <TextField
                  placeholder="https://facebook.com/yourpage"
                  variant="outlined"
                  fullWidth
                  value={facebookUrl}
                  onChange={(e) => setFacebookUrl(e.target.value)}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#6E76E5" },
                      "&:hover fieldset": { borderColor: "#6E76E5" },
                      "&.Mui-focused fieldset": { borderColor: "#6E76E5" },
                    },
                  }}
                />
              </Stack>

              {/* Instagram URL */}
              <Stack mb={2}>
                <Typography
                  sx={{ fontWeight: "bold", fontSize: "16px", mb: "0.5rem" }}
                >
                  Instagram URL
                </Typography>
                <TextField
                  placeholder="https://instagram.com/yourprofile"
                  variant="outlined"
                  fullWidth
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#6E76E5" },
                      "&:hover fieldset": { borderColor: "#6E76E5" },
                      "&.Mui-focused fieldset": { borderColor: "#6E76E5" },
                    },
                  }}
                />
              </Stack>

              {/* WhatsApp URL */}
              <Stack mb={2}>
                <Typography
                  sx={{ fontWeight: "bold", fontSize: "16px", mb: "0.5rem" }}
                >
                  WhatsApp URL
                </Typography>
                <TextField
                  placeholder="https://wa.me/919876543210"
                  variant="outlined"
                  fullWidth
                  value={whatsappUrl}
                  onChange={(e) => setWhatsappUrl(e.target.value)}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#6E76E5" },
                      "&:hover fieldset": { borderColor: "#6E76E5" },
                      "&.Mui-focused fieldset": { borderColor: "#6E76E5" },
                    },
                  }}
                />
              </Stack>
            </Box>
            {/* NEW: Plans Upload Section */}
            <Box
              mb={3}
              sx={{ border: "1px solid #e0e0e0", borderRadius: 2, padding: 2 }}
            >
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Floor Plans / Site Plans
              </Typography>

              <Box
                sx={{
                  border: "2px dashed #6E76E5",
                  borderRadius: 2,
                  padding: 3,
                  textAlign: "center",
                  cursor: "pointer",
                  "&:hover": {
                    backgroundColor: "#f5f5f5",
                  },
                }}
              >
                <input
                  type="file"
                  accept=".pdf"
                  multiple
                  onChange={handlePlanUpload}
                  style={{ display: "none" }}
                  id="plan-upload"
                />
                <label htmlFor="plan-upload" style={{ cursor: "pointer" }}>
                  <FileUploadIcon sx={{ fontSize: 40, color: "#6E76E5" }} />
                  <Typography sx={{ mt: 1 }}>
                    Click to upload PDF plans (Master Plan, Tower Plans, etc.)
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Accepted format: PDF only
                  </Typography>
                </label>
              </Box>

              {/* Display uploaded plans */}
              {plans.length > 0 && (
                <Box mt={2}>
                  <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                    Uploaded Plans ({plans.length})
                  </Typography>
                  {plans.map((plan, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: 1,
                        border: "1px solid #e0e0e0",
                        borderRadius: 1,
                        mb: 1,
                      }}
                    >
                      <Typography>{plan.name}</Typography>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleRemovePlan(index)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
            <Stack
              direction={"row"}
              sx={{ alignItems: "center" }}
              gap={2}
              // border={2}
              mb={2}
              // mt={2}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", fontSize: "20px" }}
              >
                Wings
              </Typography>
              <CustomButton
                color={"#6E76E5"}
                width={"100px"}
                onClick={handleBuildingAdd}
              >
                Add
              </CustomButton>
            </Stack>

            <Box>
              {buildingData.building.length === 0 ? (
                <Box
                  display={"flex"}
                  justifyContent={"center"}
                  mt={"1rem"}
                  mb={"1rem"}
                  padding={"1rem 0"}
                  width="100%"
                >
                  <NoDataAvailable text={"Your Wing list is empty"} />
                </Box>
              ) : (
                <>
                  {buildingData.building.map((building, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: "flex",
                        gap: 2,
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: "10px",
                      }}
                    >
                      <Stack width={"47%"}>
                        <Typography
                          sx={{
                            fontWeight: "bold",
                            fontSize: "16px",
                            mb: "0.5rem",
                          }}
                        >
                          Wing Name
                        </Typography>
                        <TextField
                          placeholder="Enter Wing Name"
                          variant="outlined"
                          sx={{
                            width: "100%",
                            backgroundColor: "transparent",
                            borderRadius: 5,
                            "& .MuiOutlinedInput-root": {
                              height: "auto",
                              fontSize: "16px",
                              "& fieldset": {
                                borderColor: "#6E76E5",
                                borderRadius: 2,
                                alignItems: "center",
                              },
                              "&:hover fieldset": {
                                borderColor: "#6E76E5",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#6E76E5",
                              },
                              "& .MuiInputAdornment-root": {
                                height: "auto", // Ensures adornment matches input height
                                alignItems: "center", // Align adornment to the middle
                              },
                            },
                          }}
                          size="small"
                          value={building.wingName}
                          required
                          onChange={(e) =>
                            handleBBuildingInputChange(
                              building.id,
                              "wingName",
                              e.target.value
                            )
                          }
                        />
                      </Stack>

                      <Stack width={"47%"}>
                        <Typography
                          sx={{
                            fontWeight: "bold",
                            fontSize: "16px",
                            mb: "0.5rem",
                          }}
                        >
                          Total Floors
                        </Typography>
                        <TextField
                          placeholder="Enter Total Floors"
                          variant="outlined"
                          sx={{
                            width: "100%",
                            backgroundColor: "transparent",
                            borderRadius: 5,
                            "& .MuiOutlinedInput-root": {
                              height: "auto",
                              fontSize: "16px",
                              "& fieldset": {
                                borderColor: "#6E76E5",
                                borderRadius: 2,
                                alignItems: "center",
                              },
                              "&:hover fieldset": {
                                borderColor: "#6E76E5",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#6E76E5",
                              },
                              "& .MuiInputAdornment-root": {
                                height: "auto", // Ensures adornment matches input height
                                alignItems: "center", // Align adornment to the middle
                              },
                            },
                          }}
                          size="small"
                          value={building.floorsCount}
                          required
                          onChange={(e) =>
                            handleBBuildingInputChange(
                              building.id,
                              "floorsCount",
                              e.target.value
                            )
                          }
                        />
                      </Stack>

                      <Stack sx={{ pt: "1.8rem" }}>
                        <CancelButton
                          variant="contained"
                          onClick={() => handleDeleteBuilding(building.id)}
                        >
                          Cancel
                        </CancelButton>
                      </Stack>
                    </Box>
                  ))}
                </>
              )}
            </Box>

            <Box
              // border={2}
              sx={{ display: "flex", justifyContent: "center", mt: 3 }}
            >
              {isUploading ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <PropagateLoader color="#6E76E5" />
                </Box>
              ) : (
                <CustomButton
                  variant="contained"
                  onClick={handleSubmit}
                  color="#6E76E5"
                  width="300px"
                >
                  Save Changes
                </CustomButton>
              )}
            </Box>
          </Box>
        </Box>
      </DashboardLayout>
    </>
  );
};

export default EditProjects;
