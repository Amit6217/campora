import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const BASE_URL = process.env.REACT_APP_BACKEND_URL;

  const checkAuthStatus = useCallback(async () => {
    try {
      const response = await fetch(`${BASE_URL}/me`, {
        method: "GET",
        credentials: "include",
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [BASE_URL]);

  const logout = async () => {
    try {
      await fetch(`${BASE_URL}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  const googleLogin = async (credential) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ credential }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setUser(data.user);
        return {
          success: true,
          message: data.message,
          role: data.user?.role,
        };
      } else {
        return { success: false, message: data.message || "Google authentication failed." };
      }
    } catch (error) {
      console.error("Google auth error:", error);
      return { success: false, message: "Network error. Please try again." };
    }
  };

  const value = {
    user,
    loading,
    googleLogin,
    logout,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
