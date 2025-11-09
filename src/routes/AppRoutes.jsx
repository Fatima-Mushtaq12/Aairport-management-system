// src/routes/AppRoutes.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your pages
import Splash from '../pages/Splash';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Users from '../pages/Users';
import Tickets from '../pages/Tickets';
import Flights from '../pages/Flights';     // Import Flights page
import MyBookings from '../pages/MyBookings'; // Import MyBookings page

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Splash />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/users" element={<Users />} />
    <Route path="/tickets" element={<Tickets />} />
    <Route path="/flights" element={<Flights />} />
    <Route path="/my-bookings" element={<MyBookings />} />
  </Routes>
);

export default AppRoutes;