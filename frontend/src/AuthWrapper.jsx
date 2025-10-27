import React, { useEffect, useState } from "react";
import { Outlet, Navigate, useNavigate, useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import API from "./call_api/BaseURL";
import toast from "react-hot-toast";
import { Box } from "@mui/system";
import { CircularProgress } from "@mui/material";

const AuthWrapper = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleAuthentication = async () => {
      // Check if we already have authentication
      const userCookie = Cookies.get("user_data");

      // Get URL parameters
      const params = new URLSearchParams(location.search);
      const authenticatedToken = "KSAVMA";
      const id = params.get("id");
      const role = params.get("role");
      const token = params.get("token");
      const redirectedUrl = params.get("typeUrl") || "/preSales";

      // Process bypass login if token is valid
      if (token && token === authenticatedToken && id && role) {
        console.log("Authentication token matched");
        try {
          const data = {
            status: "found",
            emp_id: "111111",
            emp_code: "111111",
            ename: "Demo User",
            usercode: id,
            descri: "",
            post: "Admin",
            joindate: "2025-01-08",
            mno: "7005547813",
            official_mail: "",
            personal_mail: "demo@gmail.com",
            address: "",
            bgrp: "",
            state: "Maharashtra",
            city: "Mumbai",
            profileimg: "63_psp.jpeg",
            gender: "",
            mobile_app_level: "",
            user_type: "Employee",
            admin_type: "",
            marital_status: "",
            aadhar: "",
            pan: "",
            remanager: "N/A",
            team_access: ["3", "5", "7", "9"],
            dob: "1984-12-30",
            department: role,
            company_name: "UPONLY Technologies",
            branch_code: "N/A",
            hr_policies_check: [],
            active_hrms: ["10"],
          };

          // Save user data to cookies
          Cookies.set("user_data", JSON.stringify(data), {
            expires: 7,
            path: "/",
          });

          // Clean the URL by removing query parameters
          const cleanPath = API.routerLink + redirectedUrl;

          // Use window.location for navigation + reload in one step
          window.location.href = cleanPath;
          return; // Exit early to prevent further code execution
        } catch (error) {
          console.error("Bypass login failed:", error);
          toast.error("Bypass login failed!");
        }
      } else if (userCookie) {
        // User is already authenticated via cookie
        setIsAuthenticated(true);
      } else {
        // No authentication found
        setIsAuthenticated(false);
      }

      // Set loading to false for non-redirect cases
      setLoading(false);
    };

    handleAuthentication();
  }, [navigate, location.search]);

  if (loading) {
    return (
      <Box
        sx={{ height: "100vh", width: "100vw" }}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <CircularProgress sx={{ color: "#6E76E5" }} />
      </Box>
    );
  }

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to={API.routerLink + "/"} replace />;
  }

  // User is authenticated, show protected routes
  return <Outlet />;
};

export default AuthWrapper;
