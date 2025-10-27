import {
  Box,
  Button,
  FormControl,
  FormLabel,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Stack,
  TextField,
  Typography,
  FormHelperText,
  Snackbar,
  Alert,
  CircularProgress,
  Input,
} from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import API from "../../call_api/BaseURL";
import Cookies from "js-cookie";
import { useState } from "react";
import { get } from "../../call_api/Services";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import styles from "./Login.module.css";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [step, setStep] = useState(1);
  const [formValues, setFormValues] = useState({
    emailUserId: "",
    userPassword: "",
  });
  const [errors, setErrors] = useState({
    emailUserId: false,
    userPassword: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState(""); // State for the Snackbar message
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // State for the Snackbar severity
  const [loading, setLoading] = useState(false); // State for loading
  const navigate = useNavigate();

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    setErrors({ ...errors, [name]: false }); // Clear error when user starts typing
  };

  const validateFields = () => {
    let validationErrors = {};

    if (step === 1 && formValues.emailUserId.trim() === "") {
      validationErrors.emailUserId = true;
    }

    if (step === 2 && formValues.userPassword.trim() === "") {
      validationErrors.userPassword = true;
    }

    setErrors({ ...errors, ...validationErrors });
    return Object.keys(validationErrors).length === 0;
  };

  const gotoLogin = async () => {
    if (!validateFields()) return;

    setLoading(true); // Start the loader

    const params = {
      t1: formValues.emailUserId,
      t2: formValues.userPassword,
      user_type: "Employee",
      fcm_token: "scmksdmmkd",
    };

    try {
      const response = await get(API.Login, params);
      // console.log(response);
      if (response.status == "found") {
        Cookies.set("user_data", JSON.stringify(response), {
          expires: 7,
        });
        setSnackbarMessage("Login successful!");
        setSnackbarSeverity("success");
        if (response.status == "found") {
          if (response.department === "Admin") {
            window.location.href = API.routerLink + "/dashboard";
          } else if (response.department === "Pre Sales") {
            window.location.href = API.routerLink + "/preSales";
          } else {
            window.location.href = API.routerLink + "/postSales";
          }
        }
      } else {
        setSnackbarMessage("Login failed, please try again.");
        setSnackbarSeverity("error");
      }
      setSnackbarOpen(true);
    } catch (error) {
      console.log(error);
      setSnackbarMessage("An error occurred, please try again later.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setLoading(false); // Stop the loader
    }
  };

  const stepField = () => {
    if (!validateFields()) return;

    setLoading(true); // Start the loader

    setTimeout(() => {
      setStep((prev) => prev + 1);
      setLoading(false); // Stop the loader after moving to the next step
    }, 1000); // Simulating a delay before moving to the next step
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleStep1KeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      stepField();
    }
  };

  const handleStep2KeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      gotoLogin();
    }
  };

  return (
    <Box
      display={"flex"}
      alignItems={"center"}
      justifyContent={"center"}
      height={{ xs: "auto", md: "100vh" }}
      className={styles.mainBodyContainer}
      overflow={"hidden"}
      flexDirection={{ xs: "column", md: "row" }}
    >
      <Box
        width={{ xs: "100%", md: "60%" }}
        position={"relative"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"center"}
      >
        <img
          src={
            "https://github.com/sanskar1419/Project_Screenshot/blob/master/Uponly_Realestate_asset/example.png?raw=true"
          }
          width={"90%"}
        />
      </Box>

      <Box
        width={{ xs: "100%", md: "40%" }}
        height={{ xs: "auto", md: "100vh" }}
        className={styles.wrapper}
        borderRadius={{ xs: "40px 40px 0px 0px", md: "40px 0px 0px 40px" }}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"center"}
        flexDirection={"column"}
      >
        <Box
          display={"flex"}
          justifyContent={"center"}
          px={{ xs: 10, md: 4 }}
          py={4}
        >
          <img
            src={`${API.assetPath}assets/images/Uponly-Technologies-logo-transparent.png`}
            alt="logo"
            style={{
              width: "50%",
              height: "auto",
            }}
          />
        </Box>

        <Typography
          textAlign={"center"}
          fontSize={{ xs: "25px", md: "28px" }}
          fontWeight={"900"}
          color={"#6E76E5"}
          width={{ xs: "90%", md: "100%" }}
        >
          Welcome To UPONLY Technologies
        </Typography>

        <Typography
          textAlign={"center"}
          fontSize={"15px"}
          fontWeight={"500"}
          color={"#737373"}
          mt={{ xs: 1, md: "8px" }}
          width={{ xs: "90%", md: "100%" }}
        >
          Log in with your mail that you entered to login
        </Typography>

        <Stack
          direction={"column"}
          justifyContent={"center"}
          mb={"20px"}
          mt={"40px"}
          // width={{ xs: "70%", md: "100%" }}
        >
          {step === 1 && (
            <>
              <Box display={"flex"} justifyContent={"center"} mb={"20px"}>
                <FormControl sx={{ width: "350px" }} error={errors.emailUserId}>
                  <FormLabel
                    sx={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#6b6b6b",
                      mb: "10px",
                    }}
                  >
                    Email id or User Code
                  </FormLabel>
                  <TextField
                    type="text"
                    placeholder="Enter here"
                    name="emailUserId"
                    value={formValues.emailUserId}
                    onChange={handleInputChange}
                    error={errors.emailUserId}
                    variant="standard"
                    onKeyDown={handleStep1KeyDown}
                  />
                  {errors.emailUserId && (
                    <FormHelperText>
                      Please enter a valid email ID
                    </FormHelperText>
                  )}
                </FormControl>
              </Box>

              <Box display={"flex"} justifyContent={"center"}>
                <Button
                  sx={{
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    width: "60%",
                    "&:hover": {
                      bgcolor: "#6E76E5", // Background color changes to white
                    },
                    mt: { xs: 2, md: "1rem" },
                  }}
                  onClick={stepField}
                  disabled={loading} // Disable button while loading
                >
                  {loading ? (
                    <CircularProgress size={24} sx={{ color: "white" }} />
                  ) : (
                    <>
                      <Typography sx={{ flexGrow: 1, textAlign: "center" }}>
                        Next
                      </Typography>
                      <EastIcon />
                    </>
                  )}
                </Button>
              </Box>
            </>
          )}

          {step === 2 && (
            <>
              <Box display={"flex"} justifyContent={"center"} mb={"20px"}>
                <FormControl
                  sx={{ width: "350px", transition: "ease-in" }}
                  error={errors.userPassword}
                >
                  <FormLabel
                    sx={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#6b6b6b",
                      mb: "5px",
                    }}
                  >
                    Password
                  </FormLabel>

                  <Input
                    id="outlined-adornment-password"
                    type={showPassword ? "text" : "password"}
                    name="userPassword"
                    value={formValues.userPassword}
                    onChange={handleInputChange}
                    onKeyDown={handleStep2KeyDown}
                    autoFocus
                    error={errors.userPassword}
                    // sx={{ border: "2px solid black" }}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                          sx={{ mb: "10px", mr: "1px" }}
                        >
                          {showPassword ? <Visibility /> : <VisibilityOff />}
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                  {errors.userPassword && (
                    <FormHelperText>Please enter your password</FormHelperText>
                  )}
                </FormControl>
              </Box>

              <Box display={"flex"} justifyContent={"center"} gap={"10px"}>
                <Button
                  sx={{
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    width: "50%",
                    "&:hover": {
                      bgcolor: "#6E76E5", // Background color changes to white
                    },
                    mt: "1rem",
                  }}
                  onClick={() => {
                    setStep(1);
                  }}
                  disabled={loading} // Disable button while loading
                >
                  <KeyboardBackspaceIcon />
                  <Typography sx={{ flexGrow: 1, textAlign: "center" }}>
                    Back
                  </Typography>
                </Button>
                <Button
                  sx={{
                    bgcolor: "#6E76E5",
                    color: "#fff",
                    width: "50%",
                    "&:hover": {
                      bgcolor: "#6E76E5", // Background color changes to white
                    },
                    mt: "1rem",
                  }}
                  onClick={gotoLogin}
                  disabled={loading} // Disable button while loading
                >
                  {loading ? (
                    <CircularProgress size={24} sx={{ color: "white" }} />
                  ) : (
                    <>
                      <Typography sx={{ flexGrow: 1, textAlign: "center" }}>
                        Login
                      </Typography>
                      <EastIcon />
                    </>
                  )}
                </Button>
              </Box>
            </>
          )}
        </Stack>

        <Typography
          color={"#1E1E1E"}
          fontSize={"14px"}
          fontWeight={"300"}
          sx={{ textDecoration: "underline", cursor: "pointer" }}
          mt={{ xs: "2%", md: "11%" }}
          p={2}
          textAlign={"end"}
          onClick={() =>
            window.open(
              "https://www.uponlytech.com/uponly_one_cornerstone_realestate_backend/api/terms.html"
              // "_blank"
            )
          }
          // border={2}
        >
          Privacy Policy
        </Typography>
        <Typography
          color={"#1E1E1E"}
          fontSize={"14px"}
          fontWeight={"300"}
          sx={{
            cursor: "pointer",
            textDecoration: "none",
            "&:hover": {
              textDecoration: "underline",
            },
          }}
          mt={{ xs: "0%", md: "11%" }}
          p={2}
          textAlign={"end"}
          onClick={() =>
            window.open(
              "https://uponlytech.com/"
              // "_blank"
            )
          }
          // border={2}
        >
          Powered by UPONLY Technologies
        </Typography>
      </Box>
      {/* Snackbar for Success and Error Messages */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
