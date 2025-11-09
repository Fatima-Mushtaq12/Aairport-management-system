// src/context/UserContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. Create the Context
export const UserContext = createContext();

// 2. Create a Provider Component
export const UserProvider = ({ children }) => {
  // Initialize users state from localStorage or an empty array
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('users');
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  // Effect to save users to localStorage whenever the 'users' state changes
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  // CRUD Operations for Users

  // Add User
  const addUser = (userData) => {
    const newUser = { id: Date.now(), ...userData }; // Assign a unique ID
    setUsers((prevUsers) => [...prevUsers, newUser]);
    console.log('User added:', newUser);
    return newUser; // Return the newly added user
  };

  // Get User by ID (or filter if needed)
  const getUser = (id) => {
    return users.find((user) => user.id === id);
  };

  // Update User
  const updateUser = (id, updatedData) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) => (user.id === id ? { ...user, ...updatedData } : user))
    );
    console.log('User updated:', id, updatedData);
  };

  // Delete User
  const deleteUser = (id) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
    console.log('User deleted:', id);
  };

  // The value that will be supplied to any component that consumes this context
  const userContextValue = {
    users,        // Array of all users
    addUser,
    getUser,
    updateUser,
    deleteUser,
  };

  return (
    <UserContext.Provider value={userContextValue}>
      {children}
    </UserContext.Provider>
  );
};

// 3. Create a Custom Hook for easy consumption
export const useUsers = () => {
  return useContext(UserContext);
};
