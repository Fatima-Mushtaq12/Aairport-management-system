// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Detect pages with light backgrounds
  const lightBackgroundRoutes = ["/", "/login", "/register"];
  const isLight = lightBackgroundRoutes.includes(location.pathname);

  const textColor = isLight ? "text-gray-800" : "text-white";
  const hoverColor = isLight ? "hover:text-blue-600" : "hover:text-blue-300";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className={`${
        isLight ? "bg-white/80" : "bg-blue-900/30"
      } backdrop-blur-md shadow-sm fixed w-full top-0 left-0 z-50 transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo / Title */}
        <Link
          to="/"
          className={`text-xl font-semibold tracking-wide ${textColor} ${hoverColor}`}
        >
          ✈️ Airport System
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden md:flex space-x-6 ${textColor}`}>
          <Link to="/dashboard" className={hoverColor}>
            Dashboard
          </Link>
          <Link to="/users" className={hoverColor}>
            Users
          </Link>
          <Link to="/tickets" className={hoverColor}>
            Flights
          </Link>
          <Link to="/my-bookings" className={hoverColor}>
            My Bookings
          </Link>
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-1 rounded-md text-sm font-medium text-white"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden ${textColor}`}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={
                menuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16m-7 6h7"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          className={`md:hidden ${
            isLight ? "bg-white/90 text-gray-800" : "bg-blue-800/80 text-white"
          } flex flex-col items-center space-y-4 py-4 text-lg`}
        >
          <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
            Dashboard
          </Link>
          <Link to="/users" onClick={() => setMenuOpen(false)}>
            Users
          </Link>
          <Link to="/tickets" onClick={() => setMenuOpen(false)}>
            Flights
          </Link>
          <Link to="/my-bookings" onClick={() => setMenuOpen(false)}>
            My Bookings
          </Link>
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-1 rounded-md text-white"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
