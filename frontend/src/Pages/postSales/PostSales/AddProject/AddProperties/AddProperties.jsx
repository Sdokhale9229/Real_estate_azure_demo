import React, { useEffect, useState } from "react";
// import { City, Country, State } from "country-state-city";

import {
  Box,
  Button,
  InputLabel,
  TextField,
  Select,
  MenuItem,
  Typography,
  Container,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
} from "@mui/material";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import { Add, Delete, Visibility } from "@mui/icons-material";
import { amenitiesOptions, propertyTypes, years } from "../AddProperties/Data";
import { Stack } from "@mui/system";
import Selector from "../../../../PreSales/PresalesComponent/Selector";
import API from "../../../../../call_api/BaseURL";
import DoneIcon from "@mui/icons-material/Done";
import { PropagateLoader } from "react-spinners";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Slider from "@mui/material/Slider";
import { styled } from "@mui/system";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import ConfigurationSelect from "./ConfigurationSelect";
import DocumentUploadComponent from "./DocumentUploadComponent";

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

const AddProperties = () => {
  // Existing form state
  const [formValues, setFormValues] = useState({
    reraNumber: "",
    propertyName: "",
    description: "",
    address: "",
    totalSquareFoot: "",
    parking: "Yes",
    propertyCategory: "",
    propertyType: "",
    configuration: [],
    yearBuilt: "",
    ownerName: "",
    mobileNumber: "",
    amenities: [],
    coverPhoto: null,
    gallery: [],
    profilePicture: null,
    country: "",
    state: "",
    city: "",
    projectStatus: "",
    facebookUrl: "",
    instagramUrl: "",
    whatsappUrl: "",
  });

  const projectStatusOptions = ["Ongoing", "Completed"];

  let countryData = [];
  const [stateData, setStateData] = useState();
  const [cityData, setCityData] = useState();
  const [country, setCountry] = useState(countryData[100]);
  const [state, setState] = useState();
  const [city, setCity] = useState();
  const [uploadedGalleryFileNames, setUploadedGalleryFileNames] = useState([]);
  const [galleryFileErrors, setGalleryFileErrors] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [galleryFormData, setGalleryFormData] = useState(new FormData());
  const [coverPhotoFormData, setCoverPhotoFormData] = useState(new FormData());
  const [ownerPhotoFormData, setOwnerPhotoFormData] = useState(new FormData());
  const [uploadedCoverPhotoFileNames, setUploadedCoverPhotoFileNames] =
    useState([]);
  const [coverPhotoFileErrors, setCoverPhotoFileErrors] = useState([]);

  const [uploadedOwnerPhotoFileNames, setUploadedOwnerPhotoFileNames] =
    useState([]);
  const [ownerPhotoFileErrors, setOwnerPhotoFileErrors] = useState([]);
  const navigate = useNavigate();
  const [value1, setValue1] = React.useState([0, 100000000]);
  const [value2, setValue2] = React.useState([0, 10000]);
  const [newPropertyOption, setNewPropertyCategory] = useState([]);
  const [newConfiguration, setNewConfiguration] = useState([]);
  const [newOverviewOption, setNewPropertyType] = useState([]);
  const [newAminityOption, setNewAminityOption] = useState([]);
  const [plans, setPlans] = useState([{ name: "", file: null, errors: [] }]);
  const [uploadedPlanFileNames, setUploadedPlanFileNames] = useState([]);

  // Documents state (Integrated from DocumentUploadComponent)
  const [documents, setDocuments] = useState([
    { title: "", file: null, errors: [] },
  ]);
  const [documentFormData, setDocumentFormData] = useState(new FormData());
  const [uploadedDocumentFileNames, setUploadedDocumentFileNames] = useState(
    []
  );
  const [previewFile, setPreviewFile] = useState(null);
  const allowedDocumentTypes = [
    "application/pdf", // PDF
    "application/msword", // .doc (Old Word format)
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx (New Word format)
  ];

  const minDocumentSize = 5 * 1024; // 100KB
  const maxDocumentSize = 5 * 1024 * 1024; // 5MB

  const fetchData = async () => {
    try {
      const response = await fetch(API.addProperty);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const result = await response.json();
      setNewPropertyCategory(result.data["property_category"] || []);
      setNewPropertyType(result.data["property_type"] || []);
      setNewAminityOption(result.data["amenities"] || []);
      setNewConfiguration(result.data["configuration"] || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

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
    if (updatedValue[1] > 10000) updatedValue[1] = 10000;
    // Ensure min is not greater than max
    if (updatedValue[0] > updatedValue[1]) updatedValue[0] = updatedValue[1];
    setValue2(updatedValue);
  };

  useEffect(() => {
    stateData && setState(stateData[0]);
  }, [stateData]);

  useEffect(() => {
    cityData && setCity(cityData[0]);
  }, [cityData]);

  // Constants for validation
  const maxFiles = 5; // Maximum number of files
  const minFiles = 3; // Minimum number of files
  const minFileSize = 100 * 1024; // Minimum file size (100KB)
  const maxFileSize = 5 * 1024 * 1024; // Maximum file size (5MB)
  const allowedTypes = ["image/jpeg", "image/png", "image/gif"]; // Allowed MIME types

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
          validFiles.push({ file, index: i + 1 });
        }
      }
    }

    setCoverPhotoFileErrors(newFileErrors);

    if (validFiles.length > 0) {
      // Map to new names like gallery1.jpg, gallery2.png, etc.
      const newFileNames = validFiles.map(
        ({ index, file }) => `coverphoto.${getExtension(file.name)}`
      );
      setUploadedCoverPhotoFileNames(newFileNames);

      // Create a new FormData instance and append the files
      const newFormData = new FormData();
      validFiles.forEach(({ index, file }) => {
        const newFileName = `coverphoto.${getExtension(file.name)}`;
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

  const handleOwnerPhotoFileUpload = async (event) => {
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
        }
        // Check minimum file size
        else if (file.size < minFileSize) {
          newFileErrors.push(
            `${file.name} is too small. Minimum size is 100KB.`
          );
        }
        // Check maximum file size
        else if (file.size > maxFileSize) {
          newFileErrors.push(`${file.name} is too large. Maximum size is 5MB.`);
        } else {
          validFiles.push({ file, index: i + 1 }); // Store valid files with index for renaming
        }
      }
    }

    setOwnerPhotoFileErrors(newFileErrors);

    if (validFiles.length > 0) {
      // Map to new names like gallery1.jpg, gallery2.png, etc.
      const newFileNames = validFiles.map(
        ({ index, file }) => `ownerphoto.${getExtension(file.name)}`
      );
      setUploadedOwnerPhotoFileNames(newFileNames);

      // Create a new FormData instance and append the files
      const newFormData = new FormData();
      validFiles.forEach(({ index, file }) => {
        const newFileName = `ownerphoto.${getExtension(file.name)}`;
        const renamedFile = new File([file], newFileName, {
          type: file.type,
        });
        newFormData.append("ownerphoto", renamedFile); // Append each valid file to FormData under the "gallery" key
      });

      // logFormData(newFormData);
      // Update the state with the new FormData
      setOwnerPhotoFormData(newFormData);

      // Call the function to upload the files to the server
      // uploadFiles(newFormData);
    }
  };

  const handleGalleryFileUpload = async (event) => {
    const files = event.target.files;
    const newFileErrors = [];
    const validFiles = [];

    // Check for the minimum and maximum file count
    if (files.length < minFiles) {
      newFileErrors.push(`You must upload at least ${minFiles} file(s).`);
    } else if (files.length > maxFiles) {
      newFileErrors.push(`You can upload a maximum of ${maxFiles} files.`);
    } else {
      // Loop through files to apply size and type validation
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Check file type
        if (!allowedTypes.includes(file.type)) {
          newFileErrors.push(
            `${file.name} is not a valid image. Allowed formats: JPG, PNG, GIF.`
          );
        }
        // Check minimum file size
        else if (file.size < minFileSize) {
          newFileErrors.push(
            `${file.name} is too small. Minimum size is 100KB.`
          );
        }
        // Check maximum file size
        else if (file.size > maxFileSize) {
          newFileErrors.push(`${file.name} is too large. Maximum size is 5MB.`);
        } else {
          validFiles.push({ file, index: i + 1 }); // Store valid files with index for renaming
        }
      }
    }

    setGalleryFileErrors(newFileErrors);

    if (validFiles.length > 0) {
      // Map to new names like gallery1.jpg, gallery2.png, etc.
      const newFileNames = validFiles.map(
        ({ index, file }) => `gallery${index}.${getExtension(file.name)}`
      );
      setUploadedGalleryFileNames(newFileNames);

      // Create a new FormData instance and append the files
      const newFormData = new FormData();
      validFiles.forEach(({ index, file }) => {
        const newFileName = `gallery${index}.${getExtension(file.name)}`;
        const renamedFile = new File([file], newFileName, {
          type: file.type,
        });
        newFormData.append(`gallery${index}`, renamedFile); // Append each valid file to FormData under the "gallery" key
      });

      logFormData(newFormData);
      // Update the state with the new FormData
      setGalleryFormData(newFormData);

      // Call the function to upload the files to the server
      // uploadFiles(newFormData);
    }
  };

  const handleDocumentFileUpload = async (index, event) => {
    const file = event.target.files[0];
    const newDocuments = [...documents];
    const errors = [];

    // Define allowed file types and size limits
    const allowedDocumentTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/gif",
    ];
    const minDocumentSize = 100 * 1024; // 100KB
    const maxDocumentSize = 5 * 1024 * 1024; // 5MB

    // Validate file presence
    if (!file) {
      errors.push("No file selected.");
    } else {
      // Validate file type
      if (!allowedDocumentTypes.includes(file.type)) {
        errors.push("Invalid file type. Allowed types: PDF, JPG, PNG, GIF.");
      }

      // Validate file size
      if (file.size < minDocumentSize) {
        errors.push("File is too small. Minimum size is 100KB.");
      }
      if (file.size > maxDocumentSize) {
        errors.push("File is too large. Maximum size is 5MB.");
      }
    }

    if (errors.length > 0) {
      newDocuments[index].errors = errors;
      newDocuments[index].file = null;
    } else {
      // If valid, set the file and clear errors
      newDocuments[index].file = file;
      newDocuments[index].errors = [];
    }

    setDocuments(newDocuments);

    // If the file is valid, proceed to rename and append to FormData
    if (errors.length === 0 && file) {
      const sanitizedTitle = sanitizeFileName(newDocuments[index].title.trim());
      const fileExtension = `.${getExtension(file.name)}`; // Ensure dot in extension
      const newFileName = `${sanitizedTitle}${fileExtension}`;
      const renamedFile = new File([file], newFileName, {
        type: file.type,
      });

      // Update the file in the documents array
      newDocuments[index].file = renamedFile;
      setDocuments(newDocuments);

      // Update uploaded file names
      const newUploadedFileNames = [...uploadedDocumentFileNames];
      newUploadedFileNames[index] = newFileName;
      setUploadedDocumentFileNames(newUploadedFileNames);

      // Note: Since we're handling all uploads in handleSubmit, we don't need to append to FormData here
    }
  };

  const sanitizeFileName = (title) => {
    // Remove any characters that are not letters, numbers, underscores, or hyphens
    return title.replace(/[^a-zA-Z0-9-_]/g, "_");
  };

  const getExtension = (filename) => {
    return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
  };

  const handleTitleChange = (index, event) => {
    const newDocuments = [...documents];
    newDocuments[index].title = event.target.value;
    setDocuments(newDocuments);

    // If the file is already selected, rename it based on the new title
    if (newDocuments[index].file) {
      const file = newDocuments[index].file;
      const sanitizedTitle = sanitizeFileName(event.target.value.trim());
      const fileExtension = `.${getExtension(file.name)}`;
      const newFileName = `${sanitizedTitle}${fileExtension}`;
      const renamedFile = new File([file], newFileName, {
        type: file.type,
      });
      newDocuments[index].file = renamedFile;
      setDocuments(newDocuments);

      // Update uploaded file names
      const newUploadedFileNames = [...uploadedDocumentFileNames];
      newUploadedFileNames[index] = newFileName;
      setUploadedDocumentFileNames(newUploadedFileNames);

      // No need to reconstruct FormData here since all uploads are handled in handleSubmit
    }
  };

  // Add new document row
  const handleAddRow = () => {
    setDocuments([...documents, { title: "", file: null, errors: [] }]);
    setUploadedDocumentFileNames([...uploadedDocumentFileNames, ""]);
  };

  // Delete a document row
  const handleDeleteRow = (index) => {
    const newDocuments = documents.filter((_, i) => i !== index);
    setDocuments(newDocuments);

    // Also remove from uploaded names
    const newUploadedFileNames = uploadedDocumentFileNames.filter(
      (_, i) => i !== index
    );
    setUploadedDocumentFileNames(newUploadedFileNames);
  };

  // Handle preview for documents
  const handlePreviewDocument = (file) => {
    setDocumentPreviewFile(file);
  };

  const handleClosePreview = () => {
    setPreviewFile(null);
    setDocumentPreviewFile(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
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

  // Helper function to sanitize file name
  // Already defined above

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setIsUploading(true);

    if (
      formValues.amenities.length === 0 ||
      formValues.propertyName === "" ||
      formValues.address === "" ||
      formValues.description === "" ||
      formValues.ownerName === "" ||
      formValues.mobileNumber === "" ||
      formValues.totalSquareFoot === "" ||
      formValues.yearBuilt === "" ||
      formValues.propertyType === ""
    ) {
      toast.error("Please fill all the details");
      setIsUploading(false);
      return;
    }

    // Log all input fields to the console
    console.log("Form Values::::::::::::::::", formValues);
    console.log("Documents++++++++++++++++++++", documents);
    console.log("Plans++++++++++++++++++++", plans);

    const combinedFormData = new FormData();

    // Append basic text fields from `formValues`
    combinedFormData.append("name", formValues.propertyName);
    combinedFormData.append("description", formValues.description);
    combinedFormData.append("country", formValues.country);
    combinedFormData.append("state", formValues.state);
    combinedFormData.append("city", formValues.city);
    combinedFormData.append("address", formValues.address);
    combinedFormData.append("type", formValues.propertyType);
    combinedFormData.append("category", formValues.propertyCategory);
    combinedFormData.append("size", formValues.totalSquareFoot);
    combinedFormData.append("year_built", formValues.yearBuilt);
    combinedFormData.append(
      "parking_available",
      formValues.parking === "Yes" ? "1" : "0"
    );
    combinedFormData.append("amenities", formValues.amenities.join(", "));
    combinedFormData.append("owner_name", formValues.ownerName);
    combinedFormData.append("owner_mobile_number", formValues.mobileNumber);
    combinedFormData.append("costmin", value1[0]);
    combinedFormData.append("costmax", value1[1]);
    combinedFormData.append("areamin", value2[0]);
    combinedFormData.append("areamax", value2[1]);

    // Append configuration array
    formValues.configuration.forEach((config) => {
      combinedFormData.append("configuration[]", config);
    });

    //  project status
    combinedFormData.append("project_status", formValues.projectStatus);

    // social media URLs
    combinedFormData.append("facebook_url", formValues.facebookUrl);
    combinedFormData.append("instagram_url", formValues.instagramUrl);
    combinedFormData.append("whatsapp_url", formValues.whatsappUrl);
    //  Rera Number
    combinedFormData.append("rera_number", formValues.reraNumber);

    // Append files from `galleryFormData`
    for (const [key, value] of galleryFormData.entries()) {
      combinedFormData.append(key, value);
    }

    // Append cover photo
    for (const [key, value] of coverPhotoFormData.entries()) {
      combinedFormData.append(key, value);
    }

    // Append owner photo
    for (const [key, value] of ownerPhotoFormData.entries()) {
      combinedFormData.append(key, value);
    }

    // Append documents
    documents.forEach((doc) => {
      if (doc.file && doc.title.trim()) {
        combinedFormData.append("documents[]", doc.file);
      }
    });

    // Add plans with base64 conversion (await for all files to be read)
    const planPromises = plans.map((plan, index) => {
      return new Promise((resolve) => {
        if (plan.file && plan.name.trim()) {
          combinedFormData.append(`plans[${index}][name]`, plan.name);

          const reader = new FileReader();
          reader.readAsDataURL(plan.file);
          reader.onload = () => {
            combinedFormData.append(`plans[${index}][file]`, reader.result);
            resolve();
          };
          reader.onerror = () => {
            console.error(`Error reading plan file: ${plan.name}`);
            resolve(); // Resolve even on error to not block the submission
          };
        } else {
          resolve();
        }
      });
    });

    // Wait for all plan files to be converted to base64
    await Promise.all(planPromises);

    // Send the FormData using fetch
    try {
      const response = await fetch(API.addProperty, {
        method: "POST",
        body: combinedFormData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error:", errorData);
        toast.error("Something went wrong!");
      } else {
        const responseData = await response.json();
        console.log("Success:", responseData);
        toast.success("🙌🙌 Hurrah! Property Added Successfully 🙌🙌");
        navigate(API.routerLink + "/inventory/propertyGrid");
      }
    } catch (error) {
      console.error("Network error:", error);
      toast.error("Something went wrong!");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <Box sx={{ width: "100%", fontFamily: "poppins" }}>
        <Box
          sx={{
            borderRadius: "10px",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0px 1px 7px #b6c0c385",
            backgroundColor: "#fff",
            border: "1px solid #6E76E5",
            maxHeight: "82dvh",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#F3F4FF",
              height: "60px",
              borderRadius: "10px",
              fontFamily: "poppins",
              // paddingY: "1rem",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                marginLeft: "25px",
                fontWeight: "600",
                paddingTop: "1rem",
                fontFamily: "poppins",
                color: "#000000",
                fontSize: "22px",
              }}
            >
              Add Properties
            </Typography>
          </Box>
          <form
            onSubmit={handleSubmit}
            style={{
              // border: "2px solid black",
              borderRadius: "10px",
              overflowY: "scroll",
              scrollbarWidth: "none",
              height: "78vh",
            }}
          >
            <Box
              sx={{
                padding: "20px",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                margin: "0 auto",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1",
              }}
            >
              {/* Existing Form Fields */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "30px",
                }}
              >
                <Box sx={{ width: "100%", margin: "0 auto" }}>
                  {/* Rera Number  */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      marginBottom: "15px",
                    }}
                  >
                    <InputLabel>
                      <Typography
                        fontWeight={"bold"}
                        sx={{ color: "#000000" }}
                        mb={"0.5rem"}
                        fontSize={"16px"}
                      >
                        Rera Number
                      </Typography>
                    </InputLabel>
                    <TextField
                      type="text"
                      name="reraNumber"
                      size="small"
                      value={formValues.reraNumber}
                      onChange={handleChange}
                      placeholder="Enter Rera Number"
                      fullWidth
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
                            height: "auto",
                            alignItems: "center",
                          },
                        },
                      }}
                    />
                  </Box>
                  {/* Property Name */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      marginBottom: "15px",
                    }}
                  >
                    <InputLabel>
                      <Typography
                        fontWeight={"bold"}
                        sx={{ color: "#000000" }}
                        mb={"0.5rem"}
                        fontSize={"16px"}
                      >
                        Property Name<sup style={{ color: "red" }}>*</sup>
                      </Typography>
                    </InputLabel>
                    <TextField
                      type="text"
                      name="propertyName"
                      size="small"
                      value={formValues.propertyName}
                      onChange={handleChange}
                      placeholder="Enter Name"
                      fullWidth
                      error={
                        (formValues.propertyName !== "" &&
                          !formValues.propertyName.match(/^[a-zA-Z\s]+$/)) ||
                        formValues.propertyName.length > 50
                      }
                      helperText={
                        formValues.propertyName !== "" &&
                        !formValues.propertyName.match(/^[a-zA-Z\s]+$/)
                          ? "Only alphabets and spaces are allowed"
                          : formValues.propertyName.length > 50
                          ? "Maximum length is 50 characters"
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

                  {/* Description */}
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
                        Description<sup style={{ color: "red" }}>*</sup>
                      </Typography>
                    </InputLabel>
                    <TextField
                      name="description"
                      value={formValues.description}
                      onChange={handleChange}
                      placeholder="Enter Description"
                      multiline
                      fullWidth
                      size="small"
                      inputProps={{ maxLength: 500 }}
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

                  {/* Country */}
                  <Stack sx={{ marginBottom: "15px" }}>
                    <Typography fontWeight={"600"} mb={"0.5rem"}>
                      Country
                    </Typography>
                    <TextField
                      id="country"
                      name="country"
                      variant="outlined"
                      placeholder="Enter Country"
                      required
                      onChange={handleChange}
                      size="small"
                      value={formValues.country}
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
                        formValues.country &&
                        !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(formValues.country)
                      }
                      helperText={
                        formValues.country &&
                        !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(formValues.country)
                          ? "Please enter a valid country"
                          : null
                      }
                    />
                  </Stack>

                  {/* State */}
                  <Stack sx={{ marginBottom: "15px" }}>
                    <Typography fontWeight={"600"} mb={"0.5rem"}>
                      State
                    </Typography>
                    <TextField
                      id="state"
                      name="state"
                      variant="outlined"
                      placeholder="Enter State"
                      required
                      onChange={handleChange}
                      size="small"
                      value={formValues.state}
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
                        formValues.state &&
                        !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(formValues.state)
                      }
                      helperText={
                        formValues.state &&
                        !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(formValues.state)
                          ? "Please enter a valid state"
                          : null
                      }
                    />
                  </Stack>

                  {/* City */}
                  <Stack sx={{ marginBottom: "15px" }}>
                    <Typography fontWeight={"600"} mb={"0.5rem"}>
                      City
                    </Typography>
                    <TextField
                      id="city"
                      name="city"
                      variant="outlined"
                      placeholder="Enter City"
                      required
                      onChange={handleChange}
                      size="small"
                      value={formValues.city}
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
                        formValues.city &&
                        !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(formValues.city)
                      }
                      helperText={
                        formValues.city &&
                        !/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(formValues.city)
                          ? "Please enter a valid city"
                          : null
                      }
                    />
                  </Stack>

                  {/* Street Address */}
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
                        Street Address<sup style={{ color: "red" }}>*</sup>
                      </Typography>
                    </InputLabel>
                    <TextField
                      name="address"
                      value={formValues.address}
                      onChange={handleChange}
                      placeholder="Enter Address"
                      multiline
                      size="small"
                      fullWidth
                      inputProps={{ maxLength: 200 }}
                      error={
                        formValues.address !== "" &&
                        !/^[a-zA-Z0-9\s.,-]*$/.test(formValues.address)
                          ? true
                          : false
                      }
                      helperText={
                        formValues.address !== "" &&
                        !/^[a-zA-Z0-9\s.,-]*$/.test(formValues.address)
                          ? "Invalid characters in address"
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

                  {/* Property Type */}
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
                        Property Type<sup style={{ color: "red" }}>*</sup>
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
                        <MenuItem
                          key={type.name}
                          value={type.name}
                          sx={{ fontSize: "16px" }}
                        >
                          {type.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>

                  {/* Property Categories */}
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
                        Property Categories<sup style={{ color: "red" }}>*</sup>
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
                          key={option.name}
                          value={option.name}
                          sx={{ fontSize: "14px" }}
                        >
                          {option.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>

                  {/* Configuration */}
                  <ConfigurationSelect
                    formValues={formValues}
                    setFormValues={setFormValues}
                  />

                  {/* Total Square Foot */}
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
                        Total Square Foot<sup style={{ color: "red" }}>*</sup>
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
                </Box>

                <Box sx={{ width: "100%", margin: "0 auto" }}>
                  {/* Price Range */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      marginBottom: "15px",
                    }}
                  >
                    <InputLabel>
                      <Typography
                        fontWeight={"bold"}
                        sx={{ color: "#000000" }}
                        mb={"0.5rem"}
                        fontSize={"16px"}
                      >
                        Price Range (&#8377;)
                        <sup style={{ color: "red" }}>*</sup>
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

                  {/* Cover Photo */}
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
                        Cover Photo For Profile{" "}
                        <sup style={{ color: "red" }}>*</sup>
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
                                fontSize: "14px",
                              }}
                            >
                              {error}
                            </li>
                          ))}
                        </ul>
                      )}
                      {uploadedCoverPhotoFileNames.length > 0 && (
                        <ul
                          style={{ marginTop: "10px", listStyleType: "none" }}
                        >
                          {uploadedCoverPhotoFileNames.map(
                            (fileName, index) => (
                              <li
                                key={index}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  color: "#6E76E5",
                                  fontSize: "14px",
                                }}
                              >
                                {fileName}{" "}
                                <DoneIcon
                                  color="green"
                                  sx={{ color: "green" }}
                                />
                              </li>
                            )
                          )}
                        </ul>
                      )}
                    </Box>
                  </Box>

                  {/* Area Range */}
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
                        Area Range ( sq.ft ){" "}
                        <sup style={{ color: "red" }}>*</sup>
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
                        max={10000} // Maximum value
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

                  {/* Year Built */}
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
                        Year Built<sup style={{ color: "red" }}>*</sup>
                      </Typography>
                    </InputLabel>
                    <Select
                      name="yearBuilt"
                      value={formValues.yearBuilt}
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
                      <MenuItem value="">Select</MenuItem>
                      {years.map((year) => (
                        <MenuItem key={year} value={year}>
                          {year}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>

                  {/* Project Status */}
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
                        Project Status<sup style={{ color: "red" }}>*</sup>
                      </Typography>
                    </InputLabel>
                    <Select
                      name="projectStatus"
                      value={formValues.projectStatus}
                      onChange={handleChange}
                      fullWidth
                      size="small"
                      sx={{
                        width: "100%",
                        borderRadius: "10px",
                        borderColor: "#6E76E5",
                        fontSize: "16px",
                      }}
                    >
                      <MenuItem value="">Select</MenuItem>
                      {projectStatusOptions.map((status) => (
                        <MenuItem key={status} value={status}>
                          {status}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>

                  {/* Social Media URLs */}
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
                        Facebook URL
                      </Typography>
                    </InputLabel>
                    <TextField
                      type="url"
                      name="facebookUrl"
                      size="small"
                      value={formValues.facebookUrl}
                      onChange={handleChange}
                      placeholder="https://facebook.com/..."
                      fullWidth
                      sx={{
                        width: "100%",
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#6E76E5" },
                        },
                      }}
                    />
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
                        mb={"0.5rem"}
                        fontSize={"16px"}
                        fontWeight={"bold"}
                        sx={{ color: "#000000" }}
                      >
                        Instagram URL
                      </Typography>
                    </InputLabel>
                    <TextField
                      type="url"
                      name="instagramUrl"
                      size="small"
                      value={formValues.instagramUrl}
                      onChange={handleChange}
                      placeholder="https://instagram.com/..."
                      fullWidth
                      sx={{
                        width: "100%",
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#6E76E5" },
                        },
                      }}
                    />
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
                        mb={"0.5rem"}
                        fontSize={"16px"}
                        fontWeight={"bold"}
                        sx={{ color: "#000000" }}
                      >
                        WhatsApp URL
                      </Typography>
                    </InputLabel>
                    <TextField
                      type="url"
                      name="whatsappUrl"
                      size="small"
                      value={formValues.whatsappUrl}
                      onChange={handleChange}
                      placeholder="https://wa.me/..."
                      fullWidth
                      sx={{
                        width: "100%",
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#6E76E5" },
                        },
                      }}
                    />
                  </Box>

                  {/* Amenities */}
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
                        Amenities<sup style={{ color: "red" }}>*</sup>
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
                            color: formValues.amenities.includes(amenity.name)
                              ? "white"
                              : "black",
                            borderColor: formValues.amenities.includes(
                              amenity.name
                            )
                              ? "#6E76E5"
                              : "black",
                            backgroundColor: formValues.amenities.includes(
                              amenity.name
                            )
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
                            formValues.amenities.includes(amenity.name)
                              ? "primary"
                              : "default"
                          }
                          onClick={() =>
                            handleAmenitiesChange({
                              target: { value: amenity.name },
                            })
                          }
                        >
                          {amenity.name}
                        </Button>
                      ))}
                    </Box>
                  </Box>

                  {/* Gallery */}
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
                        Gallery <sup style={{ color: "red" }}>*</sup>
                      </Typography>
                    </InputLabel>
                    <Box
                      sx={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <Button
                        variant="h6"
                        component="label"
                        sx={{
                          justifyContent: "space-between",
                          width: "100%",
                          padding: "4.5px 12px",
                          borderRadius: "8px",
                          color: "#888",
                          fontSize: "14px",
                          cursor: "pointer",
                          border: "1px solid black",
                        }}
                      >
                        Select Pictures
                        <FileUploadIcon
                          sx={{ color: "#0000ff8a", marginLeft: "8px" }}
                        />
                        <input
                          type="file"
                          name="gallery"
                          size={"small"}
                          multiple
                          accept="image/jpeg, image/png, image/gif" // Restrict file selection to images
                          onChange={handleGalleryFileUpload}
                          hidden
                        />
                      </Button>
                    </Box>
                    {galleryFileErrors.length > 0 && (
                      <ul
                        style={{
                          color: "red",
                          marginTop: "10px",
                          listStyleType: "none",
                        }}
                      >
                        {galleryFileErrors.map((error, index) => (
                          <li
                            key={index}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "space-between",
                              fontSize: "14px",
                            }}
                          >
                            {error}{" "}
                            <DoneIcon color="green" sx={{ color: "green" }} />
                          </li>
                        ))}
                      </ul>
                    )}
                    {uploadedGalleryFileNames.length > 0 && (
                      <ul style={{ marginTop: "10px", listStyleType: "none" }}>
                        {uploadedGalleryFileNames.map((fileName, index) => (
                          <li
                            key={index}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              // justifyContent: "space-between",
                              color: "#6E76E5",
                              fontSize: "14px",
                            }}
                          >
                            {fileName}{" "}
                            <DoneIcon color="green" sx={{ color: "green" }} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </Box>

                  {/* Parking Available */}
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
                        Parking Available <sup style={{ color: "red" }}>*</sup>
                      </Typography>
                    </InputLabel>
                    <Select
                      name="parking"
                      value={formValues.parking}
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
                      <MenuItem value="Yes" defaultChecked>
                        Yes
                      </MenuItem>
                      <MenuItem value="No">No</MenuItem>
                    </Select>
                  </Box>
                </Box>
              </Box>

              {/* Owner Information */}
              <Box>
                <Box
                  // border={2}
                  sx={{
                    width: "100%",
                    borderRadius: "5px",
                    mt: "2rem",
                    backgroundColor: "#f3f4ff",
                    border: "1px solid #6E76E5",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: "600",
                      fontFamily: "poppins",
                      color: "#000000",
                      fontSize: "22px",
                      pt: "1rem",
                      pb: "1rem",
                      px: "1rem",
                    }}
                  >
                    Owner Information <sup style={{ color: "red" }}>*</sup>
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    // gap: "0.5rem",
                    paddingTop: "1rem",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      gridTemplateColumns: "auto auto",
                      width: "100%",
                      gap: "1rem",
                    }}
                  >
                    {/* Owner Name */}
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
                          Owner Name <sup style={{ color: "red" }}>*</sup>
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

                    {/* Mobile Number */}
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
                          Mobile Number <sup style={{ color: "red" }}>*</sup>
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

                    {/* Profile Picture */}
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
                          Profile Picture
                        </Typography>
                      </InputLabel>
                      <Box
                        sx={{
                          position: "relative",
                          display: "flex",
                          alignItems: "flex-start",
                          flexDirection: "column",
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
                            cursor: "pointer",
                          }}
                        >
                          Select Profile Picture
                          <FileUploadIcon
                            sx={{ color: "#0000ff8a", marginLeft: "8px" }}
                          />
                          <input
                            type="file"
                            name="profilePicture"
                            onChange={handleOwnerPhotoFileUpload}
                            hidden
                            accept="image/jpeg, image/png, image/gif"
                            size={"small"}
                          />
                        </Button>
                        {ownerPhotoFileErrors.length > 0 && (
                          <ul
                            style={{
                              color: "red",
                              marginTop: "10px",
                              listStyleType: "none",
                            }}
                          >
                            {ownerPhotoFileErrors.map((error, index) => (
                              <li
                                key={index}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  fontSize: "14px",
                                }}
                              >
                                {error}
                              </li>
                            ))}
                          </ul>
                        )}
                        {uploadedOwnerPhotoFileNames.length > 0 && (
                          <ul
                            style={{
                              marginTop: "10px",
                              listStyleType: "none",
                            }}
                          >
                            {uploadedOwnerPhotoFileNames.map(
                              (fileName, index) => (
                                <li
                                  key={index}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    color: "#6E76E5",
                                    fontSize: "14px",
                                  }}
                                >
                                  {fileName}{" "}
                                  <DoneIcon
                                    color="green"
                                    sx={{ color: "green" }}
                                  />
                                </li>
                              )
                            )}
                          </ul>
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* Documents Section */}
              <DocumentUploadComponent
                allowedDocumentTypes={allowedDocumentTypes}
                minDocumentSize={minDocumentSize}
                maxDocumentSize={maxDocumentSize}
                documents={documents}
                setDocuments={setDocuments}
                documentFormData={documentFormData}
                setDocumentFormData={setDocumentFormData}
                uploadedDocumentFileNames={uploadedDocumentFileNames}
                setUploadedDocumentFileNames={setUploadedDocumentFileNames}
                previewFile={previewFile}
                setPreviewFile={setPreviewFile}
              />

              {/* Plans Section */}
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    borderRadius: "5px",
                    mt: "2rem",
                    backgroundColor: "#f3f4ff",
                    border: "1px solid #6E76E5",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: "600",
                      fontFamily: "poppins",
                      color: "#000000",
                      fontSize: "22px",
                      pt: "1rem",
                      pb: "1rem",
                      px: "1rem",
                    }}
                  >
                    Plans (Floor Plans, etc.)
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() =>
                      setPlans([...plans, { name: "", file: null, errors: [] }])
                    }
                    sx={{
                      width: "150px",
                      marginLeft: "auto",
                      marginRight: "1rem",
                    }}
                  >
                    Add
                  </Button>
                </Box>
                <Box sx={{ paddingTop: "1rem" }}>
                  <TableContainer component={Paper}>
                    <Table>
                      <TableBody>
                        {plans.map((plan, index) => (
                          <TableRow key={index}>
                            <TableCell>
                              <TextField
                                label="Plan Name"
                                value={plan.name}
                                onChange={(e) => {
                                  const newPlans = [...plans];
                                  newPlans[index].name = e.target.value;
                                  setPlans(newPlans);
                                }}
                                fullWidth
                                size="small"
                              />
                            </TableCell>
                            <TableCell>
                              <input
                                type="file"
                                accept="application/pdf,image/*"
                                onChange={(e) => {
                                  const file = e.target.files[0];
                                  const newPlans = [...plans];
                                  newPlans[index].file = file;
                                  setPlans(newPlans);
                                }}
                                disabled={plan.name.trim() === ""}
                              />
                            </TableCell>
                            <TableCell>
                              <IconButton
                                color="error"
                                onClick={() => {
                                  const newPlans = plans.filter(
                                    (_, i) => i !== index
                                  );
                                  setPlans(newPlans);
                                }}
                              >
                                <Delete />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Box>

              {/* Submit Button */}
              <Box
                sx={{
                  marginTop: "20px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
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
                  <Button
                    type="submit"
                    sx={{
                      width: "200px",
                      backgroundColor: "#6E76E5",
                      color: "white",
                      borderRadius: "10px",
                      fontFamily: "Poppins",
                      fontSize: "20px",
                      padding: isUploading ? "20px" : "10px",
                    }}
                  >
                    <Typography fontSize={"20px"}>Add</Typography>
                  </Button>
                )}
              </Box>
            </Box>
          </form>
        </Box>
      </Box>
    </>
  );
};

export default AddProperties;
