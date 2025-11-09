// src/pages/Splash.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Splash = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center bg-linear-to-br from-blue-100 via-white to-blue-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        {/* Left Content */}
        <div className="text-center md:text-left md:w-1/2 space-y-5">
          <h1 className="text-5xl font-bold text-blue-900 leading-tight">
            Welcome to <br />
            <span className="text-blue-600">Airport Management System</span>
          </h1>
          <p className="text-gray-700 text-lg max-w-md mx-auto md:mx-0">
            Efficiently manage flights, users, and bookings — built with React
            and Tailwind for seamless performance.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition-all duration-300"
          >
            Get Started
          </button>
        </div>

        {/* Right Illustration */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2910/2910768.png"
            alt="Airport Illustration"
            className="w-80 h-80 md:w-96 md:h-96 drop-shadow-lg"
          />
        </div>
      </div>

      
    </div>
  );
};

export default Splash;
