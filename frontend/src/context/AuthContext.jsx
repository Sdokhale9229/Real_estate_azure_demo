// src/context/AuthContext.jsx

import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // State to hold authentication status
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // State to handle loading status
  const [loading, setLoading] = useState(true);

  // Effect to check authentication status on mount
  useEffect(() => {
    const userData = Cookies.get("user_data");
    if (userData) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, loading, setLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
