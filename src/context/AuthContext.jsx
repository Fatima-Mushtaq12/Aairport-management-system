// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Default to false
  const [user, setUser] = useState(null);
  // ADD THIS LINE:
  const [isLoading, setIsLoading] = useState(true); // <--- Declare isLoading state

  useEffect(() => {
    // console.log('[AuthContext] Effect: Checking localStorage...');
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsAuthenticated(true);
      console.log('[AuthContext] Effect: User found. isAuthenticated: TRUE, user:', parsedUser);
    } else {
      setIsAuthenticated(false);
      console.log('[AuthContext] Effect: No user found. isAuthenticated: FALSE.');
    }
    setIsLoading(false); // Set loading to false once localStorage check is done
  }, []); // Run only once on mount

  const login = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    console.log('[AuthContext] LOGIN: User logged in. Setting isAuthenticated to TRUE.', userData);
  };

  const register = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    console.log('[AuthContext] REGISTER: User registered and logged in. Setting isAuthenticated to TRUE.', userData);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('currentUser');
    console.log('[AuthContext] LOGOUT: User logged out. Setting isAuthenticated to FALSE.');
  };

  const authContextValue = {
    isAuthenticated,
    user,
    isLoading, // This refers to the declared isLoading state
    login,
    register,
    logout,
  };

  console.log('[AuthContext] Render: isAuthenticated is', isAuthenticated, 'isLoading is', isLoading); // Re-added isLoading to this log for clarity

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};