
import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChange, loginAdmin, logoutAdmin, signupAdmin } from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChange((authUser) => {
      setUser(authUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signup = async (email, password) => {
    try {
      await signupAdmin(email, password);
    } catch (error) {
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      await loginAdmin(email, password);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await logoutAdmin();
    } catch (error) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
